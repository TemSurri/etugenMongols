import test from "node:test";
import assert from "node:assert/strict";
import { isAuthUser } from "../src/sections/auth/contracts/authGuards.ts";
import { isInitiative as isApiEvent, requireInitiatives } from "../src/sections/initiatives/contracts.ts";
import { isPaymentIntentResult, isResumePaymentResponse } from "../src/sections/payments/contracts/paymentGuards.ts";
import { paymentFromCheckout, paymentFromResume } from "../src/sections/payments/paymentMapping.ts";

import { initiativeForm, initiativeChanges, createInitiativeBody } from "../src/sections/admin/model/initiativeEditor.ts";
import { formatDates, formatSession } from "../src/sections/initiatives/format.ts";
import { isValidPassword } from "../src/sections/account/utils/isValidPassword.ts";
import { isActivityHistoryResponse } from "../src/sections/account/contracts/accountGuards.ts";
import { getRecentGalleries } from "../src/sections/gallery/model/recentGalleries.ts";

export const event = {
  id: "event-1", slug: "naadam", titleEn: "Naadam", titleMn: "Наадам",
  descriptionEn: "Community", descriptionMn: "Хамт олон", type: "EVENT", dates: ["2026-07-01"], startTime: "12:00:00", endTime: "14:00:00", availableSpots: null, location: "Calgary", published: true, registerable: true,
  registrationCost: 2500, coverImage: null, coverImageAltEn: null, coverImageAltMn: null,
  contactEmail: null, contactPhone: null, createdAt: "2026-01-01T00:00:00Z",
};
const payment = { jobId: "job-1", result: "CREATED", clientSecret: "secret", amount: 5000, currency: "cad", email: "payer@example.com" };

test("auth guard retains nullable verification timestamp and rejects incomplete/HTML responses", () => {
  const user={id:1,email:"a@example.com",firstName:"A",lastName:"B",role:"USER",verified:false,verifiedAt:null,createdAt:"2026-01-01"};
  assert.equal(isAuthUser(user),true);
  assert.equal(isAuthUser({...user,id:"1"}),false);
  assert.equal(isAuthUser("<!doctype html>"),false);
  assert.equal(isAuthUser(null),false);
});

test("event boundary accepts nullable optional fields and checks each array item", () => {
  assert.equal(isApiEvent(event),true);
  assert.equal(isApiEvent({...event,registrationCost:0}),true);
  assert.deepEqual(requireInitiatives([]),[]);
  assert.throws(()=>requireInitiatives([event,{}]));
  assert.throws(()=>requireInitiatives("<html/>"));
  assert.equal(isApiEvent({...event,published:"true"}),false);
});

test("checkout mapping preserves amount units, secret, action and result", () => {
  for(const result of ["CREATED","EXISTING_DUPLICATE","CONFIRM_EXISTING"]){
    const input={...payment,result,clientSecret:result==="CONFIRM_EXISTING"?null:"secret"};
    assert.equal(isPaymentIntentResult(input),true);
    assert.deepEqual(paymentFromCheckout(input,"DONATION"),{...input,action:"DONATION",actionPayload:null});
  }
  assert.equal(isPaymentIntentResult({...payment,amount:"5000"}),false);
  assert.equal(isPaymentIntentResult({...payment,result:"unknown"}),false);
});

test("resume mapping preserves snake-case secret and the provider's actual payment action", () => {
  const input={jobId:payment.jobId,client_secret:"resumed",action:"EVENT_REGISTRATION",amount:5000,currency:"cad",email:payment.email,actionPayload:{eventId:"event-1",attendeeCount:2}};
  assert.equal(isResumePaymentResponse(input),true);
  assert.deepEqual(paymentFromResume(input,"EXISTING_DUPLICATE"),{...payment,result:"EXISTING_DUPLICATE",clientSecret:"resumed",action:input.action,actionPayload:input.actionPayload});
  assert.equal(isResumePaymentResponse({...input,client_secret:null}),true);
  assert.equal(isResumePaymentResponse({...input,actionPayload:[]}),false);
  assert.equal(isResumePaymentResponse({...input,actionPayload:null}),false);
});

