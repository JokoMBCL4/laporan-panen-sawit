const B="http://localhost:8799";let ck="";
const J=async(m,p,b)=>{const r=await fetch(B+p,{method:m,headers:{"content-type":"application/json",cookie:ck},body:b?JSON.stringify(b):undefined});const sc=r.headers.get("set-cookie");if(sc)ck=sc.split(";")[0];return {s:r.status,j:await r.json()}};
const ok=(n,c,x)=>console.log((c?"PASS ":"FAIL ")+n+(c?"":" -> "+JSON.stringify(x)));
const IMG="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ==";await J("POST","/api/login",{pin:"123456"});const tok=(await J("GET","/api/data")).j.setting.token;
const m=(n,t,slip)=>({idem:"xdate-0000"+n,pelapor:"x",tanggal:t,slip,janjang:100,tonase:600,harga:3000,potongan:3,foto_nota:IMG,foto_tph:[],biaya:[]});
let r=await J("POST","/api/lapor/"+tok,m(1,"2026-12-02","Z-900"));ok("slip baru ok",r.j.ok,r);
r=await J("POST","/api/lapor/"+tok,m(2,"2026-12-03","z-900"));ok("slip sama di tanggal berbeda DITOLAK",r.s===409&&/hanya boleh dipakai sekali/.test(r.j.pesan),r);
r=await J("GET","/api/data");const p=r.j.panen.find(x=>x.slip==="Z-900");await J("POST","/api/panen-batal",{id:p.id});
r=await J("POST","/api/lapor/"+tok,m(3,"2026-12-03","Z-900"));ok("setelah dibatalkan, slip boleh dipakai lagi",r.j.ok,r);
