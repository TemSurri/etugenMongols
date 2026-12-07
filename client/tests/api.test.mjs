import { canContinueDonation, canResumeDonation } from "../src/sections/payments/donation/contracts/donationContracts.ts";
import { getActivityHistory } from "../src/sections/account/api/activityApi.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { AxiosError } from "axios";
import { api } from "../src/api/client.ts";
import * as auth from "../src/sections/auth/api/authApi.ts";
import * as account from "../src/sections/account/api/accountApi.ts";
import * as donation from "../src/sections/payments/donation/api/donationApi.ts";
import * as registration from "../src/sections/registrations/api.ts";
import * as admin from "../src/sections/initiatives/api.ts";
import { getPublicEvents } from "../src/sections/events/api/eventsApi.ts";
import { getUserRegistrations } from "../src/sections/account/registrations/api/registrationsApi.ts";

const event={id:"e",slug:"s",titleEn:"Title",titleMn:"Гарчиг",descriptionEn:"Description",descriptionMn:"Тайлбар",type:"EVENT",dates:["2026-01-01"],startTime:"10:00:00",endTime:"12:00:00",availableSpots:null,location:"Calgary",published:true,registerable:true,registrationCost:2500,coverImage:null,coverImageAltEn:null,coverImageAltMn:null,contactEmail:null,contactPhone:null,createdAt:"2026-01-01"};
const checkout={jobId:"p",result:"CREATED",clientSecret:"masked-secret",amount:2500,currency:"cad",email:"test@example.com"};

async function capture(invoke, {data={},status=200}={}) {
  const original=api.defaults.adapter;let config;
  api.defaults.adapter=async request=>{
    config=request;
    return {data,status,statusText:"test",headers:{},config:request};
  };
  try { const result=await invoke();return {config,result}; }
  finally {api.defaults.adapter=original;}
}
const payloadOf=config=>typeof config.data==="string"?JSON.parse(config.data):config.data;

test("all auth mutations retain exact endpoint, method and JSON payload",async()=>{
  for(const [fn,url,payload] of [
    [auth.login,"/auth/login",{email:"t@example.com",password:"unchanged"}],
    [auth.signup,"/auth/signup",{firstName:"A",lastName:"B",email:"t@example.com",password:"unchanged"}],
    [auth.requestPasswordReset,"/auth/forgot-password",{email:"t@example.com"}],
    [auth.requestAccountVerification,"/auth/verify-account",{email:"t@example.com"}],
    [auth.resetPassword,"/verify-token",{token:"t",password:"unchanged"}],
  ]) {
    const {config}=await capture(()=>fn(payload));
    assert.equal(config.method,"post");assert.equal(config.url,url);assert.deepEqual(payloadOf(config),payload);
    assert.equal(config.withCredentials,true);
  }
  const verified=await capture(()=>auth.verifyToken("/verify-token","token"));
  assert.equal(verified.config.url,"/verify-token");assert.deepEqual(payloadOf(verified.config),{token:"token"});
  const me=await capture(auth.getCurrentUser);assert.equal(me.config.url,"/auth/me");assert.equal(me.config.method,"get");
  const logout=await capture(auth.logoutSession);assert.equal(logout.config.url,"/auth/logout");assert.equal(logout.config.method,"post");
});

test("explicit masked CSRF defaults survive the shared client request configuration",async()=>{
  const masked="bE4E7GRey4nX8Ix3TnMIz78nzST2iWJyuu7d4Fepggj_18y-Dygx3Fw_8r36k71Gel489oYS4EaS6FZf3orv1W-d5Dyd5vSK";
  const previous=api.defaults.headers.common["X-XSRF-TOKEN"];
  try {
    const csrf=await capture(()=>api.get("/csrf"),{data:{token:masked}});
    api.defaults.headers.common["X-XSRF-TOKEN"]=csrf.result.data.token;
    const login=await capture(()=>auth.login({email:"test@example.com",password:"test"}));
    assert.equal(csrf.config.method,"get");assert.equal(login.config.headers.get("X-XSRF-TOKEN"),masked);
    assert.notEqual(api.defaults.withXSRFToken,true);
    for(const source of ["../src/sections/auth/context/AuthProvider.tsx","../src/sections/auth/verification/VerificationSection.tsx"]) {
      const text=readFileSync(new URL(source,import.meta.url),"utf8");
      assert.match(text,/api\.get\("\/csrf"\)/);
      assert.match(text,/api\.defaults\.headers\.common\["X-XSRF-TOKEN"\]/);
    }
  } finally {if(previous===undefined)delete api.defaults.headers.common["X-XSRF-TOKEN"];else api.defaults.headers.common["X-XSRF-TOKEN"]=previous;}
});

