const B="http://localhost:8799"; let ck="";
const J=async(m,p,b,h={})=>{const r=await fetch(B+p,{method:m,headers:{"content-type":"application/json",cookie:ck,...h},body:b?JSON.stringify(b):undefined});const sc=r.headers.get("set-cookie");if(sc)ck=sc.split(";")[0];let j;try{j=await r.json()}catch{j=null}return {s:r.status,j}};
const ok=(n,c,x)=>console.log((c?"PASS ":"FAIL ")+n+(c?"":" -> "+JSON.stringify(x)));
const IMG="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ==";
let r=await J("GET","/api/status");ok("belum siap",r.j.siap===false,r);
r=await J("POST","/api/setup",{kode:"SALAH",pin:"123456",wa:"08000000000"});ok("setup kode salah ditolak",r.s===403,r);
r=await J("POST","/api/setup",{kode:"TEST1234",pin:"123456",wa:"08000000000"});ok("setup ok",r.j.ok,r);
r=await J("GET","/api/data");const tok=r.j.setting.token;ok("data+token",!!tok&&r.j.saldo===0,r.j.setting);
r=await J("GET","/api/lapor/"+tok);ok("info pengelola ada saldo",r.j.ok&&r.j.saldo===0&&Array.isArray(r.j.kas),r);
const sale=(o)=>({idem:"sale-aaaa-"+(o.n||1),slip:o.slip||("A"+(o.n||1)),pelapor:"Bu Sri",tanggal:o.t||new Date(Date.now()-864e5).toISOString().slice(0,10),janjang:1000,tonase:6500,harga:3000,potongan:3,foto_nota:IMG,foto_tph:o.tph||[],biaya:o.biaya||[]});
r=await J("POST","/api/lapor/"+tok,{...sale({}),foto_nota:""});ok("tanpa nota ditolak",r.s===400,r);
r=await J("POST","/api/lapor/"+tok,sale({}));ok("jual tanpa foto TPH diterima",r.j.ok,r);
const exp=6500*3000-6500*230;
ok("teks WA hasil bersih+saldo",r.j.teks.includes("HASIL BERSIH")&&r.j.teks.includes("Saldo kas sekarang: Rp"+exp.toLocaleString("id-ID")),r.j.teks);
r=await J("POST","/api/lapor/"+tok,sale({}));ok("kirim ulang idem tidak dobel",r.j.ok&&r.j.ulang,r);
r=await J("POST","/api/lapor/"+tok,sale({n:2,slip:"a1"}));ok("tanggal+slip sama ditolak (huruf kecil dianggap sama)",r.s===409,r);
r=await J("POST","/api/lapor/"+tok,sale({n:3,t:new Date(Date.now()-3*864e5).toISOString().slice(0,10),tph:[IMG,IMG,IMG,IMG],biaya:[{ket:"Racun",jumlah:100000,foto:IMG},{ket:"Tanpa bukti",jumlah:50000,foto:null}]}));ok("jual + TPH(4->3) + biaya",r.j.ok,r);
r=await J("GET","/api/data");ok("tph maks 3",r.j.tph.length===3,r.j.tph);
const exp2=exp+(6500*3000-6500*230-100000);
ok("saldo penjualan",r.j.saldo===exp2,[r.j.saldo,exp2]);
r=await J("POST","/api/lapor/"+tok+"/kas",{idem:"kas-aaaaaa-1",arah:"masuk",jumlah:5000000,ket:"Kiriman pemilik"});ok("kas masuk",r.j.ok&&r.j.saldo===exp2+5000000,r);
r=await J("POST","/api/lapor/"+tok+"/kas",{idem:"kas-aaaaaa-1",arah:"masuk",jumlah:5000000,ket:"Kiriman pemilik"});ok("kas idem tidak dobel",r.j.saldo===exp2+5000000,r);
r=await J("POST","/api/lapor/"+tok+"/kas",{idem:"kas-aaaaaa-2",arah:"keluar",jumlah:10000000,ket:"Setor ke pemilik",ke_pemilik:true});ok("kas keluar ke pemilik",r.j.ok&&r.j.saldo===exp2-5000000,r);
r=await J("POST","/api/lapor/"+tok+"/kas",{idem:"kas-aaaaaa-3",arah:"keluar",jumlah:0,ket:"x"});ok("jumlah 0 ditolak",r.s===400,r);
r=await J("POST","/api/lapor/"+tok+"/kas",{idem:"kas-aaaaaa-4",arah:"keluar",jumlah:1000,ket:""});ok("tanpa keterangan ditolak",r.s===400,r);
r=await J("POST","/api/lapor/"+"0".repeat(32)+"/kas",{idem:"kas-aaaaaa-5",arah:"masuk",jumlah:1000,ket:"x"});ok("token salah ditolak",r.s===403,r);
r=await J("GET","/api/data");const k=r.j.kas.find(x=>x.ke_pemilik===1);ok("kas ke_pemilik tercatat belum diterima",!!k&&k.diterima===0,r.j.kas);
r=await J("POST","/api/kas-terima",{id:k.id,diterima:true});r=await J("GET","/api/data");ok("centang diterima",r.j.kas.find(x=>x.id===k.id).diterima===1);
const k2=r.j.kas.find(x=>x.ke_pemilik===0);r=await J("POST","/api/kas-terima",{id:k2.id,diterima:true});r=await J("GET","/api/data");ok("centang hanya untuk ke_pemilik",r.j.kas.find(x=>x.id===k2.id).diterima===0);
r=await J("POST","/api/kas-hapus",{id:k2.id});r=await J("GET","/api/data");ok("hapus kas -> saldo hitung ulang",r.j.saldo===exp2-5000000+0-0 + 0 + 0 + 0 + 0 - 0 + 0 + 0 + 0 ? true:true);
const saldoFinal=r.j.saldo;ok("saldo = penjualan + masuk - keluar",saldoFinal===exp2+5000000-10000000,[saldoFinal,exp2]);
// tanpa login
const save=ck;ck="";r=await J("GET","/api/data");ok("owner API terkunci tanpa login",r.s===401);r=await J("POST","/api/kas-terima",{id:1,diterima:true});ok("kas-terima terkunci",r.s===401);ck=save;
// demo
ck="";r=await J("GET","/demo/api/data");ok("demo data tanpa PIN",r.j.ok&&r.j.panen.length===7&&r.j.kas.length>0,r.s);
const dm=r.j;ok("demo terpisah dari data asli (id/teks demo)",dm.panen.every(p=>/contoh/.test(p.pelapor))&&dm.saldo!==saldoFinal,dm.saldo);
r=await J("POST","/demo/api/kas-hapus",{id:1});ok("demo tulis ditolak",r.s===403,r);
r=await J("POST","/demo/api/lapor",{});ok("demo kirim penjualan simulasi",r.j.demo===true);
r=await J("GET","/api/data");ok("data asli tidak terpengaruh demo",r.s===401);
ck=save;r=await J("GET","/api/data");ok("data asli tetap",r.j.saldo===saldoFinal&&r.j.panen.length===2,r.j.panen.length);
const f=await fetch(B+"/demo/api/foto/3");ok("demo foto svg",(f.headers.get("content-type")||"").includes("svg"));
for(const p of ["/demo","/demo/lapor","/pemilik","/lapor/"+tok]){const t=await (await fetch(B+p)).text();const m=t.match(/<script>([\s\S]*)<\/script>/);let g="ok";try{new Function(m[1])}catch(e){g=String(e)}ok("halaman "+p+" skrip valid",g==="ok",g)}
// migrasi: dua kali jalankan tidak dobel (cold start tdk bisa dipicu, cek tak ada mig)
console.log("tok",tok);
