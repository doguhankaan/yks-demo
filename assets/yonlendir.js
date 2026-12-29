// acilis dili: once ziyaretcinin kendi secimi, sonra bulundugu ulke (saat dilimi), bilinmiyorsa tarayici dili; dil yoksa Ingilizce
function dilBul(){
  var D=['tr','en','de','ru','es','fr','zh','ar'];
  try{var k=localStorage.getItem('yks_lang'); if(D.indexOf(k)>=0)return k}catch(e){}
  var z=''; try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
  var tarayici=''; (navigator.languages||[navigator.language||'']).some(function(x){var c=String(x).slice(0,2).toLowerCase(); if(D.indexOf(c)>=0){tarayici=c;return true}return false});
  var U={tr:/^((Europe|Asia)\/Istanbul|Turkey|Asia\/Famagusta)$/,
    de:/^Europe\/(Berlin|Busingen|Vienna|Vaduz)$/,
    fr:/^(Europe\/(Paris|Monaco)|Indian\/Reunion|America\/(Martinique|Guadeloupe|Cayenne)|Africa\/(Dakar|Abidjan|Bamako|Niamey|Ouagadougou|Conakry|Porto-Novo|Lome|Libreville|Brazzaville|Kinshasa|Lubumbashi|Douala)|Indian\/Antananarivo)$/,
    es:/^(Europe\/Madrid|Atlantic\/Canary|Africa\/Ceuta|America\/(Mexico_City|Cancun|Merida|Monterrey|Chihuahua|Hermosillo|Mazatlan|Tijuana|Bogota|Lima|Santiago|Argentina\/.*|Buenos_Aires|Caracas|Guayaquil|Guatemala|Costa_Rica|Panama|El_Salvador|Managua|Tegucigalpa|Havana|Santo_Domingo|La_Paz|Asuncion|Montevideo|Puerto_Rico))$/,
    ru:/^(Europe\/(Moscow|Minsk|Kaliningrad|Samara|Volgograd|Saratov|Ulyanovsk|Astrakhan|Kirov)|Asia\/(Yekaterinburg|Omsk|Novosibirsk|Barnaul|Tomsk|Novokuznetsk|Krasnoyarsk|Irkutsk|Chita|Yakutsk|Vladivostok|Magadan|Sakhalin|Kamchatka|Anadyr|Almaty|Aqtau|Aqtobe|Atyrau|Oral|Qyzylorda|Qostanay|Bishkek|Tashkent|Samarkand|Dushanbe))$/,
    ar:/^(Asia\/(Riyadh|Dubai|Qatar|Kuwait|Bahrain|Muscat|Baghdad|Amman|Beirut|Damascus|Gaza|Hebron|Aden)|Africa\/(Cairo|Tripoli|Tunis|Algiers|Casablanca|Khartoum|El_Aaiun|Nouakchott))$/,
    zh:/^Asia\/(Shanghai|Chongqing|Urumqi|Hong_Kong|Macau|Taipei)$/};
  for(var d in U) if(U[d].test(z))return d;
  // cok dilli ulkeler ve saat dilimi bilinmeyenler: tarayici dili
  if(!z||/^(UTC|Etc\/)/.test(z)||/^(Europe\/(Zurich|Brussels|Luxembourg)|America\/(Toronto|Montreal))$/.test(z))return tarayici||'en';
  return 'en';
}
location.replace(dilBul()+"/index.html")
