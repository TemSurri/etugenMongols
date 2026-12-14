import test from 'node:test';
import assert from 'node:assert/strict';
import {api} from '../src/api/client.ts';
import {listContacts,submitContact,getContact,deleteContact,contactTypes,fields} from '../src/sections/contact/api.ts';
test('contact endpoints preserve paired cursors and type-specific payloads',async()=>{
 const calls=[];const original=api.defaults.adapter;
 api.defaults.adapter=async config=>{calls.push(config);return {data:{list:[],cursorId:null,cursorCreatedAt:null},status:200,statusText:'OK',headers:{},config};};
 try {
 await listContacts('GENERAL');assert.deepEqual(calls.at(-1).params,{type:'GENERAL'});
 await listContacts('PRIVACY',{list:[],cursorId:'id',cursorCreatedAt:'2026-12-11T00:00:00Z'});assert.deepEqual(calls.at(-1).params,{type:'PRIVACY',cursorId:'id',cursorCreatedAt:'2026-12-11T00:00:00Z'});
 for(const type of contactTypes){const payload=Object.fromEntries(fields[type].map(k=>[k,'value']));await submitContact({type,fName:'A',lName:'B',email:'a@example.com',phone:'123',payload});assert.deepEqual(JSON.parse(calls.at(-1).data).payload,payload);assert.equal(calls.at(-1).method,'post');}
 await getContact('abc');assert.equal(calls.at(-1).url,'/contact/abc');assert.equal(calls.at(-1).method,'get');
 await deleteContact('abc');assert.equal(calls.at(-1).method,'delete');
 }finally{api.defaults.adapter=original;}
});
import {parseContactPayload} from '../src/sections/contact/api.ts';
test('contact details parse string and object payloads safely',()=>{
 const payload={topic:'wad',statement:'adada'};
 assert.deepEqual(parseContactPayload(JSON.stringify(payload)),payload);
 assert.deepEqual(parseContactPayload(payload),payload);
 for(const invalid of ['{bad','null','[]','42',null,undefined,[]]) assert.equal(parseContactPayload(invalid),null);
 assert.equal(parseContactPayload('{"description":"Privacy request"}').description,'Privacy request');
 assert.equal(parseContactPayload('{"organizationName":"Org","interest":"Support","proposal":"Details"}').proposal,'Details');
});
