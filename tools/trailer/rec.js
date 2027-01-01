// Records the app clips for the trailer. Needs babymo-app/www served at http://localhost:8815/.
// node rec.js <lang> <clip...> → clips/<lang>-<clip>/ JPEG frames + list.txt (frame times) + taps.json (tap times).
// The page runs K× slower (timers, rAF, CSS animations, audio) while full-resolution screenshots are taken,
// and the frame times are divided by K again, which gives a smooth ~30 fps clip at 1170×2532.
const {chromium,devices}=require('playwright');const fs=require('fs');
const L=process.argv[2];const want=process.argv.slice(3);const B='http://localhost:8815/';const K=+(process.env.K||8);
const SLOW=`(()=>{const K=${K};const pn=performance.now.bind(performance);const t0=pn();performance.now=()=>t0+(pn()-t0)/K;
const DN=Date.now;const d0=DN();Date.now=()=>d0+(DN()-d0)/K;
const st=window.setTimeout,si=window.setInterval;window.setTimeout=(f,ms,...a)=>st(f,(ms||0)*K,...a);window.setInterval=(f,ms,...a)=>si(f,(ms||0)*K,...a);
const raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>raf(ts=>cb(t0+(ts-t0)/K));
const pl=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){try{this.playbackRate=1/K;this.defaultPlaybackRate=1/K}catch(e){}return pl.apply(this,arguments)};
if(window.speechSynthesis){const sp=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{try{u.rate=Math.max(.1,(u.rate||1)/K)}catch(e){}sp(u)}}
})()`;
const RIP=`(()=>{if(window.__rip)return;window.__rip=1;const s=document.createElement('style');s.textContent='.__r{position:fixed;z-index:2147483647;width:62px;height:62px;margin:-31px 0 0 -31px;border-radius:50%;background:rgba(255,255,255,.5);border:3px solid #fff;box-shadow:0 4px 16px rgba(0,0,0,.3);pointer-events:none;animation:__rp .7s ease-out forwards}@keyframes __rp{0%{transform:scale(.45);opacity:1}100%{transform:scale(1.5);opacity:0}}';document.head.appendChild(s)})()`;
let TAPS=[];
const wait=(p,ms)=>p.waitForTimeout(ms*K);
async function tapAt(p,x,y){await p.evaluate(([x,y,R])=>{eval(R);const d=document.createElement('div');d.className='__r';d.style.left=x+'px';d.style.top=y+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),720)},[x,y,RIP]);TAPS.push(Date.now());await wait(p,300);await p.mouse.click(x,y);}
async function tapEl(p,loc){await loc.waitFor({timeout:6000*K});const bb=await loc.boundingBox();await tapAt(p,bb.x+bb.width/2,bb.y+bb.height/2);}
const tapText=(p,re)=>tapEl(p,p.locator('button,a,[role=button]').filter({hasText:re}).last());
async function smooth(p,from,to,ms){const n=Math.round(ms/40);for(let i=1;i<=n;i++){const t=i/n,e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;await p.evaluate(y=>{const m=document.getElementById('scroller');if(m)m.scrollTop=y;else scrollTo(0,y)},from+(to-from)*e);await wait(p,40);}}
const id=L=='id';
const CLIPS={
 hub:{url:'index.html',run:async p=>{await wait(p,1400);await smooth(p,0,520,2400);await wait(p,1200);}},
 doa:{url:'babymo-doa-harian.html',run:async p=>{await wait(p,700);await tapText(p,id?/Mulai Doa Pagi/:/Start the Morning/);await wait(p,4600);}},
 wudhu:{url:'babymo-wudhu.html',run:async p=>{await wait(p,700);await tapText(p,id?/Belajar Wudhu/:/Learn/);await wait(p,2600);await tapEl(p,p.locator('#gNext'));await wait(p,2600);}},
 sholat:{url:'babymo-pray-with-mo.html',run:async p=>{await wait(p,700);await tapText(p,id?/Mulai Latihan Sholat/:/Start/);await wait(p,2600);await tapText(p,id?/Selanjutnya/:/Next/);await wait(p,2400);}},
 dream:{url:'babymo-dreamtime.html',run:async p=>{await wait(p,700);await tapText(p,id?/Mulai Tidur/:/Start/);await wait(p,2000);await tapEl(p,p.locator('.btool').nth(0));await wait(p,1300);await tapEl(p,p.locator('.btool').nth(1));await wait(p,2200);}},
 book:{url:'index.html',prep:async p=>{await p.evaluate(()=>BMBook.open(0));},run:async p=>{await wait(p,900);await tapText(p,id?/Baca bersama/:/Read together/);await wait(p,2600);await tapEl(p,p.locator('.bk-arrow').last());await wait(p,2600);}},
};
(async()=>{fs.mkdirSync('clips',{recursive:true});const b=await chromium.launch();
for(const k of want){const C=CLIPS[k];
 const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:844},screen:{width:390,height:844},deviceScaleFactor:3,locale:id?'id-ID':'en-US'});
 await c.addInitScript(l=>{try{localStorage.setItem('bm_lang',l)}catch(e){}},L);
 // the pages change with the time of day (du'a button, greetings): record daytime screens at 07:30, Dreamtime at 19:30
 await c.addInitScript(h=>{const RD=Date;const n=new RD();const want=new RD(n.getFullYear(),n.getMonth(),n.getDate(),h,30).getTime();const OFF=want-RD.now();
  class D extends RD{constructor(...a){if(a.length)super(...a);else super(RD.now()+OFF)}static now(){return RD.now()+OFF}}window.Date=D;},k==='dream'?19:7);
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(B+C.url);await p.waitForTimeout(2500);if(C.prep){await C.prep(p);await p.waitForTimeout(2500);}
 // slow the page from here on
 await p.evaluate(SLOW);const cdp=await c.newCDPSession(p);await cdp.send('Animation.enable');await cdp.send('Animation.setPlaybackRate',{playbackRate:1/K});
 const dir='clips/'+L+'-'+k;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
 const ts=[];let on=true;const loop=(async()=>{while(on){const t=Date.now();const buf=await p.screenshot({type:'jpeg',quality:90}).catch(()=>null);if(!buf)break;ts.push(t);fs.writeFileSync(dir+'/'+String(ts.length).padStart(5,'0')+'.jpg',buf);}})();
 TAPS=[];const t0=Date.now();try{await C.run(p);}catch(e){console.log(k,'ERR',e.message.split('\n')[0]);}on=false;await loop;
 let cc='ffconcat version 1.0\n';for(let i=0;i<ts.length;i++){const d=(i<ts.length-1?ts[i+1]-ts[i]:200)/K/1000;cc+=`file ${String(i+1).padStart(5,'0')}.jpg\nduration ${d.toFixed(4)}\n`;}
 fs.writeFileSync(dir+'/list.txt',cc);fs.writeFileSync(dir+'/taps.json',JSON.stringify(TAPS.map(x=>+((x-ts[0])/K/1000).toFixed(3))));
 console.log(k,'frames',ts.length,'clip s',((Date.now()-t0)/K/1000).toFixed(1),'fps',(ts.length/((Date.now()-t0)/K/1000)).toFixed(1),errs.slice(0,2));await c.close();}
await b.close();})();
