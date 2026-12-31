// Sitedeki girişten gelmeyen ana sayfaya döner
const GIRIS = sessionStorage.getItem('yksbayi');
if (!GIRIS) location.replace('../tr/index.html');
const SIZES = ['1/8', '1/4', '3/8', '1/2', '3/4', '1'];
const MAT = { pirinc: 'Pirinç', krom: 'Krom kaplı', paslanmaz: 'Paslanmaz' };
const FAMS = { pirinc: 'Pirinç emniyet ventilleri', krom: 'Krom kaplı ventiller', paslanmaz: 'Paslanmaz ventiller', may: 'Kompresör çek valfleri', silobas: 'Silobas çek valfleri' };
// EUR/TL: güncel kur alınamazsa (ör. dış bağlantıya kapalı önizlemede) sabit kur kullanılır
let RATE = 55.5693, rateDate = '';
const st = { kind: 'std', whole: 8, fam: 'pirinc', size: '1/2', range: 1, m: 'pirinc', p: 8, s: '1/4', f: 'Hava', q: 1, ok: false, memo: '', cart: {}, orders: [] };
let query = '';
let warn = false;      // onay verilmeden teklif istendiyse uyarı göster
let sure = false;      // sepeti boşaltmak için ikinci dokunuş
// Sitedeki sipariş öncesi ürün güvenlik uyarısı: [başlık, madde]
let safetyOpen = false; // uyarı metni açık mı (yeniden çizimde korunur)
const SAFETY = [
 ['Genel Güvenlik', "Ürünler yalnızca eğitimli ve yetkili personel tarafından seçilmeli, monte edilmeli ve çalıştırılmalıdır."],
 ['Basınç ve Sıcaklık', "Sistemin basınç ve sıcaklık değerleri ürünün teknik özellikleriyle uyumlu olmalıdır."],
 ['Montaj ve Kurulum', "Valf, kullanım kılavuzuna uygun biçimde ve doğru pozisyonda monte edilmelidir."],
 ['Bakım ve Denetim', "Düzenli bakım ve denetim yapılmalı; bakım sırasında sistem basınç altında olmamalıdır."],
 ['Uygulama Alanı', "Ürün yalnızca amacına uygun sistemlerde kullanılmalı; patlayıcı veya yanıcı ortamlar için özel onaylı versiyon seçilmelidir."],
 ['Değişiklik ve Modifikasyon', "Üründe değişiklik yapılmamalı, yalnızca orijinal parça kullanılmalıdır; aksi hâlde garanti geçersiz olur."]
];
try { Object.assign(st, JSON.parse(localStorage.getItem('yks-demo') || '{}')); } catch (e) {}

const money = (v, c = '€') => v.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ' + c;
const num = (v) => String(v).replace('.', ',');
const round = (v) => Math.round(v * 100) / 100;

// Paket miktarları yksvalf.com ürün açıklamalarından; MAY-15/F sitede boş olduğu için katalogdan
const PACK = { 'MAY-30': 1, 'MAY-30/2D': 1, 'MAY-40': 5, 'MAY-45': 5, 'MAY-70': 20, 'MAY-75': 20 };
const packOf = (s, v) => (v > 20 || s === '1' ? 1 : s === '3/4' ? 5 : 10);

function codeOf(f, s, v) {
  const i = SIZES.indexOf(s);
  const range = v < 2 ? 0 : v <= 20 ? 1 : 2;
  const step = [Math.round(v * 10), Math.round(v), Math.round(v)][range];
  if (v > 2 && !Number.isInteger(v)) return codeOf(f, s, Math.floor(v)) + '/' + Math.round(v * 10) % 10; // ara basınç
  if (f === 'pirinc') {
    const base = [[282, 82, 456], [301, 101, 501], [320, 120, 546], [339, 139, 591], [358, 158, 636], [377, 177, 681]][i][range];
    return 'YKS-' + String(base + step - [1, 2, 21][range]).padStart(3, '0');
  }
  const base = (f === 'krom' ? [6000, 4000, 5000] : [3000, 1000, 2000])[range];
  return 'YKS-' + (base + i * 100 + step);
}

function item(key) {
  const [f, s, b] = key.split('|');
  if (f === 'may' || f === 'silobas') {
    const pack = PACK[s] || 10;
    return { name: s + ' çek valf', code: s, pack, packText: pack + ' adet', list: D.C[s], img: f === 'may' ? 'may25' : 'may75' };
  }
  const v = +b;
  const special = v > 2 && !Number.isInteger(v);
  const band = (special ? D.A[f][SIZES.indexOf(s)] : D.P[f][SIZES.indexOf(s)].flat()).find((x) => v >= x[0] - 0.001 && v <= x[1] + 0.001);
  const pack = packOf(s, v);
  return { name: s + '" ' + MAT[f] + ' · ' + num(v) + ' bar', code: codeOf(f, s, v), pack, packText: pack + ' adet', list: band ? band[2] : null, img: f };
}
const net = (x) => round(x.list * 0.7);
const soldOut = (k) => k.startsWith('may|'); // kompresör çek valfleri stokta yok
const entries = () => Object.entries(st.cart).filter(([k]) => !soldOut(k)).map(([k, n]) => ({ k, n, x: item(k) }));
function totals() {
  const gross = entries().reduce((a, e) => a + e.x.list * e.x.pack * e.n, 0);
  const sub = entries().reduce((a, e) => a + net(e.x) * e.x.pack * e.n, 0);
  const vat = round(sub * 0.2), all = round(sub + vat);
  return { gross, sub, vat, all, tl: round(all * RATE) };
}

const chips = (field, list) => '<div class="row">' + list.map(([v, l]) => `<button class="chip${st[field] === v ? ' on' : ''}" data-set="${field}" data-v="${v}">${l}</button>`).join('') + '</div>';
const stepper = (k) => `<div class="step"><button data-add="${k}" data-d="-1" aria-label="Paket azalt">−</button><b>${st.cart[k] || 0}</b><button class="plus" data-add="${k}" data-d="1" aria-label="Paket ekle">+</button></div>`;
const remove = (k) => `<button class="del" data-del="${k}">Kaldır</button>`;
const select = (field, label, opts) => `<label>${label}<select data-field="${field}">${opts.map(([v, l]) => `<option value="${v}"${String(st[field]) === v ? ' selected' : ''}>${l}</option>`).join('')}</select></label>`;

