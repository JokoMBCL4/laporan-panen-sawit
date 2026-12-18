import {JSDOM,VirtualConsole} from "jsdom";
const B=process.env.BASE_URL||"http://localhost:8799";const path="/demo/lapor";
const html=await (await fetch(B+path)).text();
async function run(nama,ua,opt={}){
 const errs=[];const vc=new VirtualConsole();vc.on("jsdomError",e=>errs.push(String(e.message).slice(0,160)));
 const dom=new JSDOM(html,{url:B+path,userAgent:ua,runScripts:"dangerously",pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){Object.defineProperty(w.navigator,"userAgent",{get:()=>ua});w.fetch=(u,o={})=>fetch(new URL(u,B).href,o);
  if(opt.standalone){w.matchMedia=q=>({matches:true,addEventListener(){},removeEventListener(){}})}
  if(opt.tutup){w.localStorage.setItem("pasang-tutup","1")}
  w.scrollTo=()=>{}}});
 const w=dom.window,d=w.document;
 if(opt.bip){setTimeout(()=>{const e=new w.Event("beforeinstallprompt");e.prompt=()=>{w._p=1};e.userChoice=Promise.resolve({outcome:"accepted"});w.dispatchEvent(e)},300)}
 await new Promise(r=>setTimeout(r,2000));
 const bn=d.getElementById("pasang-banner"),lk=d.querySelector('link[rel=manifest]');
 console.log(nama,"| banner:",!!bn,"| manifest:",lk&&lk.getAttribute("href"),"| teks:",bn?d.getElementById("pasang-teks").textContent.slice(0,60):"-","| tombol pasang:",bn?d.getElementById("pasang-tombol").style.display:"-");
 if(bn&&opt.bip){d.getElementById("pasang-tombol").click();await new Promise(r=>setTimeout(r,200));console.log("  klik PASANG -> prompt dipanggil:",!!w._p,"| banner hilang:",!d.getElementById("pasang-banner"),"| tersimpan:",w.localStorage.getItem("pasang-tutup"))}
 else if(bn){d.getElementById("pasang-tutup").click();console.log("  klik TUTUP -> banner hilang:",!d.getElementById("pasang-banner"),"| tersimpan:",w.localStorage.getItem("pasang-tutup"))}
 console.log("  form lapor masih ada:",!!d.getElementById("tbl-kirim"),"| errs",errs);
 w.close();
}
const AND="Mozilla/5.0 (Linux; Android 13; SM-A135F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36";
const IOS="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
const DESK="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36";
await run("Android biasa",AND);
await run("Android + prompt",AND,{bip:1});
await run("iPhone",IOS);
await run("Android sudah dipasang (standalone)",AND,{standalone:1});
await run("Android sudah ditutup",AND,{tutup:1});
await run("Desktop",DESK);
process.exit(0)