test("donation uses the activity contract and preserves session cookies",async()=>{
  const response={result:"CREATED",clientSecret:"test-secret",kind:"DONATION",desc:{amount:25,currency:"cad",email:"t@example.com",anon:false,message:""}};
  for (const msg of [undefined,"Thanks"]) {
    const payload={amount:25,currency:"cad",email:"t@example.com",anon:false,...(msg?{msg}:{})};
    const {config,result}=await capture(()=>donation.checkoutDonation(payload),{data:response});
    assert.equal(config.url,"/payment/donate");
    assert.equal(config.method,"post");
    assert.equal(config.withCredentials,true);
    assert.deepEqual(payloadOf(config),payload);
    assert.deepEqual(result,response);
    await assert.rejects(capture(()=>donation.checkoutDonation(payload),{data:checkout}),/Invalid donation/);
  }
  for(const result of ["CONFIRM_EXISTING","EXISTING_DUPLICATE","FAILED"]) {
    const existing={result,clientSecret:null,kind:"REGISTRATION",desc:{eventId:"old-event"}};
    assert.deepEqual((await capture(()=>donation.checkoutDonation({}),{data:existing})).result,existing);
  }
});

test("donation cancellation accepts only handled or absent payments",async()=>{
  for(const status of [204]) {
    const {config}=await capture(donation.cancelDonationPayment,{status});
    assert.equal(config.url,"/payment/cancel-payment");
    assert.equal(config.withCredentials,true);
    for(const code of [204]) assert.equal(config.validateStatus(code),true);
    for(const code of [200,400,401,403,404,500]) assert.equal(config.validateStatus(code),false);
  }
});

test("donation displays backend validation messages",()=>{
  const error=new AxiosError("bad", "ERR_BAD_REQUEST",undefined,undefined,{status:400,data:{message:"must be a well-formed email address"}});
  assert.equal(donation.donationRequestError(error,"fallback"),"must be a well-formed email address");
  assert.equal(donation.donationRequestError(new Error("network"),"fallback"),"fallback");
});

test("session verification returns false only for 401/403 and propagates infrastructure errors",async()=>{
  const original=api.defaults.adapter;
  try{
    for(const status of [401,403,500]){
      api.defaults.adapter=async config=>{throw new AxiosError("test","ERR_BAD_RESPONSE",config,undefined,{status,data:{},headers:{},statusText:"test",config});};
      if(status===500)await assert.rejects(donation.verifyDonationSession());else assert.equal(await donation.verifyDonationSession(),false);
    }
  }finally{api.defaults.adapter=original;}
});
test("account mutation helpers retain their exact payloads",async()=>{
  for(const [fn,url,payload] of [
    [account.changeName,"/auth/user/update-name",{firstName:"A",lastName:"B"}],
    [account.changePassword,"/auth/user/update-password",{currentPassword:"old",newPassword:"new"}],
    [account.changeEmail,"/auth/user/update-email",{newEmail:"new@example.com"}],
  ]){const {config,result}=await capture(()=>fn(payload));assert.equal(config.url,url);assert.equal(config.method,"post");assert.deepEqual(payloadOf(config),payload);assert.equal(result,undefined);}
});
test("public events, registrations and history keep reads and pagination parameters",async()=>{
  const events=await capture(getPublicEvents,{data:[event]});assert.equal(events.config.url,"/initiatives/events/published");assert.equal(events.config.method,"get");
  const registrations=await capture(getUserRegistrations,{data:[]});assert.equal(registrations.config.url,"/user-registrations");assert.deepEqual(registrations.result,[]);
  const page={activities:[],nextCursorTime:null,nextCursorId:null};
  for (const category of ["account","participation"]) {
    const first=await capture(()=>getActivityHistory(category),{data:page});
    assert.equal(first.config.url,`/activity/history/${category}`);
    assert.equal(first.config.method,"get");
    assert.equal(first.config.withCredentials,true);
    assert.equal(first.config.params,undefined);
    const cursor={cursorTime:"2026-10-12T19:24:56.596090Z",cursorId:"reserved-id"};
    const next=await capture(()=>getActivityHistory(category,cursor),{data:page});
    assert.deepEqual(next.config.params,cursor);
    assert.deepEqual(next.result,page);
  }});
test("initiative requests use current routes and one typed update batch",async()=>{
  const previous=globalThis.window;
  globalThis.window={dispatchEvent:()=>true};
  try {
    const list=await capture(admin.getAdminInitiatives,{data:[event]});
    assert.equal(list.config.url,"/initiatives/admin/programs");assert.deepEqual(list.result,[event]);
    const payload={slug:"new",type:"PROGRAM",dateList:[],startsAt:null,endsAt:null,registerable:false};
    const create=await capture(()=>admin.createInitiative(payload),{data:event});
    assert.equal(create.config.url,"/initiatives/admin/create");assert.equal(create.config.method,"post");assert.deepEqual(payloadOf(create.config),payload);
    const changes=[{category:"TITLE_EN",stringVal:"New"},{category:"REGISTERABLE",booleanVal:false},{category:"AVAILABLE_SPOTS",integerVal:20}];
    const edit=await capture(()=>admin.updateInitiative("e",changes),{data:event});
    assert.equal(edit.config.url,"/initiatives/admin/edit/e");assert.equal(edit.config.method,"patch");assert.deepEqual(payloadOf(edit.config),changes);
  } finally {globalThis.window=previous;}
});