const decimals = (n) => Array.from({ length: 9 }, (_, i) => (n * 10 + i + 1) / 10);
// Seçili kategori; özel ürünlerde yalnızca ventiller vardır
const famNow = () => (st.kind === 'ozel' && !MAT[st.fam] ? 'pirinc' : st.fam);
const allKeys = () => {
  const bars = [...Array.from({ length: 19 }, (_, i) => (i + 1) / 10), ...Array.from({ length: 64 }, (_, i) => i + 2)];
  const valves = Object.keys(MAT).flatMap((f) => SIZES.flatMap((s) => bars.map((b) => f + '|' + s + '|' + b)));
  const special = Object.keys(MAT).flatMap((f) => SIZES.flatMap((s) => Array.from({ length: 64 }, (_, i) => decimals(i + 2)).flat().map((b) => f + '|' + s + '|' + b)));
  return valves.concat(special, Object.keys(D.C).map((c) => (c === 'MAY-70' || c === 'MAY-75' ? 'silobas' : 'may') + '|' + c + '|0'));
};
const fold = (t) => t.toLocaleLowerCase('tr').replace(/["″]/g, '');
function keysToShow() {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (words.length) {
    return allKeys().filter((k) => { const x = item(k), text = fold(x.code + ' ' + x.name); return words.every((w) => text.includes(w)); });
  }
  const fam = famNow();
  if (!MAT[fam]) return allKeys().filter((k) => k.startsWith(fam + '|'));
  const bars = st.kind === 'ozel' ? decimals(+st.whole) : st.range === 0 ? Array.from({ length: 19 }, (_, i) => (i + 1) / 10) : st.range === 1 ? Array.from({ length: 19 }, (_, i) => i + 2) : Array.from({ length: 45 }, (_, i) => i + 21);
  return bars.map((b) => fam + '|' + st.size + '|' + b);
}

// Teknik özelliklerin sırası: kimlik, bağlantı, basınç ve performans, koşullar, malzeme, akışkan, ölçü, standart
const SPEC_ORDER = ['Ürün kodu', 'Standart', 'Bağlantı ölçüsü', 'Diş',
  'Açma basıncı', 'Açma toleransı', 'Kapatma basıncı', 'Hava tahliye kapasitesi', 'Orifis çapı', 'Çalışma sıcaklığı',
  'Gövde malzemesi', 'Yay malzemesi', 'Sızdırmazlık elemanı', 'İsteğe bağlı sızdırmazlık', 'Uygun akışkanlar', 'Uygun özel sıvılar', 'Uygun özel gazlar',
  'Direktif',
  // Yalnızca bazı ürünlerde olanlar hep sonda: ortak satırların yeri kaymasın
  'Boru bağlantı ölçüsü', 'Tank bağlantı ölçüsü', 'Tahliye bağlantı ölçüsü', 'Gövde tasarım basıncı', 'Çalışma basıncı', 'Dış çap', 'Boy', 'Ağırlık'];
const bySpec = (a, b) => SPEC_ORDER.indexOf(a[0]) - SPEC_ORDER.indexOf(b[0]);

// yksvalf.com ürün sayfasındaki teknik özellikler
const openSpecs = new Set();
let pickSpecs = false; // Ventilini Seç'teki teknik özellikler açık mı
function specs(k, raw) {
  const x = item(k), [f, s, b] = k.split('|');
  let list;
  if (D.MAY[s]) {
    const [pipe, tank, out, weight] = D.MAY[s], silo = f === 'silobas';
    list = [['Ürün kodu', x.code], ['Boru bağlantı ölçüsü', pipe], ['Tank bağlantı ölçüsü', tank], ['Tahliye bağlantı ölçüsü', out], ['Gövde malzemesi', silo ? 'Alüminyum (EN AC 46000)' : s === 'MAY-40' || s === 'MAY-45' ? 'Pirinç (MS58), nikel kaplama' : 'Pirinç (MS58)'],
      ['Yay malzemesi', 'Paslanmaz çelik'], ['Sızdırmazlık elemanı', silo ? 'YKS özel tasarımı' : 'Yağa ve darbeye dayanıklı özel eleman'], ['Çalışma sıcaklığı', '−50 °C ile +250 °C arası'], ['Çalışma basıncı', silo ? '30 bar' : '3 bar'], ['Gövde tasarım basıncı', silo ? '60 bar' : '20 bar'],
      ['Uygun akışkanlar', silo ? 'Hava, su, buhar, yağ' : 'Hava'], ['Ağırlık', weight + ' g']];
  } else {
    const v = +b, i = SIZES.indexOf(s);
    list = [['Ürün kodu', x.code], ['Bağlantı ölçüsü', 'G ' + s + '″ (BSPP 55°)'], ['Açma basıncı', num(v) + ' bar'],
      ['Hava tahliye kapasitesi', v >= 2 && v < 21 ? D.CAP[i][Math.floor(v) - 2].toLocaleString('tr-TR') + ' L/dk' : 'Bize sorun'],
      ['Orifis çapı', ['6,8', '6,8', '10,8', '10,8', '14', '20,5'][i] + ' mm'], ['Gövde malzemesi', { pirinc: 'Pirinç (MS 58)', krom: 'Krom kaplı pirinç (MS 58)', paslanmaz: 'Paslanmaz çelik (316L)' }[f]],
      ['Yay malzemesi', 'Paslanmaz çelik'], ['Sızdırmazlık elemanı', 'Silikon'], ['İsteğe bağlı sızdırmazlık', 'Viton, teflon veya nitril'], ['Çalışma sıcaklığı', '−50 °C ile +250 °C arası'],
      ['Açma toleransı', v < 21 ? '+%7' : '+%5'], ['Kapatma basıncı', '−%20'], ['Gövde tasarım basıncı', v <= 20 ? '50 bar (725 psi)' : 'Bize sorun'], ['Standart', 'TS EN 13445-3'], ['Direktif', '2014/68/AB'],
      ['Uygun akışkanlar', 'Hava, su, buhar, yağ'], ['Uygun özel sıvılar', 'Aşındırıcı olmayan sıvılar'], ['Uygun özel gazlar', 'Tehlikesiz gazlar'],
      // satır sayısı her basınçta aynı kalır ki özellikler yer değiştirmesin
      ['Dış çap', v <= 20 ? ['17 mm (15 altıköşe)', '17 mm (15 altıköşe)', '26 mm (22 altıköşe)', '26 mm (22 altıköşe)', '32 mm (28 altıköşe)', '42 mm (36 altıköşe)'][i] : 'Bize sorun'], ['Boy', v <= 20 ? ['44', '45', '57', '57', '91', '118'][i] + ' mm' : 'Bize sorun'], ['Ağırlık', v <= 20 ? ['40', '40', '95', '100', '245', '495'][i] + ' g' : 'Bize sorun']];
  }
  list.sort(bySpec);
  if (raw) return list.filter(([, v]) => v);
  return '<dl>' + list.filter(([, v]) => v).map(([n, v]) => `<div><dt>${n}</dt><dd>${v}</dd></div>`).join('') + '</dl>';
}

// Ventilini Seç penceresi: öne çıkan değerler üstte, kalanlar konu başlıklarında
function specSheet(k) {
  const all = new Map(specs(k, true));
  const tiles = ['Açma basıncı', 'Bağlantı ölçüsü', 'Hava tahliye kapasitesi', 'Orifis çapı'].filter((n) => all.has(n));
  const groups = [['Malzeme', ['Gövde malzemesi', 'Yay malzemesi', 'Sızdırmazlık elemanı', 'İsteğe bağlı sızdırmazlık']],
    ['Çalışma koşulları', ['Çalışma sıcaklığı', 'Açma toleransı', 'Kapatma basıncı', 'Gövde tasarım basıncı']],
    ['Akışkanlar', ['Uygun akışkanlar', 'Uygun özel sıvılar', 'Uygun özel gazlar']],
    ['Standart ve ölçüler', ['Standart', 'Direktif', 'Dış çap', 'Boy', 'Ağırlık']]];
  return `<ul class="spec-tiles">${tiles.map((n) => `<li><span>${n}</span><b>${all.get(n)}</b></li>`).join('')}</ul><div class="spec-groups">${groups.map(([h, names]) => `<section><h4>${h}</h4><dl>${names.filter((n) => all.has(n)).map((n) => `<div><dt>${n}</dt><dd>${all.get(n)}</dd></div>`).join('')}</dl></section>`).join('')}</div>`;
}

function row(k, removable) {
  const x = item(k);
  return `<li class="product${st.cart[k] ? ' picked' : ''}"><div class="name"><img class="thumb" src="${x.img}.png" alt=""><div><b>${x.name}</b><span class="muted">${x.code || 'Kod: —'}</span>${removable ? remove(k) : ''}</div></div>
  <div class="pack"><span class="tag">1 pakette:</span> ${x.packText}</div><div class="unit"><span class="tag">1 adet:</span> <b>${money(net(x))}</b><s>${money(x.list)}</s></div>
  <div class="sum"><span class="tag">1 paket:</span> ${money(net(x) * x.pack)}<s>${money(x.list * x.pack)}</s></div>${soldOut(k) ? '<b class="nostock">Stokta yok</b>' : stepper(k)}
  <div class="tech"><button type="button" data-spec="${k}" aria-expanded="${openSpecs.has(k)}">Teknik özellikler</button>${openSpecs.has(k) ? specs(k) : ''}</div></li>`;
}

function listHtml() {
  const keys = keysToShow();
  if (!keys.length) return '<p class="empty">Bu aramaya uyan ürün yok. Kod (YKS-148) veya ölçü ve bar (1/2 11 bar) yazın.</p>';
  return `<div class="head"><span>Ürün Açıklaması</span><span>Birim Fiyat<small>KDV hariç</small></span><span>Paket İçeriği<small>Adet</small></span><span>Paket Fiyatı<small>KDV hariç</small></span><span>Sipariş Miktarı<small>Paket</small></span></div><ul>${keys.slice(0, 60).map((k) => row(k)).join('')}</ul>` +
    (keys.length > 60 ? `<p class="empty">${keys.length} sonuçtan ilk 60’ı gösteriliyor. Aramayı daraltın.</p>` : '');
}

const clearBtn = () => `<button class="clear${sure ? ' sure' : ''}" data-clear>${sure ? 'Boşaltmak için tekrar dokunun' : 'Sepeti boşalt'}</button>`;
const consent = () => `<div class="consent${warn ? ' warn' : ''}"><label><input type="checkbox" id="ok"${st.ok ? ' checked' : ''}><span><button type="button" data-safety aria-expanded="${safetyOpen}">Ürün Güvenlik Uyarısı</button> şartlarını okudum ve kabul ediyorum.</span></label>
  ${warn ? '<p role="alert">Siparişinize devam edebilmek için Ürün Güvenlik Uyarısı’nı onaylamanız gerekmektedir.</p>' : ''}
  <div class="safety"${safetyOpen ? '' : ' hidden'}><button type="button" class="safety-x" data-safety aria-label="Uyarıyı kapat">✕</button><h3>Ürün Güvenlik Uyarısı</h3><ol>${SAFETY.map(([h, t]) => `<li><b>${h}</b>${t}</li>`).join('')}</ol></div></div>`;

function cartAside() {
  const list = entries();
  if (!list.length) return `<aside class="cart"><h2>Sipariş Özeti</h2><p class="muted">Sepetinizde ürün bulunmamaktadır.<br>Eklemek için ${location.hash === '#sec' ? '“Sepete Ekle” düğmesini' : 'ilgili ürünün yanındaki + düğmesini'} kullanabilirsiniz.</p></aside>`;
  const t = totals();
  return `<aside class="cart"><h2>Sipariş Özeti</h2><ul>${list.map((e) => `<li><div class="name"><img class="thumb" src="${e.x.img}.png" alt=""><div><b>${e.x.name.replace(' · ', '<br>')}</b>${e.x.code.startsWith('YKS') ? `<span class="muted">${e.x.code}</span>` : ''}</div><i class="off">−%30</i></div><div class="line prices"><span class="muted">${e.n} paket (${e.n * e.x.pack} adet)</span><span><s>${money(e.x.list * e.x.pack * e.n)}</s><b>${money(net(e.x) * e.x.pack * e.n)}</b></span></div><div class="line">${remove(e.k)}${stepper(e.k)}</div></li>`).join('')}</ul>
  <div class="line total"><span>Ara toplam</span><i class="off">−%30</i></div><div class="line prices total-prices"><s>${money(t.gross)}</s><b>${money(t.sub)}</b></div><p class="muted">İskontonuz uygulandı.</p><a class="big" href="#teklif" data-quote>Teklif al</a>${clearBtn()}</aside>`;
}

const modes = (page) => '<div class="modes">' + [
  ['urunler', 'Ürün Listesi', 'Kategori, ölçü ve basınca göre tüm ürünler', '<span class="mpic photos" aria-hidden="true"><img src="krom.png" alt=""><img src="paslanmaz.png" alt=""><img src="pirinc.png" alt=""></span>'],
  ['sec', 'Ventilini Seç', 'Basınç ve ölçüyü girin, ventiliniz gelsin', '<span class="mpic" aria-hidden="true">' + cardGauge() + '</span>'],
  ['teklifler', 'Tekliflerim', 'Proformalarınızı görün, siparişe çevirin', '<span class="mpic" aria-hidden="true">' + miniProforma() + '</span>']
].map(([id, l, d, icon]) => `<a href="#${id}"${page === id ? ' class="on" aria-current="page"' : ''}>${icon}<span><b>${l}</b><small>${d}</small></span></a>`).join('') + '</div>';

// Tekliflerim ikonu: gerçek proformanın küçültülmüş önizlemesi (aynı logo, düzen ve kaşe)
function miniProforma() {
  const line = (x, y, w, c = '#9aa3b8', h = 0.8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const rows = [31, 35.5, 40].map((y) => line(5, y, 3) + line(10, y, 8, '#0c1f4a') + line(20, y, 14) + line(37, y, 4) + line(44, y, 7, '#0c1f4a') + line(4, y + 2.4, 48, '#dbe1ec', 0.3)).join('');
  return `<svg viewBox="0 0 56 76"><rect x=".5" y=".5" width="55" height="75" rx="1.5" fill="#fff" stroke="#8792ab" stroke-width=".7"/>
  <image href="../assets/logo.png" x="4" y="3" width="15" height="8"/>${line(33, 4, 19, '#0c1f4a', 1)}${line(29, 6.6, 23)}${line(35, 8.8, 17)}${line(4, 12.4, 48, '#0c1f4a', 1)}
  <text x="4" y="19" font-size="3.6" font-weight="700" fill="#0c1f4a" textLength="28" lengthAdjust="spacingAndGlyphs">PROFORMA INVOICE</text>${line(4, 21.5, 22, '#0c1f4a')}${line(4, 23.8, 18)}
  <rect x="35" y="15" width="17" height="11" rx="1" fill="#f1f4f9"/>${[17, 19.6, 22.2].map((y) => line(36.5, y, 5) + line(45, y, 5.5, '#0c1f4a')).join('')}
  ${line(4, 27.5, 48, '#0c1f4a', 2.4)}${rows}
  ${line(4, 46, 16)}${line(4, 48.4, 20)}${line(36, 45.5, 16)}${line(36, 47.7, 16)}<rect x="34" y="50" width="18" height="4.5" rx=".8" fill="#eeae1f"/>${line(37, 51.8, 12, '#0c1f4a', 1)}
  ${line(4, 57, 48, '#0c1f4a', 0.5)}${line(4, 59.5, 11, '#0c1f4a')}${line(4, 62, 18)}${line(4, 64.4, 23, '#0c1f4a')}<image href="imza.png" x="31" y="58" width="21" height="10"/>
  <path d="M.9 70.5h54.2V74a1.2 1.2 0 0 1-1.2 1.2H2.1A1.2 1.2 0 0 1 .9 74z" fill="#0c1f4a"/>${line(4, 72.4, 12, '#fff')}${line(39, 72.4, 13, '#fff')}</svg>`;
}

// Seçim kartında Ventilini Seç'teki manometrenin aynısı, seçili basıncı gösterir
const cardGauge = () => GAUGE.replace('class=\"needle\"', `class="needle" style="transform:rotate(${-135 + 270 * toR(st.p) / (st.p >= 65 ? 1000 : 960)}deg)"`).replace('>8</text>', `>${num(st.p)}</text>`);

// Eski kart çizimi: metal kasa, pirinç bağlantı ucu, cam yansıması
function realGauge() {
  const at = (deg, r) => [50 + r * Math.sin(deg * Math.PI / 180), 46 - r * Math.cos(deg * Math.PI / 180)].map((n) => n.toFixed(1)).join(' ');
  const ticks = Array.from({ length: 28 }, (_, k) => `<path d="M${at(-135 + k * 10, 32)}L${at(-135 + k * 10, k % 3 ? 29 : 26)}" stroke="#1c1e2c" stroke-width="${k % 3 ? 0.6 : 1.4}"/>`).join('');
  return `<svg viewBox="0 0 100 112"><defs><linearGradient id="mo-steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".28" stop-color="#9aa0b0"/><stop offset=".5" stop-color="#eef0f6"/><stop offset=".75" stop-color="#5d647a"/><stop offset="1" stop-color="#d9dde7"/></linearGradient><linearGradient id="mo-brass"><stop offset="0" stop-color="#7a5410"/><stop offset=".35" stop-color="#ffeeb0"/><stop offset=".65" stop-color="#c99a35"/><stop offset="1" stop-color="#7a5410"/></linearGradient><radialGradient id="mo-face" cx=".5" cy=".4" r=".6"><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="#cfd3df"/></radialGradient></defs><path d="M40 88h20v9H40zM43 97h14v13l-3 2h-8l-3-2z" fill="url(#mo-brass)"/><path d="M43 101l14 2M43 105l14 2" stroke="#7a5410"/><circle cx="50" cy="46" r="45" fill="url(#mo-steel)" stroke="#4a5060"/><circle cx="50" cy="46" r="39" fill="url(#mo-steel)" transform="rotate(180 50 46)"/><circle cx="50" cy="46" r="35.5" fill="url(#mo-face)"/><path d="M${at(60, 34)}A34 34 0 0 1 ${at(135, 34)}" fill="none" stroke="#d9442b" stroke-width="3"/>${ticks}<text x="50" y="66" text-anchor="middle" font-size="9" font-weight="700" fill="#1c1e2c">bar</text><path d="M${at(-90, 2.4)}L${at(38, 29)}L${at(90, 2.4)}L${at(218, 9)}Z" fill="#c0301c"/><circle cx="50" cy="46" r="5" fill="url(#mo-brass)" stroke="#5d4410" stroke-width=".6"/><path d="M17 40C20 22 34 12 50 12s30 10 33 28C68 30 58 28 50 28s-18 2-33 12z" fill="#fff" opacity=".45"/></svg>`;
}

// Kaydırıcı logaritmik; son dilim her zaman 65 bar
const toR = (v) => (v >= 65 ? 1000 : Math.round(Math.log(v / 0.1) / Math.log(650) * 960));
const clampBar = (v) => { v = Math.min(65, Math.max(0.1, +v || 0.1)); return v < 2 ? Math.round(v * 10) / 10 : Math.round(v); };
const fromR = (x) => (x >= 960 ? 65 : clampBar(0.1 * Math.pow(650, x / 960)));
// WhatsApp mesajı bayinin seçimleriyle hazır gelir
const waLink = () => 'https://wa.me/905338960333?text=' + encodeURIComponent(`Merhaba, farklı bir kullanım alanı için ventil arıyorum.\nGövde: ${MAT[st.m]}\nÖlçü: G ${st.s}″\nAçma basıncı: ${num(st.p)} bar\nKullanım alanım: `);
const warning = () => `<div class="owarn" role="alert"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 2.8 20h18.4zM12 10v4.5M12 17.4v.1"/></svg><div class="owarn-text"><b><em>Uyarı:</em> Size uygun ventili birlikte bulalım</b><p>Seçtiğiniz kullanım alanı için bu standart ürün uygun değil.<br>Ne için kullanacağınızı yazın, teknik ekibimiz özel üretim seçeneğini değerlendirsin.</p></div><div class="owarn-act"><a class="wa" id="wa" href="${waLink()}" target="_blank" rel="noopener">WhatsApp’tan yazın</a><a href="tel:+902124384856">Arayın: +90 212 438 48 56</a></div></div>`;

function resultHtml() {
  const x = item(st.m + '|' + st.s + '|' + st.p);
  const i = st.p < 2 ? 0 : st.p <= 20 ? 1 : 2;
  const orifice = ['6,8', '6,8', '10,8', '10,8', '14', '20,5'][SIZES.indexOf(st.s)];
  const lines = [['Seri', ['Düşük Basınç', 'Standart Basınç', 'Yüksek Basınç'][i]], ['Ürün Kodu', x.code], ['Standart', 'TS EN 13445-3'], ['Uygun Akışkanlar', 'Hava, su, buhar, yağ']];
  const rest = specs(st.m + '|' + st.s + '|' + st.p, true).filter(([n]) => !['Ürün kodu', 'Orifis çapı', 'Açma basıncı', 'Bağlantı ölçüsü', 'Gövde malzemesi', 'Uygun akışkanlar'].includes(n)).map((r) => (r[0] === 'Standart' ? ['Orifis çapı', orifice + ' mm'] : r[0] === 'Açma toleransı' && i === 0 ? [r[0], 'Sertifikada belirtilir'] : r)).concat([['Diş', 'G (BSPP) / NPT']]).sort(bySpec);
  const dl = (rows) => `<dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  document.getElementById('rest').innerHTML = `<h4 class="res-title">Teknik özellikler</h4>${dl(rest)}`;
  return `${dl(lines)}<div class="shot"><img src="${st.m}.png" alt="${FAMS[st.m]}"></div>
  <p class="cost">Birim fiyat <b>${money(net(x))}</b> <s>${money(x.list)}</s></p>
  <div class="qty"><span>Paket<small>1 pakette ${x.packText}</small></span><div class="step"><button data-q="-1" aria-label="Paket azalt">−</button><b>${st.q}</b><button class="plus" data-q="1" aria-label="Paket ekle">+</button></div><b class="qsum"><small>${st.q * x.pack} adet</small>${money(net(x) * x.pack * st.q)}<s>${money(x.list * x.pack * st.q)}</s></b></div>
  <button class="big" data-buy="${st.m}|${st.s}|${st.p}">Sepete Ekle</button>`;
}

// Kaydırırken sayfayı yeniden çizmeden manometreyi ve sonucu günceller
function refreshPick() {
  const res = document.getElementById('res');
  if (!res) return;
  res.innerHTML = resultHtml();
  const key = st.m + '|' + st.s + '|' + st.p, chosen = item(key);
  document.querySelectorAll('.needle').forEach((n) => { n.style.transform = 'rotate(' + (-135 + 270 * toR(st.p) / (st.p >= 65 ? 1000 : 960)) + 'deg)'; });
  document.querySelectorAll('.gv').forEach((n) => { n.textContent = num(st.p); });
  document.getElementById('bar').value = st.p;
  const wa = document.getElementById('wa');
  if (wa) wa.href = waLink();
}

// Basınç dönüştürücü: lacivert kartın içinde aşağı doğru açılır
const CONVERTER = `<div class="convert"><button type="button" class="convert-open" data-conv aria-expanded="false" aria-controls="conv"><b>Basıncınız psi veya MPa mı?</b><small>Dönüştürün</small></button>
  <div class="convert-body" id="conv"><div><div class="convert-row"><label>Basınç değeri<input type="text" inputmode="decimal" id="conv-value"></label><label>Birim<select id="conv-unit">${[['psi', 0.0689475729], ['MPa', 10], ['kPa', 0.01], ['kg/cm²', 0.980665], ['atm', 1.01325], ['mbar', 0.001]].map(([u, k]) => `<option value="${k}">${u}</option>`).join('')}</select></label></div><p id="conv-note" aria-live="polite"></p></div></div></div>`;

// Girilen değeri bar'a çevirip sayfayı yeniden çizmeden seçime aktarır (0,1–65 bar)
function convert() {
  const raw = parseFloat(document.getElementById('conv-value').value.replace(',', '.')) * document.getElementById('conv-unit').value;
  const bar = Math.round(raw * 10) / 10, ok = bar >= 0.1 && bar <= 65;
  const note = document.getElementById('conv-note'), unit = document.getElementById('conv-unit');
  note.className = ok ? 'ok' : 'bad';
  note.innerHTML = !Number.isFinite(raw) ? '' : !ok ? 'Ürün seçiminde 0,1–65 bar arası değerler kullanılabilir.' : `<span>Seçilen basınç<small>${num(parseFloat(document.getElementById('conv-value').value.replace(',', '.')))} ${unit.options[unit.selectedIndex].text} = ${num(Number(raw.toPrecision(4)))} bar</small></span><b>${num(clampBar(bar))} bar</b>`;
  if (!ok) return;
  st.p = clampBar(bar);
  document.getElementById('slider').value = toR(st.p);
  refreshPick();
}

// Ölçü düğmelerindeki dişli bağlantı ucu: ölçü büyüdükçe büyür, rengi seçili gövde malzemesine uyar
function miniThread(i, fam) {
  const [dark, mid, light] = { pirinc: ['#7a5410', '#c99a35', '#ffeeb0'], krom: ['#5d657a', '#b9c0d0', '#ffffff'], paslanmaz: ['#565b66', '#9aa0aa', '#e4e6ea'] }[fam];
  const w = [28, 32, 37, 42, 49, 56][i], t = w * 0.7, h = w * 0.28 + 3, th = w * 0.42 + 3, p = th / 5;
  const x = 30 - w / 2, l = 30 - t / 2, r = 30 + t / 2, top = 58 - th, hy = top - 2.5 - h;
  const steps = [0, 1, 2, 3, 4];
  const left = steps.map((k) => `L${l} ${top + p * (k + 0.5)}L${l + 1.8} ${top + p * (k + 1)}`).join('');
  const right = steps.slice().reverse().map((k) => `L${r} ${top + p * (k + 0.5)}L${r - 1.8} ${top + p * k}`).join('');
  const fill = `fill="url(#mt${fam}${i})"`;
  return `<svg class="thread" viewBox="0 0 60 60" aria-hidden="true"><defs><linearGradient id="mt${fam}${i}"><stop offset="0" stop-color="${dark}"/><stop offset=".3" stop-color="${light}"/><stop offset=".58" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs><path d="M${l + 1.8} ${top}${left}L${r - 1.8} 58${right}Z" ${fill}/>${steps.map((k) => `<path d="M${l + 1.5} ${top + p * (k + 1)}L${r - 1.5} ${top + p * k + p * 0.6}" stroke="${dark}" stroke-width="1"/>`).join('')}<rect x="${l - 1}" y="${top - 3}" width="${t + 2}" height="3.5" ${fill}/><rect x="${x}" y="${hy}" width="${w}" height="${h}" rx="1.5" ${fill}/><path d="M${x + w * 0.24} ${hy}v${h}M${x + w * 0.76} ${hy}v${h}" stroke="${dark}" stroke-width=".9"/><ellipse cx="30" cy="${hy}" rx="${w / 2 - 0.5}" ry="3.2" fill="${light}" stroke="${mid}"/><ellipse cx="30" cy="${hy}" rx="${t * 0.32}" ry="1.9" fill="#2a2410"/></svg>`;
}

// Basınç düğmelerindeki küçük manometre: büyük manometreyle aynı renk bölgeleri, ibre o aralığı gösterir
const miniGauge = (i) => `<svg class="mini" viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="mg${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfdfe"/><stop offset=".3" stop-color="#aab1c2"/><stop offset=".52" stop-color="#eef0f6"/><stop offset=".76" stop-color="#777f95"/><stop offset="1" stop-color="#d9dde7"/></linearGradient></defs><circle cx="100" cy="100" r="99" fill="url(#mg${i})"/><circle cx="100" cy="100" r="86" fill="#1c1e3f"/>${[['M42.7 157.3A81 81 0 0 1 85.8 20.3', '#38b6c9'], ['M85.8 20.3A81 81 0 0 1 180.9 97.0', '#efae1f'], ['M180.9 97.0A81 81 0 0 1 157.3 157.3', '#e8583d']].map(([d, c], n) => `<path d="${d}" transform="translate(15 15) scale(.85)" fill="none" stroke="${c}" stroke-width="20" opacity="${n === i ? 1 : 0.25}"/>`).join('')}<path d="M95 104 99 34h2l4 70z" fill="#ff6a4d" transform="rotate(${[-68, 48, 115][i]} 100 100)"/><circle cx="100" cy="100" r="13" fill="url(#mg${i})"/></svg>`;

// Ürün tipi düğmelerindeki bar cetveli: standartta tam değerler, özelde ara değerler sarı
// Ürün tipi düğmeleri: ayar vidalı yay ve bar ibresi (standartta tam bar, özelde ara değer)
const typeSpring = (i) => {
  const [dark, mid, light] = { pirinc: ['#7a5410', '#c99a35', '#ffeeb0'], krom: ['#5d657a', '#b9c0d0', '#ffffff'], paslanmaz: ['#565b66', '#9aa0aa', '#e4e6ea'] }[MAT[st.fam] ? st.fam : 'pirinc'];
  // Ayar vidalı yay (gölgeli, hacimli çizim): ibre standartta tam barda, özelde ara değerde durur
  const y = i ? 48 : 62, tops = [24, 33.5, 43, 52.5, 62];
  const back = tops.map((t) => `M49 ${t + 4.5}C49 ${t + 1} 13 ${t + 6} 13 ${t + 9.5}`).join('');
  const front = tops.map((t) => `M13 ${t}C13 ${t + 5.5} 49 ${t + 9} 49 ${t + 4.5}`).join('');
  const coil = (d, layers) => layers.map(([c, w, dy, o]) => `<path d="${d}" stroke="${c}" stroke-width="${w}" opacity="${o || 1}" transform="translate(0 ${dy || 0})"/>`).join('');
  const metal = `fill="url(#hx${i})" stroke="${dark}" stroke-width=".7" stroke-linejoin="round"`;
  const thread = (from, n) => Array.from({ length: n }, (_, k) => `M26 ${from + k * 2.4}l10 1.2`).join('');
  const disc = (top) => `<path d="M10 ${top}v5a21 3.6 0 0 0 42 0v-5z" ${metal}/><ellipse cx="31" cy="${top}" rx="21" ry="3.6" fill="${mid}" stroke="${light}" stroke-width=".8"/>`;
  return `<svg class="hex" viewBox="0 0 100 96" aria-hidden="true"><defs><linearGradient id="hx${i}"><stop offset="0" stop-color="${dark}"/><stop offset=".22" stop-color="${mid}"/><stop offset=".38" stop-color="${light}"/><stop offset=".62" stop-color="${mid}"/><stop offset=".86" stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></linearGradient><linearGradient id="st${i}" gradientUnits="userSpaceOnUse" x1="9" y1="0" x2="53" y2="0"><stop offset="0" stop-color="#4a5060"/><stop offset=".3" stop-color="#f4f6fa"/><stop offset=".55" stop-color="#a9afbe"/><stop offset=".75" stop-color="#dde0e8"/><stop offset="1" stop-color="#454b5a"/></linearGradient></defs><ellipse cx="31" cy="93" rx="20" ry="2.6" fill="#000" opacity=".22"/><g fill="none" stroke-linecap="round">${coil(back, [['#2c303c', 5.6], ['#656b7b', 3.6], ['#8d93a3', 1.2, -0.8]])}</g><path d="M27 20h8v56h-8z" ${metal}/><g fill="none" stroke-linecap="round">${coil(front, [['#000', 6, 2.2, 0.2], ['#343947', 6.8], [`url(#st${i})`, 5.2], ['#fff', 1.3, -1.1, 0.85]])}</g><path d="M26 1h10v17H26z" ${metal}/><path d="${thread(2, 3)}" stroke="${dark}" stroke-width=".8"/><path d="M29 1h4v2.6h-4z" fill="#1c1e2c"/><path d="M18 9l3-1.6h20l3 1.6v6l-3 1.6H21l-3-1.6z" ${metal}/><path d="M24 8v8M38 8v8" stroke="${dark}" stroke-width=".8"/><path d="M25 8.2v7.6M19 9.4h24" stroke="${light}" stroke-width=".8" opacity=".8"/>${disc(20)}${disc(73)}<path d="M20 81h22l-5 7H25z" ${metal}/><path d="M25 88h12v1.5a6 2.2 0 0 1-12 0z" fill="#b5452f" stroke="#6e2416" stroke-width=".7"/><path d="M66 22V72M66 28h7M66 45h4M66 62h7M66 36h2.5M66 53h2.5" stroke="currentColor" stroke-opacity=".55" stroke-width="1.3" fill="none"/><path d="M54 ${y - 4}h5L66 ${y}l-7 4h-5z" fill="#e8583d" stroke="#9c2f1b" stroke-width=".8"/><g fill="currentColor" text-anchor="middle" font-weight="700" font-family="'IBM Plex Sans Condensed','IBM Plex Sans',sans-serif"><text x="86" y="${y + 5}" font-size="19">${i ? '8,4' : '8'}</text><text x="86" y="${y + 17}" font-size="10">BAR</text></g></svg>`;
};

// Ürün tipi için denenen tasarımlar: önizlemeden seçilen düğmelerde kullanılır
const typeArt = (n, i) => {
  if (n === 6) return typeSpring(i);
  const fam = MAT[st.fam] ? st.fam : 'pirinc';
  const [dark, mid, light] = { pirinc: ['#7a5410', '#c99a35', '#ffeeb0'], krom: ['#5d657a', '#b9c0d0', '#ffffff'], paslanmaz: ['#565b66', '#9aa0aa', '#e4e6ea'] }[fam];
  const v = i ? '8,4' : '8';
  const text = (x, y, size, t, fill = 'currentColor') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="'IBM Plex Sans Condensed','IBM Plex Sans',sans-serif">${t}</text>`;
  const id = 'ta' + n + i;
  const metal = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${light}"/><stop offset=".45" stop-color="${mid}"/><stop offset=".65" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>`;
  const x = i ? 46 : 22;
  const art = [
    () => `${text(50, 34, 26, v + ' bar')}<path d="M10 66h80${Array.from({ length: 21 }, (_, k) => `M${10 + k * 4} 66v${k % 5 ? -6 : -12}`).join('')}" stroke="currentColor" stroke-width="1.4" fill="none"/><path d="M${x} 52l-6-10h12z" fill="#eeae1f"/>${text(22, 80, 11, '8')}${text(78, 80, 11, '9')}`,
    () => `<rect x="4" y="16" width="92" height="64" rx="10" fill="#0a0b1a" stroke="#8792ab" stroke-width="2"/>${text(50, 58, 38, v, '#5ee6a8')}${text(50, 72, 11, 'BAR', '#9aa0c6')}`,
    () => `<rect x="2" y="4" width="66" height="88" rx="8" fill="#fff"/><image href="${fam}.png" x="5" y="8" width="60" height="80"/><path d="M52 20 72 44" stroke="#8792ab" stroke-width="1.5" fill="none"/><path d="M72 36l26 0v36H60V48z" fill="#eeae1f"/><circle cx="72" cy="44" r="3" fill="#fff"/>${text(79, 60, 17, v, '#0c1f4a')}${text(79, 69, 8, 'BAR', '#0c1f4a')}`,
    () => `${metal}<rect x="4" y="14" width="92" height="68" rx="7" fill="url(#${id})" stroke="${dark}" stroke-width="2"/>${[[13, 23], [87, 23], [13, 73], [87, 73]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" fill="${light}" stroke="${dark}"/>`).join('')}${text(50, 56, 32, v, '#2a2410')}${text(50, 72, 11, 'BAR', '#2a2410')}`,
    () => `${metal}<path d="M27 6h46l23 40-23 40H27L4 46z" fill="url(#${id})" stroke="${dark}" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="46" r="35" fill="url(#${id})" stroke="${dark}" stroke-opacity=".55"/>${text(50, 53, 30, v, '#2a2410')}${text(50, 68, 11, 'BAR', '#2a2410')}`
  ][n - 1]();
  return `<svg class="hex" viewBox="0 0 100 96" aria-hidden="true">${art}</svg>`;
};
const typeRead = (i) => typeArt(st.typeDesign || 6, i);

let gallery = false; // tasarım karşılaştırma penceresi kapalı
function designSheet() {
  if (!(gallery ?? !st.typeDesign)) return '';
  const names = ['Bar cetveli', 'Dijital ekran', 'Ventil fotoğrafı ve etiket', 'Perçinli metal plaka', 'Altıköşe damga', 'Ayar vidalı yay'];
  const chip = (n, i) => `<span class="chip${i ? ' on' : ''}">${typeArt(n, i)}<b>${i ? 'Özel' : 'Standart'}</b><small>${i ? 'Ara' : 'Standart'} basınç</small></span>`;
  return `<div class="shade" data-gallery="0"></div><div class="drawer" role="dialog" aria-modal="true" aria-label="Ürün tipi tasarımları"><div class="drawer-head"><div><h2>Ürün tipi tasarımları</h2><p>Beğendiğinizi seçin</p></div><button type="button" class="design-x" data-gallery="0" aria-label="Kapat">✕</button></div><div class="drawer-body"><div class="designs">${names.map((l, k) => `<section><h4>${k + 1}. ${l}</h4><div class="row kinds types">${chip(k + 1, 0)}${chip(k + 1, 1)}</div><button type="button" class="big" data-design="${k + 1}">${(st.typeDesign || 6) === k + 1 ? 'Kullanılan ✓' : 'Bunu seç'}</button></section>`).join('')}</div></div></div>`;
}
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-gallery],[data-design]');
  if (!t) return;
  if (t.dataset.design) st.typeDesign = +t.dataset.design;
  gallery = t.dataset.gallery === '1';
  render();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && (gallery ?? !st.typeDesign)) { gallery = false; render(); } });

// Teklifler: proforma açıldığında kaydedilir
const VALID_DAYS = 3;
let viewing = null; // açık proformanın numarası
let fresh = false;  // proforma sepetten yeni alındı
st.quotes ||= [{ no: 'PRF-ÖRNEK', at: Date.now(), rate: RATE, items: { 'paslanmaz|1|11': 8 } }];
const findQuote = (no) => st.quotes.find((q) => q.no === no);
// Görünen teklif kodu: YKS-PRF-27-001, 002…
const showNo = (no) => (no === 'PRF-ÖRNEK' || no.startsWith('PRF-DEMO-') ? 'YKS-PRF-27-' + String(no === 'PRF-ÖRNEK' ? 1 : +no.slice(9) + 1).padStart(3, '0') : no);
const quoteList = (q) => Object.entries(q.items).map(([k, n]) => ({ k, n, x: item(k) }));
const lastDay = (q) => { const d = new Date(q.at); d.setDate(d.getDate() + VALID_DAYS); d.setHours(23, 59, 59); return d; };
const sameItems = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
// Tekliflerim'deki hızlı süzgeç
let qFilter = 'all';
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-qf]');
  if (!t) return;
  qFilter = t.dataset.qf;
  render();
});
// Proformadaki hesapla aynı: TL birim fiyat, %30 iskonto, %20 KDV
function quoteTotal(q) {
  const gross = Math.round(quoteList(q).reduce((a, e) => a + Math.round(e.x.list * q.rate * 100) / 100 * e.n * e.x.pack, 0) * 100) / 100;
  const sub = Math.round(gross * 70) / 100;
  return Math.round((sub + Math.round(sub * 20) / 100) * 100) / 100;
}
// Sepetten yeni teklif
function currentQuote() {
  const items = Object.fromEntries(entries().map((e) => [e.k, e.n]));
  // her istek yeni bir teklif olarak en üste yazılır
  const q = { no: 'PRF-DEMO-' + st.quotes.length, at: Date.now(), rate: RATE, items };
  st.quotes.unshift(q);
  qFilter = 'all';
  try { localStorage.setItem('yks-demo', JSON.stringify(st)); } catch (e) {}
  return q;
}

// Örnek sipariş ve bu panelden gönderilenler
const orderList = () => st.orders.concat({ no: 'PRF-2224', date: '10.12.2026', note: '8 adet YKS-1511', total: '127.711,58 TL', step: 1, items: { 'paslanmaz|1|11': 8 } });

// Teklif ve sipariş kartlarında tutarlar euro; iskonto ve KDV proformadaki sırayla
function euroSums(items) {
  const gross = round(Object.entries(items).reduce((a, [k, n]) => { const x = item(k); return a + x.list * n * x.pack; }, 0));
  const sub = round(gross * 0.7), vat = round(sub * 0.2);
  return { gross, sub, vat, all: round(sub + vat) };
}
const itemLine = ([k, n]) => { const x = item(k); return `<li class="line"><div class="name"><img class="thumb" src="${x.img}.png" alt=""><div><b>${x.name}</b><span class="muted">1 pakette ${x.pack} adet</span></div></div><span class="k">${x.code}</span><span class="q"><b>${n} paket</b> <small>(${n * x.pack} adet)</small></span><span class="p"><i>Paket</i><s>${money(x.list * x.pack)}</s><b>${money(net(x) * x.pack)}</b></span><span class="d"><i>İskonto</i><em class="off">−%30</em><small>−${money((x.list - net(x)) * n * x.pack)}</small></span><span class="t"><i>Tutar</i><s>${money(x.list * n * x.pack)}</s><b>${money(net(x) * n * x.pack)}</b></span></li>`; };

// Ürünler malzemeye göre gruplanır; her grubun ara toplamı başlığında yazar
const itemGroups = (all) => Object.entries(FAMS).map(([id, label]) => {
  const rows = all.filter(([k]) => k.startsWith(id + '|')).sort(([a], [b]) => { const [, s, v] = a.split('|'), [, t, w] = b.split('|'); return SIZES.indexOf(s) - SIZES.indexOf(t) || v - w; });
  if (!rows.length) return '';
  const sum = rows.reduce((a, [k, n]) => { const x = item(k); return a + x.list * n * x.pack; }, 0);
  return `<li class="items-group"><span>${label}<small>${rows.length} kalem</small></span><b><s>${money(sum)}</s>${money(sum * 0.7)}</b></li>` + rows.map(itemLine).join('');
}).join('');

// Teklif ve sipariş kartındaki ürünler kapalı gelir, dokununca açılır
const itemBox = (items) => { const all = Object.entries(items);
  const { gross, sub, vat, all: grand } = euroSums(items);
  return `<details class="items"><summary><b>Ürünler</b><span>${all.length} kalem · ${all.reduce((a, [, n]) => a + n, 0)} paket (${all.reduce((a, [k, n]) => a + n * item(k).pack, 0)} adet)</span><i class="peek" aria-hidden="true">${all.slice(0, 5).map(([k]) => `<img src="${item(k).img}.png" alt="">`).join('')}${all.length > 5 ? `<em>+${all.length - 5}</em>` : ''}</i></summary><div class="items-box"><div class="items-head"><span>Ürün</span><span class="k">YKS Kodu</span><span class="q">Miktar</span><span class="p">Paket Fiyatı</span><span class="d">İskonto %30</span><span class="t">Tutar</span></div><ul>${itemGroups(all)}</ul><div class="items-end"><img class="items-logo" src="../assets/logo.png" alt="YKS"><div class="items-sum">${[['Toplam', money(gross)], ['İskonto %30', '−' + money(gross - sub)], ['Ara toplam', money(sub)], ['KDV %20', money(vat)], ['Genel toplam', money(grand)]].map(([l, v]) => `<div><span>${l}</span><b>${v}</b></div>`).join('')}</div></div></div></details>`; };

// Teklif ve sipariş kartının başlığı: numara ve durum solda, genel toplam sağda
const saved = (items) => { const s = euroSums(items); return round(s.gross - s.sub); };
const cardHead = (no, tone, state, meta, total, saving) => `<div class="qhead"><div><div class="qno"><b>${no}</b><span class="state ${tone}">${state}</span></div><div class="qmeta">${meta.map(([l, v]) => `<div><span>${l}</span><b>${v}</b></div>`).join('')}</div></div><div class="qtotal"><small>Genel toplam · KDV dahil</small><b>${total}</b>${saving ? `<span class="qsave">%30 iskonto kazancınız ${money(saving)} · KDV hariç</span>` : ''}</div></div>`;

const views = {
  teklifler() {
    const kindOf = (q) => (q.ordered ? 'ok' : lastDay(q) >= new Date() ? 'wait' : 'old');
    const tabs = [['all', 'Tümü'], ['wait', 'Geçerli'], ['ok', 'Siparişe çevrilen'], ['old', 'Süresi dolan']].map(([id, l]) => `<button type="button" class="chip${qFilter === id ? ' on' : ''}" data-qf="${id}" aria-pressed="${qFilter === id}">${l} <small>${st.quotes.filter((q) => id === 'all' || kindOf(q) === id).length}</small></button>`).join('');
    const cards = st.quotes.filter((q) => qFilter === 'all' || kindOf(q) === qFilter).map((q) => {
      const open = !q.ordered && lastDay(q) >= new Date();
      const [tone, state] = q.ordered ? ['ok', 'Siparişe çevrildi'] : open ? ['wait', 'Geçerli'] : ['old', 'Süresi doldu'];
      const left = Math.floor((lastDay(q) - new Date()) / 864e5);
      const when = new Date(q.at).toLocaleDateString('tr-TR') + ' · ' + new Date(q.at).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) + (q.ordered ? '' : ' · Son geçerlilik ' + lastDay(q).toLocaleDateString('tr-TR'));
      return `<div class="card qrow"><div class="qinfo"><div class="qno"><b>${showNo(q.no)}</b><span class="state ${tone}">${state}</span></div><p class="muted">${when}${open ? `<em>${left ? left + ' gün kaldı' : 'bugün son gün'}</em>` : ''}</p></div><div class="qamount"><b>${money(euroSums(q.items).all)}</b><small>KDV dahil</small><span>%30 kazanç ${money(saved(q.items))}</span></div><div class="qfoot"><button type="button" class="view" data-view="${q.no}">Proformayı gör</button>${open ? `<button type="button" class="big" data-order="${q.no}">Siparişi onaya gönder</button>` : `<button type="button" class="big" data-requote="${q.no}">Güncel fiyatla sepete ekle</button>`}</div>${itemBox(q.items)}</div>`;
    }).join('');
    const valid = st.quotes.filter((q) => !q.ordered && lastDay(q) >= new Date()).length;
    return `<div class="page past-orders"><h1>Tekliflerim<small>${st.quotes.length} teklif · ${valid} geçerli</small></h1>` + `<div class="row qtabs">${tabs}</div>` + (cards || '<p class="empty">Bu bölümde teklif yok.</p>') + '</div>';
  },
  urunler() {
    const ozel = st.kind === 'ozel', fam = famNow();
    const fams = Object.entries(FAMS).filter(([id]) => !ozel || MAT[id]).map(([id, l]) => `<button class="fam${fam === id ? ' on' : ''}" data-set="fam" data-v="${id}"><img src="${id === 'may' ? 'may25' : id === 'silobas' ? 'may75' : id}.png" alt="">${l}</button>`).join('');
    const pressure = ozel ? select('whole', 'Açma Basıncı (ara değerler)', Array.from({ length: 64 }, (_, i) => [String(i + 2), `${i + 2},1 – ${i + 2},9 bar`]))
      : '<h3>Açma Basıncı</h3>' + chips('range', [[0, miniGauge(0) + '<b>0,1–1,9 bar</b><small>Düşük</small>'], [1, miniGauge(1) + '<b>2–20 bar</b><small>Standart</small>'], [2, miniGauge(2) + '<b>21–65 bar</b><small>Yüksek</small>']]).replace('class="row"', 'class="row kinds bars"');
    const filters = MAT[fam] ? '<h3>Bağlantı Ölçüsü</h3>' + chips('size', SIZES.map((s, i) => [s, miniThread(i, fam) + '<span>' + s + '"</span>'])).replace('class="row"', 'class="row kinds sizes"') + pressure : '';
    const kinds = '<h3>Ürün Tipi</h3>' + chips('kind', [['std', typeRead(0) + '<b>Standart</b><small>Standart basınç</small>'], ['ozel', typeRead(1) + '<b>Özel</b><small>Ara basınç</small>']]).replace('class="row"', 'class="row kinds types"');
    return `<div class="shop"><div class="filters">${kinds}<h3>Ürün Kategorisi</h3><div class="row fams">${fams}</div>${filters}</div>
    <section><input type="search" id="search" value="${query.replace(/"/g, '&quot;')}" placeholder="Kod veya ürün ara: YKS-148, 1/2 11 bar" aria-label="Ürün ara"><div id="list" class="panel">${listHtml()}</div></section>${cartAside()}</div>`;
  },
  sec() {
    const bars = `<input type="range" id="slider" min="0" max="1000" value="${toR(st.p)}" aria-label="Basınç kaydırıcı">`;
    return `<div class="pick"><div class="finder"><div class="choose"><form class="fin">${select('m', 'Gövde Malzemesi', [['pirinc', 'Pirinç (MS58)'], ['krom', 'Krom Kaplı Pirinç'], ['paslanmaz', 'Paslanmaz (316L)']])}
    <label>Açma Basıncı (0,1–65 bar)<input type="number" id="bar" min="0.1" max="65" step="0.1" value="${st.p}" data-field="p" inputmode="decimal"></label>${bars}
    ${CONVERTER}
    ${select('s', 'Bağlantı Ölçüsü', SIZES.map((s) => [s, 'G ' + s + '″']))}
    ${select('f', 'Kullanım Alanı', ['Hava', 'Su', 'Buhar', 'Yağ', 'Diğer'].map((a) => [a, a]))}</form></div>${st.f === 'Diğer' ? warning() : ''}
    <div class="dial">${GAUGE}</div><div class="side"><div class="res" id="res" aria-live="polite"></div></div><div class="rest" id="rest"></div></div>${cartAside()}</div>`;
  },
  teklif() {
    const q = findQuote(viewing) || currentQuote();
    const form = `<div class="card quote-form"><div class="tools">${viewing && !fresh ? '<a href="#teklifler">Tekliflerime dön</a>' : '<a href="#urunler">Ürünlere dön</a>' + (viewing ? '' : clearBtn())}</div></div>`;
    const send = !q.ordered && lastDay(q) >= new Date() ? `<div class="quote-actions"><button class="big" data-order="${q.no}">Siparişi onaya gönder</button></div>` : '';
    return `${form}${send}${proforma(quoteList(q), null, q.rate, showNo(q.no), new Date(q.at))}`;
  },
  siparisler() {
    const list = orderList();
    return '<div class="page past-orders"><h1>Sipariş Takibi</h1>' + list.map((o, i) => `<div class="card">${cardHead(o.no, o.step < 0 ? 'wait' : 'ok', o.step < 0 ? 'YKS onayı bekliyor' : ['Onaylandı', 'Üretimde', 'Kargoda', 'Teslim edildi'][o.step], [['Sipariş tarihi', o.date], ['İçerik', o.note]], o.items ? money(euroSums(o.items).all) : o.total, o.items && saved(o.items))}<div class="status">${['Onaylandı', 'Üretimde', 'Kargoda', 'Teslim edildi'].map((s, i) => `<span class="${i <= o.step ? 'done' : ''}">${s}</span>`).join('')}</div>${o.items ? `${itemBox(o.items)}<div class="qfoot"><button type="button" class="view" data-again="${i}">Tekrar sepete ekle</button></div>` : ''}</div>`).join('') + '<p class="muted">Demo: durumlar örnektir, hiçbir sipariş gönderilmez.</p></div>';
  }
};

