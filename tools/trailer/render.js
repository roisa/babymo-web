// node render.js <lang> <app-www> <clips-dir> <icon.png> <outdir> [t]  → outdir/00001.png … at 30 fps (or one frame at t)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const [L,APP,CL,ICON,OUT,ONE,CRAFT]=process.argv.slice(2);
const CR=CRAFT||path.resolve(__dirname,'../../public/assets/craft');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 const u='file://'+path.resolve(__dirname,'trailer.html')+`?lang=${L}&app=file://${path.resolve(APP)}&clips=file://${path.resolve(CL)}&icon=file://${path.resolve(ICON)}&craft=file://${path.resolve(CR)}`;
 p.on('pageerror',e=>console.log('ERR',e.message));
 const LS={};for(const d of fs.readdirSync(CL))if(d.startsWith(L+'-')&&fs.existsSync(path.join(CL,d,'list.txt')))LS[d.slice(L.length+1)]=fs.readFileSync(path.join(CL,d,'list.txt'),'utf8');
 await p.goto(u);const CFG=JSON.parse(fs.readFileSync(path.join(__dirname,'scenes.json'),'utf8'));
 await p.evaluate(([ls,cfg])=>{window.LISTS=ls;return window.start(cfg)},[LS,CFG]);
 fs.mkdirSync(OUT,{recursive:true});
 const ts=ONE?ONE.split(',').map(Number):null;const N=ts?ts.length:Math.round(await p.evaluate(()=>TOTAL)*30);
 for(let i=0;i<N;i++){const t=ts?ts[i]:i/30;await p.evaluate(t=>render(t),t);await p.screenshot({path:`${OUT}/${String(i+1).padStart(5,'0')}.${ts?'png':'jpg'}`,type:ts?'png':'jpeg',quality:ts?undefined:93});if(!ts&&i%150==0)console.log('frame',i,'/',N);}
 await b.close();})();
