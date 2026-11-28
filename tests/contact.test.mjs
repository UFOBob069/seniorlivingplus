import test from 'node:test';
import assert from 'node:assert/strict';
import { handleContact } from '../lib/contact.ts';
const valid = { name:'Pat Smith', community:'Example Community', email:'pat@example.com', message:'We would like help with staff scheduling.', website:'' };
let id = 0;
const request = (body, extra={}) => new Request('https://seniorlivingplus.com/api/contact', { method:'POST', headers:{'content-type':'application/json','origin':'https://seniorlivingplus.com','x-vercel-forwarded-for':String(++id),...extra}, body:JSON.stringify(body) });
test('delivers only to the business inbox with visitor reply-to', async()=>{
  let delivered;
  const response=await handleContact(request({...valid,to:'attacker@example.com',from:'attacker@example.com'}),async m=>{delivered=m;});
  assert.equal(response.status,200);
  assert.equal(delivered.to,'hello@seniorlivingplus.com');
  assert.equal(delivered.from.address,'hello@seniorlivingplus.com');
  assert.equal(delivered.replyTo.address,valid.email);
  assert.match(delivered.text,/staff scheduling/);
});
test('rejects malformed and injected inputs without delivering',async()=>{
  for(const body of [null,[],{}, {...valid,email:'bad'}, {...valid,name:'Pat\r\nBcc: attacker@example.com'}, {...valid,message:'x'.repeat(5001)}]) {
    assert.equal((await handleContact(request(body),async()=>{assert.fail('must not send');})).status,400);
  }
});
test('blocks cross-origin and oversized requests',async()=>{
  const noSend=async()=>{assert.fail('must not send');};
  assert.equal((await handleContact(request(valid,{origin:'https://other.example'}),noSend)).status,403);
  assert.equal((await handleContact(request({...valid,message:'x'.repeat(25000)}),noSend)).status,413);
});
test('spam trap discards submission',async()=>{
  assert.equal((await handleContact(request({...valid,website:'spam'}),async()=>{assert.fail('must not send');})).status,200);
});
test('delivery errors never report success or disclose provider details',async()=>{
  const response=await handleContact(request(valid),async()=>{throw new Error('secret provider credentials');});
  assert.equal(response.status,503);
  assert.doesNotMatch(await response.text(),/secret provider/);
});
test('limits repeated submissions from one address',async()=>{
  const headers={'x-vercel-forwarded-for':'rate-test'};
  for(let n=0;n<5;n++) assert.equal((await handleContact(request(valid,headers),async()=>{})).status,200);
  assert.equal((await handleContact(request(valid,headers),async()=>{assert.fail('must not send');})).status,429);
});
