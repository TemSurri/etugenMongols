import { formatPaymentAmount } from "../src/sections/payments/formatPaymentAmount.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { requireUserRegistrationResult, registrationPaymentSummary, canResumeRegistration } from "../src/sections/registrations/userRegistrationContracts.ts";
const request = { initiativeId: 'initiative-1', payeeFName: 'A', payeeLName: 'B', payeeEmail: 'a@example.com', registrants: [{ firstName: 'C', lastName: 'D', email: null }] };
const payment = { result: 'CREATED', clientSecret: 'pi_test_secret_test', kind: 'REGISTRATION', desc: { request } };
test('free registration completes without payment and errors remain distinct', () => {
  for (const result of ['REGISTERED', 'INVALID_REGISTRANTS', 'INSUFFICIENT_SPOTS', 'NOT_REGISTERABLE', 'INVALID_COST']) {
    assert.deepEqual(requireUserRegistrationResult({result, payment: null}), {result, payment: null});
  }
  assert.throws(() => requireUserRegistrationResult({result: 'REGISTERED', payment}));
});
test('paid registration requires a created registration payment with a secret', () => {
  assert.equal(requireUserRegistrationResult({result: 'PAYMENT_REQUIRED', payment}).payment.clientSecret, payment.clientSecret);
  for (const patch of [{clientSecret: null}, {kind:'DONATION'}, {result:'FAILED'}]) assert.throws(() => requireUserRegistrationResult({result:'PAYMENT_REQUIRED',payment:{...payment,...patch}}));
});
test('registration summary reads context cents and nested payer/attendee fields without currency or full registrants', () => {
  const existing = {...payment, result:'CONFIRM_EXISTING',clientSecret:null, desc:{amount:7500,initiativeName:'Naadam',request:{payeeEmail:'payer@example.com',registrants:[{}, {firstName:'A'}, {email:null}]}}};
  const parsed = requireUserRegistrationResult({result:'EXISTING_PAYMENT',payment:existing}).payment;
  assert.deepEqual(registrationPaymentSummary(parsed), {amount:7500,initiativeName:'Naadam',email:'payer@example.com',attendeeCount:3,payerName:'',registrants:[{firstName:null,lastName:null,email:null},{firstName:'A',lastName:null,email:null},{firstName:null,lastName:null,email:null}]});
  assert.equal(canResumeRegistration(parsed),true);
});
test('registration resume checks kind and supported statuses, independently of request or secret', () => {
  for (const result of ['CREATED','EXISTING_DUPLICATE','CONFIRM_EXISTING']) {
    assert.equal(canResumeRegistration({...payment,result,clientSecret:null,desc:{}}),true);
  }
  for (const result of ['FAILED','UNKNOWN','SUCCEEDED']) assert.equal(canResumeRegistration({...payment,result}),false);
  assert.equal(canResumeRegistration({...payment,kind:'DONATION'}),false);
});
test('missing or malformed context is displayed as unavailable, without fabricating totals or blocking resume', () => {
  for (const desc of [{}, {amount:'7500',request:null}, {amount:-1,request:{registrants:'invalid'}}, {amount:NaN}, {amount:1.5}]) {
    const result = registrationPaymentSummary({...payment,desc});
    assert.equal(result.amount,null);
    assert.equal(result.attendeeCount,null);
    assert.equal(canResumeRegistration({...payment,desc}),true);
  }
  assert.equal(registrationPaymentSummary({...payment,desc:{amount:0,request:{registrants:[]}}}).amount,0);
  assert.equal(registrationPaymentSummary({...payment,kind:'DONATION'}),null);
});
test('only the documented duplicate action response is accepted; unknown results fail closed', () => {
  assert.equal(requireUserRegistrationResult({message:'This request is deemed as a duplicate action and should be ignored.'}), null);
  for(const value of [null, '<html>', {}, {result:'NEW_RESULT',payment:null}, {message:'Something went wrong'}]) assert.throws(() => requireUserRegistrationResult(value));
});

test('registration sends only DTO fields to the mapped endpoint with session cookies and fresh CSRF', async () => {
  const { api } = await import('../src/api/client.ts');
  const { registerUser } = await import('../src/sections/registrations/userRegistrationApi.ts');
  const original = api.defaults.adapter;
  const token = api.defaults.headers.common['X-XSRF-TOKEN'];
  const calls = [];
  api.defaults.adapter = async config => {
    calls.push(config);
    return { data: config.url === '/csrf' ? {token:'new-token'} : {result:'REGISTERED',payment:null}, status:200, statusText:'OK', headers:{}, config };
  };
  try {
    assert.equal((await registerUser(request)).result, 'REGISTERED');
    assert.deepEqual(calls.map(c => [c.method,c.url]), [['get','/csrf'],['post','/register']]);
    assert.equal(calls[1].withCredentials,true);
    assert.equal(calls[1].headers.get('X-XSRF-TOKEN'),'new-token');
    assert.deepEqual(JSON.parse(calls[1].data),request);
    assert.equal('amount' in JSON.parse(calls[1].data),false);
    assert.equal('payeeId' in JSON.parse(calls[1].data),false);
  } finally { api.defaults.adapter=original; if(token === undefined) delete api.defaults.headers.common['X-XSRF-TOKEN']; else api.defaults.headers.common['X-XSRF-TOKEN']=token; }
});

test('registration cents are converted exactly once for the modal', () => {
  const summary = registrationPaymentSummary({...payment,desc:{amount:7500}});
  assert.equal(formatPaymentAmount(summary.amount,'CAD'),'$75.00');
});

test('payment review preserves registrant order, optional emails and partial entries without affecting resume', () => {
  const pending = {...payment, result:'EXISTING_DUPLICATE', desc:{request:{...request,registrants:[{firstName:' Ari ',lastName:'Bold',email:'ari@example.com'},{firstName:'Tem',lastName:'Bat',email:null},null]}}};
  assert.deepEqual(registrationPaymentSummary(pending).registrants,[{firstName:'Ari',lastName:'Bold',email:'ari@example.com'},{firstName:'Tem',lastName:'Bat',email:null},{firstName:null,lastName:null,email:null}]);
  assert.equal(canResumeRegistration(pending),true);
});