function render() {
  // Proforma hangi yoldan açılırsa açılsın: teklif kaydedilir, sepet boşalır
  if (location.hash === '#teklif' && !findQuote(viewing) && entries().length) {
    viewing = currentQuote().no; fresh = true;
    st.cart = {}; st.ok = false; st.memo = '';
  }
  try { localStorage.setItem('yks-demo', JSON.stringify(st)); } catch (e) {}
  const app = document.getElementById('app');
  let page = views[location.hash.slice(1)] ? location.hash.slice(1) : 'urunler';
  if (page === 'teklif' && !findQuote(viewing) && !entries().length) page = 'urunler';
  const scroll = [...app.querySelectorAll('.row,nav')].map((r) => r.scrollLeft);
  const cartTop = app.querySelector('.cart')?.scrollTop || 0;
  const packs = entries().reduce((a, e) => a + e.n, 0);
  app.innerHTML = `<header><img src="../assets/logo.png" alt="YKS">
  <nav>${[['urunler', 'Ürün Kataloğu'], ['siparisler', 'Sipariş Takibi']].map(([id, l]) => `<a href="#${id}" class="${page === id || (id === 'urunler' && page === 'sec') || (id === 'urunler' && (page === 'teklif' || page === 'teklifler')) ? 'on' : ''}">${l}</a>`).join('')}</nav>
  <div class="who"><div class="dealer"><span class="dlogo"><img src="gensa.png" alt="GENSA logosu"></span><div><b>GENSA Basınç</b><div class="dline"><i class="off">İskonto %30</i></div><div class="muted">1 € = ${RATE.toLocaleString('tr-TR', { minimumFractionDigits: 4, maximumFractionDigits: 4 })} TL${rateDate ? ' · güncel kur ' + rateDate : ''}</div></div></div><button type="button" class="out" data-logout><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/></svg>Çıkış</button></div></header>
  <main>${['urunler', 'sec', 'teklifler'].includes(page) ? modes(page) : ''}${views[page]()}</main>` + (packs && ['urunler', 'sec', 'teklifler', 'siparisler'].includes(page) ? `<div class="bar${page === 'teklifler' || page === 'siparisler' ? ' always' : ''}"><div class="line"><div>${packs} paket<br><b>${money(totals().sub)}</b> + KDV</div><a href="#teklif" data-quote>Teklif al</a></div></div>` : '') + (page === 'urunler' ? designSheet() : '');
  [...app.querySelectorAll('.row,nav')].forEach((r, i) => { r.scrollLeft = scroll[i] || 0; });
  refreshPick();
  const paper = app.querySelector('.paper');
  if (paper) paper.style.zoom = Math.min(1, (document.documentElement.clientWidth - 24) / 794);
  const cart = app.querySelector('.cart');
  if (cart) cart.scrollTop = cartTop;
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-set],[data-add],[data-del],[data-q],[data-buy],[data-clear],[data-order],[data-logout],[data-again],[data-view],[data-requote],[data-quote]');
  if (!t) return;
  if (t.dataset.set) query = '';
  if (t.dataset.set) st[t.dataset.set] = t.dataset.set === 'range' ? +t.dataset.v : t.dataset.v;
  if (t.dataset.add) {
    const k = t.dataset.add;
    st.cart[k] = Math.max(0, (st.cart[k] || 0) + +t.dataset.d);
    if (!st.cart[k]) delete st.cart[k];
  }
  if (t.dataset.del) delete st.cart[t.dataset.del];
  if ('clear' in t.dataset) {
    if (sure) { st.cart = {}; st.ok = false; st.memo = ''; }
    sure = !sure;
  } else sure = false;
  if (t.dataset.q) st.q = Math.max(1, st.q + +t.dataset.q);
  if (t.dataset.buy) { st.cart[t.dataset.buy] = (st.cart[t.dataset.buy] || 0) + st.q; st.q = 1; }
  if (t.dataset.again) Object.entries(orderList()[+t.dataset.again].items).forEach(([k, n]) => { st.cart[k] = (st.cart[k] || 0) + n; });
  if (t.dataset.view) { viewing = t.dataset.view; fresh = false; location.hash = 'teklif'; }
  if ('quote' in t.dataset) { // teklif kaydedilir, sepet boşalır
    e.preventDefault();
    viewing = currentQuote().no; fresh = true;
    st.cart = {}; st.ok = false; st.memo = '';
    location.hash = 'teklif';
  }
  if (t.dataset.requote) Object.entries(findQuote(t.dataset.requote).items).forEach(([k, n]) => { st.cart[k] = (st.cart[k] || 0) + n; });
  if ('order' in t.dataset) {
    const q = findQuote(t.dataset.order), all = quoteList(q);
    const inCart = sameItems(q.items, Object.fromEntries(entries().map((e) => [e.k, e.n])));
    q.ordered = true;
    st.orders.unshift({ no: showNo(q.no), date: new Date().toLocaleDateString('tr-TR'), note: all.reduce((a, x) => a + x.n * x.x.pack, 0) + ' adet', total: money(quoteTotal(q), 'TL'), step: -1, rate: q.rate, items: { ...q.items } });
    if (inCart) { st.cart = {}; st.ok = false; st.memo = ''; }
    location.hash = 'siparisler';
  }
  if ('logout' in t.dataset) { sessionStorage.removeItem('yksbayi'); location.href = '../' + GIRIS + '/index.html'; return; }
  render();
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-conv]')) return;
  const box = document.querySelector('.convert');
  box.querySelector('[data-conv]').setAttribute('aria-expanded', box.classList.toggle('open'));
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'slider') { st.p = fromR(+e.target.value); refreshPick(); return; }
  if (e.target.id === 'memo') { st.memo = e.target.value; return; }
  if (e.target.id === 'conv-value' || e.target.id === 'conv-unit') { convert(); return; }
  if (e.target.id !== 'search') return;
  query = e.target.value;
  document.getElementById('list').innerHTML = listHtml();
});
document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-safety]');
  if (!link) return;
  safetyOpen = !safetyOpen;
  link.closest('.consent').querySelector('label [data-safety]').setAttribute('aria-expanded', safetyOpen);
  const box = link.closest('.consent').querySelector('.safety');
  box.hidden = !safetyOpen;
  if (safetyOpen) box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-pick-spec]')) return;
  pickSpecs = !pickSpecs;
  refreshPick();
  document.querySelector(pickSpecs ? '.drawer-x' : '#pick-tech>button')?.focus({ preventScroll: true });
});
// Teknik özellikler sayfayı yeniden çizmeden açılıp kapanır
document.addEventListener('click', (e) => {
  const tech = e.target.closest('[data-spec]');
  if (!tech) return;
  const k = tech.dataset.spec, open = !openSpecs.has(k);
  openSpecs[open ? 'add' : 'delete'](k);
  tech.setAttribute('aria-expanded', open);
  if (open) tech.insertAdjacentHTML('afterend', specs(k));
  else tech.nextElementSibling.remove();
});
document.addEventListener('change', (e) => {
  if (e.target.id === 'ok') { st.ok = e.target.checked; warn = false; render(); return; }
  if (e.target.id === 'memo') return;
  const f = e.target.dataset.field;
  if (!f) return;
  let v = e.target.value;
  if (f === 'p') v = clampBar(v);
  st[f] = v;
  render();
});
document.addEventListener('submit', (e) => e.preventDefault());
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pickSpecs) { pickSpecs = false; refreshPick(); } });
addEventListener('hashchange', () => { if (location.hash !== '#teklif') viewing = null; pickSpecs = false; render(); scrollTo(0, 0); });
render();
// Avrupa Merkez Bankası referans kuru (günlük)
fetch('https://api.frankfurter.app/latest?from=EUR&to=TRY').then((r) => r.json()).then((d) => {
  if (!(d.rates && d.rates.TRY > 0)) return;
  RATE = d.rates.TRY;
  rateDate = new Date(d.date).toLocaleDateString('tr-TR');
  render();
}).catch(() => {});
