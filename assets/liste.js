/* Ürünler sayfası: bayi panelindeki Ürün Listesi ve Ventilini Seç ile aynı yapı.
   Stiller liste.css'te; sepet, fiyat ve stok app.js'teki YKSAPI'den gelir. */
window.YKSListe=function(){
var kok=document.getElementById('ul'); if(!kok||kok.shadowRoot)return;
var A=window.YKSAPI, lang=A.lang, D=window.YKS[lang];
var SIZES=['1/8','1/4','3/8','1/2','3/4','1'], MAT=['pirinc','krom','paslanmaz'], DIL=['en','tr','de','ru','es','fr','zh','ar'];
// her satır: en, tr, de, ru, es, fr, zh, ar
var S={
 list:['Product list','Ürün Listesi','Produktliste','Список товаров','Lista de productos','Liste des produits','产品列表','قائمة المنتجات'],
 type:['Product type','Ürün tipi','Produkttyp','Тип изделия','Tipo de producto','Type de produit','产品类型','نوع المنتج'],
 std:['Standard','Standart','Standard','Стандарт','Estándar','Standard','标准','قياسي'],
 stds:['Whole pressures','Standart basınç','Ganze Drücke','Целые значения','Presiones enteras','Pressions entières','整数压力','ضغوط صحيحة'],
 ozel:['Special','Özel','Sonder','Особые','Especial','Spécial','特殊','خاص'],
 ozels:['Intermediate','Ara basınç','Zwischendruck','Промежуточное','Intermedia','Intermédiaire','中间压力','ضغط وسيط'],
 cat:['Product category','Ürün kategorisi','Produktkategorie','Категория','Categoría','Catégorie','产品类别','فئة المنتج'],
 size:['Connection size','Bağlantı ölçüsü','Anschlussgröße','Присоединение','Tamaño de conexión','Raccordement','连接尺寸','مقاس التوصيل'],
 range:['Set pressure','Açma basıncı','Ansprechdruck','Давление открытия','Presión de apertura','Pression d’ouverture','开启压力','ضغط الفتح'],
 search:['Search code or product: YKS-148, 1/2 11 bar','Kod veya ürün ara: YKS-148, 1/2 11 bar','Code oder Produkt: YKS-148, 1/2 11 bar','Код или товар: YKS-148, 1/2 11 бар','Buscar código o producto: YKS-148, 1/2 11 bar','Code ou produit : YKS-148, 1/2 11 bar','搜索编号或产品：YKS-148, 1/2 11 bar','ابحث بالرمز أو المنتج: YKS-148, 1/2 11 bar'],
 name:['Product','Ürün Açıklaması','Produkt','Товар','Producto','Produit','产品','المنتج'],
 unit:['Unit price','Birim Fiyat','Stückpreis','Цена за шт.','Precio unitario','Prix unitaire','单价','سعر الوحدة'],
 pack:['Pack content','Paket İçeriği','Packungsinhalt','В упаковке','Contenido del paquete','Contenu du paquet','每包数量','محتوى العبوة'],
 packp:['Pack price','Paket Fiyatı','Packungspreis','Цена упаковки','Precio del paquete','Prix du paquet','整包价格','سعر العبوة'],
 order:['Order (pcs)','Sipariş (adet)','Bestellung (Stk.)','Заказ (шт.)','Pedido (uds.)','Commande (pièces)','订购（件）','الطلب (قطعة)'],
 vat:['excl. VAT','KDV hariç','zzgl. MwSt.','без НДС','sin IVA','HT','不含税','دون الضريبة'],
 pcs:['pcs','adet','Stk.','шт.','uds.','pièces','件','قطعة'],
 empty:['No product matches. Type a code (YKS-148) or size and pressure (1/2 11 bar).','Bu aramaya uyan ürün yok. Kod (YKS-148) veya ölçü ve bar (1/2 11 bar) yazın.','Kein Treffer. Code (YKS-148) oder Größe und Druck (1/2 11 bar) eingeben.','Ничего не найдено. Введите код (YKS-148) или размер и давление (1/2 11).','Sin resultados. Escriba un código (YKS-148) o medida y presión (1/2 11 bar).','Aucun résultat. Saisissez un code (YKS-148) ou taille et pression (1/2 11 bar).','没有匹配的产品。请输入编号 (YKS-148) 或尺寸和压力 (1/2 11 bar)。','لا يوجد منتج مطابق. اكتب الرمز (YKS-148) أو المقاس والضغط (1/2 11 bar).'],
 first:['First 60 results shown. Narrow your search.','İlk 60 sonuç gösteriliyor. Aramayı daraltın.','Die ersten 60 Treffer. Suche eingrenzen.','Показаны первые 60. Уточните поиск.','Primeros 60 resultados. Afine la búsqueda.','60 premiers résultats. Affinez la recherche.','仅显示前 60 项，请缩小范围。','تظهر أول 60 نتيجة. ضيّق البحث.'],
 tech:['Technical specifications','Teknik özellikler','Technische Daten','Характеристики','Ficha técnica','Caractéristiques techniques','技术参数','المواصفات الفنية'],
 ask:['Ask us','Bize sorun','Auf Anfrage','По запросу','Consúltenos','Nous consulter','请咨询','اسألنا'],
 code:['Product code','Ürün kodu','Artikelnummer','Код изделия','Código','Référence','产品编号','رمز المنتج'],
 conn:['Connection','Bağlantı ölçüsü','Anschluss','Присоединение','Conexión','Raccord','接口','التوصيل'],
 pipe:['Pipe connection','Boru bağlantı ölçüsü','Rohranschluss','К трубе','Conexión a tubería','Raccord tuyau','管路接口','توصيل الأنبوب'],
 tank:['Tank connection','Tank bağlantı ölçüsü','Behälteranschluss','К ресиверу','Conexión al depósito','Raccord réservoir','储罐接口','توصيل الخزان'],
 drain:['Unloader connection','Tahliye bağlantı ölçüsü','Entlastungsanschluss','Разгрузочный выход','Conexión de descarga','Raccord de décharge','卸荷接口','توصيل التفريغ'],
 tol:['Opening tolerance','Açma toleransı','Öffnungstoleranz','Допуск открытия','Tolerancia de apertura','Tolérance d’ouverture','开启公差','سماحية الفتح'],
 reseat:['Reseating pressure','Kapatma basıncı','Schließdruck','Давление закрытия','Presión de cierre','Pression de refermeture','回座压力','ضغط الإغلاق'],
 cap:['Air discharge capacity','Hava tahliye kapasitesi','Abblaseleistung (Luft)','Пропускная способность (воздух)','Caudal de descarga (aire)','Débit d’air','空气排量','سعة تصريف الهواء'],
 orif:['Orifice diameter','Orifis çapı','Strömungsdurchmesser','Диаметр седла','Diámetro del orificio','Diamètre de l’orifice','流道直径','قطر الفوهة'],
 wp:['Working pressure','Çalışma basıncı','Betriebsdruck','Рабочее давление','Presión de trabajo','Pression de service','工作压力','ضغط التشغيل'],
 dp:['Body design pressure','Gövde tasarım basıncı','Gehäuse-Auslegungsdruck','Расчётное давление корпуса','Presión de diseño del cuerpo','Pression de calcul du corps','阀体设计压力','ضغط تصميم الجسم'],
 temp:['Operating temperature','Çalışma sıcaklığı','Betriebstemperatur','Рабочая температура','Temperatura de trabajo','Température de service','工作温度','درجة حرارة التشغيل'],
 body:['Body material','Gövde malzemesi','Gehäusewerkstoff','Материал корпуса','Material del cuerpo','Matériau du corps','阀体材料','مادة الجسم'],
 spring:['Spring material','Yay malzemesi','Federwerkstoff','Материал пружины','Material del muelle','Matériau du ressort','弹簧材料','مادة النابض'],
 seal:['Seal','Sızdırmazlık elemanı','Dichtung','Уплотнение','Junta','Joint','密封件','مانع التسرب'],
 opt:['Optional seal','İsteğe bağlı sızdırmazlık','Optionale Dichtung','Уплотнение по заказу','Junta opcional','Joint en option','可选密封','مانع تسرب اختياري'],
 fluid:['Media','Uygun akışkanlar','Medien','Среды','Fluidos','Fluides','适用介质','الموائع'],
 liquid:['Other liquids','Uygun özel sıvılar','Sonstige Flüssigkeiten','Другие жидкости','Otros líquidos','Autres liquides','其他液体','سوائل أخرى'],
 gas:['Other gases','Uygun özel gazlar','Sonstige Gase','Другие газы','Otros gases','Autres gaz','其他气体','غازات أخرى'],
 od:['Outer diameter','Dış çap','Außendurchmesser','Наружный диаметр','Diámetro exterior','Diamètre extérieur','外径','القطر الخارجي'],
 len:['Length','Boy','Länge','Длина','Longitud','Longueur','长度','الطول'],
 wt:['Weight','Ağırlık','Gewicht','Масса','Peso','Poids','重量','الوزن'],
 stan:['Standard','Standart','Norm','Стандарт','Norma','Norme','标准','المعيار'],
 dir:['Directive','Direktif','Richtlinie','Директива','Directiva','Directive','指令','التوجيه'],
 sst:['Stainless steel','Paslanmaz çelik','Edelstahl','Нержавеющая сталь','Acero inoxidable','Acier inoxydable','不锈钢','فولاذ مقاوم للصدأ'],
 sil:['Silicone','Silikon','Silikon','Силикон','Silicona','Silicone','硅胶','سيليكون'],
 opts:['Viton, PTFE or nitrile','Viton, teflon veya nitril','Viton, PTFE oder Nitril','Viton, PTFE или нитрил','Viton, teflón o nitrilo','Viton, PTFE ou nitrile','氟橡胶、特氟龙或丁腈','فيتون أو تفلون أو نتريل'],
 media:['Air, water, steam, oil','Hava, su, buhar, yağ','Luft, Wasser, Dampf, Öl','Воздух, вода, пар, масло','Aire, agua, vapor, aceite','Air, eau, vapeur, huile','空气、水、蒸汽、油','هواء، ماء، بخار، زيت'],
 air:['Air','Hava','Luft','Воздух','Aire','Air','空气','هواء'],
 liq:['Non-corrosive liquids','Aşındırıcı olmayan sıvılar','Nicht korrosive Flüssigkeiten','Неагрессивные жидкости','Líquidos no corrosivos','Liquides non corrosifs','无腐蚀性液体','سوائل غير أكّالة'],
 gases:['Non-hazardous gases','Tehlikesiz gazlar','Ungefährliche Gase','Неопасные газы','Gases no peligrosos','Gaz non dangereux','无危险气体','غازات غير خطرة'],
 alu:['Aluminium (EN AC 46000)','Alüminyum (EN AC 46000)','Aluminium (EN AC 46000)','Алюминий (EN AC 46000)','Aluminio (EN AC 46000)','Aluminium (EN AC 46000)','铝 (EN AC 46000)','ألمنيوم (EN AC 46000)'],
 brass:['Brass (MS58)','Pirinç (MS58)','Messing (MS58)','Латунь (MS58)','Latón (MS58)','Laiton (MS58)','黄铜 (MS58)','نحاس أصفر (MS58)'],
 nickel:['nickel plated','nikel kaplama','vernickelt','никелированная','niquelado','nickelé','镀镍','مطلي بالنيكل'],
 special:['YKS special design','YKS özel tasarımı','YKS-Sonderkonstruktion','Конструкция YKS','Diseño especial YKS','Conception spéciale YKS','YKS 专利设计','تصميم خاص من YKS'],
 oilres:['Oil and impact resistant element','Yağa ve darbeye dayanıklı özel eleman','Öl- und schlagfestes Element','Масло- и ударостойкий элемент','Elemento resistente a aceite e impactos','Élément résistant à l’huile et aux chocs','耐油抗冲击元件','عنصر مقاوم للزيت والصدمات'],
 male:['male','erkek','Außengewinde','наружная','macho','mâle','外螺纹','ذكر'],
 female:['female','dişi','Innengewinde','внутренняя','hembra','femelle','内螺纹','أنثى'],
 hex:['hex','altıköşe','Sechskant','шестигранник','hexágono','six pans','六角','سداسي'],
 listD:['All products by category, size and pressure','Kategori, ölçü ve basınca göre tüm ürünler','Alle Produkte nach Kategorie, Größe und Druck','Все товары по категории, размеру и давлению','Todos los productos por categoría, medida y presión','Tous les produits par catégorie, taille et pression','按类别、尺寸和压力查看全部产品','كل المنتجات حسب الفئة والمقاس والضغط'],
 sec:['Find your valve','Ventilini Seç','Ventil finden','Подбор клапана','Elija su válvula','Choisir la soupape','选择阀门','اختر صمامك'],
 secD:['Enter pressure and size, get your valve','Basınç ve ölçüyü girin, ventiliniz gelsin','Druck und Größe eingeben, Ventil erhalten','Укажите давление и размер, получите клапан','Indique presión y medida y obtenga su válvula','Saisissez pression et taille, obtenez votre soupape','输入压力和尺寸即可得到阀门','أدخل الضغط والمقاس لتحصل على صمامك'],
 fpir:['Brass safety valves','Pirinç emniyet ventilleri','Messing-Sicherheitsventile','Латунные предохранительные клапаны','Válvulas de seguridad de latón','Soupapes de sûreté en laiton','黄铜安全阀','صمامات أمان نحاسية'],
 fkrom:['Chrome-plated valves','Krom kaplı ventiller','Verchromte Ventile','Хромированные клапаны','Válvulas cromadas','Soupapes chromées','镀铬阀门','صمامات مطلية بالكروم'],
 fpas:['Stainless valves','Paslanmaz ventiller','Edelstahlventile','Нержавеющие клапаны','Válvulas inoxidables','Soupapes inox','不锈钢阀门','صمامات غير قابلة للصدأ'],
 fmay:['Compressor check valves','Kompresör çek valfleri','Kompressor-Rückschlagventile','Обратные клапаны компрессора','Válvulas antirretorno de compresor','Clapets anti-retour compresseur','空压机止回阀','صمامات عدم رجوع للضاغط'],
 fsil:['Silo tanker check valves','Silobas çek valfleri','Silofahrzeug-Rückschlagventile','Обратные клапаны цементовозов','Válvulas antirretorno para silos','Clapets anti-retour pour citernes','罐车止回阀','صمامات عدم رجوع لصهاريج السيلو'],
 ck:['check valve','çek valf','Rückschlagventil','обратный клапан','válvula antirretorno','clapet anti-retour','止回阀','صمام عدم رجوع'],
 low:['Low','Düşük','Niedrig','Низкое','Baja','Basse','低压','منخفض'],
 high:['High','Yüksek','Hoch','Высокое','Alta','Haute','高压','مرتفع'],
 serL:['Low pressure','Düşük Basınç','Niederdruck','Низкое давление','Baja presión','Basse pression','低压','ضغط منخفض'],
 serS:['Standard pressure','Standart Basınç','Standarddruck','Стандартное давление','Presión estándar','Pression standard','标准压力','ضغط قياسي'],
 serH:['High pressure','Yüksek Basınç','Hochdruck','Высокое давление','Alta presión','Haute pression','高压','ضغط مرتفع'],
 series:['Series','Seri','Serie','Серия','Serie','Série','系列','السلسلة'],
 orderP:['Order (packs)','Sipariş Miktarı','Bestellmenge','Количество','Cantidad','Quantité','订购数量','الكمية'],
 packs:['Packs','Paket','Pakete','Упаковки','Paquetes','Paquets','包','عبوات'],
 cnt:['Pieces','Adet','Stück','Штук','Unidades','Pièces','件','قطعة'],
 per:['per pack','1 pakette','pro Packung','в упаковке','por paquete','par paquet','每包','في العبوة'],
 one:['1 pc','1 adet','1 Stk.','1 шт.','1 ud.','1 pièce','单件','قطعة واحدة'],
 onep:['1 pack','1 paket','1 Packung','1 упак.','1 paquete','1 paquet','1 包','عبوة واحدة'],
 less:['Remove a pack','Paket azalt','Packung weniger','Убрать упаковку','Quitar paquete','Retirer un paquet','减少一包','إنقاص عبوة'],
 more:['Add a pack','Paket ekle','Packung mehr','Добавить упаковку','Añadir paquete','Ajouter un paquet','增加一包','إضافة عبوة'],
 fbody:['Body material','Gövde Malzemesi','Gehäusewerkstoff','Материал корпуса','Material del cuerpo','Matériau du corps','阀体材料','مادة الجسم'],
 fp:['Set pressure (0.1–65 bar)','Açma Basıncı (0,1–65 bar)','Ansprechdruck (0,1–65 bar)','Давление открытия (0,1–65 бар)','Presión de apertura (0,1–65 bar)','Pression d’ouverture (0,1–65 bar)','开启压力 (0.1–65 bar)','ضغط الفتح (0.1–65 bar)'],
 slide:['Pressure slider','Basınç kaydırıcı','Druckregler','Ползунок давления','Control de presión','Curseur de pression','压力滑块','منزلق الضغط'],
 fsize:['Connection size','Bağlantı Ölçüsü','Anschlussgröße','Присоединение','Tamaño de conexión','Raccordement','连接尺寸','مقاس التوصيل'],
 use:['Application','Kullanım Alanı','Einsatzbereich','Применение','Aplicación','Application','用途','مجال الاستخدام'],
 water:['Water','Su','Wasser','Вода','Agua','Eau','水','ماء'],
 steam:['Steam','Buhar','Dampf','Пар','Vapor','Vapeur','蒸汽','بخار'],
 oil:['Oil','Yağ','Öl','Масло','Aceite','Huile','油','زيت'],
 other:['Other','Diğer','Sonstiges','Другое','Otro','Autre','其他','أخرى'],
 thread:['Thread','Diş','Gewinde','Резьба','Rosca','Filetage','螺纹','اللولب'],
 per1:['Unit price','Birim fiyat','Stückpreis','Цена за шт.','Precio unitario','Prix unitaire','单价','سعر الوحدة'],
 plus:['+ VAT','+ KDV','+ MwSt.','+ НДС','+ IVA','+ TVA','+ 税','+ الضريبة'],
 add:['Add to cart','Sepete Ekle','In den Warenkorb','В корзину','Añadir al carrito','Ajouter au panier','加入购物车','أضف إلى السلة'],
 warnL:['Warning:','Uyarı:','Achtung:','Внимание:','Aviso:','Attention :','注意：','تنبيه:'],
 warnT:['Let’s find the right valve together','Size uygun ventili birlikte bulalım','Finden wir gemeinsam das passende Ventil','Подберём клапан вместе','Busquemos juntos la válvula adecuada','Trouvons ensemble la bonne soupape','我们一起找到合适的阀门','لنجد معًا الصمام المناسب'],
 warnP:['This standard product is not suitable for the selected application.','Seçtiğiniz kullanım alanı için bu standart ürün uygun değil.','Dieses Standardprodukt ist für den gewählten Einsatz nicht geeignet.','Это стандартное изделие не подходит для выбранного применения.','Este producto estándar no es adecuado para la aplicación elegida.','Ce produit standard ne convient pas à l’application choisie.','该标准产品不适用于所选用途。','هذا المنتج القياسي غير مناسب لمجال الاستخدام المختار.'],
 warnQ:['Tell us what you will use it for and our technical team will look at a custom option.','Ne için kullanacağınızı yazın, teknik ekibimiz özel üretim seçeneğini değerlendirsin.','Schreiben Sie uns den Einsatzzweck, unser Team prüft eine Sonderanfertigung.','Напишите, для чего нужен клапан, и мы рассмотрим спецзаказ.','Indíquenos el uso y nuestro equipo estudiará una versión especial.','Indiquez l’usage et notre équipe étudiera une version spéciale.','请告诉我们用途，技术团队将评估定制方案。','أخبرنا بالاستخدام وسيدرس فريقنا الفني خيار التصنيع الخاص.'],
 wab:['Write on WhatsApp','WhatsApp’tan yazın','Per WhatsApp schreiben','Написать в WhatsApp','Escribir por WhatsApp','Écrire sur WhatsApp','WhatsApp 留言','راسلنا على واتساب'],
 call:['Call','Arayın','Anrufen','Позвонить','Llamar','Appeler','致电','اتصل'],
 waT:['Hello, I am looking for a valve for a different application.','Merhaba, farklı bir kullanım alanı için ventil arıyorum.','Hallo, ich suche ein Ventil für einen anderen Einsatz.','Здравствуйте, ищу клапан для другого применения.','Hola, busco una válvula para otra aplicación.','Bonjour, je cherche une soupape pour une autre application.','您好，我在寻找用于其他用途的阀门。','مرحبًا، أبحث عن صمام لاستخدام مختلف.'],
 cvQ:['Is your pressure in psi or MPa?','Basıncınız psi veya MPa mı?','Ihr Druck in psi oder MPa?','Давление в psi или МПа?','¿Su presión está en psi o MPa?','Votre pression en psi ou MPa ?','压力单位是 psi 或 MPa？','هل ضغطك بوحدة psi أو MPa؟'],
 cvB:['Convert','Dönüştürün','Umrechnen','Перевести','Convertir','Convertir','换算','حوّل'],
 cvV:['Pressure value','Basınç değeri','Druckwert','Значение давления','Valor de presión','Valeur de pression','压力值','قيمة الضغط'],
 cvU:['Unit','Birim','Einheit','Единица','Unidad','Unité','单位','الوحدة'],
 cvS:['Selected pressure','Seçilen basınç','Gewählter Druck','Выбранное давление','Presión elegida','Pression choisie','已选压力','الضغط المختار'],
 cvE:['Products are available from 0.1 to 65 bar.','Ürün seçiminde 0,1–65 bar arası değerler kullanılabilir.','Verfügbar sind 0,1 bis 65 bar.','Доступны значения от 0,1 до 65 бар.','Disponible de 0,1 a 65 bar.','Valeurs possibles : 0,1 à 65 bar.','可选范围为 0.1–65 bar。','القيم المتاحة من 0.1 إلى 65 bar.'],
 gM:['Material','Malzeme','Werkstoff','Материал','Material','Matériau','材料','المادة'],
 cartOpen:['Open cart','Sepeti aç','Warenkorb öffnen','Открыть корзину','Abrir carrito','Ouvrir le panier','打开购物车','افتح السلة']
};
var n=Math.max(0,DIL.indexOf(lang));
function t(k){return S[k][n]}
const GAUGE="<svg class=\"gauge\" viewBox=\"0 0 200 200\" aria-hidden=\"true\"><defs><linearGradient id=\"gg-metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fdfdfe\"/><stop offset=\"0.28\" stop-color=\"#aab1c2\"/><stop offset=\"0.5\" stop-color=\"#eef0f6\"/><stop offset=\"0.74\" stop-color=\"#777f95\"/><stop offset=\"1\" stop-color=\"#d9dde7\"/></linearGradient><linearGradient id=\"gg-ic\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5d647a\"/><stop offset=\"1\" stop-color=\"#e8ebf2\"/></linearGradient><radialGradient id=\"gg-yuz\" cx=\".5\" cy=\".38\" r=\".66\"><stop offset=\"0\" stop-color=\"#353a77\"/><stop offset=\"1\" stop-color=\"#12132a\"/></radialGradient><linearGradient id=\"gg-cam\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".28\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><circle cx=\"100\" cy=\"100\" r=\"99\" fill=\"url(#gg-metal)\"/><circle cx=\"100\" cy=\"100\" r=\"92\" fill=\"url(#gg-ic)\"/><circle cx=\"100\" cy=\"100\" r=\"88\" fill=\"url(#gg-yuz)\"/><path d=\"M42.7 157.3A81 81 0 0 1 85.8 20.3\" stroke=\"#38b6c9\" stroke-width=\"7\" fill=\"none\"/><path d=\"M85.8 20.3A81 81 0 0 1 180.9 97.0\" stroke=\"#efae1f\" stroke-width=\"7\" fill=\"none\"/><path d=\"M180.9 97.0A81 81 0 0 1 157.3 157.3\" stroke=\"#e8583d\" stroke-width=\"7\" fill=\"none\"/><line x1=\"30.8\" y1=\"120.0\" x2=\"27.0\" y2=\"121.1\" stroke=\"#fff\" stroke-opacity=\"0.5\" stroke-width=\"0.8\"/><line x1=\"28.0\" y1=\"99.0\" x2=\"24.0\" y2=\"98.9\" stroke=\"#fff\" stroke-opacity=\"0.5\" stroke-width=\"0.8\"/><line x1=\"29.8\" y1=\"84.1\" x2=\"25.9\" y2=\"83.2\" stroke=\"#fff\" stroke-opacity=\"0.5\" stroke-width=\"0.8\"/><line x1=\"41.8\" y1=\"57.6\" x2=\"38.6\" y2=\"55.2\" stroke=\"#fff\" stroke-opacity=\"0.5\" stroke-width=\"0.8\"/><line x1=\"72.9\" y1=\"33.3\" x2=\"71.4\" y2=\"29.6\" stroke=\"#fff\" stroke-opacity=\"0.5\" stroke-width=\"0.8\"/><line x1=\"108.5\" y1=\"28.5\" x2=\"109.0\" y2=\"24.5\" stroke=\"#fff\" stroke-opacity=\"0.5\" stroke-width=\"0.8\"/><line x1=\"123.2\" y1=\"31.8\" x2=\"124.5\" y2=\"28.0\" stroke=\"#fff\" stroke-opacity=\"0.5\" stroke-width=\"0.8\"/><line x1=\"148.3\" y1=\"46.6\" x2=\"151.0\" y2=\"43.6\" stroke=\"#fff\" stroke-opacity=\"0.5\" stroke-width=\"0.8\"/><line x1=\"169.2\" y1=\"80.0\" x2=\"173.0\" y2=\"78.9\" stroke=\"#fff\" stroke-opacity=\"0.5\" stroke-width=\"0.8\"/><line x1=\"170.2\" y1=\"115.9\" x2=\"174.1\" y2=\"116.8\" stroke=\"#fff\" stroke-opacity=\"0.5\" stroke-width=\"0.8\"/><line x1=\"159.6\" y1=\"140.3\" x2=\"163.0\" y2=\"142.6\" stroke=\"#fff\" stroke-opacity=\"0.5\" stroke-width=\"0.8\"/><line x1=\"153.8\" y1=\"147.9\" x2=\"156.8\" y2=\"150.5\" stroke=\"#fff\" stroke-opacity=\"0.5\" stroke-width=\"0.8\"/><line x1=\"51.9\" y1=\"148.1\" x2=\"46.3\" y2=\"153.7\" stroke=\"#fff\" stroke-opacity=\"1\" stroke-width=\"1.8\"/><line x1=\"37.0\" y1=\"74.4\" x2=\"29.6\" y2=\"71.4\" stroke=\"#fff\" stroke-opacity=\"1\" stroke-width=\"1.8\"/><line x1=\"57.2\" y1=\"47.2\" x2=\"52.2\" y2=\"40.9\" stroke=\"#fff\" stroke-opacity=\"1\" stroke-width=\"1.8\"/><line x1=\"88.1\" y1=\"33.1\" x2=\"86.6\" y2=\"25.2\" stroke=\"#fff\" stroke-opacity=\"1\" stroke-width=\"1.8\"/><line x1=\"132.0\" y1=\"40.0\" x2=\"135.8\" y2=\"32.9\" stroke=\"#fff\" stroke-opacity=\"1\" stroke-width=\"1.8\"/><line x1=\"157.0\" y1=\"62.9\" x2=\"163.7\" y2=\"58.6\" stroke=\"#fff\" stroke-opacity=\"1\" stroke-width=\"1.8\"/><line x1=\"167.8\" y1=\"95.1\" x2=\"175.8\" y2=\"94.5\" stroke=\"#fff\" stroke-opacity=\"1\" stroke-width=\"1.8\"/><line x1=\"161.7\" y1=\"128.5\" x2=\"169.0\" y2=\"131.8\" stroke=\"#fff\" stroke-opacity=\"1\" stroke-width=\"1.8\"/><line x1=\"148.1\" y1=\"148.1\" x2=\"153.7\" y2=\"153.7\" stroke=\"#fff\" stroke-opacity=\"1\" stroke-width=\"1.8\"/><g class=\"gn\"><text x=\"59.7\" y=\"140.3\">0,1</text><text x=\"47.2\" y=\"78.6\">0,5</text><text x=\"64.1\" y=\"55.7\">1</text><text x=\"90.0\" y=\"43.9\">2</text><text x=\"126.8\" y=\"49.7\">5</text><text x=\"147.8\" y=\"68.9\">10</text><text x=\"156.9\" y=\"95.9\">20</text><text x=\"151.8\" y=\"123.9\">40</text><text x=\"140.3\" y=\"140.3\">65</text></g><rect x=\"72\" y=\"127\" width=\"56\" height=\"31\" rx=\"6\" fill=\"#0a0b1a\" stroke=\"#ffffff2e\"/><text class=\"gv\" x=\"100\" y=\"147\" text-anchor=\"middle\">8</text><text class=\"gu\" x=\"100\" y=\"155\" text-anchor=\"middle\">bar</text><g class=\"needle\"><path d=\"M98.6 100 99.7 26h.6l1.1 74 2.4 20h-7.6z\" fill=\"#ff6a4d\"/></g><circle cx=\"100\" cy=\"100\" r=\"11\" fill=\"url(#gg-metal)\"/><circle cx=\"100\" cy=\"100\" r=\"4\" fill=\"#1c1e3f\"/><path d=\"M20 88C25 46 58 16 100 16s75 30 80 72C150 70 126 64 100 64s-50 6-80 24z\" fill=\"url(#gg-cam)\"/></svg>";
var KUCUK=[822,1105,1388,1671,1953,2236,2519,2801,3084,3367,3649,3932,4215,4498,4780,5063,5346,5628,5911],
ORTA=[1753,2355,2957,3560,4162,4765,5367,5970,6572,7175,7777,8379,8982,9584,10187,10879,11392,11994,12596],
CAP=[KUCUK,KUCUK,ORTA,ORTA,[4460,5993,7527,9060,10593,12126,13659,15193,16726,18259,19792,21325,22859,24392,25925,27458,28991,30525,32058],[9315,12517,15719,18921,22123,25326,28528,31730,34932,38134,41336,44538,47740,50942,54144,57346,60548,63751,66953]];
var MAY={'MAY-5':['3/8″ m','1/2″ m','1/8″ m',85],'MAY-10':['3/8″ m','1/2″ m','1/8″ f – Q6 mm',130],'MAY-15':['1/2″ m','3/4″ m','1/8″ f – Q6 mm',200],'MAY-15/F':['1/2″ m','1/2″ f','1/8″ f – Q6 mm',200],'MAY-20':['1/2″ m','3/4″ m','1/8″ f – Q6 mm',210],'MAY-20/F':['1/2″ m','1/2″ f','1/8″ f – Q6 mm',220],'MAY-25':['3/4″ m','1″ m','1/8″ m – Q6 mm',360],'MAY-25/F':['3/4″ m','3/4″ f','1/8″ f – Q6 mm',380],'MAY-30':['1″ m','1″ f','1/8″ f – Q6 mm',550],'MAY-30/2D':['30×2,0 mm m','1″ f','1/8″ f – Q6 mm',620],'MAY-35':['3/8″ m','1/2″ m','1/8″ f – Q6 mm',140],'MAY-40':['3/4″ m','3/4″ f','1/8″ f – Q6 mm',270],'MAY-45':['3/4″ m','1″ m','1/8″ f – Q6 mm',430],'MAY-70':['G 1 1/2″ f (DN 40)','G 1 1/2″ f (DN 40)','',500],'MAY-75':['G 2″ f (DN 50)','G 2″ f (DN 50)','',700]};
var PAKET={'MAY-30':1,'MAY-30/2D':1,'MAY-40':5,'MAY-45':5,'MAY-70':20,'MAY-75':20};
var CEK=Object.keys(MAY);
var st={kind:'std',fam:'pirinc',size:3,range:1,whole:8,m:'pirinc',p:8,s:1,f:'air',q:1}, query='', mod='urunler', acik={};

function yuvarla(v){return Math.round(v*100)/100}
var NOKTA=lang==='en'||lang==='zh'||lang==='ar';
function olculer(v){return !NOKTA?v:v.replace(/(\d),(\d)/g,'$1.$2')}
function bar(v){return A.num(v)+'\u00a0'+D.bar}
function sol(x){return '\u2068'+x+'\u2069'}
function gorsel(f){return '../assets/'+({paslanmaz:'paslanmaz-kucuk',may:'may25',silobas:'may75'}[f]||f)+'.webp'}
function silo(c){return /^MAY-7/.test(c)}
function kod(m,s,v){
  if(v>2&&v%1) return kod(m,s,Math.floor(v))+'/'+Math.round(v*10)%10;
  var r=v<2?0:v<=20?1:2, adim=r?Math.round(v):Math.round(v*10);
  if(m==='pirinc') return 'YKS-'+String([[282,82,456],[301,101,501],[320,120,546],[339,139,591],[358,158,636],[377,177,681]][s][r]+adim-[1,2,21][r]).padStart(3,'0');
  return 'YKS-'+((m==='krom'?[6000,4000,5000]:[3000,1000,2000])[r]+s*100+adim);
}
// anahtar: malzeme|ölçü|bar ya da c|kod
function urun(k){
  var a=k.split('|');
  if(a[0]==='c') return {it:{t:'c',c:a[1]},ad:a[1]+' '+t('ck'),kod:a[1],paket:PAKET[a[1]]||10,fiyat:window.YKSC[a[1]],img:gorsel(silo(a[1])?'silobas':'may')};
  var m=a[0],s=+a[1],v=+a[2];
  return {it:{t:'v',m:m,s:s,v:v},ad:lang==='ar'?A.pname(m,s,v).replace(/(\d[\d.]*\s?bar)$/,'\u2066$1\u2069'):A.pname(m,s,v),kod:kod(m,s,v),paket:v>20||s===5?1:s===4?5:10,fiyat:A.price(m,s,A.rng(v),v),img:gorsel(m)};
}
function barlar(r){var l=[],i;if(r===0)for(i=1;i<20;i++)l.push(i/10);else if(r===1)for(i=2;i<=20;i++)l.push(i);else for(i=21;i<=65;i++)l.push(i);return l}
function aralar(b){var l=[],i;for(i=1;i<10;i++)l.push((b*10+i)/10);return l}
var tum;
function hepsi(){
  var l=[];MAT.forEach(function(m){SIZES.forEach(function(x,s){[0,1,2].forEach(function(r){barlar(r).forEach(function(v){l.push(m+'|'+s+'|'+v)})})})});
  MAT.forEach(function(m){SIZES.forEach(function(x,s){for(var b=2;b<=65;b++)aralar(b).forEach(function(v){l.push(m+'|'+s+'|'+v)})})});
  return l.concat(CEK.map(function(c){return 'c|'+c}));
}
function duz(x){return x.toLowerCase().replace(/["″\u2066-\u2069]/g,'').replace(/,/g,'.').replace(/bar|бар/g,'').replace(/\s+/g,' ')}
function cekMi(){return st.fam==='may'||st.fam==='silobas'}
function anahtarlar(){
  var w=duz(query).trim().split(' ').filter(Boolean);
  if(w.length){tum=tum||hepsi();return tum.filter(function(k){var u=urun(k),x=duz(u.kod+' '+u.ad);return w.every(function(y){return x.indexOf(y)>=0})})}
  if(cekMi()) return CEK.filter(function(c){return silo(c)===(st.fam==='silobas')}).map(function(c){return 'c|'+c});
  return (st.kind==='ozel'?aralar(st.whole):barlar(st.range)).map(function(v){return st.fam+'|'+st.size+'|'+v});
}

// Teknik özellikler: paneldeki sıra
var SIRA=['code','stan','conn','thread','range','tol','reseat','cap','orif','temp','body','spring','seal','opt','fluid','liquid','gas','dir','pipe','tank','drain','dp','wp','od','len','wt'];
function sirala(l){return l.sort(function(a,b){return SIRA.indexOf(a[0])-SIRA.indexOf(b[0])})}
function bag(x){return olculer(x).replace(/ m\b(?!m)/,' '+t('male')).replace(/ f\b/,' '+t('female'))}
function ozellikler(k){
  var u=urun(k), l=[];
  function e(a,b){if(b)l.push([a,b])}
  e('code',u.kod);
  if(u.it.t==='c'){
    var c=u.it.c, m=MAY[c], sl=silo(c);
    e('pipe',bag(m[0]));e('tank',bag(m[1]));e('drain',bag(m[2]));e('wp',sl?'30 bar':'3 bar');e('dp',sl?'60 bar':'20 bar');e('temp','−50 … +250 °C');
    e('body',sl?t('alu'):c==='MAY-40'||c==='MAY-45'?t('brass')+', '+t('nickel'):t('brass'));e('spring',t('sst'));e('seal',t(sl?'special':'oilres'));e('fluid',t(sl?'media':'air'));e('wt',m[3]+' g');
  }else{
    var v=u.it.v, s=u.it.s, kucuk=v<=20;
    e('conn','G '+SIZES[s]+'″ (BSPP 55°)');e('range',bar(v));
    e('tol',v<2?D.tol0:lang==='tr'?'+%'+(v<21?7:5):'+'+(v<21?7:5)+'%');e('reseat',lang==='tr'?'−%20':'−20%');
    e('cap',v>=2&&v<21?CAP[s][Math.floor(v)-2].toLocaleString(lang==='ar'?'en-US':lang)+' L/dk'.replace('dk',lang==='tr'?'dk':'min'):t('ask'));
    e('orif',olculer(D.orf[s])+' mm');e('dp',kucuk?'50 bar (725 psi)':t('ask'));e('temp','−50 … +250 °C');
    e('body',D.mat[u.it.m][1]);e('spring',t('sst'));e('seal',t('sil'));e('opt',t('opts'));e('fluid',t('media'));e('liquid',t('liq'));e('gas',t('gases'));
    e('od',kucuk?['17 mm (15)','17 mm (15)','26 mm (22)','26 mm (22)','32 mm (28)','42 mm (36)'][s].replace(')',' '+t('hex')+')'):t('ask'));e('len',kucuk?['44','45','57','57','91','118'][s]+' mm':t('ask'));e('wt',kucuk?['40','40','95','100','245','495'][s]+' g':t('ask'));
    e('stan','TS EN 13445-3');e('dir','2014/68/EU');
  }
  return sirala(l);
}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dl(l){return '<dl>'+l.map(function(r){return '<div><dt>'+t(r[0])+'</dt><dd><bdi>'+esc(r[1])+'</bdi></dd></div>'}).join('')+'</dl>'}
function para(v){return '<bdi>'+A.money(v)+'</bdi>'}

// ---- Ürün Listesi
function chips(f,l,sinif){return '<div class="row '+sinif+'">'+l.map(function(o){return '<button type="button" class="chip'+(st[f]===o[0]?' on':'')+'" data-set="'+f+'" data-v="'+o[0]+'" aria-pressed="'+(st[f]===o[0])+'">'+o[1]+'</button>'}).join('')+'</div>'}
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

// Ventilini Seç kartında küçük manometre: seçili basıncı gösterir
function cardGauge(){return GAUGE.replace('class="needle"','class="needle" style="transform:rotate('+(-135+270*toR(st.p)/(st.p>=65?1000:960))+'deg)"').replace('>8</text>','>'+A.num(st.p)+'</text>')}
function iki(a,b){return '<b>'+a+'</b><small>'+b+'</small>'}
function adet(k){
  var u=urun(k), q=A.qty(u.it);
  if(A.out(u.it)) return '<b class="nostock">'+D.c.nostock+'</b>';
  if(u.fiyat==null) return '<a class="nostock" target="_blank" rel="noopener" href="'+A.wa(D.hello+'\n'+u.ad)+'">'+D.c.ask+'</a>';
  return '<div class="step"><button type="button" data-add="'+k+'" data-d="-1" aria-label="'+t('less')+'">−</button><b>'+Math.ceil(q/u.paket)+'</b><button type="button" class="plus" data-add="'+k+'" data-d="1" aria-label="'+t('more')+'">+</button></div>';
}
function satir(k){
  var u=urun(k), yok=u.fiyat==null;
  return '<li class="product'+(A.qty(u.it)?' picked':'')+'" data-k="'+k+'"><div class="name"><img class="thumb" src="'+u.img+'" alt=""><div><b>'+u.ad+'</b><span class="muted">'+u.kod+'</span></div></div>'+
  '<div class="pack"><span class="tag">'+t('per')+':</span> '+u.paket+' '+t('pcs')+'</div><div class="unit"><span class="tag">'+t('one')+':</span> <b>'+(yok?'—':para(u.fiyat))+'</b></div>'+
  '<div class="sum"><span class="tag">'+t('onep')+':</span> '+(yok?'—':para(yuvarla(u.fiyat*u.paket)))+'</div>'+adet(k)+
  '<div class="tech"><button type="button" data-spec="'+k+'" aria-expanded="'+!!acik[k]+'">'+t('tech')+'</button>'+(acik[k]?dl(ozellikler(k)):'')+'</div></li>';
}
function listeHtml(){
  var k=anahtarlar();
  if(!k.length) return '<p class="empty">'+t('empty')+'</p>';
  return '<div class="head">'+[['name',''],['unit',t('vat')],['pack',t('cnt')],['packp',t('vat')],['orderP',t('packs')]].map(function(h){return '<span>'+t(h[0])+(h[1]?'<small>'+h[1]+'</small>':'')+'</span>'}).join('')+'</div><ul>'+k.slice(0,60).map(satir).join('')+'</ul>'+(k.length>60?'<p class="empty">'+t('first')+'</p>':'');
}
function urunlerHtml(){
  var ozel=st.kind==='ozel';
  var fams=[['pirinc','fpir'],['krom','fkrom'],['paslanmaz','fpas']].concat(ozel?[]:[['may','fmay'],['silobas','fsil']]).map(function(o){return '<button type="button" class="fam'+(st.fam===o[0]?' on':'')+'" data-set="fam" data-v="'+o[0]+'" aria-pressed="'+(st.fam===o[0])+'"><img src="'+gorsel(o[0])+'" alt="">'+t(o[1])+'</button>'}).join('');
  var basinc=ozel?'<label>'+t('range')+'<select data-field="whole">'+Array.from({length:64},function(x,i){return '<option value="'+(i+2)+'"'+(st.whole===i+2?' selected':'')+'>'+sol(olculer((i+2)+',1 – '+(i+2)+',9')+' '+D.bar)+'</option>'}).join('')+'</select></label>'
    :'<h3>'+t('range')+'</h3>'+chips('range',[[0,miniGauge(0)+iki(sol(olculer('0,1–1,9')+' '+D.bar),t('low'))],[1,miniGauge(1)+iki(sol('2–20 '+D.bar),t('std'))],[2,miniGauge(2)+iki(sol('21–65 '+D.bar),t('high'))]],'kinds bars');
  return '<div class="shop"><div class="filters"><h3>'+t('type')+'</h3>'+chips('kind',[['std',typeSpring(0)+iki(t('std'),t('stds'))],['ozel',typeSpring(1)+iki(t('ozel'),t('ozels'))]],'kinds types')+
  '<h3>'+t('cat')+'</h3><div class="row fams">'+fams+'</div>'+(cekMi()?'':'<h3>'+t('size')+'</h3>'+chips('size',SIZES.map(function(x,i){return [i,miniThread(i,st.fam)+'<span>'+sol(x+'"')+'</span>']}),'kinds sizes')+basinc)+'</div>'+
  '<section><input type="search" id="search" value="'+esc(query)+'" placeholder="'+t('search')+'" aria-label="'+t('search')+'"><div id="list" class="panel">'+listeHtml()+'</div></section></div>';
}

// ---- Ventilini Seç
function toR(v){return v>=65?1000:Math.round(Math.log(v/0.1)/Math.log(650)*960)}
function clampBar(v){v=Math.min(65,Math.max(0.1,+v||0.1));return v<2?Math.round(v*10)/10:Math.round(v)}
function fromR(x){return x>=960?65:clampBar(0.1*Math.pow(650,x/960))}
function waLink(){return A.wa(t('waT')+'\n'+t('body')+': '+D.mat[st.m][0]+'\n'+t('size')+': G '+SIZES[st.s]+'″\n'+t('range')+': '+bar(st.p)+'\n'+t('use')+': ')}
function uyari(){return '<div class="owarn" role="alert"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 2.8 20h18.4zM12 10v4.5M12 17.4v.1"/></svg><div class="owarn-text"><b><em>'+t('warnL')+'</em> '+t('warnT')+'</b><p>'+t('warnP')+'<br>'+t('warnQ')+'</p></div><div class="owarn-act"><a class="wa" id="wa" href="'+esc(waLink())+'" target="_blank" rel="noopener">'+t('wab')+'</a><a href="tel:+902124384856">'+t('call')+': <bdi>+90 212 438 48 56</bdi></a></div></div>'}
function cevirici(){return '<div class="convert"><button type="button" class="convert-open" data-conv aria-expanded="false" aria-controls="conv"><b>'+t('cvQ')+'</b><small>'+t('cvB')+'</small></button><div class="convert-body" id="conv"><div><div class="convert-row"><label>'+t('cvV')+'<input type="text" inputmode="decimal" id="conv-value"></label><label>'+t('cvU')+'<select id="conv-unit">'+[['psi',0.0689475729],['MPa',10],['kPa',0.01],['kg/cm²',0.980665],['atm',1.01325],['mbar',0.001]].map(function(u){return '<option value="'+u[1]+'">'+u[0]+'</option>'}).join('')+'</select></label></div><p id="conv-note" aria-live="polite"></p></div></div></div>'}
function sec(field,label,opts){return '<label>'+label+'<select data-field="'+field+'">'+opts.map(function(o){return '<option value="'+o[0]+'"'+(st[field]===o[0]?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select></label>'}
function secHtml(){
  return '<div class="pick"><div class="finder"><div class="choose"><form class="fin">'+sec('m',t('fbody'),MAT.map(function(m){return [m,D.mat[m][1]]}))+
  '<label>'+t('fp')+'<input type="number" id="bar" min="0.1" max="65" step="0.1" value="'+st.p+'" data-field="p" inputmode="decimal"></label><input type="range" id="slider" min="0" max="1000" value="'+toR(st.p)+'" aria-label="'+t('slide')+'">'+
  cevirici()+sec('s',t('fsize'),SIZES.map(function(x,i){return [i,'G '+x+'″']}))+sec('f',t('use'),['air','water','steam','oil','other'].map(function(a){return [a,t(a)]}))+'</form></div>'+(st.f==='other'?uyari():'')+
  '<div class="dial">'+GAUGE+'</div><div class="side"><div class="res" id="res" aria-live="polite"></div></div><div class="rest" id="rest"></div></div></div>';
}
function sonucYaz(){
  var k=st.m+'|'+st.s+'|'+st.p, u=urun(k), i=st.p<2?0:st.p<=20?1:2, yok=u.fiyat==null;
  var ust=[['series',t(['serL','serS','serH'][i])],['code',u.kod],['stan','TS EN 13445-3'],['fluid',t('media')]];
  var kalan=ozellikler(k).filter(function(r){return ['code','orif','range','conn','body','fluid'].indexOf(r[0])<0}).map(function(r){return r[0]==='stan'?['orif',olculer(D.orf[st.s])+' mm']:r});
  kalan.push(['thread','G (BSPP) / NPT']);
  root.getElementById('rest').innerHTML='<h4 class="res-title">'+t('tech')+'</h4>'+dl(sirala(kalan));
  var al=A.out(u.it)?'<p class="cost"><b>'+D.c.nostock+'</b></p>':yok?'<a class="big" target="_blank" rel="noopener" href="'+A.wa(D.hello+'\n'+u.ad)+'">'+D.c.ask+'</a>':
    '<p class="cost">'+t('per1')+' <b>'+para(u.fiyat)+'</b> <small>'+t('plus')+'</small></p><div class="qty"><span>'+t('packs')+'<small>'+t('per')+' '+u.paket+' '+t('pcs')+'</small></span><div class="step"><button type="button" data-q="-1" aria-label="'+t('less')+'">−</button><b>'+st.q+'</b><button type="button" class="plus" data-q="1" aria-label="'+t('more')+'">+</button></div><b class="qsum"><small>'+st.q*u.paket+' '+t('pcs')+'</small>'+para(yuvarla(u.fiyat*u.paket*st.q))+'</b></div><button type="button" class="big" data-buy="'+k+'">'+t('add')+'</button>';
  root.getElementById('res').innerHTML=dl(ust)+'<div class="shot"><img src="'+u.img+'" alt="'+t(['fpir','fkrom','fpas'][MAT.indexOf(st.m)])+'"></div>'+al;
}
function secYenile(){
  if(!root.getElementById('res'))return;
  sonucYaz();
  root.querySelectorAll('.needle').forEach(function(n){n.style.transform='rotate('+(-135+270*toR(st.p)/(st.p>=65?1000:960))+'deg)'});
  root.querySelectorAll('.gv').forEach(function(n){n.textContent=A.num(st.p)});
  root.getElementById('bar').value=st.p;
  var wa=root.getElementById('wa'); if(wa)wa.href=waLink();
}
function cevir(){
  var giris=root.getElementById('conv-value'), birim=root.getElementById('conv-unit'), not=root.getElementById('conv-note');
  var v=parseFloat(giris.value.replace(',','.')), raw=v*birim.value, b=Math.round(raw*10)/10, ok=b>=0.1&&b<=65;
  not.className=ok?'ok':'bad';
  not.innerHTML=!isFinite(raw)?'':!ok?t('cvE'):'<span>'+t('cvS')+'<small><bdi>'+A.num(v)+' '+birim.options[birim.selectedIndex].text+' = '+A.num(Number(raw.toPrecision(4)))+' bar</bdi></small></span><b><bdi>'+bar(clampBar(b))+'</bdi></b>';
  if(!ok)return;
  st.p=clampBar(b);root.getElementById('slider').value=toR(st.p);secYenile();
}

// ---- sayfa
var root=kok.attachShadow({mode:'open'});
kok.setAttribute('dir',lang==='ar'?'rtl':'ltr');
var stil;
if(window.YKSCSS){stil=document.createElement('style');stil.textContent=window.YKSCSS;root.appendChild(stil)}
else{stil=document.createElement('link');stil.rel='stylesheet';stil.href=kok.getAttribute('data-css');kok.style.visibility='hidden';stil.onload=stil.onerror=function(){kok.style.visibility=''};root.appendChild(stil)}
var govde=document.createElement('main');root.appendChild(govde);
function modlar(){
  var foto='<span class="mpic photos" aria-hidden="true">'+['krom','paslanmaz','pirinc'].map(function(f){return '<img src="'+gorsel(f)+'" alt="">'}).join('')+'</span>';
  return '<div class="modes">'+[['urunler','list','listD',foto],['sec','sec','secD','<span class="mpic" aria-hidden="true">'+cardGauge()+'</span>']].map(function(m){return '<a href="#'+m[0]+'" data-mod="'+m[0]+'"'+(mod===m[0]?' class="on" aria-current="page"':'')+'>'+m[3]+'<span><b>'+t(m[1])+'</b><small>'+t(m[2])+'</small></span></a>'}).join('')+'</div>'}
function cubuk(){
  var a=A.total(), c=root.querySelector('.bar');
  if(!a.adet){if(c)c.remove();return}
  if(!c){c=document.createElement('div');c.className='bar';root.appendChild(c)}
  c.innerHTML='<div class="line"><div>'+a.adet+' '+t('pcs')+'<br><b>'+para(a.tutar)+'</b> '+t('plus')+'</div><button type="button" data-cart>'+t('cartOpen')+'</button></div>';
}
function ciz(){
  var kay=Array.prototype.map.call(govde.querySelectorAll('.row'),function(r){return r.scrollLeft});
  govde.innerHTML=modlar()+(mod==='sec'?secHtml():urunlerHtml());
  Array.prototype.forEach.call(govde.querySelectorAll('.row'),function(r,i){r.scrollLeft=kay[i]||0});
  secYenile();cubuk();
}
function yerler(){
  var h=document.querySelector('header'), alt=0;
  kok.style.setProperty('--ust',(h&&/sticky|fixed/.test(getComputedStyle(h).position)?h.offsetHeight:0)+'px');
  Array.prototype.forEach.call(document.body.querySelectorAll('nav,div'),function(e){var c=getComputedStyle(e);if(c.position==='fixed'&&c.bottom==='0px'&&e.offsetHeight&&e.offsetHeight<90&&e.offsetWidth>=innerWidth-2)alt=e.offsetHeight});
  kok.style.setProperty('--alt',alt+'px');
}
root.addEventListener('click',function(e){
  var x=e.target.closest('[data-mod],[data-set],[data-add],[data-q],[data-buy],[data-spec],[data-conv],[data-cart]'); if(!x)return;
  var d=x.dataset;
  if(d.mod){e.preventDefault();mod=d.mod;ciz();return}
  if('cart' in d){e.stopPropagation();A.open();return}
  if('conv' in d){var b=root.querySelector('.convert');x.setAttribute('aria-expanded',b.classList.toggle('open'));return}
  if(d.spec){var k=d.spec;acik[k]=!acik[k];x.setAttribute('aria-expanded',!!acik[k]);if(acik[k])x.insertAdjacentHTML('afterend',dl(ozellikler(k)));else x.nextElementSibling.remove();return}
  if(d.set){query='';st[d.set]=d.set==='range'||d.set==='size'?+d.v:d.v;if(st.kind==='ozel'&&cekMi())st.fam='pirinc';ciz();var f=root.querySelector('[data-set="'+d.set+'"][data-v="'+d.v+'"]');if(f)f.focus({preventScroll:true});return}
  if(d.add){var u=urun(d.add);A.set(u.it,(Math.ceil(A.qty(u.it)/u.paket)+ +d.d)*u.paket);return}
  if(d.q){st.q=Math.max(1,st.q+ +d.q);secYenile();return}
  if(d.buy){var p=urun(d.buy);A.set(p.it,A.qty(p.it)+st.q*p.paket);st.q=1;secYenile()}
});
root.addEventListener('input',function(e){
  var x=e.target;
  if(x.id==='slider'){st.p=fromR(+x.value);secYenile()}
  else if(x.id==='conv-value'||x.id==='conv-unit')cevir();
  else if(x.id==='search'){query=x.value;root.getElementById('list').innerHTML=listeHtml()}
});
root.addEventListener('change',function(e){
  var f=e.target.dataset.field; if(!f)return;
  var v=e.target.value;
  st[f]=f==='p'?clampBar(v):f==='s'||f==='whole'?+v:v;
  if(f==='p')secYenile();else ciz();
});
root.addEventListener('submit',function(e){e.preventDefault()});
// sepet değişince yalnızca miktar kutuları ve sepet çubuğu yenilenir
if(window.YKSsepetDinle)document.removeEventListener('yks-cart',window.YKSsepetDinle);
document.addEventListener('yks-cart',window.YKSsepetDinle=function(){
  Array.prototype.forEach.call(root.querySelectorAll('li[data-k]'),function(li){
    var k=li.dataset.k, f=root.activeElement, odak=f&&li.contains(f)&&f.dataset.d, eski=li.querySelector('.step,.nostock');
    eski.outerHTML=adet(k);li.classList.toggle('picked',!!A.qty(urun(k).it));
    if(odak){var y=li.querySelector('[data-d="'+odak+'"]');if(y)y.focus({preventScroll:true})}
  });
  cubuk();
});
// adresteki parça: #sec, #pirinc, #krom, #paslanmaz, #may, #silobas, #ozel
function adres(h){
  if(h==='sec')mod='sec';
  else if(MAT.indexOf(h)>=0||h==='may'||h==='silobas'){mod='urunler';st.kind='std';st.fam=h;query=''}
  else if(h==='ozel'){mod='urunler';st.kind='ozel';if(cekMi())st.fam='pirinc';query=''}
  else return false;
  return true;
}
var gel=adres(location.hash.slice(1));
window.addEventListener('hashchange',function(){if(adres(location.hash.slice(1))){ciz();kok.scrollIntoView()}});
ciz();yerler();
kok.style.scrollMarginTop='var(--ust)';
if(gel)addEventListener('load',function(){kok.scrollIntoView()});
};
window.YKSListe();
