/** Local production smoke: delayed JavaScript, fresh time zones and local-only demo clocks. */
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {spawn,execFileSync} from 'node:child_process';
import {createServer} from 'node:net';
import {writeFile,mkdir,access} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url)),app=path.join(root,'apps/web');
const require=createRequire(path.join(app,'package.json')),{chromium}=require('@playwright/test');
let origin=process.env.ECLIPSE_SYSTEMS_SMOKE_ORIGIN,server,stopped,serverExited=false,log='',browser;
const evidence=process.env.ECLIPSE_SYSTEMS_SMOKE_OUT??path.join(root,'.lighthouseci/demo-hydration.json'),rows=[];
let executablePath=process.env.ECLIPSE_SMOKE_CHROME;
if(!executablePath){
 if(process.platform==='darwin')executablePath='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
 else for(const name of ['google-chrome','google-chrome-stable','chromium','chromium-browser']){try{executablePath=execFileSync('which',[name],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();if(executablePath)break;}catch{}}
}
assert.ok(executablePath,'Install Chromium or set ECLIPSE_SMOKE_CHROME to its executable.');await access(executablePath);
try{
 if(!origin){
  const probe=createServer();await new Promise((resolve,reject)=>{probe.once('error',reject);probe.listen(0,'127.0.0.1',resolve);});const port=probe.address().port;await new Promise(resolve=>probe.close(resolve));origin='http://127.0.0.1:'+port;
  server=spawn(process.execPath,[require.resolve('next/dist/bin/next'),'start','--hostname','127.0.0.1','--port',String(port)],{cwd:app,env:{...process.env,NEXT_TELEMETRY_DISABLED:'1'},stdio:['ignore','pipe','pipe']});server.stdout.on('data',d=>log=(log+d).slice(-100000));server.stderr.on('data',d=>log=(log+d).slice(-100000));stopped=new Promise(resolve=>server.once('exit',()=>{serverExited=true;resolve();}));
 }
 const target=new URL(origin);assert.ok(target.protocol==='http:'&&['localhost','127.0.0.1'].includes(target.hostname)&&target.pathname==='/'&&!target.search&&!target.hash&&!target.username&&!target.password,'Use only an isolated local preview.');origin=target.origin;
 let ready=false;for(let i=0;i<80;i++){if(serverExited)throw Error('The local production preview exited.');try{const response=await fetch(origin+'/operations-hub',{signal:AbortSignal.timeout(10000)});await response.arrayBuffer();if(response.ok){ready=true;break;}}catch{}await new Promise(resolve=>setTimeout(resolve,250));}assert.ok(ready,'Local demo did not become ready.');
 browser=await chromium.launch({headless:true,executablePath});
 const nojs=await browser.newContext({javaScriptEnabled:false});await nojs.route('**/*',r=>new URL(r.request().url()).origin===origin&&['GET','HEAD'].includes(r.request().method())?r.continue():r.abort());const initial=await nojs.newPage();const initialResponse=await initial.goto(origin+'/operations-hub');assert.equal(initialResponse.status(),200);assert.ok(await initial.getByRole('heading',{name:'Eclipse command snapshot.',exact:true}).isVisible());assert.ok(await initial.getByRole('region',{name:'Sample employee time clock',exact:true}).getByText('--:--:--',{exact:true}).isVisible());await nojs.close();
 for(const timezoneId of ['UTC','America/Chicago','America/Los_Angeles','America/New_York'])for(const width of [390,1440]){
  const context=await browser.newContext({viewport:{width,height:950},timezoneId,serviceWorkers:'block'});const page=await context.newPage(),errors=[],hydrationWarnings=[];let blockedWrites=0;
  page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error'&&/hydration|did not match|server.rendered|server HTML/i.test(message.text()))hydrationWarnings.push(message.text().slice(0,600));});
  await context.route('**/*',async route=>{const req=route.request();if(new URL(req.url()).origin!==origin)return route.abort();if(!['GET','HEAD'].includes(req.method())){blockedWrites++;return route.abort();}if(req.resourceType()==='script')await new Promise(resolve=>setTimeout(resolve,1100));return route.continue();});
  const response=await page.goto(origin+'/operations-hub',{waitUntil:'networkidle',timeout:60000});assert.equal(response.status(),200);assert.equal(new URL(page.url()).origin,origin);
  const clock=page.getByRole('region',{name:'Sample employee time clock',exact:true});await clock.getByRole('button',{name:'Clock In',exact:true}).waitFor();await page.waitForFunction(()=>{const el=document.querySelector('[aria-label="Sample employee time clock"]');return el&&/\d{1,2}:\d{2}:\d{2}/.test(el.textContent);});
  await clock.getByRole('button',{name:'Clock In',exact:true}).click();await clock.getByRole('button',{name:'Clock Out',exact:true}).waitFor();await clock.getByRole('button',{name:'Clock Out',exact:true}).click();await clock.getByRole('button',{name:'Clock In',exact:true}).waitFor();
  await page.waitForTimeout(1100);assert.deepEqual(errors,[],timezoneId+' '+width+' browser errors');assert.deepEqual(hydrationWarnings,[],timezoneId+' '+width+' hydration warnings');assert.equal(blockedWrites,0,'Demo clock actions must stay local.');rows.push({timezoneId,width,status:200,hydrationErrors:0,clockCycle:true,recordWrites:0});console.log(JSON.stringify(rows.at(-1)));await context.close();
 }
 await mkdir(path.dirname(evidence),{recursive:true});await writeFile(evidence,JSON.stringify({passed:true,scope:'Local server-rendered demo, eight delayed-JavaScript time-zone/viewport views, no-JavaScript shell, local clock cycles. No external requests, notifications or record writes.',views:rows.length,noJavaScriptShell:true,rows},null,2));
}finally{
 await browser?.close();if(server&&!serverExited){server.kill('SIGTERM');await Promise.race([stopped,new Promise(resolve=>setTimeout(resolve,5000))]);if(!serverExited){server.kill('SIGKILL');await stopped;}}
 if(server){await mkdir(path.dirname(evidence),{recursive:true});await writeFile(path.join(path.dirname(evidence),'demo-server.log'),log);}
}
