// ויאטפדיה - תמונות הדמיית AI (נוצרו ב-ChatGPT). מסומנות באתר כ"הדמיית AI"
(function(){
 const P=(k,sz)=>'img/ai/'+(sz?sz+'/':'')+k+'.webp';
 const ai=k=>({s:P(k,'s'),u:P(k,'m'),ai:1,by:'',lic:'הדמיית AI',src:''});
 // מקומות: יעד -> אינדקס אטרקציה
 window.VP_AIPLACES={hcmc:[4,5,6,7,8],caobang:[3,4,5],condao:[0,1,2,3,4],dalat:[2,5],hagiang:[2,3,4,5],hoian:[1,2,4,5,6,7],mekong:[2,3,4],muine:[0,1,5],nhatrang:[3,5,6],phongnha:[2,4],quynhon:[2,4,5],hanoi:[3,4],halong:[5],ninhbinh:[3],sapa:[1,6],hue:[3],phuquoc:[2],danang:[5]};
 window.VP_AIPIMG=(did,i)=>{const k=did+'-'+i;return{u:P(k),s:P(k,'s'),m:P(k,'m'),ai:1,by:'',lic:'הדמיית AI',src:''};};
 // מנות
 const D=window.VP_DISHIMG=window.VP_DISHIMG||{};
 ['banhbaobanhvac','banhkhoai','banhmi','banhmisotvang','banhran','boluclac','buffet','bunmam','bunquay','cakho','comnieu','finedining','frenchviet','fruit','gardenfarm','hoanhthanh','imperial','mienluon','mivanthan','oc','southernhome','teppanyaki','vegan','salmonhotpot','sturgeon','goat','smokytofu','steamedfish','autau','roastduck','grilledchicken','laugalae','beefhotpot','banhcanhca','bunken','goicatrich','laumam','tuna','seafoodbbq','commau','curry','banhmichao','pizza'].forEach(k=>{D['ai_'+k]=ai('dish-'+k);});
 const DS=window.VP_DISHES||[];[['banhmi','banhmi'],['banhkhoai','banhkhoai'],['cakho','cakho'],['fruit','fruit']].forEach(([id,k])=>{const x=DS.find(d=>d.id===id);if(x&&!x.img)x.img='ai_'+k;});
 // מסעדה -> מנת הדגל (לפי שם המסעדה), נבדק לפני ההתאמה הכללית
 const R=[
  ['ai_banhmisotvang',/s[oố]t vang/i],['ai_mienluon',/mi[eế]n l[uư][oơ]n/i],['ai_mivanthan',/m[iì] v[aằ]n th[aắ]n/i],['ai_banhran',/b[aá]nh r[aá]n/i],
  ['ai_banhmi',/b[aá]nh m[iì] (hu[yỳ]nh hoa|ph[uư][oợ]ng)|b[aá]nh m[iì] queen|madam kh[aá]nh/i],['ai_comnieu',/c[oơ]m ni[eê]u/i],['ai_oc',/[ỐO]c [ĐD][aà]o/i],
  ['ai_bunmam',/b[uú]n m[aắ]m/i],['ai_banhbaobanhvac',/white rose|b[oô]ng h[oồ]ng tr[aắ]ng/i],['ai_hoanhthanh',/ho[aà]nh th[aá]nh/i],['ai_bunquay',/b[uú]n qu[aậ]y/i],
  ['ai_imperial',/madam thu/i],['ai_boluclac',/l[aạ]c c[aả]nh/i],['ai_buffet',/sen t[aâ]y h[oồ]/i],
  ['ai_teppanyaki',/hibana/i],['ai_frenchviet',/la maison 1888/i],['ai_gardenfarm',/lamai garden/i],
  ['ai_vegan',/[uư]u [đd][aà]m|chay garden|hum garden/i],
  ['ai_finedining',/^(gia|onvit|[aă]n[aă]n saigon|akuna|ciel|coco dining|upstairs|tales by chapter|n[eé]n danang)\b/i],
  ['ai_southernhome',/t[aầ]m v[iị]|c[uụ]c g[aạ]ch|qu[aá]n b[uụ]i|qu[eê] x[uư]a|n[aă]m hi[eề]n|luk lak|the east|morning glory/i]];
 // המסעדות שנוספו: מנת הדגל של כל מקום (קודם לכל התאמה אחרת)
 const R2=[
  ['ai_salmonhotpot',/red dzao|o quy ho|little vietnam restaurant/i],['ai_sturgeon',/a phu restaurant|chic restaurant/i],['ai_curry',/bollywood spice/i],['ai_pizza',/pizza here|the home pizza/i],
  ['ai_goat',/ninh b[iì]nh th[aă]ng long|d[eê] n[uú]i ba c[uử]a|d[eê] ch[ií]nh th[uư]/i],['ai_smokytofu',/tam gia trang/i],['ai_steamedfish',/ng[oọ]c ph[uư][oơ]ng nam|cua v[aà]ng/i],
  ['ai_autau',/[aấ]u t[aẩ]u|b[aà] t[uú] lan/i],['ai_roastduck',/ng[aã] ba s[oô]ng|c[oơ]m ph[uư][oợ]t/i],['ai_grilledchicken',/g[aà] n[uư][oớ]ng ch[ií]nh h[aà]|c[oơ]m lam g[aà]/i],
  ['ai_laugalae',/l[aẩ]u g[aà] l[aá] [eé]/i],['ai_beefhotpot',/l[aẩ]u b[oò] qu[aá]n g[oỗ]|b[oò] t[oơ] t[aâ]y s[oơ]n/i],
  ['ai_banhcanhca',/b[aá]nh canh c[oô] h[aà]|b[uú]n c[aá] c[oô] ba|b[aá]nh canh ch[aả] c[aá] ph[uụ]ng|b[uú]n c[aá] h[oồ] th[iị]/i],
  ['ai_bunken',/b[uú]n k[eè]n/i],['ai_goicatrich',/h[uư][oơ]ng bi[eể]n/i],['ai_laumam',/l[aẩ]u m[aắ]m|qu[aá]n h[oồ]i [đd][oó]/i],['ai_tuna',/thuan'?s tuna/i],
  ['ai_seafoodbbq',/b[oờ] k[eè]|cay bang restaurant|h[aả]i s[aả]n thanh s[uư][oơ]ng/i],['ai_commau',/c[oơ]m m[aậ]u/i],['ai_banhmichao',/b[aá]nh m[iì] ch[aả]o/i]];
 window.VP_DISHRX=R2.concat(R,window.VP_DISHRX||[]);
 // בתי קפה: הדמיית AI של סוג המקום (לא צילום של בית הקפה עצמו)
 const CI=window.VP_CAFEIMG=window.VP_CAFEIMG||{};const cf=(n,k,cap)=>{(CI[n]=CI[n]||[]).push({s:P('cafe-'+k,'s'),u:P('cafe-'+k),k:'ai',cap,by:'',lic:'הדמיית AI',src:''});};
 [["Tin's Coffee",'tins','בית קפה ירוק בהאנוי'],['Oasis Café','oasis','בית קפה מעל בריכת קוי'],['The Workshop','workshop','בר קפה בלופט תעשייתי'],['Túi Mơ To','tuimoto','מרפסת מעל יער האורנים'],
  ['Mê Linh Coffee Garden','melinh','מרפסת מעל מטעי הקפה'],['Là Việt Coffee','laviet','בית קלייה בדה לאט'],['The Married Beans','marriedbeans','וילה קולוניאלית בדה לאט'],['43 Factory Coffee Roaster','43factory','בית קלייה מודרני בדה נאנג'],
  ['Reaching Out Teahouse','reachingout','בית תה שקט בבית עץ עתיק'],['Faifo Coffee','faifo','גג מעל העיר העתיקה'],['Rainforest','rainforest','בית קפה בסגנון ג\'ונגל'],['Café Phố Cổ','eggcoffee-generic','קפה ביצה בסמטה בהאנוי']].forEach(([n,k,c])=>cf(n,k,c));
 const of=window.VP_DISHOF;if(of)window.VP_DISHOF=t=>of(String(t).normalize('NFC'));
})();
