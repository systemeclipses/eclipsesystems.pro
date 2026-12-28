import {afterEach,describe,expect,it,vi} from 'vitest';
import {POST} from '../app/api/schedule-demo/route';
const message={name:'Test Person',email:'test@example.com',businessName:'Example',employeeCount:10,needs:'Walkthrough please',source:'eclipse-timekeeping/contact'};
const request=(input: Record<string, unknown>=message)=>new Request('https://www.eclipsesystems.pro/api/schedule-demo',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(input)});
afterEach(()=>{vi.unstubAllEnvs();vi.unstubAllGlobals();});
describe('demo inquiry delivery',()=>{
 it.each(['search','instagram','linkedin','facebook','introduction','email','other'])('includes an allowed self-reported source without adding the buyer as a recipient: %s',async discoverySource=>{
  vi.stubEnv('RESEND_API_KEY','synthetic-key');vi.stubEnv('DEMO_REQUEST_WEBHOOK_URL','');
  const send=vi.fn<typeof fetch>(async()=>new Response('{}',{status:200}));vi.stubGlobal('fetch',send);
  expect((await POST(request({...message,discoverySource}))).status).toBe(200);
  const payload=JSON.parse(String(send.mock.calls[0]?.[1]?.body));
  expect(payload.text).toContain('How they found Eclipse (self-reported):');
  expect(payload.to).not.toContain(message.email);
 });
 it.each([undefined,null,''])('keeps discovery source optional for existing callers: %s',async discoverySource=>{
  vi.stubEnv('RESEND_API_KEY','synthetic-key');vi.stubEnv('DEMO_REQUEST_WEBHOOK_URL','');
  const send=vi.fn<typeof fetch>(async()=>new Response('{}',{status:200}));vi.stubGlobal('fetch',send);
  expect((await POST(request({...message,discoverySource}))).status).toBe(200);
  expect(JSON.parse(String(send.mock.calls[0]?.[1]?.body)).text).not.toContain('How they found Eclipse');
 });
 it.each(['someone@example.test','unknown-source',42,{}])('rejects arbitrary source content before delivery: %s',async discoverySource=>{
  const send=vi.fn<typeof fetch>();vi.stubGlobal('fetch',send);
  expect((await POST(request({...message,discoverySource}))).status).toBe(400);
  expect(send).not.toHaveBeenCalled();
 });
 it.each([undefined, null, '', '   '])('accepts a Systems project inquiry without headcount: %s', async employeeCount=>{
  vi.stubEnv('RESEND_API_KEY','synthetic-key');vi.stubEnv('DEMO_REQUEST_WEBHOOK_URL','');
  const send=vi.fn<typeof fetch>(async()=>new Response('{}',{status:200}));vi.stubGlobal('fetch',send);
  expect((await POST(request({...message,source:'eclipsesystems.pro/contact',employeeCount}))).status).toBe(200);
  expect(JSON.parse(String(send.mock.calls[0]?.[1]?.body)).text).toContain('Employee count: Not provided');
 });
 it('still requires headcount for the existing ClockEclipse contract',async()=>{
  const send=vi.fn<typeof fetch>();vi.stubGlobal('fetch',send);
  expect((await POST(request({...message,employeeCount:''}))).status).toBe(400);expect(send).not.toHaveBeenCalled();
 });
 it.each([0,-1,1.5,100001,'unknown'])('rejects invalid supplied Systems headcount: %s',async employeeCount=>{
  const send=vi.fn<typeof fetch>();vi.stubGlobal('fetch',send);
  expect((await POST(request({...message,source:'eclipsesystems.pro/contact',employeeCount}))).status).toBe(400);expect(send).not.toHaveBeenCalled();
 });
 it('does not let omitted headcount bypass a company exclusion',async()=>{
  const send=vi.fn<typeof fetch>();vi.stubGlobal('fetch',send);
  expect((await POST(request({...message,source:'eclipsesystems.pro/contact',employeeCount:'',email:'personal@example.test',businessName:'Galactic Inc'}))).status).toBe(409);expect(send).not.toHaveBeenCalled();
 });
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
