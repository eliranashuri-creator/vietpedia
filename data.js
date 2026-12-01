// ויאטפדיה - נתוני יעדים (שלב 1: בסיס למפה)
// tier: core = יעד ליבה, niche = פחות מתוייר
// days: [מינימום, מומלץ, מקסימום] בקצב מאוזן
window.VP_DEST = [
 {id:'hanoi',he:'האנוי',en:'Hanoi',region:'צפון',tier:'core',ll:[105.854,21.028],icon:'city',tags:['culture','food','nightlife'],days:[2,3,4],
  blurb:'הבירה: רובע עתיק סואן, אגמים, אוכל רחוב מהטובים באסיה. נקודת הנחיתה הטבעית לצפון.'},
 {id:'halong',he:'מפרץ האלונג',en:'Ha Long Bay',region:'צפון',tier:'core',ll:[107.184,20.91],icon:'bay',tags:['nature','relax'],days:[2,2,3],
  blurb:'אלפי צוקי גיר מתוך מים ירוקים. שייט עם לינה על הסירה הוא החוויה עצמה.'},
 {id:'ninhbinh',he:'נין בין',en:'Ninh Binh',region:'צפון',tier:'core',ll:[105.975,20.25],icon:'karst',tags:['nature','culture'],days:[1,2,3],
  blurb:'"האלונג היבשתי": שדות אורז בין צוקים, שייט בסירות משוטים ומקדשים עתיקים.'},
 {id:'sapa',he:'סאפה',en:'Sa Pa',region:'צפון',tier:'core',ll:[103.844,22.336],icon:'mountain',tags:['nature','adventure','culture'],days:[2,3,4],
  blurb:'טרסות אורז על צלעות הרים וכפרים של מיעוטים. בסיס לטרקים של יום עד כמה ימים.'},
 {id:'hagiang',he:'לולאת הא ג\'יאנג',en:'Ha Giang Loop',region:'צפון',tier:'core',ll:[104.984,22.823],icon:'road',tags:['adventure','nature'],days:[3,4,5],
  blurb:'מסלול האופנועים הדרמטי בווייטנאם: מעברי הרים, קניונים ונופים שאין במקום אחר.'},
 {id:'caobang',he:'קאו באנג',en:'Cao Bang',region:'צפון',tier:'niche',ll:[106.723,22.855],icon:'waterfall',tags:['nature','adventure'],days:[2,2,3],
  blurb:'מפלי באן ז\'יוק על גבול סין, עמקים ירוקים וכמעט בלי תיירים.'},
 {id:'phongnha',he:'פונג נה',en:'Phong Nha',region:'מרכז',tier:'niche',ll:[106.28,17.59],icon:'cave',tags:['nature','adventure'],days:[2,2,3],
  blurb:'ממלכת המערות: חלק מהמערות הגדולות בעולם, בתוך ג\'ונגל שמור.'},
 {id:'hue',he:'הואה',en:'Hue',region:'מרכז',tier:'core',ll:[107.591,16.464],icon:'temple',tags:['culture','food'],days:[1,2,3],
  blurb:'העיר הקיסרית: מצודה, קברי קיסרים על נהר הבושם ומטבח מלכותי חריף.'},
 {id:'danang',he:'דה נאנג',en:'Da Nang',region:'מרכז',tier:'core',ll:[108.202,16.054],icon:'beach',tags:['beach','relax','nightlife'],days:[1,2,3],
  blurb:'עיר חוף מודרנית עם חוף ארוך, גשרים מוארים וגבעות באנה. נוחה למשפחות.'},
 {id:'hoian',he:'הוי אן',en:'Hoi An',region:'מרכז',tier:'core',ll:[108.338,15.88],icon:'lantern',tags:['culture','food','relax'],days:[2,3,4],
  blurb:'עיר עתיקה של פנסים צבעוניים, חייטים ושדות אורז ברכיבה. מהיפות במזרח אסיה.'},
 {id:'quynhon',he:'קווי נון',en:'Quy Nhon',region:'מרכז',tier:'niche',ll:[109.219,13.782],icon:'beach',tags:['beach','relax','nature'],days:[2,3,3],
  blurb:'חופים ומפרצים שקטים ומגדלי צ\'אם עתיקים. מה שנה טראנג הייתה פעם.'},
 {id:'nhatrang',he:'נה טראנג',en:'Nha Trang',region:'דרום',tier:'niche',ll:[109.197,12.239],icon:'island',tags:['beach','nightlife'],days:[2,2,3],
  blurb:'עיר נופש עם מפרץ ואיים לשנירקול וצלילה. תוססת ומפותחת.'},
 {id:'dalat',he:'דה לאט',en:'Da Lat',region:'דרום',tier:'core',ll:[108.458,11.94],icon:'pine',tags:['nature','relax','adventure'],days:[2,2,3],
  blurb:'עיר ההרים הקרירה: יערות אורנים, מפלים, חוות קפה וקניונינג.'},
 {id:'muine',he:'מוי נה',en:'Mui Ne',region:'דרום',tier:'niche',ll:[108.287,10.933],icon:'dune',tags:['beach','adventure'],days:[1,2,2],
  blurb:'דיונות חול לבנות ואדומות, כפר דייגים וגלישת עפיפונים.'},
 {id:'hcmc',he:'הו צ\'י מין',en:'Ho Chi Minh City',region:'דרום',tier:'core',ll:[106.701,10.777],icon:'city',tags:['culture','food','nightlife'],days:[2,3,4],
  blurb:'סייגון: עיר אנרגטית של קטנועים, שווקים, היסטוריה ומנהרות קו צ\'י.'},
 {id:'mekong',he:'דלתת המקונג',en:'Mekong Delta',region:'דרום',tier:'core',ll:[105.747,10.045],icon:'river',tags:['culture','nature','food'],days:[1,2,3],
  blurb:'שווקים צפים, תעלות ופרדסים. החיים על הנהר, יום או שניים מסייגון.'},
 {id:'phuquoc',he:'פו קוק',en:'Phu Quoc',region:'דרום',tier:'core',ll:[103.984,10.29],icon:'palm',tags:['beach','relax'],days:[3,4,5],
  blurb:'אי טרופי עם חופים לבנים ושקיעות. סיום מושלם למסלול.'},
 {id:'condao',he:'קון דאו',en:'Con Dao',region:'דרום',tier:'niche',ll:[106.609,8.682],icon:'turtle',tags:['beach','nature','relax'],days:[2,3,3],
  blurb:'ארכיפלג שמור: חופים ריקים, צבי ים ושמורת טבע. מרוחק ושווה.'}
];

window.VP_TAGS = {culture:'תרבות',food:'אוכל',nightlife:'חיי לילה',nature:'טבע',relax:'מנוחה',adventure:'הרפתקאות',beach:'חופים'};
