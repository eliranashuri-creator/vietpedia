// ויאטפדיה - תמונות הדמיית AI (נוצרו ב-ChatGPT). מסומנות באתר כ"הדמיית AI"
(function(){
 const P=(k,sz)=>'img/ai/'+(sz?sz+'/':'')+k+'.webp';
 const ai=k=>({s:P(k,'s'),u:P(k,'m'),ai:1,by:'',lic:'הדמיית AI',src:''});
 // מקומות: יעד -> אינדקס אטרקציה
 window.VP_AIPLACES={caobang:[3,4,5],condao:[1,2,4],dalat:[2,5],hagiang:[2,5],hoian:[5,6],mekong:[2],muine:[1,5],nhatrang:[3,5],phongnha:[2,4],quynhon:[2,4,5]};
 window.VP_AIPIMG=(did,i)=>{const k=did+'-'+i;return{u:P(k),s:P(k,'s'),m:P(k,'m'),ai:1,by:'',lic:'הדמיית AI',src:''};};
 // מנות
 const D=window.VP_DISHIMG=window.VP_DISHIMG||{};
 ['banhbaobanhvac','banhkhoai','banhmi','banhmisotvang','banhran','boluclac','buffet','bunmam','bunquay','cakho','comnieu','finedining','frenchviet','fruit','gardenfarm','hoanhthanh','imperial','mienluon','mivanthan','oc','southernhome','teppanyaki','vegan'].forEach(k=>{D['ai_'+k]=ai('dish-'+k);});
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
 window.VP_DISHRX=R.concat(window.VP_DISHRX||[]);
 const of=window.VP_DISHOF;if(of)window.VP_DISHOF=t=>of(String(t).normalize('NFC'));
})();
