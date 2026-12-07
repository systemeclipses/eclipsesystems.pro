import {afterEach,describe,expect,it,vi} from 'vitest';
import {POST} from '../app/api/schedule-demo/route';
const message={name:'Test Person',email:'test@example.com',businessName:'Example',employeeCount:10,needs:'Walkthrough please',source:'eclipse-timekeeping/contact'};
const request=(input=message)=>new Request('https://www.eclipsesystems.pro/api/schedule-demo',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(input)});
afterEach(()=>{vi.unstubAllEnvs();vi.unstubAllGlobals();});
describe('demo inquiry delivery',()=>{
 it('does not report success when no delivery service is configured',async()=>{vi.stubEnv('RESEND_API_KEY','');vi.stubEnv('DEMO_REQUEST_WEBHOOK_URL','');expect((await POST(request())).status).toBe(503);});
 it('keeps timekeeping notifications distinct and sends to configured company recipients',async()=>{vi.stubEnv('RESEND_API_KEY','synthetic-key');vi.stubEnv('DEMO_REQUEST_WEBHOOK_URL','');const send=vi.fn<typeof fetch>(async()=>new Response('{}',{status:200}));vi.stubGlobal('fetch',send);expect((await POST(request())).status).toBe(200);const payload=JSON.parse(String(send.mock.calls[0]?.[1]?.body));expect(payload.subject).toContain('Eclipse Timekeeping');expect(payload.text).toContain('clockeclipse.com');expect(payload.reply_to).toBe('test@example.com');expect(payload.to).not.toContain('test@example.com');});

 it.each([
  {email:'someone@galactic-inc.com',businessName:'Example'},
  {email:'staff@payroll.galactic-inc.com',businessName:'Example'},
  {email:'personal@example.test',businessName:'Galactic, Inc.'},
  {email:'personal@example.test',businessName:'Galactic Inc Birmingham Alabama'},
  {email:'personal@example.test',businessName:'Galactic Inc in Birmingham'},
 ])('does not deliver or forward a permanently excluded inquiry: $businessName',async excluded=>{
  vi.stubEnv('RESEND_API_KEY','synthetic-key');vi.stubEnv('DEMO_REQUEST_WEBHOOK_URL','https://webhook.example.test/inquiries');
  const send=vi.fn<typeof fetch>(async()=>new Response('{}',{status:200}));vi.stubGlobal('fetch',send);
  expect((await POST(request({...message,...excluded}))).status).toBe(409);expect(send).not.toHaveBeenCalled();
 });
 it('does not block an unrelated company sharing only the Galactic word',async()=>{
  vi.stubEnv('RESEND_API_KEY','synthetic-key');vi.stubEnv('DEMO_REQUEST_WEBHOOK_URL','');const send=vi.fn<typeof fetch>(async()=>new Response('{}',{status:200}));vi.stubGlobal('fetch',send);
  expect((await POST(request({...message,businessName:'Galactic Games Studio'}))).status).toBe(200);expect(send).toHaveBeenCalledTimes(1);
 });
});
