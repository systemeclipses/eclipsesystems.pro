import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import {POST} from '../apps/web/app/api/internal/timekeeping-acquisition/route';
const originalFetch=globalThis.fetch,secret='synthetic-shared-secret-not-a-real-credential';
process.env.INTERNAL_SIGNUP_ALERT_SECRET=secret;process.env.RESEND_API_KEY='synthetic-not-a-key';let calls=0;
globalThis.fetch=async(_input,init)=>{calls++;const headers=new Headers(init?.headers);assert.equal(headers.get('idempotency-key'),'acquisition-confirmation-11111111-1111-4111-8111-111111111111');return new Response('{}',{status:200});};
const base={idempotencyKey:'acquisition-confirmation-11111111-1111-4111-8111-111111111111',sentAt:Date.now(),message:{from:'Eclipse Timekeeping <info@eclipsesystems.pro>',to:['synthetic@example.test'],subject:'Synthetic fixture',text:'Synthetic fixture, no real send'}};
async function call(value:typeof base,signed=true){const body=JSON.stringify(value);return POST(new Request('https://www.eclipsesystems.pro/api/internal/timekeeping-acquisition',{method:'POST',headers:{'Content-Type':'application/json',...(signed?{'x-eclipse-signature':createHmac('sha256',secret).update(body).digest('hex')}:{})},body}));}
async function main(){try{assert.equal((await call(base,false)).status,401);assert.equal((await call(base)).status,200);assert.equal(calls,1);assert.equal((await call({...base,sentAt:Date.now()-31000})).status,409);for(const email of ['never-send-fixture@galactic-inc.com','Blocked <never-send-fixture@sub.galactic-inc.com>']){const response=await call({...base,message:{...base.message,to:[email]}});assert.ok([400,409].includes(response.status));}assert.equal((await call({...base,message:{...base.message,from:'Other <other@example.test>'}})).status,409);assert.equal(calls,1);console.log('Signed relay, freshness, fixed sender, idempotency key and permanent contact prohibition passed. Provider calls were mocked; no messages sent.');}finally{globalThis.fetch=originalFetch;}

}
void main().catch(error=>{console.error(error);process.exitCode=1;});
