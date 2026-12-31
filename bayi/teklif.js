// Yazıyla tutar (sonradan ekleme yapılamasın diye # işaretli)
function words(n) {
  const one = ['', 'BİR', 'İKİ', 'ÜÇ', 'DÖRT', 'BEŞ', 'ALTI', 'YEDİ', 'SEKİZ', 'DOKUZ'];
  const ten = ['', 'ON', 'YİRMİ', 'OTUZ', 'KIRK', 'ELLİ', 'ALTMIŞ', 'YETMİŞ', 'SEKSEN', 'DOKSAN'];
  if (!n) return 'SIFIR';
  const three = (x) => (x >= 100 ? (x >= 200 ? one[Math.floor(x / 100)] : '') + 'YÜZ' : '') + ten[Math.floor(x / 10) % 10] + one[x % 10];
  const m = Math.floor(n / 1e6), k = Math.floor(n / 1000) % 1000;
  return (m ? three(m) + 'MİLYON' : '') + (k ? (k > 1 ? three(k) : '') + 'BİN' : '') + three(n % 1000);
}

// Onaylanan "A · Sade" proforma tasarımı, sepet içeriğiyle
function proforma(list, t, rate, no = 'PRF-DEMO', now = new Date()) {
  const fmt = (v) => v.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const tl = (v) => fmt(v) + ' TL';
  const cents = (v) => Math.round(v * rate * 100);
  const lines = list.map((e) => ({ ...e, qty: e.n * e.x.pack, unit: cents(e.x.list) / 100 }));
  const gross = Math.round(lines.reduce((a, l) => a + l.unit * l.qty, 0) * 100) / 100;
  const sub = Math.round(gross * 70) / 100;
  const vat = Math.round(sub * 20) / 100;
  const all = Math.round((sub + vat) * 100);
  return `<article class="paper">
  <div class="p-head"><img src="../assets/logo.png" alt="YKS"><div class="p-firm"><b>YKS Basınçlı Hava Sist. San. ve Dış Tic. Ltd. Şti.</b>Oruç Reis Mah. Giyimkent Sanayi Sitesi 11. Sok. No: 37/A Esenler / İstanbul<br>Tel: +90 212 438 48 56 · WhatsApp: +90 532 558 47 50<br>www.yksvalf.com · info@yksvalf.com</div></div>
  <div class="p-top"><div><h1>PROFORMA INVOICE</h1><h2>GENSA BASINÇ SAN. TİC. LTD. ŞTİ.</h2>Ostim OSB Mahallesi · Yenimahalle / Ankara<br>Vergi dairesi: Ostim · Vergi no: 3940068476</div>
  <div class="p-info"><div><span>Teklif no</span><b>${no}</b></div><div><span>Tarih</span><b>${now.toLocaleDateString('tr-TR')} · ${now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</b></div><div><span>Geçerlilik</span><b>[3] gün</b></div><div><span>Kur (1 €)</span><b>${String(rate).replace('.', ',')} TL</b></div></div></div>
  <table><thead><tr>${['Sıra No', 'Kod', 'Ürün Adı', 'Miktar', 'Birim', 'Birim Fiyat', 'Tutar'].map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${lines.map((l, i) => `<tr><td>${i + 1}</td><td><b>${l.x.code}</b></td><td class="p-name">${l.x.name}<small>${l.n} paket × ${l.x.pack} adet</small></td><td>${l.qty}</td><td>Adet</td><td>${tl(l.unit)}<small>${fmt(l.x.list)} €</small></td><td><b>${tl(l.unit * l.qty)}</b></td></tr>`).join('')}</tbody></table>
  <div class="p-mid"><div class="p-terms"><span>Teslimat</span><b>Siparişten sonra 10 iş günü</b><span>Ödeme</span><b>Siparişte peşin</b><p>Bar değerleri açma basıncıdır, lütfen siparişten önce kontrol ediniz.<br>Ürün sertifikalarınıza yksvalf.com/sertifika adresinden ulaşabilirsiniz.</p></div>
  <div class="p-sum"><div><span>Toplam</span><span>${tl(gross)}</span></div><div><span>İskonto %30</span><span>−${tl(gross - sub)}</span></div><div><span>Ara toplam</span><span>${tl(sub)}</span></div><div><span>KDV %20</span><span>${tl(vat)}</span></div><div class="p-grand"><span>Genel toplam</span><b>${tl(all / 100)}</b></div></div></div>
  <div class="p-words"># ${words(Math.floor(all / 100))} # TL # ${words(all % 100)} # KR #</div>
  <div class="p-bank"><div><b>Banka Bilgileri</b><small>Banka / Şube</small><b>Yapı Kredi · Tekstilkent / 1134</b><small>IBAN</small><b class="iban">TR07 0006 7010 0000 0052 5543 78</b></div><img src="imza.png" alt="YKS kaşe ve imza"></div>
  <div class="p-certs"><figure><img src="ce.png" alt="CE">2354</figure><img class="tuv" src="tuv.png" alt="TÜV Austria"><img src="iso.png" alt="ISO 9001:2015"><img src="muhur.png" alt="YKS altın mührü"></div>
  <footer class="p-foot"><span>www.yksvalf.com</span><b>MADE IN TÜRKİYE</b></footer>
  </article>`;
}
