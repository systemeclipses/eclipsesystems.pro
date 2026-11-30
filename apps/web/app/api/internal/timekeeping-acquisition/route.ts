import {isPermanentlyExcludedContact} from '@/lib/contact-exclusions';
import {createHmac,timingSafeEqual} from 'node:crypto';
import {NextResponse} from 'next/server';
import {z} from 'zod';
export const runtime='nodejs';
const schema=z.object({idempotencyKey:z.string().regex(/^acquisition-confirmation-[a-f0-9-]{36}$/),sentAt:z.number().int().positive(),message:z.object({from:z.string().max(254),to:z.array(z.string().email().max(254)).length(1),subject:z.string().min(1).max(200),text:z.string().min(1).max(8000)})});
/** Trusted transactional relay, not a public campaign sender. ClockEclipse validates
 * the queued record and fresh authoritative exclusions before calling this route. */
export async function POST(request:Request){
 const secret=process.env.INTERNAL_SIGNUP_ALERT_SECRET,key=process.env.RESEND_API_KEY;
 if(!secret||!key)return NextResponse.json({error:'Delivery unavailable'},{status:503});
 const reader=request.body?.getReader();if(!reader)return NextResponse.json({error:'Invalid request'},{status:400});let size=0;const chunks:Uint8Array[]=[];for(;;){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>16000){await reader.cancel();return NextResponse.json({error:'Invalid request'},{status:413});}chunks.push(value);}const raw=Buffer.concat(chunks).toString('utf8');
 const received=request.headers.get('x-eclipse-signature')??'',expected=createHmac('sha256',secret).update(raw).digest('hex');if(!/^[a-f0-9]{64}$/.test(received)||!timingSafeEqual(Buffer.from(received),Buffer.from(expected)))return NextResponse.json({error:'Unauthorized'},{status:401});
 let body;try{body=schema.parse(JSON.parse(raw));}catch{return NextResponse.json({error:'Invalid request'},{status:400});}
 if(body.message.to.some(address=>isPermanentlyExcludedContact(address)))return NextResponse.json({error:'Recipient permanently excluded'},{status:409});
 if(Math.abs(Date.now()-body.sentAt)>30000||body.message.from!=='Eclipse Timekeeping <info@eclipsesystems.pro>')return NextResponse.json({error:'Request needs review'},{status:409});
 try{const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','Idempotency-Key':body.idempotencyKey},body:JSON.stringify(body.message),signal:AbortSignal.timeout(6000),redirect:'error'});return response.ok?NextResponse.json({ok:true}):NextResponse.json({error:'Delivery unavailable'},{status:502});}catch{return NextResponse.json({error:'Delivery unavailable'},{status:502});}
}