test("admin registration requests preserve payee and participant separation",async()=>{
  const row={id:"r",initiativeId:"e",registrantCount:1,userId:null,firstName:"Payee",lastName:"One",email:"p@example.com",registrants:[{firstName:"Participant",lastName:"Two",email:null}],status:"REGISTERED",createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"};
  const list=await capture(()=>registration.getInitiativeRegistrations("e"),{data:[row]});assert.equal(list.config.url,"/admin/registration/e");assert.deepEqual(list.result,[row]);
  const payload={initiativeId:"e",payeeId:null,payeeFName:row.firstName,payeeLName:row.lastName,payeeEmail:row.email,registrants:row.registrants};
  const create=await capture(()=>registration.createRegistration(payload),{data:row});assert.equal(create.config.url,"/admin/create-registration");assert.deepEqual(payloadOf(create.config),payload);
  for(const changes of [{type:"UPDATE_STATUS",newStatus:"CANCELLED"},{type:"UPDATE_REGISTRANTS",newRegistrantList:row.registrants}]) {
    const edit=await capture(()=>registration.updateRegistration("r",changes),{data:row});assert.equal(edit.config.url,"/admin/edit-registration/r");assert.equal(edit.config.method,"patch");assert.deepEqual(payloadOf(edit.config),changes);
  }
});

test("Stripe continuation requires a donation, valid metadata and an allowed secret",()=>{
  const payment={result:"CREATED",kind:"DONATION",clientSecret:"secret",desc:{amount:25,currency:"cad",email:"t@example.com"}};
  assert.equal(canContinueDonation(payment),true);
  for(const change of [{clientSecret:null},{clientSecret:" "},{result:"FAILED"},{kind:"REGISTRATION"},{desc:{}},{desc:{...payment.desc,amount:"25"}}]) {
    assert.equal(canContinueDonation({...payment,...change}),false);
  }
});

test("donation resume reads a plain-text secret with cookies and no new checkout",async()=>{
  const secret="pi_existing123_secret_example123";
  const {config,result}=await capture(donation.resumeDonationPayment,{data:secret});
  assert.equal(config.url,"/payment/resume-payment");
  assert.equal(config.method,"post");
  assert.equal(config.responseType,"text");
  assert.equal(config.withCredentials,true);
  assert.equal(payloadOf(config),undefined);
  assert.equal(result,secret);
  for(const status of [200,404]) assert.equal(config.validateStatus(status),true);
  for(const status of [204,401,403,500,502]) assert.equal(config.validateStatus(status),false);
});

test("donation resume handles missing payment and rejects unusable bodies",async()=>{
  for(const response of [{status:404,data:""},{status:200,data:null},{status:200,data:""}]) {
    assert.equal((await capture(donation.resumeDonationPayment,response)).result,null);
  }
  for(const data of ["<html>error</html>","null"," ",{}, {clientSecret:"pi_x_secret_y"},'"pi_x_secret_y"',"not-a-secret"]) {
    await assert.rejects(capture(donation.resumeDonationPayment,{data}),/Invalid payment resume response/);
  }
});

test("resume eligibility does not require a secret and does not invent another activity's schema",()=>{
  const payment={result:"CONFIRM_EXISTING",kind:"DONATION",clientSecret:null,desc:{amount:25,currency:"cad",email:"old@example.com"}};
  assert.equal(canResumeDonation(payment),true);
  assert.equal(canContinueDonation(payment),false);
  assert.equal(canResumeDonation({...payment,kind:"REGISTRATION"}),false);
  assert.equal(canResumeDonation({...payment,desc:{}}),false);
});

test("explicit duplicate action response is ignored; unrelated malformed responses fail",async()=>{
  const data={message:"This request is deemed as a duplicate action and should be ignored."};
  assert.equal((await capture(()=>donation.checkoutDonation({}),{data})).result,null);
  await assert.rejects(capture(()=>donation.checkoutDonation({}),{data:{message:"unexpected"}}),/Invalid donation response/);
});

test("resume and cancellation propagate provider and authentication failures",async()=>{
  const original=api.defaults.adapter;
  try {
    for(const status of [401,403,502]) {
      api.defaults.adapter=async config=>{throw new AxiosError("test","ERR_BAD_RESPONSE",config,undefined,{status,data:{message:"unavailable"},headers:{},statusText:"test",config});};
      for(const invoke of [donation.resumeDonationPayment,donation.cancelDonationPayment]) {
        await assert.rejects(invoke(),error=>error.response.status===status);
      }
    }
  } finally {api.defaults.adapter=original;}
});
