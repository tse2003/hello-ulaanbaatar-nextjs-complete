import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes,scryptSync} from 'node:crypto';
import {authConfigured,sameOrigin,validateCredentials} from '../lib/auth';
test('same-origin guard accepts the browser host, rejects foreign or missing origin',()=>{
 const url='http://localhost:3000/api/admin/session/';
 const headers={host:'127.0.0.1:3000',origin:'http://127.0.0.1:3000'};
 assert.equal(sameOrigin(new Request(url,{headers})),true);
 assert.equal(sameOrigin(new Request(url,{headers:{...headers,origin:'http://external.example.com'}})),false);
 assert.equal(sameOrigin(new Request(url,{headers:{host:'127.0.0.1:3000'}})),false);
});
test('configured credential hash accepts only the correct admin credentials',async()=>{
 const keys=['MONGODB_URI','ADMIN_USERNAME','ADMIN_PASSWORD_HASH'] as const;
 const old=keys.map(k=>process.env[k]);
 try{
  process.env.MONGODB_URI='mongodb://127.0.0.1:27017';
  process.env.ADMIN_USERNAME='test-admin';
  const salt=randomBytes(16),password=randomBytes(24).toString('hex');
  process.env.ADMIN_PASSWORD_HASH='scrypt:'+salt.toString('hex')+':'+scryptSync(password,salt,64,{N:65536,r:8,p:2,maxmem:96*1024*1024}).toString('hex');
  assert.equal(authConfigured(),true);
  assert.equal(await validateCredentials('test-admin',password),true);
  assert.equal(await validateCredentials('not-admin',password),false);
  assert.equal(await validateCredentials('test-admin','not-the-password'),false);
 }finally{keys.forEach((k,i)=>{if(old[i]===undefined)delete process.env[k];else process.env[k]=old[i];});}
});
