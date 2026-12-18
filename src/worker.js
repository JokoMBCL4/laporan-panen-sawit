// Laporan Panen Sawit - Cloudflare Worker + D1.
// Catatan: tarif bawaan (Rp200/kg upah panen, Rp30/kg muat dan angkut) hanya NILAI CONTOH.
// Pemilik mengubahnya di halaman pemilik > Pengaturan. Semua data di halaman /demo adalah data fiktif.
const Q = `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="#1d6b3a"><link rel="apple-touch-icon" href="/ikon-180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Laporan Panen"><title>Lapor Panen</title><style>:root{color-scheme:light;--hijau:#1d6b3a;--hijau2:#e8f3ec;--merah:#b42318;--merah2:#fdecea;--kuning2:#fff6dd;--abu:#666;--garis:#d6d6d6}*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:18px;line-height:1.4;background:#f4f6f4;color:#191919}header{background:var(--hijau);color:#fff;padding:14px 16px}header h1{margin:0;font-size:22px}header p{margin:4px 0 0;font-size:15px;opacity:.9}main{max-width:560px;margin:0 auto;padding:12px 12px 200px}.kartu{background:#fff;border-radius:12px;padding:14px;margin:12px 0;border:1px solid #e4e4e4}.langkah{font-size:14px;font-weight:700;color:var(--hijau);text-transform:uppercase;letter-spacing:.04em;margin:0 0 6px}label{display:block;font-weight:600;margin:10px 0 4px}.bantu{font-size:14px;color:var(--abu);margin:2px 0 6px}input,textarea{width:100%;font-size:20px;padding:12px;border:2px solid var(--garis);border-radius:10px;background:#fff;color:#191919;font-family:inherit}input:focus,textarea:focus{outline:none;border-color:var(--hijau)}.satuan{display:flex;align-items:center;gap:8px}.satuan span{font-size:18px;color:var(--abu);min-width:46px}button{font-family:inherit}.tbl-foto{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:16px;font-size:19px;font-weight:700;border:2px dashed var(--hijau);background:var(--hijau2);color:var(--hijau);border-radius:12px;cursor:pointer}.pratinjau{margin-top:10px;display:none}.pratinjau img{max-width:100%;max-height:260px;border-radius:8px;border:1px solid #ddd}.ok{color:var(--hijau);font-weight:700;font-size:16px}.biaya{border:1px solid #e4e4e4;border-radius:10px;padding:10px;margin:10px 0;background:#fafafa}.biaya .atas{display:flex;justify-content:space-between;align-items:center}.hapus{background:none;border:none;color:var(--merah);font-size:16px;text-decoration:underline;cursor:pointer;padding:6px}.tbl-tambah{width:100%;padding:14px;font-size:18px;border:2px solid var(--garis);background:#fff;border-radius:10px;cursor:pointer;font-weight:600}.peringatan{background:var(--kuning2);border-radius:8px;padding:8px 10px;font-size:15px;margin-top:8px}.ringkas{width:100%;border-collapse:collapse;font-size:17px}.ringkas td{padding:6px 0;border-bottom:1px solid #eee}.ringkas td:last-child{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.ringkas tr.total td{font-weight:800;font-size:20px;border-bottom:none;color:var(--hijau);padding-top:10px}.bawah{position:fixed;left:0;right:0;bottom:0;background:#fff;border-top:1px solid #ddd;padding:10px 12px}.tbl-kirim{display:block;width:100%;max-width:560px;margin:0 auto;padding:18px;font-size:21px;font-weight:800;border:none;border-radius:12px;background:var(--hijau);color:#fff;cursor:pointer}.tbl-kirim:disabled{opacity:.6}.salah{background:var(--merah2);color:var(--merah);border-radius:10px;padding:12px;font-weight:600;margin:12px 0;display:none}.layar{display:none}.besar{font-size:24px;font-weight:800;margin:6px 0}.tbl-wa{display:block;width:100%;padding:18px;font-size:21px;font-weight:800;border:none;border-radius:12px;background:#25d366;color:#fff;text-align:center;text-decoration:none;margin:14px 0}.tbl-lain{display:block;width:100%;padding:14px;font-size:18px;border:2px solid var(--garis);border-radius:12px;background:#fff;cursor:pointer}#tab-peng{display:flex;background:#fff;border-bottom:1px solid #ddd;position:sticky;top:0;z-index:5}#tab-peng button{flex:1;padding:14px;font-size:18px;font-weight:700;border:none;background:#fff;color:#666;border-bottom:4px solid transparent;cursor:pointer}#tab-peng button.aktif{color:#1d6b3a;border-bottom-color:#1d6b3a}.mut{border-bottom:1px solid #eee;padding:10px 0}.mut-a{display:flex;justify-content:space-between;gap:8px;align-items:baseline}.mut-m{color:#1d6b3a;font-weight:800}.mut-k{color:#b42318;font-weight:800}.mut-s{font-size:14px;color:#666;margin-top:4px}.mut-b{margin-top:4px}.mut.batal .mut-b,.mut.batal .mut-a b{text-decoration:line-through;color:#888}.mut .chip{display:inline-block;background:#fff6dd;border-radius:8px;padding:2px 8px;font-size:14px}.bk-t{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px;margin-top:12px}.bk-t div:last-child{grid-column:1/-1}.bk-t div{background:#f3f6f3;border-radius:10px;padding:8px;font-size:13px}.bk-t b{display:block;font-size:15px;margin-top:2px}</style></head><body><header><h1>Lapor Panen Sawit</h1><p id="sub">Isi semua kotak, lalu tekan KIRIM di bawah.</p></header><nav id="tab-peng" style="display:none"><button type="button" data-pt="lapor" class="aktif">Lapor</button><button type="button" data-pt="buku">Buku kas</button></nav><main><div id="layar-muat" class="kartu">Memuat...</div><div id="layar-tolak" class="layar kartu"><p class="besar">Link tidak berlaku</p><p>Minta link yang baru ke pemilik kebun.</p></div><div class="kartu" id="kas-kartu" style="display:none"><p class="langkah">Saldo kas</p><p class="besar" id="saldo-nilai">Rp0</p><p class="bantu">Saldo = hasil bersih penjualan + uang masuk - uang keluar. Harus sama dengan uang tunai yang Anda pegang.</p><button type="button" class="tbl-tambah" id="tbl-kas">Catat uang masuk / keluar</button><div id="kas-form" style="display:none"><div style="display:flex;gap:8px;margin-top:10px"><button type="button" class="tbl-lain" id="kas-masuk">Uang MASUK</button><button type="button" class="tbl-lain" id="kas-keluar">Uang KELUAR</button></div><p id="kas-petunjuk" style="font-size:17px;line-height:1.4;color:#111;font-weight:600;margin:8px 0 0">MASUK = uang yang Anda terima. KELUAR = uang yang Anda bayarkan.</p><label for="kas-jumlah">Jumlah uang</label><div class="satuan"><span>Rp</span><input id="kas-jumlah" inputmode="numeric" placeholder="0"></div><label for="kas-ket">Keterangan (untuk apa / dari siapa)</label><input id="kas-ket" maxlength="120" placeholder="contoh: dikirim pemilik / beli solar"><div id="kas-pemilik-baris" style="display:none"><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="kas-pemilik" style="width:24px;height:24px"> Uang ini diserahkan ke pemilik</label></div><div class="salah" id="kas-salah"></div><button type="button" class="tbl-kirim" id="kas-simpan" style="margin-top:12px">SIMPAN CATATAN</button></div><div id="kas-list" style="display:none"></div><p class="bantu">Semua catatan uang dan penjualan ada di tab <b>Buku kas</b> (di atas).</p></div><form id="layar-form" class="layar" autocomplete="off" novalidate><div class="kartu"><p class="langkah">Langkah 1 &middot; Siapa dan kapan</p><label for="pelapor">Nama Anda</label><input id="pelapor" name="pelapor" placeholder="contoh: Bu Sri" maxlength="40"><label for="tanggal">Tanggal jual ke peron</label><input id="tanggal" name="tanggal" type="date"><p class="bantu" id="info-terakhir"></p><div id="kebun-kotak" style="display:none"><label for="kebun">Kebun (pilih lokasi)</label><select id="kebun" name="kebun" style="width:100%;font-size:20px;padding:12px;border:2px solid #d6d6d6;border-radius:10px;background:#fff"><option value="">-- Pilih kebun --</option></select></div><label for="slip">No. slip / replas timbang (wajib)</label><input id="slip" name="slip" placeholder="contoh: 004512" maxlength="30" autocapitalize="characters"><p class="bantu">Nomor yang tertulis atau tercetak di nota peron. Kalau hari ini jual lebih dari 1 kali (rit), laporkan satu per satu: 1 nota = 1 laporan, dengan foto nota masing-masing.</p></div><div class="kartu"><p class="langkah">Langkah 2 &middot; Foto nota peron (wajib)</p><p class="bantu">Foto nota dengan jelas, semua angka terbaca.</p><input id="foto-nota" type="file" accept="image/*" capture="environment" hidden><button type="button" class="tbl-foto" id="tbl-nota">&#128247; Foto Nota Peron</button><div class="pratinjau" id="pra-nota"><img alt="Foto nota"><p class="ok">&#10003; Foto nota sudah masuk. Tekan tombol di atas untuk ganti.</p></div></div><div class="kartu"><p class="langkah">Langkah 2 (lanjutan) &middot; Foto buah di TPH (tidak wajib)</p><p class="bantu">Kalau sempat, tambahkan foto tumpukan buah di TPH sebelum diangkut. Boleh foto langsung, atau pilih foto yang sudah ada di HP (galeri/dokumen). Maksimal 3 foto.</p><input id="foto-tph" type="file" accept="image/*" capture="environment" hidden><div id="daftar-tph"></div><button type="button" class="tbl-foto" id="tbl-tph">&#128247; Ambil Foto Pakai Kamera</button><input id="foto-tph2" type="file" accept="image/*" multiple hidden><button type="button" class="tbl-tambah" id="tbl-tph2" style="margin-top:8px">&#128193; Pilih dari Galeri / Dokumen HP</button></div><div class="kartu"><p class="langkah">Langkah 3 &middot; Angka dari nota</p><label for="janjang">Jumlah janjang (tandan)</label><div class="satuan"><input id="janjang" name="janjang" inputmode="numeric" placeholder="0"><span>jjg</span></div><label for="tonase">Berat bersih (netto) di nota</label><p class="bantu">Berat yang dibayar peron, sesudah dipotong.</p><div class="satuan"><input id="tonase" name="tonase" inputmode="numeric" placeholder="0"><span>kg</span></div><label for="potongan">Potongan peron <small>(kalau ada)</small></label><div class="satuan"><input id="potongan" name="potongan" inputmode="decimal" placeholder="0"><span>%</span></div><label for="harga">Harga per kg</label><div class="satuan"><span>Rp</span><input id="harga" name="harga" inputmode="numeric" placeholder="0"></div><div id="cek-angka"></div></div><div class="kartu"><p class="langkah">Langkah 4 &middot; Biaya lain (kalau ada)</p><p class="bantu">Selain upah panen dan angkut. Contoh: beli racun, pupuk, alat. <b>Biaya tanpa foto bukti tidak dihitung.</b></p><div id="daftar-biaya"></div><button type="button" class="tbl-tambah" id="tbl-tambah">+ Tambah biaya lain</button></div><div class="kartu"><p class="langkah">Langkah 5 &middot; Cek hitungan</p><table class="ringkas" id="ringkas"></table><label for="catatan">Catatan <small>(kalau perlu)</small></label><textarea id="catatan" name="catatan" rows="2" maxlength="300" placeholder="contoh: hujan, buah banyak mentah"></textarea></div><div class="salah" id="salah"></div></form><div id="layar-selesai" class="layar kartu"><p class="besar">&#10003; Laporan tersimpan</p><p>Sekarang kirim ke WhatsApp pemilik. Tekan tombol hijau di bawah, lalu tekan <b>Kirim</b> di WhatsApp.</p><a class="tbl-wa" id="tbl-wa" href="#">Buka WhatsApp</a><p class="bantu">Kalau hari ini masih ada nota peron lain (rit berikutnya), tekan tombol di bawah lalu isi laporan baru dengan nota dan no. slip yang lain.</p><button type="button" class="tbl-lain" id="tbl-baru">Selesai / Lapor nota berikutnya</button></div><div id="layar-buku" class="kartu" style="display:none"><p class="langkah">Buku kas (catatan Anda)</p><p class="bantu">Penjualan dan uang masuk/keluar, terbaru di atas. Hanya untuk dilihat.</p><div id="buku-isi"></div></div></main><div class="bawah" id="bawah" style="display:none"><button type="button" class="tbl-kirim" id="tbl-kirim">KIRIM LAPORAN</button></div><script>(function(){if(location.pathname.indexOf("/demo")===0){var bn=document.createElement("div");bn.style.cssText="background:#fff3cd;color:#664d03;padding:6px 10px;text-align:center;font-weight:700;font-size:13px";bn.textContent="MODE CONTOH: data fiktif, tidak disimpan, terpisah dari data asli";document.body.insertBefore(bn,document.body.firstChild)}var U=location.pathname.split("/").pop(),R=location.pathname.indexOf("/demo")===0?"/demo/api/lapor":"/api/lapor/"+U,k=null,L=null,d=[],M=!1,t=function(a){return document.getElementById(a)};function j(a){return a=String(a||"").replace(/[^0-9]/g,""),a===""?NaN:Number(a)}function O(a){return a=String(a||"").trim().replace(/\\./g,",").replace(",","."),a===""?NaN:Number(a.replace(/[^0-9.]/g,""))}function b(a){return Math.round(a).toLocaleString("id-ID")}function c(a){return"Rp"+b(a)}function q(){var a=new Uint8Array(12);return crypto.getRandomValues(a),Array.prototype.map.call(a,function(n){return("0"+n.toString(16)).slice(-2)}).join("")}function T(){var a=new Date;return a.setMinutes(a.getMinutes()-a.getTimezoneOffset()),a.toISOString().slice(0,10)}function A(a){var n=["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],i=a.split("-");return Number(i[2])+" "+n[Number(i[1])-1]+" "+i[0]}function F(a){a.addEventListener("input",function(){var n=j(a.value);a.value=isNaN(n)?"":b(n),m(),I()})}function x(a,n){var i=new Image,r=URL.createObjectURL(a);i.onload=function(){var s=1400,l=i.naturalWidth,u=i.naturalHeight,g=Math.min(1,s/Math.max(l,u)),e=document.createElement("canvas");e.width=Math.round(l*g),e.height=Math.round(u*g),e.getContext("2d").drawImage(i,0,0,e.width,e.height),URL.revokeObjectURL(r);for(var o=.7,p=e.toDataURL("image/jpeg",o);p.length>9e5&&o>.3;)o-=.1,p=e.toDataURL("image/jpeg",o);n(p)},i.onerror=function(){alert("Foto tidak bisa dibaca. Coba ambil foto lagi.")},i.src=r}t("tbl-nota").onclick=function(){t("foto-nota").click()},t("foto-nota").onchange=function(a){var n=a.target.files[0];n&&(t("tbl-nota").textContent="Memproses foto...",x(n,function(i){L=i,zs(),t("pra-nota").style.display="block",t("pra-nota").querySelector("img").src=i,t("tbl-nota").innerHTML="&#128247; Ganti Foto Nota"}))};function w(){var a=t("daftar-biaya");a.innerHTML="",d.forEach(function(n,i){var r=document.createElement("div");r.className="biaya",r.innerHTML='<div class="atas"><b>Biaya '+(i+1)+'</b><button type="button" class="hapus">Hapus</button></div><label>Untuk apa?</label><input class="ket" maxlength="120" placeholder="contoh: beli racun rumput"><label>Jumlah uang</label><div class="satuan"><span>Rp</span><input class="jml" inputmode="numeric" placeholder="0"></div><label>Foto bukti / nota</label><input type="file" accept="image/*" capture="environment" hidden class="file"><button type="button" class="tbl-foto fb">&#128247; Foto Bukti</button><div class="pratinjau"><img alt="Bukti"><p class="ok">&#10003; Bukti sudah masuk.</p></div><div class="peringatan tanpa">Belum ada foto bukti: biaya ini <b>tidak akan dihitung</b>.</div>';var s=r.querySelector(".ket"),l=r.querySelector(".jml"),u=r.querySelector(".file"),g=r.querySelector(".fb"),e=r.querySelector(".pratinjau"),o=r.querySelector(".tanpa");s.value=n.ket,l.value=isNaN(n.jumlah)?"":b(n.jumlah),n.foto&&(e.style.display="block",e.querySelector("img").src=n.foto,o.style.display="none",g.innerHTML="&#128247; Ganti Foto Bukti"),s.oninput=function(){n.ket=s.value,I()},l.oninput=function(){n.jumlah=j(l.value),l.value=isNaN(n.jumlah)?"":b(n.jumlah),m(),zs()},g.onclick=function(){u.click()},u.onchange=function(p){var h=p.target.files[0];h&&(g.textContent="Memproses foto...",x(h,function(v){n.foto=v,w(),m(),zs()}))},r.querySelector(".hapus").onclick=function(){confirm("Hapus biaya ini?")&&(d.splice(i,1),w(),m(),zs())},a.appendChild(r)})}t("tbl-tambah").onclick=function(){d.push({ket:"",jumlah:NaN,foto:null}),w(),m()};var ZDB=null,zt=0;function zo(a){if(ZDB)return a(ZDB);try{var n=indexedDB.open("panen-draf",1);n.onupgradeneeded=function(){n.result.createObjectStore("s")},n.onsuccess=function(){ZDB=n.result,a(ZDB)},n.onerror=function(){a(null)}}catch{a(null)}}function zs(){clearTimeout(zt),zt=setTimeout(function(){zo(function(a){if(a)try{a.transaction("s","readwrite").objectStore("s").put({nota:L,tph:TPH,biaya:d.map(function(n){return{ket:n.ket,jumlah:n.jumlah,foto:n.foto}})},"draf")}catch{}})},800)}function zc(){clearTimeout(zt),zo(function(a){if(a)try{a.transaction("s","readwrite").objectStore("s").delete("draf")}catch{}})}function zl(){zo(function(a){if(a)try{var n=a.transaction("s").objectStore("s").get("draf");n.onsuccess=function(){var i=n.result;i&&(i.nota&&(L=i.nota,t("pra-nota").style.display="block",t("pra-nota").querySelector("img").src=L,t("tbl-nota").innerHTML="&#128247; Ganti Foto Nota"),TPH=i.tph||[],d=i.biaya||[],gt(),w(),m())}}catch{}})}function kq(a){return String(a==null?"":a).replace(/[&<>"]/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[n]})}function zf(a){return(a<0?"-":"")+c(Math.abs(a))}function zr(){t("kas-kartu").style.display=t("layar-buku").style.display==="block"?"none":"block",t("saldo-nilai").textContent=zf(k.saldo),t("kas-list").innerHTML=(k.kas||[]).filter(function(n){return!n.batal}).map(function(n){return'<div class="peringatan" style="background:'+(n.arah==="masuk"?"#e8f3ec":"#fff6dd")+'">'+A(n.tanggal)+" &middot; "+(n.arah==="masuk"?"MASUK ":"KELUAR ")+c(n.jumlah)+" - "+kq(n.ket)+(n.ke_pemilik?n.diterima?" (sudah diterima pemilik)":" (untuk pemilik)":"")+"</div>"}).join("")}var KA="",KI=q();function zq(){t("kas-masuk").style.borderColor=KA==="masuk"?"#1d6b3a":"#d6d6d6",t("kas-keluar").style.borderColor=KA==="keluar"?"#b42318":"#d6d6d6",t("kas-pemilik-baris").style.display=KA==="keluar"?"block":"none"}function zp(a){var n=t("kas-salah");n.textContent=a,n.style.display=a?"block":"none"}t("tbl-kas").onclick=function(){var a=t("kas-form");a.style.display=a.style.display==="none"?"block":"none"},t("kas-masuk").onclick=function(){KA="masuk",zq()},t("kas-keluar").onclick=function(){KA="keluar",zq()},t("kas-jumlah").addEventListener("input",function(){var a=j(t("kas-jumlah").value);t("kas-jumlah").value=isNaN(a)?"":b(a)}),t("kas-simpan").onclick=function(){zp("");var a=j(t("kas-jumlah").value),n=t("kas-ket").value.trim();if(!KA)return zp("Pilih dulu: uang MASUK atau KELUAR.");if(!(a>0))return zp("Isi jumlah uangnya.");if(!n)return zp("Isi keterangan (untuk apa).");var i=t("kas-simpan"),r=KA,s=t("kas-pemilik").checked;i.disabled=!0,i.textContent="Menyimpan...",fetch(R+"/kas",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({idem:KI,arah:r,jumlah:a,ket:n,ke_pemilik:s,tanggal:T(),pelapor:t("pelapor").value})}).then(function(e){return e.json()}).then(function(e){if(!e.ok)throw new Error(e.pesan||"Gagal menyimpan.");k.saldo=e.saldo,k.kas=e.kas,zr();var o="*CATATAN UANG "+(r==="masuk"?"MASUK":"KELUAR")+"*\\nTanggal: "+A(T())+"\\nJumlah: "+c(a)+"\\nKeterangan: "+n+(r==="keluar"&&s?"\\nUntuk diserahkan ke pemilik":"")+"\\nSaldo kas sekarang: "+zf(e.saldo)+(t("pelapor").value?"\\nPelapor: "+t("pelapor").value:"");KI=q(),KA="",zq(),t("kas-jumlah").value="",t("kas-ket").value="",t("kas-pemilik").checked=!1,t("kas-form").style.display="none",e.demo||setTimeout(function(){location.href=D(k.wa,o)},600)}).catch(function(e){var o=e&&e.message?e.message:"";/Failed to fetch|NetworkError|Load failed/i.test(o)&&(o="Sinyal putus. Tekan SIMPAN CATATAN lagi saat sinyal ada (tidak akan dobel)."),zp(o)}).then(function(){i.disabled=!1,i.textContent="SIMPAN CATATAN"})};var TPH=[];function gt(){var a=t("daftar-tph");zs(),a.innerHTML="",TPH.forEach(function(n,i){var r=document.createElement("div");r.className="pratinjau",r.style.display="block",r.innerHTML='<img alt="Foto TPH"><p class="ok">&#10003; Foto TPH '+(i+1)+' <button type="button" class="hapus">Hapus</button></p>',r.querySelector("img").src=n,r.querySelector(".hapus").onclick=function(){TPH.splice(i,1),gt()},a.appendChild(r)}),t("tbl-tph").style.display=t("tbl-tph2").style.display=TPH.length>=3?"none":"flex"}t("tbl-tph").onclick=function(){t("foto-tph").click()},t("foto-tph").onchange=function(a){var n=a.target.files[0];a.target.value="",n&&TPH.length<3&&(t("tbl-tph").textContent="Memproses foto...",x(n,function(i){TPH.push(i),t("tbl-tph").innerHTML="&#128247; Ambil Foto Pakai Kamera",gt()}))},t("tbl-tph2").onclick=function(){t("foto-tph2").click()},t("foto-tph2").onchange=function(a){var L=[].slice.call(a.target.files).slice(0,3-TPH.length);a.target.value="";var B2=t("tbl-tph2");function nx(){var n=L.shift();if(!n||TPH.length>=3){B2.innerHTML="&#128193; Pilih dari Galeri / Dokumen HP",gt();return}B2.textContent="Memproses foto...",x(n,function(i){TPH.push(i),nx()})}nx()};function zkb(){var l=k&&k.kebun||[];if(l.length<2)return;var e=t("kebun");e.innerHTML='<option value="">-- Pilih kebun --</option>'+l.map(function(x){return"<option>"+String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</option>"}).join(""),t("kebun-kotak").style.display="block";try{var d=JSON.parse(localStorage.getItem("draf-panen")||"null");d&&d.kebun&&(e.value=d.kebun)}catch{}}function H(){return{janjang:j(t("janjang").value),tonase:j(t("tonase").value),potongan:O(t("potongan").value),harga:j(t("harga").value)}}function m(){var a=H(),n=t("ringkas"),i=t("cek-angka"),r=k?k.tarif_upah:200,s=k?k.tarif_angkut:30,l=a.tonase>0&&a.harga>0,u=l?a.tonase*a.harga:0,g=l?a.tonase*r:0,e=l?a.tonase*s:0,o=0,p=0;d.forEach(function(y){y.jumlah>0&&(y.foto?o+=y.jumlah:p+=y.jumlah)});var h=[];l?(h.push("<tr><td>Pendapatan ("+b(a.tonase)+" kg x "+c(a.harga)+")</td><td>"+c(u)+"</td></tr>"),h.push("<tr><td>Upah panen ("+c(r)+"/kg)</td><td>- "+c(g)+"</td></tr>"),h.push("<tr><td>Muat &amp; angkut ("+c(s)+"/kg)</td><td>- "+c(e)+"</td></tr>"),o&&h.push("<tr><td>Biaya lain (ada bukti)</td><td>- "+c(o)+"</td></tr>"),p&&h.push("<tr><td>Biaya tanpa bukti (tidak dihitung)</td><td>"+c(p)+"</td></tr>"),h.push('<tr class="total"><td>HASIL BERSIH (masuk saldo kas)</td><td>'+c(u-g-e-o)+"</td></tr>"),n.innerHTML=h.join("")):n.innerHTML="<tr><td>Isi berat dan harga dulu, hitungan muncul di sini.</td><td></td></tr>";var v=[];if(a.janjang>0&&a.tonase>0){var E=a.tonase/a.janjang;(E<3||E>40)&&v.push("Berat rata-rata per janjang "+E.toFixed(1).replace(".",",")+" kg. Ini tidak biasa. Cek lagi janjang dan berat.")}return a.harga>0&&(a.harga<500||a.harga>6e3)&&v.push("Harga "+c(a.harga)+"/kg tidak biasa. Cek lagi."),a.potongan>15&&v.push("Potongan "+a.potongan+"% besar sekali. Cek lagi."),i.innerHTML=v.map(function(y){return'<div class="peringatan">&#9888; '+y+"</div>"}).join(""),v}["janjang","tonase","harga"].forEach(function(a){F(t(a))}),t("potongan").addEventListener("input",function(){m(),I()}),["pelapor","tanggal","slip","catatan"].forEach(function(a){t(a).addEventListener("input",I)}),t("kebun").addEventListener("change",I);var B="draf-panen";function I(){try{localStorage.setItem(B,JSON.stringify({idem:N,tanggal:t("tanggal").value,slip:t("slip").value,kebun:t("kebun").value,janjang:t("janjang").value,tonase:t("tonase").value,potongan:t("potongan").value,harga:t("harga").value,catatan:t("catatan").value})),localStorage.setItem("nama-pelapor",t("pelapor").value)}catch{}zs()}var N=q();try{var S=JSON.parse(localStorage.getItem(B)||"null");S&&(N=S.idem||N,["tanggal","slip","janjang","tonase","potongan","harga","catatan"].forEach(function(a){S[a]&&(t(a).value=S[a])})),t("pelapor").value=localStorage.getItem("nama-pelapor")||""}catch{}t("tanggal").value||(t("tanggal").value=T()),t("tanggal").max=T(),zl();var LY="layar-muat";function C(a){LY=a;["layar-muat","layar-tolak","layar-form","layar-selesai"].forEach(function(n){t(n).style.display=n===a?"block":"none"}),t("bawah").style.display=a==="layar-form"?"block":"none",window.scrollTo(0,0)}function TB(x){var bk=x==="buku";document.querySelectorAll("[data-pt]").forEach(function(e){e.classList.toggle("aktif",e.getAttribute("data-pt")===x)}),t("layar-buku").style.display=bk?"block":"none";if(bk){["kas-kartu","layar-form","layar-selesai","bawah"].forEach(function(i){t(i).style.display="none"}),zbk()}else{t("kas-kartu").style.display="block",C(LY)}window.scrollTo(0,0)}function zbk(){var e=t("buku-isi");e.innerHTML='<p class="bantu">Memuat...</p>',fetch(R+"/buku").then(function(r){return r.json()}).then(function(d){if(!d.ok)throw 0;zbr(d)}).catch(function(){e.innerHTML='<p class="bantu">Tidak ada sinyal. Coba buka tab ini lagi nanti.</p>'})}function zbr(d){var y=[];(d.panen||[]).forEach(function(n){y.push({d:n.tanggal,o:0,i:n.id,k:"Penjualan TBS "+b(n.tonase)+" kg x "+c(n.harga)+" (hasil bersih)"+(n.kebun?" &middot; "+kq(n.kebun):"")+(n.slip?" &middot; slip "+kq(n.slip):""),m:n.bersih,x:0,z:null})}),(d.kas||[]).forEach(function(n){y.push({d:n.tanggal,o:1,i:n.id,k:kq(n.ket)+(n.pelapor?" ("+kq(n.pelapor)+")":""),m:n.arah==="masuk"?n.jumlah:0,x:n.arah==="keluar"?n.jumlah:0,z:n})}),y.sort(function(p,q2){return p.d<q2.d?-1:p.d>q2.d?1:p.o-q2.o||p.i-q2.i});var sa=0,tm=0,tx=0;y.forEach(function(n){var bt=n.z&&n.z.batal;bt||(sa+=n.m-n.x,tm+=n.m,tx+=n.x),n.s=sa,n.b=bt});var h="";if(!y.length)h='<p class="bantu">Belum ada catatan.</p>';else{y.slice().reverse().forEach(function(n){var z=n.z,am=n.m?'<b class="mut-m">+'+c(n.m)+"</b>":'<b class="mut-k">-'+c(n.x)+"</b>";h+='<div class="mut'+(n.b?" batal":"")+'"><div class="mut-a"><span>'+A(n.d)+"</span>"+am+'</div><div class="mut-b">'+n.k+"</div>"+(n.b?'<div class="peringatan">DIBATALKAN pemilik '+A(z.batal_at.slice(0,10))+". Tidak dihitung di saldo.</div>":'<div class="mut-s">Saldo: <b>'+zf(n.s)+"</b></div>")+(z&&!n.b&&z.ke_pemilik?'<div class="mut-s"><span class="chip">Diserahkan ke pemilik</span> '+(z.diterima?"(sudah diterima pemilik)":"(belum dicentang pemilik)")+"</div>":"")+"</div>"}),h+='<div class="bk-t"><div>Total masuk<b>'+c(tm)+"</b></div><div>Total keluar<b>"+c(tx)+"</b></div><div>Saldo akhir<b>"+zf(sa)+"</b></div></div>",h+=Math.round(sa)===Math.round(d.saldo)?'<p class="bantu">Saldo akhir sama dengan saldo di tab Lapor.</p>':'<div class="peringatan">Saldo akhir buku ('+zf(sa)+") berbeda dari saldo di tab Lapor ("+zf(d.saldo)+"). Kabari pemilik.</div>"}t("buku-isi").innerHTML=h}document.querySelectorAll("[data-pt]").forEach(function(e){e.onclick=function(){TB(e.getAttribute("data-pt"))}});function f(a){var n=t("salah");n.textContent=a,n.style.display=a?"block":"none",a&&n.scrollIntoView({behavior:"smooth",block:"center"})}function D(a,n){return"https://wa.me/"+a+"?text="+encodeURIComponent(n)}t("tbl-kirim").onclick=function(){if(!M){f("");var a=H();if(!t("pelapor").value.trim())return f("Isi nama Anda dulu (Langkah 1).");if(!t("tanggal").value)return f("Isi tanggal jual ke peron (Langkah 1).");if(!t("slip").value.trim())return f("Isi no. slip / replas dari nota peron (Langkah 1). Ini wajib.");if(t("kebun-kotak").style.display==="block"&&!t("kebun").value)return f("Pilih kebun dulu (Langkah 1).");if(!L)return f("Foto nota peron belum ada (Langkah 2). Ini wajib.");if(!(a.janjang>0))return f("Isi jumlah janjang (Langkah 3).");if(!(a.tonase>0))return f("Isi berat bersih / netto (Langkah 3).");if(!(a.harga>0))return f("Isi harga per kg (Langkah 3).");for(var n=0;n<d.length;n++){var i=d[n];if(!i.ket.trim())return f("Biaya "+(n+1)+": tulis untuk apa biayanya.");if(!(i.jumlah>0))return f("Biaya "+(n+1)+": isi jumlah uangnya.")}var r=m(),s=d.filter(function(e){return!e.foto}).length,l="Kirim laporan panen tanggal "+A(t("tanggal").value)+" (No. slip "+t("slip").value.trim()+")"+\`?
Berat \`+b(a.tonase)+" kg, harga "+c(a.harga)+"/kg.";if(r.length&&(l+=\`
PERHATIAN:
- \`+r.join(\`
- \`)),s&&(l+=\`
\`+s+" biaya tanpa foto bukti TIDAK dihitung."),!!confirm(l)){M=!0;var u=t("tbl-kirim");u.disabled=!0,u.textContent="Mengirim... jangan tutup halaman";var g={idem:N,pelapor:t("pelapor").value,tanggal:t("tanggal").value,slip:t("slip").value,kebun:t("kebun").value,janjang:a.janjang,tonase:a.tonase,potongan:isNaN(a.potongan)?"":a.potongan,harga:a.harga,catatan:t("catatan").value,foto_nota:L,foto_tph:TPH,biaya:d.map(function(e){return{ket:e.ket,jumlah:e.jumlah,foto:e.foto}})};fetch(R,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(g)}).then(function(e){return e.json()}).then(function(e){if(!e.ok)throw new Error(e.pesan||"Gagal menyimpan.");try{localStorage.removeItem(B)}catch{}zc();var o=D(e.wa,e.teks);t("tbl-wa").href=o,C("layar-selesai"),e.demo?t("tbl-wa").style.display="none":setTimeout(function(){location.href=o},800)}).catch(function(e){var o=e&&e.message?e.message:"";/Failed to fetch|NetworkError|Load failed/i.test(o)&&(o="Sinyal putus. Isian Anda tidak hilang. Tekan KIRIM lagi saat sinyal ada (laporan tidak akan dobel)."),f(o)}).then(function(){M=!1,u.disabled=!1,u.textContent="KIRIM LAPORAN"})}}},t("tbl-baru").onclick=function(){location.reload()},fetch(R).then(function(a){return a.json().then(function(n){return{s:a.status,j:n}})}).then(function(a){if(!a.j.ok){C("layar-tolak");return}k=a.j,zr(),zkb(),t("tab-peng").style.display="flex",k.terakhir&&(t("info-terakhir").textContent="Laporan terakhir yang sudah masuk: "+A(k.terakhir)+"."),C("layar-form"),m()}).catch(function(){t("layar-muat").textContent="Tidak ada sinyal. Coba buka lagi halaman ini nanti."})})();
(function(){
var demo=location.pathname.indexOf("/demo")===0;
var p=location.pathname;if(p.charAt(p.length-1)==="/")p=p.slice(0,-1);
var l=document.createElement("link");l.rel="manifest";l.href=demo?"/demo/manifest.json":p+"/manifest.json";document.head.appendChild(l);
var ua=navigator.userAgent||"";
var ios=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
var and=/android/i.test(ua);
var terpasang=(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
var tutup=false;try{tutup=localStorage.getItem("pasang-tutup")==="1"}catch(e){}
if(terpasang||tutup||(!ios&&!and))return;
var DP=null,box=null;
function simpanTutup(){try{localStorage.setItem("pasang-tutup","1")}catch(e){}}
function buat(){
if(box)return;
var m=document.querySelector("main");if(!m)return;
box=document.createElement("div");box.id="pasang-banner";
box.setAttribute("style","background:#e8f3ec;border:2px solid #1d6b3a;border-radius:14px;padding:14px;margin:0 0 12px;font-size:17px;line-height:1.45;color:#111");
var h=document.createElement("div");h.setAttribute("style","font-weight:700;font-size:18px;margin-bottom:6px");h.textContent="Pasang di layar utama HP";box.appendChild(h);
var t=document.createElement("div");t.id="pasang-teks";
if(ios){t.textContent="Supaya mudah dibuka seperti aplikasi: 1) Tekan tombol Bagikan (kotak dengan panah ke atas) di Safari. 2) Pilih Tambah ke Layar Utama. 3) Tekan Tambah."}
else{t.textContent="Supaya mudah dibuka seperti aplikasi: 1) Tekan titik tiga di pojok kanan atas Chrome. 2) Pilih Pasang aplikasi atau Tambahkan ke layar utama. 3) Tekan Pasang."}
box.appendChild(t);
var r=document.createElement("div");r.setAttribute("style","display:flex;gap:8px;margin-top:10px");
var bp=document.createElement("button");bp.type="button";bp.id="pasang-tombol";bp.textContent="PASANG SEKARANG";
bp.setAttribute("style","display:none;flex:1;min-height:48px;font-size:17px;font-weight:700;border:0;border-radius:12px;background:#1d6b3a;color:#fff");
bp.onclick=function(){if(!DP)return;DP.prompt();DP.userChoice.then(function(c){if(c&&c.outcome==="accepted"){simpanTutup();hapus()}DP=null;bp.style.display="none"}).catch(function(){})};
var bt=document.createElement("button");bt.type="button";bt.id="pasang-tutup";bt.textContent="TUTUP";
bt.setAttribute("style","flex:1;min-height:48px;font-size:17px;font-weight:700;border:2px solid #666;border-radius:12px;background:#fff;color:#111");
bt.onclick=function(){simpanTutup();hapus()};
r.appendChild(bp);r.appendChild(bt);box.appendChild(r);
m.insertBefore(box,m.firstChild);
if(DP)bp.style.display="block";
}
function hapus(){if(box&&box.parentNode)box.parentNode.removeChild(box);box=null}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();DP=e;buat();var b=document.getElementById("pasang-tombol");if(b)b.style.display="block"});
window.addEventListener("appinstalled",function(){simpanTutup();hapus()});
setTimeout(buat,1500);
})();
<\/script></body></html>
`, Z = `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Rekap Panen Kebun</title><style>:root{color-scheme:light;--hijau:#1d6b3a;--hijau2:#e8f3ec;--merah:#b42318;--merah2:#fdecea;--kuning:#8a5a00;--kuning2:#fff6dd;--abu:#666;--garis:#e2e2e2;--seri:#257de0}*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:16px;line-height:1.4;background:#f4f6f4;color:#191919}header{background:var(--hijau);color:#fff;padding:12px 14px;position:sticky;top:0;z-index:5}header h1{margin:0;font-size:19px}nav{display:flex;gap:4px;margin-top:10px;overflow-x:auto}nav button{flex:1;white-space:nowrap;border:none;background:#ffffff26;color:#fff;padding:9px 10px;border-radius:8px;font-size:15px;font-weight:600;cursor:pointer;font-family:inherit}nav button.aktif{background:#fff;color:var(--hijau)}main{max-width:760px;margin:0 auto;padding:10px 10px 60px}.kartu{background:#fff;border-radius:12px;padding:14px;margin:10px 0;border:1px solid var(--garis)}.layar{display:none}h2{font-size:17px;margin:0 0 8px}label{display:block;font-weight:600;margin:10px 0 4px}.bantu{font-size:13px;color:var(--abu);margin:2px 0 6px}input{width:100%;font-size:18px;padding:10px;border:2px solid #d6d6d6;border-radius:9px;font-family:inherit}.tbl{display:inline-block;padding:11px 16px;font-size:16px;font-weight:700;border:none;border-radius:9px;background:var(--hijau);color:#fff;cursor:pointer;font-family:inherit;text-decoration:none;text-align:center}.tbl.lebar{display:block;width:100%;margin-top:12px}.tbl.putih{background:#fff;color:#191919;border:2px solid #d6d6d6}.tbl.merah{background:#fff;color:var(--merah);border:2px solid #f0c8c4}.tbl.kecil{padding:7px 10px;font-size:14px}.pesan{border-radius:9px;padding:10px;margin:10px 0;font-weight:600;display:none}.pesan.salah{background:var(--merah2);color:var(--merah)}.pesan.ok{background:var(--hijau2);color:var(--hijau)}.angka{font-variant-numeric:tabular-nums;white-space:nowrap;text-align:right}.tiles{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.tile{background:#fff;border:1px solid var(--garis);border-radius:10px;padding:10px}.tile .l{font-size:13px;color:var(--abu)}.tile .v{font-size:20px;font-weight:800;font-variant-numeric:tabular-nums}.tile.utama{grid-column:span 2;background:var(--hijau2);border-color:#cfe5d7}.tile.utama .v{font-size:26px;color:var(--hijau)}.gulir{overflow-x:auto}table.data{border-collapse:collapse;width:100%;font-size:14px}table.data th,table.data td{padding:7px 8px;border-bottom:1px solid #eee}table.data th{text-align:right;font-size:12px;color:var(--abu);font-weight:600;background:#fafafa;position:sticky;top:0}table.data th:first-child,table.data td:first-child{text-align:left;position:sticky;left:0;background:#fff}table.data th:first-child{background:#fafafa}table.data tr.tot td{font-weight:800;border-top:2px solid #ccc}.panen .judul{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.panen .judul b{font-size:17px}.rincian{width:100%;border-collapse:collapse;margin-top:6px;font-size:15px}.rincian td{padding:4px 0;border-bottom:1px solid #f0f0f0}.rincian td:last-child{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.rincian tr.total td{font-weight:800;color:var(--hijau);font-size:17px;border-bottom:none}.tanda{display:flex;gap:6px;align-items:flex-start;border-radius:8px;padding:7px 9px;margin:6px 0;font-size:14px;font-weight:600}.tanda.bahaya{background:var(--merah2);color:var(--merah)}.tanda.waspada{background:var(--kuning2);color:var(--kuning)}.tanda.baik{background:var(--hijau2);color:var(--hijau)}.baris{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px}.baris input{flex:1;min-width:140px}.chip{display:inline-block;font-size:12px;font-weight:700;border-radius:20px;padding:2px 8px;margin-left:4px}.chip.bahaya{background:var(--merah2);color:var(--merah)}.chip.waspada{background:var(--kuning2);color:var(--kuning)}.grafik svg{width:100%;height:auto;display:block}.grafik .tip{font-size:14px;color:#191919;min-height:20px;margin-top:4px}.kosong{color:var(--abu);text-align:center;padding:30px 10px}.foto-besar{position:fixed;inset:0;background:#000000e6;display:none;align-items:center;justify-content:center;z-index:20;flex-direction:column}.foto-besar img{max-width:96vw;max-height:84vh}.foto-besar button{margin-top:10px}.mut{border-bottom:1px solid #eee;padding:10px 0}.mut-a{display:flex;justify-content:space-between;gap:8px;align-items:baseline}.mut-m{color:#1d6b3a;font-weight:800}.mut-k{color:#b42318;font-weight:800}.mut-s{font-size:13px;color:#666}.mut.batal .mut-b,.mut.batal .mut-a b{text-decoration:line-through;color:#888}.mut>div{margin-top:4px}code.link{display:block;word-break:break-all;background:#f3f3f3;border-radius:8px;padding:8px;font-size:13px}</style></head><body><header id="kepala" style="display:none"><h1>Rekap Panen Kebun</h1><select id="kebun-pilih" style="display:none;margin:6px 0;width:100%;font-size:16px;padding:8px"></select><nav><button data-t="bulan" class="aktif">Per Bulan</button><button data-t="panen">Per Panen</button><button data-t="kas">Kas</button><button data-t="grafik">Grafik</button><button data-t="atur">Pengaturan</button></nav></header><main><div id="v-muat" class="kartu">Memuat...</div><div id="v-setup" class="layar kartu"><h2>Pasang aplikasi (sekali saja)</h2><p class="bantu">Isi kode pemasangan yang diberikan, buat PIN 6 angka untuk masuk, dan nomor WhatsApp yang akan menerima laporan.</p><label for="s-kode">Kode pemasangan</label><input id="s-kode" autocomplete="off"><label for="s-pin">PIN baru (6 angka)</label><input id="s-pin" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password"><label for="s-pin2">Ulangi PIN</label><input id="s-pin2" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password"><label for="s-wa">Nomor WhatsApp penerima laporan</label><input id="s-wa" inputmode="tel" placeholder="0812xxxxxxxx"><div class="pesan salah" id="s-salah"></div><button class="tbl lebar" id="s-ok">Simpan &amp; Masuk</button></div><div id="v-login" class="layar kartu"><h2>Masuk</h2><label for="l-pin">PIN</label><input id="l-pin" type="password" inputmode="numeric" maxlength="6" autocomplete="current-password"><div class="pesan salah" id="l-salah"></div><button class="tbl lebar" id="l-ok">Masuk</button></div><div id="v-bulan" class="layar"></div><div id="v-panen" class="layar"></div><div id="v-kas" class="layar"></div><div id="v-grafik" class="layar"></div><div id="v-atur" class="layar"><div class="kartu"><h2>Link untuk pengelola kebun</h2><p class="bantu">Kirim link ini ke pengelola. Hanya orang yang punya link ini yang bisa mengirim laporan.</p><code class="link" id="a-link"></code><div class="baris"><button class="tbl kecil" id="a-salin">Salin link</button><a class="tbl kecil" id="a-kirim" target="_blank" rel="noopener">Kirim ke pengelola via WA</a><button class="tbl kecil merah" id="a-baru">Buat link baru</button></div><p class="bantu">"Buat link baru" membuat link lama tidak berlaku (pakai kalau link bocor ke orang lain).</p></div><div class="kartu"><h2>Nomor WA &amp; tarif</h2><label for="a-wa">Nomor WhatsApp penerima laporan</label><input id="a-wa" inputmode="tel"><label for="a-upah">Upah panen (Rp per kg)</label><input id="a-upah" inputmode="decimal"><label for="a-angkut">Muat &amp; angkut (Rp per kg)</label><input id="a-angkut" inputmode="decimal"><p class="bantu">Tarif baru hanya berlaku untuk laporan yang masuk sesudah disimpan. Laporan lama tetap memakai tarif saat itu.</p><div class="pesan" id="a-pesan"></div><button class="tbl lebar" id="a-simpan">Simpan</button></div><div class="kartu"><h2>Daftar kebun</h2><p class="bantu">Tulis satu nama kebun per baris (maksimal 10). Kalau hanya 1 kebun, pilihan kebun tidak muncul di form pengelola. Kas tetap satu untuk semua kebun. Jangan ganti nama kebun yang sudah dipakai laporan: laporan lama tetap memakai nama lamanya.</p><textarea id="a-kebun" rows="4"></textarea><div class="pesan" id="k-pesan"></div><button class="tbl lebar" id="k-simpan">Simpan daftar kebun</button></div><div class="kartu"><h2>Ganti PIN</h2><label for="p-lama">PIN lama</label><input id="p-lama" type="password" inputmode="numeric" maxlength="6"><label for="p-baru">PIN baru (6 angka)</label><input id="p-baru" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password"><div class="pesan" id="p-pesan"></div><button class="tbl lebar" id="p-ok">Ganti PIN</button></div><div class="kartu"><h2>Cadangan data</h2><p class="bantu">Unduh semua laporan dalam file CSV (bisa dibuka di Excel).</p><a class="tbl putih lebar" href="/api/ekspor.csv">Unduh CSV</a><button class="tbl merah lebar" id="a-keluar">Keluar</button></div></div></main><div class="foto-besar" id="foto-besar"><img alt="Foto"><button class="tbl putih" id="tutup-foto">Tutup</button></div><script>(function(){if(location.pathname.indexOf("/demo")===0){var bn=document.createElement("div");bn.style.cssText="background:#fff3cd;color:#664d03;padding:6px 10px;text-align:center;font-weight:700;font-size:13px";bn.textContent="MODE CONTOH: data fiktif, tidak disimpan, terpisah dari data asli";document.body.insertBefore(bn,document.body.firstChild)}var r=function(t){return document.getElementById(t)},g=null,KB="",L="bulan",I=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],J=["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],U=["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];function f(t){return Math.round(t).toLocaleString("id-ID")}function s(t){return(t<0?"-Rp":"Rp")+f(Math.abs(t))}function p(t,a){return Number(t).toFixed(a).replace(".",",")}function P(t){return String(t??"").replace(/[&<>"']/g,function(a){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]})}function N(t){var a=new Date(t+"T00:00:00");return U[a.getDay()]+", "+a.getDate()+" "+J[a.getMonth()]+" "+a.getFullYear()}function F(t){var a=t.split("-");return Number(a[2])+" "+J[Number(a[1])-1]}function R(t){var a=t.split("-");return I[Number(a[1])-1]+" "+a[0]}function _(t){return t=String(t||"").replace(/[^0-9]/g,""),t===""?null:Number(t)}function m(t,a){var n=a===void 0?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(a)};return n.credentials="same-origin",fetch((location.pathname.indexOf("/demo")===0?"/demo":"")+t,n).then(function(i){return i.json().then(function(e){return e._s=i.status,e})})}function w(t,a,n){t.textContent=a,t.className="pesan "+(n?"ok":"salah"),t.style.display=a?"block":"none"}function H(t){["v-muat","v-setup","v-login","v-bulan","v-panen","v-kas","v-grafik","v-atur"].forEach(function(a){r(a).style.display=a===t?"block":"none"}),r("kepala").style.display=/v-(bulan|panen|kas|grafik|atur)/.test(t)?"block":"none"}function X(){var t={};g.biaya.forEach(function(a){(t[a.panen_id]=t[a.panen_id]||[]).push(a)}),g.panen.forEach(function(a,n){var i=t[a.id]||[];a.tph=(g.tph||[]).filter(function(c){return c.panen_id===a.id}).map(function(c){return c.foto});a.bs=i,a.pendapatan=a.tonase*a.harga,a.upah=a.tonase*a.tarif_upah,a.angkut=a.tonase*a.tarif_angkut,a.biayaSah=0,a.biayaTanpa=0,i.forEach(function(c){c.foto?a.biayaSah+=c.jumlah:a.biayaTanpa+=c.jumlah}),a.bersih=a.pendapatan-a.upah-a.angkut-a.biayaSah,a.bjr=a.tonase/a.janjang,a.selisih=a.diterima==null?null:a.diterima-a.bersih;var kl=g.panen.filter(function(c){return(c.kebun||KD())===(a.kebun||KD())}),kn=kl.indexOf(a),e=kl.slice(Math.max(0,kn-6),kn),o=[];if(e.length>=2){var u=e.reduce(function(c,v){return c+v.tonase/v.janjang},0)/e.length;a.bjr<u*.85&&o.push({k:"bahaya",s:"BJR",m:"BJR "+p(a.bjr,1)+" kg, turun "+Math.round((1-a.bjr/u)*100)+"% dari rata-rata "+e.length+" panen sebelumnya ("+p(u,1)+" kg). Cek: buah mentah dipanen, atau janjang tercatat terlalu banyak."});var d=e.filter(function(c){return c.potongan!=null});if(a.potongan!=null&&d.length>=2){var h=d.reduce(function(c,v){return c+v.potongan},0)/d.length;a.potongan>h+3&&o.push({k:"waspada",s:"Potongan",m:"Potongan peron "+p(a.potongan,1)+"%, jauh di atas rata-rata "+p(h,1)+"%."})}}if(kn>0){var l=kl[kn-1].harga;a.harga<l*.9&&o.push({k:"bahaya",s:"Harga",m:"Harga "+s(a.harga)+"/kg, turun "+Math.round((1-a.harga/l)*100)+"% dari panen sebelumnya ("+s(l)+"). Bandingkan dengan harga peron lain."})}var rs=g.panen.filter(function(c){return c.tanggal===a.tanggal&&(c.kebun||KD())===(a.kebun||KD())});a.rit=rs.indexOf(a)+1,a.ritN=rs.length,a.ritN>3&&o.push({k:"waspada",s:"Rit banyak",m:"Ada "+a.ritN+" laporan penjualan (rit) di tanggal ini. Normalnya maksimal 3. Cocokkan dengan nota-nota asli."}),a.slip&&g.panen.some(function(c){return c.id!==a.id&&c.slip===a.slip})&&o.push({k:"bahaya",s:"No. slip",m:"No. slip "+a.slip+" juga dipakai laporan lain di tanggal berbeda. Cek nota aslinya."}),a.biayaTanpa>0&&o.push({k:"waspada",s:"Tanpa bukti",m:"Ada biaya tanpa foto bukti "+s(a.biayaTanpa)+". Tidak dihitung sebagai pengurang."}),a.selisih!=null&&a.selisih<0&&o.push({k:"bahaya",s:"Kurang setor",m:"Uang diterima kurang "+s(-a.selisih)+" dari yang wajib disetor."}),a.tanda=o})}function B(t){var a={n:t.length,hari:new Set(t.map(function(x){return x.tanggal})).size,janjang:0,tonase:0,pendapatan:0,upah:0,angkut:0,biayaSah:0,biayaTanpa:0,bersih:0,diterima:0,adaTerima:0,belumCatat:0,tanda:0};return t.forEach(function(n){a.janjang+=n.janjang,a.tonase+=n.tonase,a.pendapatan+=n.pendapatan,a.upah+=n.upah,a.angkut+=n.angkut,a.biayaSah+=n.biayaSah,a.biayaTanpa+=n.biayaTanpa,a.bersih+=n.bersih,a.tanda+=n.tanda.length,n.diterima!=null?(a.diterima+=n.diterima,a.adaTerima++):a.belumCatat++}),a.harga=a.tonase?a.pendapatan/a.tonase:0,a.bjr=a.janjang?a.tonase/a.janjang:0,a}function O(){var t=r("v-bulan");if(!g.panen.length){t.innerHTML='<div class="kartu kosong">Belum ada laporan panen.<br>Kirim link pengelola dari menu Pengaturan.</div>';return}var a={};g.panen.forEach(function(h){var l=h.tanggal.slice(0,7);(a[l]=a[l]||[]).push(h)});var n=Object.keys(a).sort().reverse(),i=n[0],e=B(a[i]),o='<div class="kartu"><h2>'+R(i)+' <span class="bantu">('+e.hari+' kali panen)</span></h2><div class="tiles"><div class="tile utama"><div class="l">Hasil bersih penjualan</div><div class="v">'+s(e.bersih)+'</div></div><div class="tile"><div class="l">Tonase</div><div class="v">'+f(e.tonase)+' kg</div></div><div class="tile"><div class="l">Janjang</div><div class="v">'+f(e.janjang)+'</div></div><div class="tile"><div class="l">Harga rata-rata</div><div class="v">'+s(e.harga)+'</div></div><div class="tile"><div class="l">BJR</div><div class="v">'+p(e.bjr,1)+' kg</div></div><div class="tile"><div class="l">Saldo kas pengelola</div><div class="v">'+s(g.saldo)+'</div></div><div class="tile"><div class="l">Tanda janggal</div><div class="v">'+e.tanda+"</div></div></div>"+""+"</div>";o+='<div class="kartu"><h2>Rekap semua bulan</h2><div class="gulir"><table class="data"><thead><tr><th>Bulan</th><th>Panen</th><th>Janjang</th><th>Tonase (kg)</th><th>Harga rata2</th><th>Pendapatan</th><th>Upah panen</th><th>Muat &amp; angkut</th><th>Biaya lain</th><th>Hasil bersih</th><th>BJR</th></tr></thead><tbody>';var u=[];n.forEach(function(h){var l=B(a[h]);u=u.concat(a[h]);var c=l.adaTerima===l.n?l.diterima-l.bersih:null;o+="<tr><td>"+R(h)+'</td><td class="angka">'+l.hari+'</td><td class="angka">'+f(l.janjang)+'</td><td class="angka">'+f(l.tonase)+'</td><td class="angka">'+s(l.harga)+'</td><td class="angka">'+s(l.pendapatan)+'</td><td class="angka">'+s(l.upah)+'</td><td class="angka">'+s(l.angkut)+'</td><td class="angka">'+s(l.biayaSah)+'</td><td class="angka"><b>'+s(l.bersih)+'</b></td><td class="angka">'+p(l.bjr,1)+"</td></tr>"});var d=B(u);o+='<tr class="tot"><td>Total</td><td class="angka">'+d.hari+'</td><td class="angka">'+f(d.janjang)+'</td><td class="angka">'+f(d.tonase)+'</td><td class="angka">'+s(d.harga)+'</td><td class="angka">'+s(d.pendapatan)+'</td><td class="angka">'+s(d.upah)+'</td><td class="angka">'+s(d.angkut)+'</td><td class="angka">'+s(d.biayaSah)+'</td><td class="angka">'+s(d.bersih)+'</td><td class="angka">'+p(d.bjr,1)+"</td></tr>",o+='</tbody></table></div><p class="bantu">Harga rata-rata = pendapatan &divide; tonase (rata-rata tertimbang). Biaya lain hanya yang ada foto bukti. Selisih hanya muncul kalau semua panen di bulan itu sudah dicatat uang diterimanya.</p></div>',t.innerHTML=o}function K(){var t=r("v-panen");if(!g.panen.length){t.innerHTML='<div class="kartu kosong">Belum ada laporan panen.</div>';return}var a="";g.panen.slice().reverse().forEach(function(n){var i=n.tanda.map(function(e){return'<span class="chip '+e.k+'">'+e.s+"</span>"}).join("");a+='<div class="kartu panen"><div class="judul"><b>'+N(n.tanggal)+'</b><span class="bantu">#'+n.id+((g.kebun_list||[]).length>1?" &middot; "+P(n.kebun||KD()):"")+(n.slip?" &middot; Slip "+P(n.slip):"")+(n.ritN>1?" &middot; rit "+n.rit+" dari "+n.ritN:"")+(n.pelapor?" &middot; "+P(n.pelapor):"")+"</span></div>"+(i?"<div>"+i+"</div>":""),n.tanda.forEach(function(e){a+='<div class="tanda '+e.k+'">&#9888; <span>'+P(e.m)+"</span></div>"}),a+='<table class="rincian"><tr><td>Janjang</td><td>'+f(n.janjang)+"</td></tr><tr><td>Tonase netto</td><td>"+f(n.tonase)+" kg</td></tr>"+(n.potongan!=null?"<tr><td>Potongan peron</td><td>"+p(n.potongan,1)+"%</td></tr>":"")+"<tr><td>BJR</td><td>"+p(n.bjr,1)+" kg/jjg</td></tr><tr><td>Harga</td><td>"+s(n.harga)+"/kg</td></tr><tr><td>Pendapatan</td><td>"+s(n.pendapatan)+"</td></tr><tr><td>Upah panen ("+s(n.tarif_upah)+"/kg)</td><td>-"+s(n.upah)+"</td></tr><tr><td>Muat &amp; angkut ("+s(n.tarif_angkut)+"/kg)</td><td>-"+s(n.angkut)+"</td></tr>",n.bs.forEach(function(e){a+="<tr><td>"+P(e.ket)+(e.foto?' <a href="#" data-foto="'+e.foto+'">[bukti]</a>':' <span class="chip waspada">tanpa bukti</span>')+"</td><td>"+(e.foto?"-"+s(e.jumlah):"<s>"+s(e.jumlah)+"</s>")+"</td></tr>"}),a+='<tr class="total"><td>Hasil bersih (masuk saldo kas)</td><td>'+s(n.bersih)+"</td></tr></table>",n.catatan&&(a+='<p class="bantu">Catatan: '+P(n.catatan)+"</p>"),n.selisih!=null&&(a+='<div class="tanda '+(n.selisih<0?"bahaya":"baik")+'">'+(n.selisih<0?"Kurang setor "+s(-n.selisih):n.selisih>0?"Lebih setor "+s(n.selisih):"Setoran pas")+"</div>"),a+='<div class="baris"><button class="tbl kecil putih" data-foto="'+n.foto_nota+'">Lihat nota peron</button>'+(n.tph||[]).map(function(e,i){return'<button class="tbl kecil putih" data-foto="'+e+'">Foto TPH '+(i+1)+'</button>'}).join("")+'<button class="tbl kecil merah" data-hapus="'+n.id+'">Batalkan laporan</button></div></div>'}),(g.panen_batal||[]).length&&(a+='<div class="kartu"><h2>Laporan dibatalkan</h2>'+g.panen_batal.map(function(n){return'<div class="mut batal"><div class="mut-a"><span>'+F(n.tanggal.slice(0,10))+" "+n.tanggal.slice(0,4)+'</span><b>'+f(n.tonase)+" kg x "+s(n.harga)+(n.slip?" &middot; slip "+P(n.slip):"")+'</b></div><div class="tanda waspada">DIBATALKAN '+F(n.batal_at.slice(0,10))+" "+n.batal_at.slice(0,4)+". Tidak dihitung di saldo maupun rekap.</div></div>"}).join("")+"</div>"),t.innerHTML=a}function W(t,a,n,i){var e=640,o=210,u=64,d=14,h=14,l=30,c=n.length,v=n.map(function(k){return k.y}),y=Math.min.apply(null,v),j=Math.max.apply(null,v),T=(j-y)*.15||j*.1||1;y=Math.max(0,y-T),j=j+T;function E(k){return c===1?u+(e-u-d)/2:u+k*(e-u-d)/(c-1)}function x(k){return h+(o-h-l)*(1-(k-y)/(j-y))}for(var b='<svg viewBox="0 0 '+e+" "+o+'" role="img" aria-label="'+t+'">',A=0;A<=3;A++){var D=y+(j-y)*A/3,C=x(D);b+='<line x1="'+u+'" x2="'+(e-d)+'" y1="'+C+'" y2="'+C+'" stroke="#ececec" stroke-width="1"/>',b+='<text x="'+(u-8)+'" y="'+(C+4)+'" text-anchor="end" font-size="13" fill="#666">'+i(D)+"</text>"}var $=Math.max(1,Math.ceil(c/6));n.forEach(function(k,S){(S%$===0||S===c-1)&&(b+='<text x="'+E(S)+'" y="'+(o-8)+'" text-anchor="middle" font-size="12" fill="#666">'+F(k.t)+"</text>")});var Q=n.map(function(k,S){return(S?"L":"M")+E(S).toFixed(1)+" "+x(k.y).toFixed(1)}).join(" ");return b+='<path d="'+Q+'" fill="none" stroke="#257de0" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>',n.forEach(function(k,S){b+='<circle cx="'+E(S)+'" cy="'+x(k.y)+'" r="4.5" fill="'+(k.janggal?"#b42318":"#257de0")+'" stroke="#fff" stroke-width="2"/>'}),b+='<line class="garis-silang" x1="0" x2="0" y1="'+h+'" y2="'+(o-l)+'" stroke="#999" stroke-width="1" visibility="hidden"/>',b+='<rect x="'+u+'" y="0" width="'+(e-u-d)+'" height="'+o+'" fill="transparent" class="area"/></svg>',{svg:b,X:E,n:c,W:e,pl:u,pr:d}}function Y(){var t=r("v-grafik");if(g.panen.length<2){t.innerHTML='<div class="kartu kosong">Grafik muncul setelah ada minimal 2 laporan panen.</div>';return}var a=[{j:"Tonase per panen",sat:"kg",f:function(i){return f(i)},ft:function(i){return f(i.tonase)+" kg"},y:function(i){return i.tonase},jg:function(){return!1}},{j:"BJR (berat rata-rata per janjang)",sat:"kg",f:function(i){return p(i,1)},ft:function(i){return p(i.bjr,1)+" kg/jjg"},y:function(i){return i.bjr},jg:function(i){return i.tanda.some(function(e){return e.s==="BJR"})}},{j:"Harga per kg",sat:"Rp",f:function(i){return f(i)},ft:function(i){return s(i.harga)+"/kg"},y:function(i){return i.harga},jg:function(i){return i.tanda.some(function(e){return e.s==="Harga"})}}];t.innerHTML="",a.forEach(function(i){var e=g.panen.map(function(v){return{t:v.tanggal,y:i.y(v),janggal:i.jg(v)}}),o=W(i.j,i.sat,e,i.f),u=document.createElement("div");u.className="kartu grafik",u.innerHTML="<h2>"+i.j+"</h2>"+o.svg+'<div class="tip">Sentuh grafik untuk melihat angka.</div>',t.appendChild(u);var d=u.querySelector("svg"),h=u.querySelector(".tip"),l=u.querySelector(".garis-silang");function c(v){for(var y=d.getBoundingClientRect(),j=(v.clientX-y.left)*o.W/y.width,T=0,E=1e9,x=0;x<o.n;x++){var b=Math.abs(o.X(x)-j);b<E&&(E=b,T=x)}var A=g.panen[T];l.setAttribute("x1",o.X(T)),l.setAttribute("x2",o.X(T)),l.setAttribute("visibility","visible"),h.innerHTML="<b>"+N(A.tanggal)+"</b>: "+i.ft(A)+(e[T].janggal?' <span class="chip bahaya">janggal</span>':"")}d.addEventListener("pointermove",c),d.addEventListener("pointerdown",c)});var n=document.createElement("p");n.className="bantu",n.textContent="Titik merah = panen yang ditandai janggal. Rincian angka ada di menu Per Panen.",t.appendChild(n)}function z(){var t=location.origin+(g.setting.token==="contoh"?"/demo/lapor":"/lapor/"+g.setting.token);r("a-link").textContent=t,r("a-kirim").href="https://wa.me/?text="+encodeURIComponent(\`Ini link untuk lapor panen kebun. Simpan baik-baik, jangan dibagikan ke orang lain:
\`+t),r("a-wa").value="0"+String(g.setting.wa||"").replace(/^62/,""),r("a-kebun").value=(g.kebun_list||[]).join(String.fromCharCode(10)),r("a-upah").value=g.setting.tarif_upah,r("a-angkut").value=g.setting.tarif_angkut}function zk(){var t=r("v-kas"),k=g.kas||[],a=0,i=0,e=0,o=0,u=0;(g.semua||g.panen).forEach(function(n){a+=n.bersih}),k.forEach(function(n){n.batal||(n.arah==="masuk"?i+=n.jumlah:(e+=n.jumlah,n.ke_pemilik&&(o+=n.jumlah,n.diterima&&(u+=n.jumlah))))});var h='<div class="kartu"><h2>Saldo kas di pengelola</h2><div class="tiles"><div class="tile utama"><div class="l">Seharusnya ada di tangan pengelola</div><div class="v">'+s(g.saldo)+'</div></div><div class="tile"><div class="l">Hasil bersih penjualan</div><div class="v">'+s(a)+'</div></div><div class="tile"><div class="l">Uang masuk (dicatat)</div><div class="v">'+s(i)+'</div></div><div class="tile"><div class="l">Uang keluar (dicatat)</div><div class="v">'+s(e)+'</div></div><div class="tile"><div class="l">Diserahkan ke Mas</div><div class="v">'+s(o)+'</div></div><div class="tile"><div class="l">Sudah Mas terima</div><div class="v">'+s(u)+'</div></div><div class="tile"><div class="l">Belum dicentang Mas</div><div class="v">'+s(o-u)+'</div></div></div><p class="bantu">Saldo = hasil bersih semua penjualan + uang masuk - uang keluar. Samakan dengan uang tunai yang dipegang pengelola.</p></div>';var y=[];(g.semua||g.panen).forEach(function(n){y.push({d:n.tanggal,o:0,i:n.id,k:"Penjualan TBS "+f(n.tonase)+" kg x "+s(n.harga)+" (hasil bersih)",m:n.bersih,x:0})}),k.forEach(function(n){y.push({d:n.tanggal,o:1,i:n.id,k:n,m:n.arah==="masuk"?n.jumlah:0,x:n.arah==="keluar"?n.jumlah:0})}),y.sort(function(m1,m2){return m1.d<m2.d?-1:m1.d>m2.d?1:m1.o-m2.o||m1.i-m2.i});var c=0,tm=0,tx=0;y.forEach(function(n){var b0=typeof n.k!=="string"&&n.k.batal;b0||(c+=n.m-n.x,tm+=n.m,tx+=n.x),n.s=c,n.b=b0}),h+='<div class="kartu"><h2>Buku mutasi kas</h2><p class="bantu">Terbaru di atas. Penjualan masuk otomatis dari laporan penjualan (hasil bersih). Baris lain dari catatan uang masuk dan keluar pengelola.</p>';if(!y.length)h+='<p class="kosong">Belum ada mutasi.</p>';else{y.slice().reverse().forEach(function(n){var z=typeof n.k==="string"?null:n.k,kt=z?P(z.ket)+(z.pelapor?" ("+P(z.pelapor)+")":""):P(n.k),am=n.m?'<b class="mut-m">+'+s(n.m)+"</b>":'<b class="mut-k">-'+s(n.x)+"</b>";h+='<div class="mut'+(n.b?" batal":"")+'"><div class="mut-a"><span>'+F(n.d)+" "+n.d.slice(0,4)+"</span>"+am+'</div><div class="mut-b">'+kt+"</div>"+(n.b?'<div class="tanda waspada">DIBATALKAN '+F(z.batal_at.slice(0,10))+" "+z.batal_at.slice(0,4)+". Tidak dihitung di saldo.</div>":'<div class="mut-s">Saldo: <b>'+s(n.s)+"</b></div>")+(z&&!n.b&&z.ke_pemilik?'<div><span class="chip waspada">Diserahkan ke pemilik</span> <label><input type="checkbox" data-kt="'+z.id+'"'+(z.diterima?" checked":"")+' style="width:auto"> Sudah saya terima</label></div>':"")+(z&&!n.b?'<div><button class="tbl kecil merah" data-kh="'+z.id+'">Batalkan</button></div>':"")+"</div>"}),h+='<div class="tiles" style="margin-top:10px"><div class="tile"><div class="l">Total masuk</div><div class="v">'+s(tm)+'</div></div><div class="tile"><div class="l">Total keluar</div><div class="v">'+s(tx)+'</div></div><div class="tile utama"><div class="l">Saldo akhir buku</div><div class="v">'+s(c)+"</div></div></div>",h+=Math.round(c)===g.saldo?'<p class="bantu">Saldo akhir sama dengan ringkasan di atas.</p>':'<div class="tanda bahaya">Saldo akhir buku ('+s(c)+") berbeda dari ringkasan ("+s(g.saldo)+"). Mohon periksa.</div>"}t.innerHTML=h+"</div>"}function KD(){return(g.kebun_list||[])[0]||""}function KP(){var s=r("kebun-pilih"),l=(g.kebun_list||[]).slice();g.panen.forEach(function(c){c.kebun&&l.indexOf(c.kebun)<0&&l.push(c.kebun)});if(l.length<2){s.style.display="none",KB="";return}s.style.display="block",s.innerHTML='<option value="">Semua kebun</option>'+l.map(function(k){return'<option value="'+P(k)+'"'+(k===KB?" selected":"")+">"+P(k)+"</option>"}).join("")}function G(){g.semua&&(g.panen=g.semua),X(),KP(),g.semua=g.panen,g.panen=KB?g.semua.filter(function(c){return(c.kebun||KD())===KB}):g.semua,O(),K(),Y(),z(),zk(),H("v-"+L)}function M(){return m("/api/data").then(function(t){if(t._s===401){H("v-login");return}g=t,G()})}document.querySelectorAll("nav button").forEach(function(t){t.onclick=function(){document.querySelectorAll("nav button").forEach(function(a){a.classList.remove("aktif")}),t.classList.add("aktif"),L=t.getAttribute("data-t"),H("v-"+L),window.scrollTo(0,0)}}),document.addEventListener("click",function(t){var a=t.target.closest("[data-foto],[data-simpan],[data-hapus]");if(a){if(t.preventDefault(),a.hasAttribute("data-foto")){var n=r("foto-besar");n.querySelector("img").src=(location.pathname.indexOf("/demo")===0?"/demo":"")+"/api/foto/"+a.getAttribute("data-foto"),n.style.display="flex"}else if(a.hasAttribute("data-simpan")){var i=a.getAttribute("data-simpan"),e=document.querySelector('[data-terima="'+i+'"]');a.textContent="...",m("/api/diterima",{id:Number(i),diterima:_(e.value)}).then(function(u){u.ok||alert(u.pesan);var d=window.scrollY;return M().then(function(){window.scrollTo(0,d)})})}else if(a.hasAttribute("data-hapus")){var o=a.getAttribute("data-hapus");if(!confirm("Batalkan laporan penjualan #"+o+"? Laporan tetap terlihat tapi dicoret dan tidak dihitung di saldo maupun rekap. Tidak bisa diaktifkan lagi. Pakai ini kalau laporan salah, lalu minta pengelola mengirim ulang."))return;m("/api/panen-batal",{id:Number(o)}).then(function(u){u.ok||alert(u.pesan),M()})}}}),document.addEventListener("input",function(t){if(t.target.hasAttribute&&t.target.hasAttribute("data-terima")){var a=_(t.target.value);t.target.value=a==null?"":f(a)}}),document.addEventListener("change",function(t){var a=t.target;a.hasAttribute&&a.hasAttribute("data-kt")&&m("/api/kas-terima",{id:Number(a.getAttribute("data-kt")),diterima:a.checked}).then(function(u){u.ok||alert(u.pesan),M()})}),document.addEventListener("click",function(t){var a=t.target.closest("[data-kh]");a&&(t.preventDefault(),confirm("Batalkan catatan uang ini? Catatan tetap terlihat tapi tidak dihitung di saldo, dan tidak bisa diaktifkan lagi.")&&m("/api/kas-batal",{id:Number(a.getAttribute("data-kh"))}).then(function(u){u.ok||alert(u.pesan),M()}))}),r("tutup-foto").onclick=function(){r("foto-besar").style.display="none"},r("s-ok").onclick=function(){var t=r("s-salah");if(!/^\\d{6}$/.test(r("s-pin").value))return w(t,"PIN harus 6 angka.");if(r("s-pin").value!==r("s-pin2").value)return w(t,"Ulangi PIN tidak sama.");m("/api/setup",{kode:r("s-kode").value,pin:r("s-pin").value,wa:r("s-wa").value}).then(function(a){if(!a.ok)return w(t,a.pesan);L="atur",document.querySelectorAll("nav button").forEach(function(n){n.classList.toggle("aktif",n.getAttribute("data-t")==="atur")}),M()})};function q(){m("/api/login",{pin:r("l-pin").value}).then(function(t){if(!t.ok)return w(r("l-salah"),t.pesan);r("l-pin").value="",M()})}r("l-ok").onclick=q,r("l-pin").addEventListener("keydown",function(t){t.key==="Enter"&&q()}),r("a-salin").onclick=function(){var t=r("a-link").textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){r("a-salin").textContent="Tersalin"},function(){prompt("Salin link ini:",t)})},r("a-baru").onclick=function(){confirm("Buat link baru? Link lama langsung tidak bisa dipakai. Anda harus mengirim link baru ke pengelola.")&&m("/api/link-baru",{}).then(function(){M()})},r("kebun-pilih").onchange=function(){KB=this.value,G()},r("k-simpan").onclick=function(){m("/api/kebun",{daftar:r("a-kebun").value}).then(function(t){w(r("k-pesan"),t.ok?"Tersimpan.":t.pesan,t.ok),t.ok&&M().then(function(){w(r("k-pesan"),"Tersimpan.",!0)})})},r("a-simpan").onclick=function(){m("/api/pengaturan",{wa:r("a-wa").value,tarif_upah:r("a-upah").value,tarif_angkut:r("a-angkut").value}).then(function(t){w(r("a-pesan"),t.ok?"Tersimpan.":t.pesan,t.ok),t.ok&&M().then(function(){w(r("a-pesan"),"Tersimpan.",!0)})})},r("p-ok").onclick=function(){m("/api/ganti-pin",{lama:r("p-lama").value,baru:r("p-baru").value}).then(function(t){w(r("p-pesan"),t.ok?"PIN sudah diganti.":t.pesan,t.ok),t.ok&&(r("p-lama").value="",r("p-baru").value="")})},r("a-keluar").onclick=function(){m("/api/logout",{}).then(function(){location.reload()})},m("/api/status").then(function(t){t.siap?t.masuk?M():H("v-login"):H("v-setup")}).catch(function(){r("v-muat").textContent="Tidak ada sinyal. Coba lagi nanti."})})();<\/script></body></html>
`, aa = ["CREATE TABLE IF NOT EXISTS setting (k TEXT PRIMARY KEY, v TEXT)", "CREATE TABLE IF NOT EXISTS foto (id INTEGER PRIMARY KEY AUTOINCREMENT, data TEXT NOT NULL, dibuat TEXT)", "CREATE TABLE IF NOT EXISTS panen (id INTEGER PRIMARY KEY AUTOINCREMENT, idem TEXT UNIQUE, tanggal TEXT NOT NULL, janjang INTEGER NOT NULL, tonase INTEGER NOT NULL, potongan REAL, harga REAL NOT NULL, tarif_upah REAL NOT NULL, tarif_angkut REAL NOT NULL, foto_nota INTEGER NOT NULL, pelapor TEXT, catatan TEXT, diterima REAL, dibuat TEXT, batal INTEGER NOT NULL DEFAULT 0, batal_at TEXT, slip TEXT, kebun TEXT)", "CREATE TABLE IF NOT EXISTS biaya (id INTEGER PRIMARY KEY AUTOINCREMENT, panen_id INTEGER NOT NULL, jumlah REAL NOT NULL, ket TEXT NOT NULL, foto INTEGER)", "CREATE TABLE IF NOT EXISTS foto_tph (id INTEGER PRIMARY KEY AUTOINCREMENT, panen_id INTEGER NOT NULL, foto INTEGER NOT NULL)", "CREATE TABLE IF NOT EXISTS kas (id INTEGER PRIMARY KEY AUTOINCREMENT, idem TEXT UNIQUE, tanggal TEXT NOT NULL, arah TEXT NOT NULL, jumlah REAL NOT NULL, ket TEXT NOT NULL, ke_pemilik INTEGER NOT NULL DEFAULT 0, diterima INTEGER NOT NULL DEFAULT 0, pelapor TEXT, dibuat TEXT)", "INSERT OR IGNORE INTO kas(idem,tanggal,arah,jumlah,ket,ke_pemilik,diterima,dibuat) SELECT 'mig-'||id,tanggal,'keluar',diterima,'Setoran dari catatan lama',1,1,dibuat FROM panen WHERE diterima IS NOT NULL", "UPDATE panen SET diterima=NULL WHERE diterima IS NOT NULL"];
function b(t, n, a) {
  const i = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
  if (a) for (const r in a) i[r] = a[r];
  return new Response(JSON.stringify(t), { status: n || 200, headers: i });
}
const zzIk = { "180": "iVBORw0KGgoAAAANSUhEUgAAALQAAAC0AgMAAABAo+6hAAAADFBMVEXN3tQdazocazkUZTLwixdoAAAD6klEQVR42u2YT4gbVRjAfzP5M7AW2UPYLEVCEemuaGEunp2bl1KCS3aDVoiCQqpIDp5W2T6seCrbUP9QT4ayh+5it0EWb8JAj13qgLK7RYoe1iVpc4ga0ubPzniYbZImmZkXrCI4cxgek1++eXzzfu/7eEqGCS6VkA7pkA7pkP5/0mkAYnK0ugXAU0KKPnlEr0nRC20AcqtStN4FoN42JOgohwJQDUcmtm1QAuIoMrFtgQk4qCKAngew2AMSxAGe86FfKwL7tIEcCUB9w4euLgMVukCdWeDqKW9aFVfX4BBboBrocPwV2/CObTopgW04JeIoBdS3TbxpB6rrblIcVME7L+J4z0QDLpSwqJAgwtRnQMk3385Jsc89ciSVL8q++W5bwG/rFbrUmZ07DcRzg4DyWKc0f9OEWENTdvLm6y8VQPloz3smd7aAzrOGc9lUvioAqVmfr+O8mwYODH5EPQ3Edky8ZwLzFwBI1ABY2fVfg3caALhwcmno1+HYTP3ey5vSyAWt7+Z7veGpXLANW73RLxLupPuvCaYVMWhoIN3PsGP8vV0z8sLwg58AEk2AzsOg2FEA8gBMP+H9uzswrgfS9sA6KUjO5H3JmTgGoGA8nnpPWgDqigDUYJoyEMECpiRWVQNIsg8ck6AfAFmqwLYE3bbQTtCy0ArB9DnjRuY7c+PlzUxTWQ+ij39Z2Tl35fnFyu56dm5pbewi6l9v6tptwau6trqkLujfnvGNreq0SsR0Wr8S12kJXzoGXGMKuEYSyPnSCeAex4AqZ4E9XzoHdEkDh9SBth+tFAD7Y9G7D9X6IdqtPmbvjh/tEm6p+fSobvns3wPPpvt/96AjA2OXtp6Y8/aI8IXA2Pb47WGUNuh97uVeSj1nMiC8exd+sdN94VfEaMM5RJeACGUgjgVut+RJ14AkDWCa/UeNlifdMSDLA+AiVVBKvrRdRDtB20Ir07KIC//acDd16Ru4m7q1CbWZW5v+zrsL9Wk+6S9aH+ff0rXbQlnQtVUz2Pm4TqtEtOd80ZdWhpxPSzjfncj5XOj8v+98bSLnVySddyZy/vw/6fzDiZz/E9iWcf7zR84XaFnMBDj/c+rS9Y3736d+uL5xf3vmZoDzB/krc4uVg3x2brGymz8b1K3Dh7q2airLunZGoj9xi7ym00pL0H3hP5Cg3SL/zFGHJdPbH6LL9fZqX3hbBMc2B7SX7GMvS/axam+Hg2IgHR3RPuztnWJP+LhEb+8etZRGhR9L14BpoqPCj6U7BlykOSr8+JOcIlqZzmiRH5/BrzNN4EbmD6nzqoN8FtgZEX688+FJZUiHdEiHdEj/R+i/ADp5XbFjq2MLAAAAAElFTkSuQmCC", "192": "iVBORw0KGgoAAAANSUhEUgAAAMAAAADAAgMAAAAvsoSUAAAADFBMVEXQ4NYdazocazkTZDGZiD0jAAAE7UlEQVR42u2ZT4gbVRjAf2+STEIIuKLtrjVuFxFaWw85FQ89vHv3EGnt9rDoSGurFEsQFSoIc7EiSInUgl3RDhqkgqU5rAe9OAcR8bRgW1REwrqtm9bCFrbbzSSZ52FWNyTz5/UgFJy9ZGZnf/O99837fnnfrHiWe/sxSIEUSIEUSIEU+B8BR4KPJ3UB43TwecDWBLZ+IwGMEw1N4LCSALjv6wFGDQfA5K7UAhQ0APK6WVJ1VgFKmK7eHBw8AAszOcITAKt4EkSNnQATcYD43QY6KAnCRQLGy7FA+xzggQMmWMDR3TJuSO6ZBihJA/IYNhTPqDjAQE3aG2kqkQPxdhM3BshC+4uNNFmYsKMMrRhAAe84rOJJUWOC4k8QG6EAdHfJDkoKl6o42wSWYoA7Elhc9sAxwdoxDYi9MUB/HlDvfiKZzyNO7XeBybgsqeN1wNtVZ6mEOVcBclfj5sDaLQksOngW5j6Ak1b84vtlHlAf0G2ScYFHx4f+QAzvjIu3mwNnuRUraXmvvTJ4NjygsHqYG8j7+MzIZTG6WS989u/h6y2dihuY5gWtEv0r9DAGqG0e+lrAQFq7OoAxsBSUra17IfV17wLkqv8U1H8QIRi9qw/ITUDoRyhMaUfwbYCxLIChldYxgMLShqc0AAegmgu+hHSAdUBYngTKWsBtwLB9G9irBfRd2AbzkKmMXs3sHv3dje/F5wt4D7bKPZ0Ij8g/rzznmPW7X838II4kA8UdbW/ulDH3pn3009qxj51ECZwv5RZsJs5w8jeMTnP7noQIxjRdBw7DaTCbLNoJgOnCOYwaeDb7QTkJwDhwB8MF5TAWYpphYBbo2xmAhiGBGwlAE8B5GGDVDBOHEaYMdwqgo8LEYYQZYEkCiEKYB4yw0+wKQG8MgHoskI2op4SaXglqtXePG12hI4HewChEdiBcFNAfvWUlFgiGMTEGkF3e9Fr0HCSADPatImwmRpjFprIAY50wlw1HaAFCLgNMCBmy3R0GLgOm3QVw/DrwUALQBrbiL0DGpgEcSgA6C3AIGrAN2pCfSgDURTk+BTeruZ+hc1m84SYtjV+/XXRh7ZJngfrIP5S4lh4XkxKKz5gOiBfFh0mAmKHdgi3N7k7IP8WcTADyFbgAs3AdxqHT0tDMDYwK9G1mNTRTBjw7B2AZtY0HEwdUAOVOACwrN2TBD0vABmj1AFbym8sxQTNNC8DramgmuLweaKa8eYtIIDNaogsaXgrqXvW0vTQ4PC0vBTc1stpeCtFgpATY1HCg5MFdaaRmyi6AWtfRTOClJYB84KWEJ10FsJYByh5ALiFLDSBj9wGmfRfYqqGZIr4EYdHU0Iwn4SV8B0ybWyCSWhp/npwFb8Gr4FWZTNo6cPzs1/a2eufO87Nmwz9x8GpyS7PlZnHPj2u5fU3nhfPWgS81eiC2vydea1H4w33saa3FJ0qoCzDuck3vRUjGhuswDf6CFvAA0LcNCXynBRQg6KeHe+8owAJodgleWGgAKwDr5Yh6CumybICVXpjFYiSw3rrHLitomu6rLityyxQVIa8/aX8wglZaqwCl1TBlxHRZsx39LisLYHkhqo8A2oDhKjvEMeGAJ6HkqkqIY8IBfx6OwUVGHRPxHI5XZyzwruSuEjHD4dczl7xZ8Oe8g2GLLP2/aAqkQAqkQAqkwH0L/A2/9H/GBnSyLwAAAABJRU5ErkJggg==", "512": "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" };
function zzMf(s) {
  const i = function(n, u) {
    return { src: "/ikon-" + n + ".png", sizes: n + "x" + n, type: "image/png", purpose: u };
  };
  return new Response(JSON.stringify({ name: "Laporan Panen", short_name: "Laporan Panen", id: s, start_url: s, scope: s.indexOf("/demo") === 0 ? "/demo/" : "/lapor/", display: "standalone", orientation: "portrait", background_color: "#ffffff", theme_color: "#1d6b3a", lang: "id", icons: [i("192", "any"), i("512", "any"), i("512", "maskable")] }), { headers: { "content-type": "application/manifest+json; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex", "referrer-policy": "no-referrer" } });
}
function D(t) {
  return new Response(t, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex", "referrer-policy": "no-referrer" } });
}
function o(t, n) {
  return b({ ok: false, pesan: t }, n || 400);
}
let F = false;
async function ta(t) {
  F || (await t.batch(aa.map(function(n) {
    return t.prepare(n);
  })), F = true, await zzAlt(t));
}
async function p(t, n) {
  const a = await t.prepare("SELECT v FROM setting WHERE k=?").bind(n).first();
  return a ? a.v : null;
}
async function f(t, n, a) {
  await t.prepare("INSERT INTO setting(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(n, String(a)).run();
}
function A(t) {
  return Array.from(new Uint8Array(t)).map(function(n) {
    return n.toString(16).padStart(2, "0");
  }).join("");
}
function w(t) {
  const n = new Uint8Array(t);
  return crypto.getRandomValues(n), A(n);
}
async function N(t, n) {
  const a = await crypto.subtle.importKey("raw", new TextEncoder().encode(t), "PBKDF2", false, ["deriveBits"]), i = new Uint8Array(n.match(/../g).map(function(d) {
    return parseInt(d, 16);
  })), r = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: i, iterations: 1e5 }, a, 256);
  return A(r);
}
async function z(t, n) {
  const a = await crypto.subtle.importKey("raw", new TextEncoder().encode(t), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return A(await crypto.subtle.sign("HMAC", a, new TextEncoder().encode(n)));
}
function E(t, n) {
  if (typeof t != "string" || typeof n != "string" || t.length !== n.length) return false;
  let a = 0;
  for (let i = 0; i < t.length; i++) a |= t.charCodeAt(i) ^ n.charCodeAt(i);
  return a === 0;
}
async function I(t) {
  const n = await p(t, "sesi_rahasia"), a = String(Date.now() + 720 * 3600 * 1e3);
  return a + "." + await z(n, a);
}
async function J(t, n) {
  const i = (t.headers.get("cookie") || "").match(/(?:^|;\s*)sesi=([^;]+)/);
  if (!i) return false;
  const r = i[1].split(".");
  if (r.length !== 2 || Number(r[0]) < Date.now()) return false;
  const d = await p(n, "sesi_rahasia");
  return d ? E(r[1], await z(d, r[0])) : false;
}
function R(t, n) {
  return "sesi=" + t + "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=" + n;
}
function W(t) {
  let n = String(t || "").replace(/\D/g, "");
  return n.startsWith("0") && (n = "62" + n.slice(1)), n.startsWith("8") && (n = "62" + n), n;
}
function m(t) {
  return t == null || t === "" ? NaN : Number(String(t).replace(",", "."));
}
function K(t) {
  return typeof t == "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(t) && t.length < 19e5;
}
function y(t) {
  return "Rp" + Math.round(t).toLocaleString("id-ID");
}
function G(t) {
  return Math.round(t).toLocaleString("id-ID");
}
const na = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"], ea = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
function X(t) {
  const n = /* @__PURE__ */ new Date(t + "T00:00:00Z");
  return na[n.getUTCDay()] + ", " + n.getUTCDate() + " " + ea[n.getUTCMonth()] + " " + n.getUTCFullYear();
}
function _(t, n) {
  const a = t.tonase * t.harga, i = t.tonase * t.tarif_upah, r = t.tonase * t.tarif_angkut;
  let d = 0, x = 0;
  return n.forEach(function(e) {
    e.foto ? d += e.jumlah : x += e.jumlah;
  }), { pendapatan: a, upah: i, angkut: r, biayaSah: d, biayaTanpa: x, bersih: a - i - r - d, bjr: t.janjang ? t.tonase / t.janjang : 0 };
}
function Y(t, n, a) {
  const i = [];
  i.push("*LAPORAN PANEN #" + t.id + "*"), i.push("Tanggal: " + X(t.tanggal)), t.kebun && i.push("Kebun: " + t.kebun), t.slip && i.push("No. slip: " + t.slip), t.pelapor && i.push("Pelapor: " + t.pelapor), i.push(""), i.push("Janjang: " + G(t.janjang) + " janjang"), i.push("Tonase (netto nota): " + G(t.tonase) + " kg"), t.potongan !== null && !isNaN(t.potongan) && i.push("Potongan peron: " + String(t.potongan).replace(".", ",") + "%"), i.push("Harga: " + y(t.harga) + "/kg"), i.push("BJR: " + a.bjr.toFixed(1).replace(".", ",") + " kg/janjang"), i.push(""), i.push("Pendapatan: " + y(a.pendapatan)), i.push("Upah panen (" + y(t.tarif_upah) + "/kg): -" + y(a.upah)), i.push("Muat & angkut (" + y(t.tarif_angkut) + "/kg): -" + y(a.angkut)), n.forEach(function(d) {
    d.foto && i.push("Biaya " + d.ket + ": -" + y(d.jumlah));
  });
  const r = n.filter(function(d) {
    return !d.foto;
  });
  return r.length && (i.push(""), i.push("Biaya TANPA bukti (tidak dihitung):"), r.forEach(function(d) {
    i.push("- " + d.ket + ": " + y(d.jumlah));
  })), i.push(""), i.push("*HASIL BERSIH (masuk saldo kas): " + y(a.bersih) + "*"), i.push(""), i.push("Foto nota, foto buah TPH" + (n.some(function(d) {
    return d.foto;
  }) ? " & bukti biaya" : "") + " sudah tersimpan di aplikasi."), t.catatan && i.push("Catatan: " + t.catatan), i.join(`
`);
}
async function zzAlt(t) {
  for (const q of ["ALTER TABLE kas ADD COLUMN batal INTEGER NOT NULL DEFAULT 0", "ALTER TABLE kas ADD COLUMN batal_at TEXT", "ALTER TABLE panen ADD COLUMN batal INTEGER NOT NULL DEFAULT 0", "ALTER TABLE panen ADD COLUMN batal_at TEXT", "ALTER TABLE panen ADD COLUMN slip TEXT", "ALTER TABLE panen ADD COLUMN kebun TEXT"]) try {
    await t.prepare(q).run();
  } catch {
  }
  try {
    const r = await t.prepare("SELECT sql FROM sqlite_master WHERE type='table' AND name='panen'").first();
    if (r && /tanggal TEXT NOT NULL UNIQUE/.test(r.sql)) {
      const C = "id,idem,tanggal,janjang,tonase,potongan,harga,tarif_upah,tarif_angkut,foto_nota,pelapor,catatan,diterima,dibuat,batal,batal_at,slip,kebun";
      await t.batch([t.prepare("DROP TABLE IF EXISTS panen_n"), t.prepare("CREATE TABLE panen_n (id INTEGER PRIMARY KEY AUTOINCREMENT, idem TEXT UNIQUE, tanggal TEXT NOT NULL, janjang INTEGER NOT NULL, tonase INTEGER NOT NULL, potongan REAL, harga REAL NOT NULL, tarif_upah REAL NOT NULL, tarif_angkut REAL NOT NULL, foto_nota INTEGER NOT NULL, pelapor TEXT, catatan TEXT, diterima REAL, dibuat TEXT, batal INTEGER NOT NULL DEFAULT 0, batal_at TEXT, slip TEXT, kebun TEXT)"), t.prepare("INSERT INTO panen_n(" + C + ") SELECT " + C + " FROM panen"), t.prepare("DROP TABLE panen"), t.prepare("ALTER TABLE panen_n RENAME TO panen")]);
    }
  } catch {
  }
  try {
    await t.prepare("CREATE UNIQUE INDEX IF NOT EXISTS ux_panen_slip ON panen(tanggal,slip) WHERE batal=0 AND slip IS NOT NULL").run();
  } catch {
  }
}
async function zzKb(a) {
  try {
    const v = JSON.parse(await p(a, "kebun_list") || "null");
    if (Array.isArray(v) && v.length) return v;
  } catch {
  }
  return ["Kebun utama"];
}
async function zzBuku(a) {
  const PN = (await a.prepare("SELECT id,tanggal,slip,kebun,tonase,harga,tarif_upah,tarif_angkut,janjang FROM panen WHERE batal=0 ORDER BY tanggal,id").all()).results, BY = (await a.prepare("SELECT panen_id,jumlah,foto FROM biaya").all()).results, KS = (await a.prepare("SELECT id,tanggal,arah,jumlah,ket,ke_pemilik,diterima,pelapor,batal,batal_at FROM kas ORDER BY tanggal,id").all()).results;
  return { panen: PN.map(function(x) {
    const bs = BY.filter(function(y2) {
      return y2.panen_id === x.id;
    });
    return { id: x.id, tanggal: x.tanggal, slip: x.slip, kebun: x.kebun, tonase: x.tonase, harga: x.harga, bersih: Math.round(_(x, bs).bersih) };
  }), kas: KS, saldo: await zzSaldo(a) };
}
async function zzSaldo(a) {
  const P = (await a.prepare("SELECT id,tonase,harga,tarif_upah,tarif_angkut FROM panen WHERE batal=0").all()).results, B = (await a.prepare("SELECT panen_id,jumlah,foto FROM biaya").all()).results, K2 = (await a.prepare("SELECT arah,jumlah FROM kas WHERE batal=0").all()).results;
  let s = 0;
  P.forEach(function(x) {
    s += _(x, B.filter(function(y2) {
      return y2.panen_id === x.id;
    })).bersih;
  });
  K2.forEach(function(x) {
    s += x.arah === "masuk" ? x.jumlah : -x.jumlah;
  });
  return Math.round(s);
}
async function zzKas(a, n) {
  return (await a.prepare("SELECT id,tanggal,arah,jumlah,ket,ke_pemilik,diterima,pelapor FROM kas WHERE batal=0 ORDER BY id DESC LIMIT ?").bind(n).all()).results;
}
function zzDemoData() {
  const day = function(n) {
    return new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
  }, R0 = [[75, 980, 6420, 2950, 3], [60, 1010, 6700, 2980, 3], [45, 990, 6550, 3e3, 3.5], [30, 1e3, 6600, 3010, 3], [15, 1120, 6150, 2700, 6.5], [2, 990, 6500, 3020, 3]], panen = [], biaya = [], tph = [], kas = [];
  R0.forEach(function(x, i) {
    panen.push({ id: i + 1, tanggal: day(x[0]), janjang: x[1], tonase: x[2], potongan: x[4], harga: x[3], tarif_upah: 200, tarif_angkut: 30, foto_nota: i + 1, pelapor: "Bu Sri (contoh)", slip: "DEMO-" + (1001 + i), kebun: i % 3 === 2 ? "Kebun Blok B" : "Kebun Blok A", catatan: i === 4 ? "Buah banyak mentah, hujan (contoh)" : null, diterima: null, dibuat: day(x[0]) });
  });
  panen.push({ id: 7, tanggal: day(2), janjang: 410, tonase: 2650, potongan: 3, harga: 3020, tarif_upah: 200, tarif_angkut: 30, foto_nota: 11, pelapor: "Bu Sri (contoh)", slip: "DEMO-1007", kebun: "Kebun Blok B", catatan: "Rit ke-2 di hari yang sama (contoh)", diterima: null, dibuat: day(2) });
  biaya.push({ id: 1, panen_id: 2, jumlah: 15e4, ket: "Beli racun rumput", foto: 7 }, { id: 2, panen_id: 5, jumlah: 2e5, ket: "Perbaikan jalan kebun", foto: null });
  tph.push({ panen_id: 2, foto: 8 }, { panen_id: 2, foto: 9 }, { panen_id: 6, foto: 10 });
  kas.push({ id: 7, tanggal: day(5), arah: "keluar", jumlah: 3e5, ket: "Salah catat (contoh)", ke_pemilik: 0, diterima: 0, batal: 1, batal_at: day(4), pelapor: "Bu Sri (contoh)" }, { id: 6, tanggal: day(2), arah: "keluar", jumlah: 25e4, ket: "Beli solar", ke_pemilik: 0, diterima: 0, pelapor: "Bu Sri (contoh)" }, { id: 5, tanggal: day(14), arah: "keluar", jumlah: 17e6, ket: "Setor ke pemilik", ke_pemilik: 1, diterima: 0, pelapor: "Bu Sri (contoh)" }, { id: 4, tanggal: day(44), arah: "keluar", jumlah: 175e5, ket: "Setor ke pemilik", ke_pemilik: 1, diterima: 1, pelapor: "Bu Sri (contoh)" }, { id: 3, tanggal: day(59), arah: "keluar", jumlah: 17e6, ket: "Setor ke pemilik", ke_pemilik: 1, diterima: 1, pelapor: "Bu Sri (contoh)" }, { id: 2, tanggal: day(70), arah: "masuk", jumlah: 5e6, ket: "Modal dari pemilik", ke_pemilik: 0, diterima: 0, pelapor: null });
  let s = 0;
  panen.forEach(function(p2) {
    s += _(p2, biaya.filter(function(y2) {
      return y2.panen_id === p2.id;
    })).bersih;
  });
  kas.forEach(function(k) {
    k.batal || (s += k.arah === "masuk" ? k.jumlah : -k.jumlah);
  });
  return { panen, biaya, tph, kas, saldo: Math.round(s) };
}
function zzDemoReq(r, d) {
  const D0 = zzDemoData(), W0 = "628000000000";
  if (r === "/demo/api/status") return b({ ok: true, siap: true, masuk: true });
  if (r === "/demo/api/data") return b({ ok: true, kebun_list: ["Kebun Blok A", "Kebun Blok B"], panen: D0.panen, biaya: D0.biaya, tph: D0.tph, kas: D0.kas, saldo: D0.saldo, setting: { wa: W0, tarif_upah: 200, tarif_angkut: 30, token: "contoh" } });
  if (r === "/demo/api/lapor/buku" && d === "GET") return b({ ok: true, panen: D0.panen.map(function(p2) {
    return { id: p2.id, tanggal: p2.tanggal, slip: p2.slip, kebun: p2.kebun, tonase: p2.tonase, harga: p2.harga, bersih: Math.round(_(p2, D0.biaya.filter(function(y2) {
      return y2.panen_id === p2.id;
    })).bersih) };
  }), kas: D0.kas, saldo: D0.saldo });
  if (r === "/demo/api/lapor" && d === "GET") return b({ ok: true, saldo: D0.saldo, kas: D0.kas.slice(0, 8), wa: W0, tarif_upah: 200, tarif_angkut: 30, terakhir: D0.panen[5].tanggal, kebun: ["Kebun Blok A", "Kebun Blok B"] });
  if (r === "/demo/api/lapor" && d === "POST") return b({ ok: true, demo: true, id: 0, teks: "(contoh)", wa: W0, saldo: D0.saldo });
  if (r === "/demo/api/lapor/kas" && d === "POST") return b({ ok: true, demo: true, saldo: D0.saldo, kas: D0.kas.slice(0, 8) });
  const m0 = r.match(/^\/demo\/api\/foto\/(\d+)$/);
  if (m0) return new Response('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#e8f3ec"/><text x="300" y="200" text-anchor="middle" font-size="28" fill="#1d6b3a">Foto contoh ' + m0[1] + "</text></svg>", { headers: { "content-type": "image/svg+xml" } });
  return b({ ok: false, pesan: "Ini mode contoh: perubahan tidak disimpan." }, 403);
}
async function ia(t, n) {
  const a = await p(t, "token_lapor");
  return !!a && E(n, a);
}
async function ra(t, n) {
  const a = n.DB;
  await ta(a);
  const i = new URL(t.url), r = i.pathname, d = t.method;
  if (r === "/") return Response.redirect(i.origin + "/pemilik", 302);
  if (r === "/pemilik") return D(Z);
  if (r === "/demo" || r === "/demo/") return D(Z);
  if (r === "/demo/lapor") return D(Q);
  if (r.startsWith("/demo/api/")) return zzDemoReq(r, d);
  const kbk = r.match(/^\/api\/lapor\/([a-f0-9]{32})\/buku$/);
  if (kbk) {
    if (!await ia(a, kbk[1])) return o("Link ini tidak berlaku. Minta link baru ke pemilik kebun.", 403);
    if (d !== "GET") return o("Metode salah", 405);
    return b(Object.assign({ ok: true }, await zzBuku(a)));
  }
  const kz = r.match(/^\/api\/lapor\/([a-f0-9]{32})\/kas$/);
  if (kz) {
    if (!await ia(a, kz[1])) return o("Link ini tidak berlaku. Minta link baru ke pemilik kebun.", 403);
    if (d !== "POST") return o("Metode salah", 405);
    let e;
    try {
      e = await t.json();
    } catch {
      return o("Data tidak terbaca");
    }
    const l = String(e.idem || "");
    if (!/^[a-z0-9-]{8,64}$/i.test(l)) return o("Kode kiriman tidak sah. Muat ulang halaman.");
    const ar = e.arah === "masuk" ? "masuk" : e.arah === "keluar" ? "keluar" : null;
    if (!ar) return o("Pilih uang MASUK atau KELUAR.");
    const jm = Math.round(m(e.jumlah));
    if (!(jm > 0 && jm < 1e10)) return o("Jumlah uang belum benar.");
    const kt = String(e.ket || "").trim().slice(0, 120);
    if (!kt) return o("Keterangan wajib diisi.");
    const tg = /^\d{4}-\d{2}-\d{2}$/.test(String(e.tanggal || "")) ? e.tanggal : (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    if (!await a.prepare("SELECT id FROM kas WHERE idem=?").bind(l).first()) await a.prepare("INSERT INTO kas(idem,tanggal,arah,jumlah,ket,ke_pemilik,pelapor,dibuat) VALUES(?,?,?,?,?,?,?,?)").bind(l, tg, ar, jm, kt, ar === "keluar" && e.ke_pemilik ? 1 : 0, String(e.pelapor || "").trim().slice(0, 40) || null, (/* @__PURE__ */ new Date()).toISOString()).run();
    return b({ ok: true, saldo: await zzSaldo(a), kas: await zzKas(a, 8) });
  }
  if (r === "/ikon-192.png" || r === "/ikon-512.png" || r === "/ikon-180.png") {
    return new Response(Uint8Array.from(atob(zzIk[r.slice(6, 9)]), function(c) {
      return c.charCodeAt(0);
    }), { headers: { "content-type": "image/png", "cache-control": "public, max-age=86400" } });
  }
  if (r === "/demo/manifest.json") return zzMf("/demo/lapor");
  const zzMm = r.match(/^\/lapor\/([a-f0-9]{32})\/manifest\.json$/);
  if (zzMm) {
    if (!await ia(a, zzMm[1])) return new Response("Link tidak berlaku", { status: 403, headers: { "cache-control": "no-store" } });
    return zzMf("/lapor/" + zzMm[1]);
  }
  if (r.startsWith("/lapor/")) return D(Q);
  if (r === "/robots.txt") return new Response(`User-agent: *
Disallow: /
`);
  let x = r.match(/^\/api\/lapor\/([a-f0-9]{32})$/);
  if (x) {
    if (!await ia(a, x[1])) return o("Link ini tidak berlaku. Minta link baru ke pemilik kebun.", 403);
    if (d === "GET") {
      const h = await a.prepare("SELECT tanggal FROM panen WHERE batal=0 ORDER BY tanggal DESC LIMIT 1").first(), k = await a.prepare("SELECT AVG(harga) h, AVG(CAST(tonase AS REAL)/janjang) b FROM (SELECT * FROM panen WHERE batal=0 ORDER BY tanggal DESC LIMIT 6)").first();
      return b({ ok: true, kebun: await zzKb(a), saldo: await zzSaldo(a), kas: await zzKas(a, 8), wa: await p(a, "wa") || "", tarif_upah: m(await p(a, "tarif_upah") || 200), tarif_angkut: m(await p(a, "tarif_angkut") || 30), terakhir: h ? h.tanggal : null, rata_harga: k ? k.h : null, rata_bjr: k ? k.b : null });
    }
    if (d !== "POST") return o("Metode salah", 405);
    let e;
    try {
      e = await t.json();
    } catch {
      return o("Data tidak terbaca");
    }
    const l = String(e.idem || "");
    if (!/^[a-z0-9-]{8,64}$/i.test(l)) return o("Kode kiriman tidak sah. Muat ulang halaman.");
    const u = await a.prepare("SELECT * FROM panen WHERE idem=?").bind(l).first();
    if (u) {
      const h = (await a.prepare("SELECT * FROM biaya WHERE panen_id=?").bind(u.id).all()).results;
      return b({ ok: true, ulang: true, id: u.id, teks: Y(u, h, _(u, h)), wa: await p(a, "wa") || "" });
    }
    const g = String(e.tanggal || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(g)) return o("Tanggal panen belum diisi.");
    const s = (/* @__PURE__ */ new Date(g + "T00:00:00Z")).getTime();
    if (isNaN(s) || s > Date.now() + 2 * 864e5) return o("Tanggal panen tidak boleh di masa depan.");
    if (s < Date.now() - 400 * 864e5) return o("Tanggal panen terlalu lama. Periksa lagi.");
    const v = Math.round(m(e.janjang)), c = Math.round(m(e.tonase)), j = m(e.harga), T = e.potongan === "" || e.potongan === null || e.potongan === void 0 ? null : m(e.potongan);
    if (!(v > 0 && v < 1e5)) return o("Jumlah janjang belum benar.");
    if (!(c > 0 && c < 1e6)) return o("Tonase (kg) belum benar.");
    if (!(j > 0 && j < 1e5)) return o("Harga per kg belum benar.");
    if (T !== null && !(T >= 0 && T <= 50)) return o("Potongan % harus antara 0 sampai 50.");
    if (!K(e.foto_nota)) return o("Foto nota peron wajib dilampirkan.");
    const TP = Array.isArray(e.foto_tph) ? e.foto_tph.slice(0, 3) : [];
    if (!TP.every(K)) return o("Foto TPH rusak. Ambil ulang fotonya.");
    const q = Array.isArray(e.biaya) ? e.biaya.slice(0, 10) : [], C = [];
    for (const h of q) {
      const k = Math.round(m(h.jumlah)), M = String(h.ket || "").trim().slice(0, 120);
      if (!(!k && !M && !h.foto)) {
        if (!(k > 0)) return o("Jumlah biaya lain belum benar.");
        if (!M) return o("Keterangan biaya lain wajib diisi.");
        if (h.foto && !K(h.foto)) return o("Foto bukti biaya rusak. Ambil ulang fotonya.");
        C.push({ jumlah: k, ket: M, foto: h.foto || null });
      }
    }
    const SL = String(e.slip || "").replace(/\s+/g, " ").trim().toUpperCase().slice(0, 30);
    if (!SL) return o("No. slip / replas dari nota peron wajib diisi.");
    const KL = await zzKb(a);
    let KE = null;
    if (KL.length > 1) {
      const kk = String(e.kebun || "").trim().toLowerCase(), kf = KL.find(function(z2) {
        return z2.toLowerCase() === kk;
      });
      if (!kk) return o("Pilih kebun dulu.");
      if (!kf) return o("Kebun tidak dikenal. Muat ulang halaman.");
      KE = kf;
    }
    const O = await a.prepare("SELECT id,tanggal FROM panen WHERE slip=? AND batal=0").bind(SL).first();
    if (O) return o("No. slip " + SL + " SUDAH pernah dilaporkan (laporan #" + O.id + ", tanggal " + X(O.tanggal) + "). Satu no. slip hanya boleh dipakai sekali. Tidak perlu kirim lagi. Kalau ada yang salah, hubungi pemilik kebun.", 409);
    const $ = m(await p(a, "tarif_upah") || 200), V = m(await p(a, "tarif_angkut") || 30), L = (/* @__PURE__ */ new Date()).toISOString(), P = (await a.prepare("INSERT INTO foto(data,dibuat) VALUES(?,?)").bind(e.foto_nota, L).run()).meta.last_row_id;
    let U;
    try {
      U = await a.prepare("INSERT INTO panen(idem,tanggal,janjang,tonase,potongan,harga,tarif_upah,tarif_angkut,foto_nota,pelapor,catatan,dibuat,slip,kebun) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)").bind(l, g, v, c, T, j, $, V, P, String(e.pelapor || "").trim().slice(0, 40) || null, String(e.catatan || "").trim().slice(0, 300) || null, L, SL, KE).run();
    } catch {
      return await a.prepare("DELETE FROM foto WHERE id=?").bind(P).run(), o("Laporan dengan no. slip ini sudah ada. Tidak perlu kirim lagi.", 409);
    }
    const S = U.meta.last_row_id;
    for (const h of TP) {
      const k = (await a.prepare("INSERT INTO foto(data,dibuat) VALUES(?,?)").bind(h, L).run()).meta.last_row_id;
      await a.prepare("INSERT INTO foto_tph(panen_id,foto) VALUES(?,?)").bind(S, k).run();
    }
    for (const h of C) {
      let k = null;
      h.foto && (k = (await a.prepare("INSERT INTO foto(data,dibuat) VALUES(?,?)").bind(h.foto, L).run()).meta.last_row_id), await a.prepare("INSERT INTO biaya(panen_id,jumlah,ket,foto) VALUES(?,?,?,?)").bind(S, h.jumlah, h.ket, k).run();
    }
    const H = await a.prepare("SELECT * FROM panen WHERE id=?").bind(S).first(), B = (await a.prepare("SELECT * FROM biaya WHERE panen_id=?").bind(S).all()).results;
    return b({ ok: true, id: S, teks: Y(H, B, _(H, B)) + "\nSaldo kas sekarang: Rp" + (await zzSaldo(a)).toLocaleString("id-ID"), wa: await p(a, "wa") || "" });
  }
  if (r === "/api/status") {
    const e = await p(a, "pin_hash");
    return b({ ok: true, siap: !!e, masuk: e ? await J(t, a) : false });
  }
  if (r === "/api/setup" && d === "POST") {
    if (await p(a, "pin_hash")) return o("Aplikasi sudah disiapkan. Silakan masuk dengan PIN.", 409);
    const e = await t.json().catch(function() {
      return {};
    });
    if (!n.SETUP_CODE || !E(String(e.kode || "").trim().toUpperCase(), String(n.SETUP_CODE).toUpperCase())) return o("Kode pemasangan salah.", 403);
    const l = String(e.pin || "");
    if (!/^\d{6}$/.test(l)) return o("PIN harus 6 angka.");
    const u = W(e.wa);
    if (!/^62\d{8,13}$/.test(u)) return o("Nomor WhatsApp belum benar. Contoh: 0812xxxxxxx");
    const g = w(16);
    return await f(a, "pin_salt", g), await f(a, "pin_hash", await N(l, g)), await f(a, "sesi_rahasia", w(32)), await f(a, "token_lapor", w(16)), await f(a, "wa", u), await p(a, "tarif_upah") || await f(a, "tarif_upah", 200), await p(a, "tarif_angkut") || await f(a, "tarif_angkut", 30), b({ ok: true }, 200, { "set-cookie": R(await I(a), 2592e3) });
  }
  if (r === "/api/login" && d === "POST") {
    const e = Number(await p(a, "kunci_sampai") || 0);
    if (e > Date.now()) return o("Terlalu banyak salah PIN. Coba lagi " + Math.ceil((e - Date.now()) / 6e4) + " menit lagi.", 429);
    const l = await t.json().catch(function() {
      return {};
    }), u = await p(a, "pin_salt");
    if (!u) return o("Aplikasi belum disiapkan.");
    if (!E(await N(String(l.pin || ""), u), await p(a, "pin_hash"))) {
      const s = Number(await p(a, "gagal") || 0) + 1;
      return await f(a, "gagal", s >= 5 ? 0 : s), s >= 5 && await f(a, "kunci_sampai", Date.now() + 15 * 6e4), o("PIN salah.", 403);
    }
    return await f(a, "gagal", 0), b({ ok: true }, 200, { "set-cookie": R(await I(a), 2592e3) });
  }
  if (r === "/api/logout") return b({ ok: true }, 200, { "set-cookie": R("x", 0) });
  if (r.startsWith("/api/")) {
    if (!await J(t, a)) return o("Silakan masuk dulu.", 401);
    if (r === "/api/data") {
      const e = (await a.prepare("SELECT id,tanggal,janjang,tonase,potongan,harga,tarif_upah,tarif_angkut,foto_nota,pelapor,catatan,diterima,dibuat,slip,kebun FROM panen WHERE batal=0 ORDER BY tanggal,id").all()).results, l = (await a.prepare("SELECT id,panen_id,jumlah,ket,foto FROM biaya").all()).results;
      return b({ ok: true, kebun_list: await zzKb(a), panen: e, panen_batal: (await a.prepare("SELECT id,tanggal,janjang,tonase,harga,pelapor,batal_at,slip FROM panen WHERE batal=1 ORDER BY batal_at DESC").all()).results, biaya: l, tph: (await a.prepare("SELECT panen_id,foto FROM foto_tph").all()).results, kas: (await a.prepare("SELECT id,tanggal,arah,jumlah,ket,ke_pemilik,diterima,pelapor,batal,batal_at FROM kas ORDER BY tanggal DESC,id DESC").all()).results, saldo: await zzSaldo(a), setting: { wa: await p(a, "wa"), tarif_upah: m(await p(a, "tarif_upah")), tarif_angkut: m(await p(a, "tarif_angkut")), token: await p(a, "token_lapor") } });
    }
    if (x = r.match(/^\/api\/foto\/(\d+)$/), x) {
      const e = await a.prepare("SELECT data FROM foto WHERE id=?").bind(Number(x[1])).first();
      if (!e) return new Response("Tidak ada", { status: 404 });
      const l = e.data.match(/^data:([^;]+);base64,(.*)$/), u = Uint8Array.from(atob(l[2]), function(g) {
        return g.charCodeAt(0);
      });
      return new Response(u, { headers: { "content-type": l[1], "cache-control": "private, max-age=86400" } });
    }
    if (d !== "POST" && r !== "/api/ekspor.csv") return o("Metode salah", 405);
    if (r === "/api/kas-terima") {
      const e = await t.json();
      await a.prepare("UPDATE kas SET diterima=? WHERE id=? AND ke_pemilik=1 AND batal=0").bind(e.diterima ? 1 : 0, Number(e.id)).run();
      return b({ ok: true });
    }
    if (r === "/api/kas-batal") {
      const e = await t.json();
      await a.prepare("UPDATE kas SET batal=1,batal_at=? WHERE id=? AND batal=0").bind((/* @__PURE__ */ new Date()).toISOString(), Number(e.id)).run();
      return b({ ok: true });
    }
    if (r === "/api/diterima") {
      const e = await t.json(), l = e.diterima === "" || e.diterima === null ? null : Math.round(m(e.diterima));
      return l !== null && !(l >= 0) ? o("Jumlah uang diterima belum benar.") : (await a.prepare("UPDATE panen SET diterima=? WHERE id=?").bind(l, Number(e.id)).run(), b({ ok: true }));
    }
    if (r === "/api/panen-batal") {
      const e = await t.json(), l = Number(e.id);
      await a.prepare("UPDATE panen SET batal=1,batal_at=? WHERE id=? AND batal=0").bind((/* @__PURE__ */ new Date()).toISOString(), l).run();
      return b({ ok: true });
    }
    if (false) {
      const e = await t.json(), l = Number(e.id), u = await a.prepare("SELECT foto_nota FROM panen WHERE id=?").bind(l).first();
      if (!u) return o("Laporan tidak ditemukan.", 404);
      const g = (await a.prepare("SELECT foto FROM biaya WHERE panen_id=?").bind(l).all()).results, tt = (await a.prepare("SELECT foto FROM foto_tph WHERE panen_id=?").bind(l).all()).results, s = [u.foto_nota].concat(tt.map(function(c) {
        return c.foto;
      }), g.map(function(c) {
        return c.foto;
      }).filter(Boolean)), v = [a.prepare("DELETE FROM foto_tph WHERE panen_id=?").bind(l), a.prepare("DELETE FROM biaya WHERE panen_id=?").bind(l), a.prepare("DELETE FROM panen WHERE id=?").bind(l)];
      return s.forEach(function(c) {
        v.push(a.prepare("DELETE FROM foto WHERE id=?").bind(c));
      }), await a.batch(v), b({ ok: true });
    }
    if (r === "/api/pengaturan") {
      const e = await t.json(), l = W(e.wa);
      if (!/^62\d{8,13}$/.test(l)) return o("Nomor WhatsApp belum benar.");
      const u = m(e.tarif_upah), g = m(e.tarif_angkut);
      return !(u >= 0 && u < 1e4) || !(g >= 0 && g < 1e4) ? o("Tarif belum benar.") : (await f(a, "wa", l), await f(a, "tarif_upah", u), await f(a, "tarif_angkut", g), b({ ok: true }));
    }
    if (r === "/api/ganti-pin") {
      const e = await t.json(), l = await p(a, "pin_salt");
      if (!E(await N(String(e.lama || ""), l), await p(a, "pin_hash"))) return o("PIN lama salah.", 403);
      if (!/^\d{6}$/.test(String(e.baru || ""))) return o("PIN baru harus 6 angka.");
      const u = w(16);
      return await f(a, "pin_salt", u), await f(a, "pin_hash", await N(String(e.baru), u)), await f(a, "sesi_rahasia", w(32)), b({ ok: true }, 200, { "set-cookie": R(await I(a), 2592e3) });
    }
    if (r === "/api/kebun") {
      const e = await t.json(), l = [];
      for (const x2 of String(e.daftar || "").split(/\r?\n|,/)) {
        const n2 = x2.replace(/\s+/g, " ").trim().slice(0, 40);
        n2 && !l.some(function(y2) {
          return y2.toLowerCase() === n2.toLowerCase();
        }) && l.push(n2);
      }
      if (!l.length) return o("Isi minimal 1 nama kebun.");
      if (l.length > 10) return o("Maksimal 10 kebun.");
      await f(a, "kebun_list", JSON.stringify(l));
      return b({ ok: true });
    }
    if (r === "/api/link-baru") return await f(a, "token_lapor", w(16)), b({ ok: true });
    if (r === "/api/ekspor.csv") {
      const e = (await a.prepare("SELECT * FROM panen WHERE batal=0 ORDER BY tanggal,id").all()).results, l = (await a.prepare("SELECT * FROM biaya").all()).results, u = [["No", "Tanggal", "Kebun", "No_slip", "Janjang", "Tonase_kg", "Potongan_persen", "Harga_per_kg", "Pendapatan", "Tarif_upah", "Upah_panen", "Tarif_angkut", "Muat_angkut", "Biaya_lain_berbukti", "Biaya_tanpa_bukti", "Hasil_bersih_wajib_setor", "Uang_diterima", "Selisih", "BJR", "Pelapor", "Catatan"]];
      e.forEach(function(s) {
        const v = l.filter(function(j) {
          return j.panen_id === s.id;
        }), c = _(s, v);
        u.push([s.id, s.tanggal, s.kebun || "", s.slip || "", s.janjang, s.tonase, s.potongan === null ? "" : s.potongan, s.harga, Math.round(c.pendapatan), s.tarif_upah, Math.round(c.upah), s.tarif_angkut, Math.round(c.angkut), c.biayaSah, c.biayaTanpa, Math.round(c.bersih), s.diterima === null ? "" : s.diterima, s.diterima === null ? "" : Math.round(s.diterima - c.bersih), c.bjr.toFixed(2).replace(".", ","), s.pelapor || "", s.catatan || ""]);
      });
      const g = "\uFEFF" + u.map(function(s) {
        return s.map(function(v) {
          const c = String(v);
          return /[;"\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c;
        }).join(";");
      }).join(`\r
`);
      return new Response(g, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": "attachment; filename=laporan-panen.csv", "cache-control": "no-store" } });
    }
    return o("Tidak ditemukan", 404);
  }
  return new Response("Tidak ditemukan", { status: 404 });
}
var la = { async fetch(t, n) {
  try {
    return await ra(t, n);
  } catch (a) {
    return o("Terjadi gangguan di server. Coba lagi sebentar. (" + (a && a.message ? a.message : a) + ")", 500);
  }
} };
export {
  la as default
};