test("initiative editor preserves drafts, typed batches and local schedules",()=>{
  const draft={...event,titleEn:null,titleMn:null,descriptionEn:null,descriptionMn:null,startTime:null,endTime:null,dates:[],location:null,published:false};
  assert.equal(isApiEvent(draft),true);
  assert.deepEqual(initiativeChanges(event,initiativeForm(event)),[]);
  const form={...initiativeForm(event),startTime:"12:00",titleEn:" New ",dates:["2026-07-02","2026-07-01"],registerable:false,spots:"0",coverImage:""};
  assert.deepEqual(initiativeChanges({...event,coverImage:"old.jpg"},form),[
    {category:"TITLE_EN",stringVal:"New"},{category:"COVER_IMAGE",stringVal:""},{category:"DATES",datesVal:["2026-07-01","2026-07-02"]},{category:"REGISTERABLE",booleanVal:false},{category:"AVAILABLE_SPOTS",integerVal:0}
  ]);
  const body=createInitiativeBody(form);
  assert.equal(body.registrationCost,2500);assert.equal(body.startsAt,"12:00");assert.deepEqual(body.dateList,["2026-07-01","2026-07-02"]);
  assert.match(formatDates(["2026-07-01"],"en"),/Jul 1, 2026/);
  assert.match(formatSession("12:00:00","14:00:00","en"),/12:00/);
});

test("account password policy remains distinct from reset policy", () => {
  assert.equal(isValidPassword("ABCDEFG!"),true); // Lowercase was never required here.
  assert.equal(isValidPassword("Abcdefg1"),true);
  assert.equal(isValidPassword("abcdefg1"),false);
  assert.equal(isValidPassword("Abcdefgh"),false);
  assert.equal(isValidPassword("Abcd1!"),false);
});
test("activity history guards accept future enums and reject incomplete cursors", () => {
  const page={activities:[],nextCursorTime:null,nextCursorId:null};
  assert.equal(isActivityHistoryResponse(page),true);
  assert.equal(isActivityHistoryResponse({...page,activities:[{}]}),false);
  assert.equal(isActivityHistoryResponse({...page,nextCursorId:"id"}),false);
  assert.equal(isActivityHistoryResponse({...page,nextCursorTime:"2026-10-12T19:24:56.596090Z"}),false);
  assert.equal(isActivityHistoryResponse({...page,activities:[{id:"id",type:"FUTURE",status:"FUTURE",description:"Server text",createdAt:"2026-10-12T19:24:56.596090Z"}]}),true);
});
test("recent gallery selection uses catalog order and caps at four", () => {
  const gallery = {
    sections: {
      general: {
        title: { en: "", mn: "" },
        description: { en: "", mn: "" },
        images: [],
      },
    },
  };
  const makeGallery = (id, status = "past", hasGallery = true) => ({
    id,
    status,
    title: { en: id, mn: id },
    description: { en: "", mn: "" },
    date: id,
    coverImage: {
      highRes: `${id}.webp`,
      lowRes: `${id}-low.webp`,
      alt: { en: id, mn: id },
    },
    ...(hasGallery ? { gallery } : {}),
  });
  const source = [
    makeGallery("newest"),
    makeGallery("upcoming", "upcoming"),
    makeGallery("no-album", "past", false),
    makeGallery("second"),
    makeGallery("third"),
    makeGallery("fourth"),
    makeGallery("fifth"),
  ];
  assert.deepEqual(
    getRecentGalleries(source).map(({ id }) => id),
    ["newest", "second", "third", "fourth"],
  );
  assert.deepEqual(
    getRecentGalleries(source.slice(0, 4)).map(({ id }) => id),
    ["newest", "second"],
  );
});
