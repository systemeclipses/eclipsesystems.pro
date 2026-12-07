/** A score is not usable when the browser trace failed to gather. */
const fs=require('node:fs');
const path=require('node:path');
const directory='.lighthouseci';
const files=fs.existsSync(directory)?fs.readdirSync(directory).filter(name=>/^lhr-.*\.json$/.test(name)):[];
if(files.length!==9)throw Error('Expected all nine Lighthouse runs.');
const urls=new Map();
for(const file of files){
 const report=JSON.parse(fs.readFileSync(path.join(directory,file),'utf8'));
 const url=new URL(report.requestedUrl);
 if(url.origin!=='http://127.0.0.1:3000')throw Error('Unexpected audit target.');
 const errors=Object.values(report.audits??{}).filter(audit=>audit.scoreDisplayMode==='error').map(audit=>audit.id);
 if(errors.length)throw Error('Incomplete Lighthouse diagnostics: '+errors.join(', '));
 for(const category of ['performance','accessibility','best-practices','seo'])if(!Number.isFinite(report.categories?.[category]?.score))throw Error('Missing audit category: '+category);
 urls.set(url.pathname,(urls.get(url.pathname)??0)+1);
}
for(const url of ['/','/features/custom-software','/contact'])if(urls.get(url)!==3)throw Error('Missing repeated public-page audit.');
if(urls.size!==3)throw Error('Unexpected number of audited pages.');
console.log('Verified nine complete Lighthouse reports across three public pages.');
