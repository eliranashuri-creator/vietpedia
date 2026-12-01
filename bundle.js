/* data.js */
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

;
/* credits.js */
// קרדיטים לתמונות (Wikimedia Commons)
window.VP_CREDITS={
"hanoi-hero": {
"by": "Christophe95",
"lic": "CC BY-SA 4.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Hoan_Kiem_Lake_07.jpg"
},
"hanoi-1": {
"by": "Jakub Hałun",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Old_Quarter_market,_Hanoi,_20240123_1811_3411.jpg"
},
"hanoi-2": {
"by": "Vyacheslav Argenberg",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Hanoi,_Vietnam,_Tree_branches_at_Hoan_Kiem_Lake.jpg"
},
"halong-hero": {
"by": "Thomas Schoch",
"lic": "CC BY-SA 3.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
"src": "https://commons.wikimedia.org/wiki/File:Junk_Halong_Bay_Vietnam.jpg"
},
"halong-1": {
"by": "Thomas Hirsch / User:Ravn",
"lic": "CC BY-SA 3.0",
"licUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
"src": "https://commons.wikimedia.org/wiki/File:Halong_Bay_in_Vietnam.jpg"
},
"halong-2": {
"by": "Brian Snelson from Hockley, Essex, England",
"lic": "CC BY 2.0",
"licUrl": "https://creativecommons.org/licenses/by/2.0",
"src": "https://commons.wikimedia.org/wiki/File:Junks_on_Halong_Bay_-_Flickr_-_exfordy.jpg"
},
"ninhbinh-hero": {
"by": "Anass Sedrati",
"lic": "CC BY-SA 4.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Boat_in_Tam_Coc_-_August_2023_-_2.jpg"
},
"ninhbinh-1": {
"by": "Ji-Elle",
"lic": "CC BY-SA 4.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Barques_%C3%A0_Tam_Coc_(3).jpg"
},
"ninhbinh-2": {
"by": "Jakub Hałun",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Trang_An_Landscape_Complex,_Ninh_Binh_Province,_Vietnam,_20240202_1456_5313.jpg"
},
"sapa-hero": {
"by": "Christophe95",
"lic": "CC BY-SA 4.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Rice_terraces_in_Sa_Pa_02.jpg"
},
"sapa-1": {
"by": "Eerin25",
"lic": "CC0",
"licUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
"src": "https://commons.wikimedia.org/wiki/File:Rice_terraces_in_Vietnam.jpg"
},
"sapa-2": {
"by": "Jakub Hałun",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Road_and_paddy_fields_in_Sa_Pa,_Vietnam,_20240126_1203_3590.jpg"
},
"hagiang-hero": {
"by": "Hoach Le Dinh",
"lic": "CC0",
"licUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
"src": "https://commons.wikimedia.org/wiki/File:M%C3%A3_P%C3%AD_L%C3%A8ng,_Vietnam.jpg"
},
"hagiang-1": {
"by": "NKSTTSSHNVN",
"lic": "CC BY-SA 4.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"src": "https://commons.wikimedia.org/wiki/File:S%C3%B4ng_Nho_Qu%E1%BA%BF_2022_-_NKS.jpg"
},
"hagiang-2": {
"by": "Hoach Le Dinh",
"lic": "CC0",
"licUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
"src": "https://commons.wikimedia.org/wiki/File:M%C3%A3_P%C3%AD_L%C3%A8ng_Pass,_Vietnam.jpg"
},
"caobang-hero": {
"by": "jankgo",
"lic": "CC BY 2.0",
"licUrl": "https://creativecommons.org/licenses/by/2.0",
"src": "https://commons.wikimedia.org/wiki/File:Ban_Gioc_-_Detian_Falls2.jpg"
},
"caobang-1": {
"by": "Rod Waddington from Kergunyah, Australia",
"lic": "CC BY-SA 2.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/2.0",
"src": "https://commons.wikimedia.org/wiki/File:Ban_Gioc_(31073305668).jpg"
},
"caobang-2": {
"by": "Adam Jones from Kelowna, BC, Canada",
"lic": "CC BY-SA 2.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/2.0",
"src": "https://commons.wikimedia.org/wiki/File:Ban_Gioc_Waterfall_-_Trung_Kanh_District_-_Cao_Bang_Province_-_Vietnam_-_11_(48119809353).jpg"
},
"phongnha-hero": {
"by": "Edgardo W. Olivera from Montevideo, Uruguay",
"lic": "CC BY 2.0",
"licUrl": "https://creativecommons.org/licenses/by/2.0",
"src": "https://commons.wikimedia.org/wiki/File:Cueva_Para%C3%ADso,_Phong_Nha,_Vietnam_(36277324796).jpg"
},
"phongnha-1": {
"by": "Tht481",
"lic": "CC BY-SA 4.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Limestone_mountains_viewed_from_the_path_to_Paradise_Cave.jpg"
},
"phongnha-2": {
"by": "Genghiskhan",
"lic": "CC BY-SA 3.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
"src": "https://commons.wikimedia.org/wiki/File:ThienDuongCave4.jpg"
},
"hue-hero": {
"by": "Vyacheslav Argenberg",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Vietnam,_Hue,_Imperial_City_of_Hue,_Meridian_Gate.jpg"
},
"hue-1": {
"by": "CEphoto, Uwe Aranas",
"lic": "CC BY-SA 3.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
"src": "https://commons.wikimedia.org/wiki/File:Hue_Vietnam_Thien-Mu-Temple-and-Pagoda-01.jpg"
},
"hue-2": {
"by": "Vyacheslav Argenberg",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Vietnam,_Hue,_Imperial_City_of_Hue,_People_at_the_Meridian_Gate.jpg"
},
"danang-hero": {
"by": "Kuroczynski",
"lic": "CC BY-SA 4.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Da_Nang_Dragon_Bridge_2020_IMG_3909.jpg"
},
"danang-1": {
"by": "Jpatokal",
"lic": "CC BY-SA 4.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"src": "https://commons.wikimedia.org/wiki/File:My_Khe_Beach_Danang_Coastline.jpg"
},
"danang-2": {
"by": "Kuroczynski",
"lic": "CC BY-SA 4.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Da_Nang_Dragon_Bridge_2020_IMG_4019.jpg"
},
"hoian-hero": {
"by": "Alexkom000",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:2024-12-20_Hoi_An_Old_Town_at_night_2.jpg"
},
"hoian-1": {
"by": "Alexkom000",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:2024-12-20_Hoi_An_Old_Town_at_night_4.jpg"
},
"hoian-2": {
"by": "Alexkom000",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:2024-12-20_Hoi_An_Old_Town_at_night_3.jpg"
},
"quynhon-hero": {
"by": "Bùi Thụy Đào Nguyên",
"lic": "CC BY-SA 3.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
"src": "https://commons.wikimedia.org/wiki/File:Bi%E1%BB%83n_Quy_Nh%C6%A1n.jpg"
},
"quynhon-1": {
"by": "Vũ Tuấn Quy Nhơn",
"lic": "CC BY 2.0",
"licUrl": "https://creativecommons.org/licenses/by/2.0",
"src": "https://commons.wikimedia.org/wiki/File:Skyline_of_Quy_Nhon.jpg"
},
"quynhon-2": {
"by": "Minh Khiem",
"lic": "CC0",
"licUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
"src": "https://commons.wikimedia.org/wiki/File:FLC_Quy_Nh%C6%A1n_-_42095761555.jpg"
},
"nhatrang-hero": {
"by": "Rayrayokocha",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Nha_Trang_Bay_and_Vinwonders._Nha_Trang,_Vietnam._June_2025.jpg"
},
"nhatrang-1": {
"by": "Nguyen Hung Vu",
"lic": "CC BY 2.0",
"licUrl": "https://creativecommons.org/licenses/by/2.0",
"src": "https://commons.wikimedia.org/wiki/File:Hon_Mun_island_(H%C3%B2n_Mun),_Cam_Ranh,_Nha_Trang,_Vi%E1%BB%87t_Nam_20140518_105634_(taken_with_Samsung_Galaxy_Note_3).jpg"
},
"nhatrang-2": {
"by": "calflier001",
"lic": "CC BY-SA 2.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/2.0",
"src": "https://commons.wikimedia.org/wiki/File:MONKEY_ISLAND_NHA_TRANG_BAY_VIETNAM_JAN_2012_(6821790184).jpg"
},
"dalat-hero": {
"by": "Prenn",
"lic": "CC BY-SA 3.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
"src": "https://commons.wikimedia.org/wiki/File:H%E1%BB%93_Xu%C3%A2n_H%C6%B0%C6%A1ng,_%C4%90%C3%A0_L%E1%BA%A1t_(2).JPG"
},
"dalat-1": {
"by": "Diane Selwyn",
"lic": "CC BY-SA 3.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
"src": "https://commons.wikimedia.org/wiki/File:Xuan_Huong_Lake_18.jpg"
},
"dalat-2": {
"by": "Roy Kim",
"lic": "CC BY 2.0",
"licUrl": "https://creativecommons.org/licenses/by/2.0",
"src": "https://commons.wikimedia.org/wiki/File:Dalat_market,_Vietnam.jpg"
},
"muine-hero": {
"by": "Vyacheslav Argenberg",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Vietnam,_Mui_Ne_sand_dunes,_trees_on_the_sand.jpg"
},
"muine-1": {
"by": "Vyacheslav Argenberg",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Vietnam,_Sunset_in_Mui_Ne.jpg"
},
"muine-2": {
"by": "Vyacheslav Argenberg",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Vietnam,_Mui_Ne,_Kitesurfing.jpg"
},
"hcmc-hero": {
"by": "MB-one",
"lic": "CC BY-SA 4.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Skyline,_Ho_Chi_Minh_(LRM_20230826_210221_Pano).jpg"
},
"hcmc-1": {
"by": "Ngô Trung",
"lic": "CC BY 3.0",
"licUrl": "https://creativecommons.org/licenses/by/3.0",
"src": "https://commons.wikimedia.org/wiki/File:Ben_Thanh_market_at_night.JPG"
},
"hcmc-2": {
"by": "Bi31415",
"lic": "CC BY-SA 4.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Saigonnightview_dv.JPG"
},
"mekong-hero": {
"by": "Vyacheslav Argenberg",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Can_Tho,_Vietnam,_Floating_Market,_Boats.jpg"
},
"mekong-1": {
"by": "Vyacheslav Argenberg",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Can_Tho,_Vietnam,_Floating_market,_Early_morning.jpg"
},
"mekong-2": {
"by": "Bùi Thụy Đào Nguyên",
"lic": "CC BY-SA 3.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
"src": "https://commons.wikimedia.org/wiki/File:R%E1%BA%A1ch_C%C3%A1i_R%C4%83ng_2.jpg"
},
"phuquoc-hero": {
"by": "[//commons.wikimedia.org/wiki/User:Trantuonglam Trantuonglam]",
"lic": "CC BY-SA 4.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Bai-sao-phu-quoc-tuonglamphotos.jpg"
},
"phuquoc-1": {
"by": "Elmschrat",
"lic": "CC0",
"licUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
"src": "https://commons.wikimedia.org/wiki/File:1_Phu_Quoc_sunset.jpg"
},
"phuquoc-2": {
"by": "Vivu Vietnam",
"lic": "CC BY-SA 4.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"src": "https://commons.wikimedia.org/wiki/File:Kiss_Bridge_at_sunset_Phu_Quoc_Island_Vietnam.jpg"
},
"condao-hero": {
"by": "[Tycho]  talk , http://shansov.net",
"lic": "CC BY-SA 3.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
"src": "https://commons.wikimedia.org/wiki/File:Pulo_Condore_island_beach.jpg"
},
"condao-1": {
"by": "[Tycho]  talk , http://shansov.net",
"lic": "CC BY-SA 3.0",
"licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
"src": "https://commons.wikimedia.org/wiki/File:C%C3%B4n_%C4%90%E1%BA%A3o_National_Park.jpg"
},
"condao-2": {
"by": "Terminalwlyonline",
"lic": "CC BY 4.0",
"licUrl": "https://creativecommons.org/licenses/by/4.0",
"src": "https://commons.wikimedia.org/wiki/File:M%C5%A9i_C%C3%A1_M%E1%BA%ADp_(ph%C3%ADa_nh%C3%ACn_ra_H%C3%B2n_B%C3%A0)_-_C%C3%B4n_%C4%90%E1%BA%A3o.jpg"
}
};

;
/* content.js */
// ויאטפדיה - תוכן דפי היעד
// כשרות: נבדק מול אתרי חב"ד וייטנאם, דצמבר 2026. פרטים משתנים - תמיד לאמת מול הבית לפני ההגעה.
window.VP_CHECKED = 'דצמבר 2026';

const UNESCO = (id, n) => ['אונסק"ו - ' + n, 'https://whc.unesco.org/en/list/' + id];
const VNT = (t, u) => ['רשות התיירות של וייטנאם - ' + t, 'https://vietnam.travel/' + u];
const CHABAD_VN = ['חב"ד וייטנאם - אוכל כשר', 'https://www.jewishvietnam.com/5158433'];
const DELIVERY = 'אין כאן בית חב"ד. Kosher Saigon של חב"ד בהו צ\'י מין שולחים משלוחים לכל וייטנאם - כדאי להזמין מראש (koshersaigon.com, ‎+84 90 133 1770). אוכל צמחוני יש בשפע: מסעדות "צ\'אי" (Chay) בודהיסטיות מגישות רק צמחוני.';

window.VP_CONTENT = {
 hanoi:{
  do:[
   ['הרובע העתיק','סמטאות שכל אחת נקראת על שם מה שמכרו בה פעם. הכי טוב בבוקר מוקדם או בערב, ברגל.'],
   ['אגם הואן קיאם','מרכז העיר. בסופי שבוע סוגרים את הרחובות סביבו לתנועה והופכים אותם למדרחוב.'],
   ['מקדש הספרות','האוניברסיטה הראשונה של וייטנאם, מ-1070. חצרות שקטות באמצע עיר רועשת.'],
   ['תיאטרון בובות המים','מופע מסורתי של בובות שרוקדות על המים. קצר, מתאים מאוד לילדים.'],
   ['אוכל רחוב','פו, בון צ\'ה וקפה ביצה. שווה סיור אוכל בערב הראשון כדי ללמוד מה להזמין.']],
  season:'הכי נעים באוקטובר-נובמבר ובמרץ-אפריל. בדצמבר-פברואר קריר ואפור (10-18 מעלות), ביוני-אוגוסט חם, לח וגשום.',
  getting:'נמל התעופה נוי באי, כ-40 דקות מהמרכז. רוב המסלולים בצפון יוצאים מכאן.',
  kosher:{level:'cert',name:'בית חב"ד האנוי',q:'98 Tô Ngọc Vân, Tây Hồ, Hanoi',addr:'98 Tô Ngọc Vân, Tây Hồ (קומה 3)',note:'מסעדה כשרה וארוחות שבת בהרשמה. כל האוכל בבתי חב"ד בווייטנאם בהשגחת Kosher Vietnam (KV) של הרב מנחם הרטמן. טלפון למסעדה: ‎+84 83 872 8225.',src:['חב"ד האנוי','https://www.jewishvietnam.com/6049034']},
  sources:[VNT('הרובע העתיק','things-to-do/explore-old-quarter-your-way/')]
 },
 halong:{
  do:[
   ['שייט עם לינה','לילה אחד על סירה הוא הדרך לראות את המפרץ באמת: שקיעה, בוקר שקט וקיאקים בין הצוקים.'],
   ['מפרץ לאן הא','החלק הדרומי, עם פחות סירות. הרבה חברות שייט יוצאות היום לשם.'],
   ['מערות ואיים','מערת סונג סוט הגדולה ותצפית מאי טי טופ. צפוי עומס בשעות הצהריים.'],
   ['קיאק','חותרים לתוך לגונות סגורות שאי אפשר להגיע אליהן בסירה גדולה.']],
  season:'מרץ-מאי וספטמבר-נובמבר. בקיץ חם ויש סכנת סופות, ושייטים מבוטלים לפעמים. בחורף ערפילי וקר.',
  getting:'כשעתיים וחצי-שלוש בכביש המהיר מהאנוי. רוב חברות השייט כוללות הסעה.',
  kids:'מתאים למשפחות. לבחור סירה עם מעקות גבוהים ולוודא שיש אפודי הצלה במידות ילדים.',
  kosher:{level:'none',note:'אין בית חב"ד. אפשר להזמין אוכל מחב"ד האנוי לפני היציאה. בסירות אפשר לבקש תפריט צמחוני ודגים - לתאם מראש עם חברת השייט.'},
  sources:[UNESCO(672,'מפרץ הא לונג'),VNT('הא לונג','place-to-go/red-river-delta/ha-long/')]
 },
 ninhbinh:{
  do:[
   ['טראנג אן','שייט של כשעתיים-שלוש בסירת משוטים, דרך מערות ובין צוקים. אתר מורשת עולמית.'],
   ['טאם קוק','שייט קצר יותר בין שדות אורז. במאי-יוני האורז צהוב ומרהיב.'],
   ['מערת מואה','כ-500 מדרגות לתצפית הכי מצולמת באזור. ללכת מוקדם, לפני החום.'],
   ['רכיבה באופניים','הכפרים בין הצוקים שטוחים ונוחים לרכיבה, גם לילדים.']],
  season:'מרץ-מאי וספטמבר-נובמבר. בסוף מאי-תחילת יוני האורז מבשיל וצהוב.',
  getting:'כשעתיים מהאנוי ברכב או ברכבת. אפשר כטיול יום, אבל לילה אחד שווה את זה.',
  kosher:{level:'none',note:'אין בית חב"ד. חב"ד האנוי במרחק כשעתיים - אפשר לקחת אוכל מוכן לדרך.'},
  sources:[UNESCO(1438,'טראנג אן')]
 },
 sapa:{
  do:[
   ['טרק בין הכפרים','יום הליכה בין טרסות אורז וכפרי המונג ודזאו, עם מדריך מקומי. אפשר גם טרק של יומיים עם לינה אצל משפחה.'],
   ['פנסיפן','ההר הגבוה בהודו-סין (3,143 מטר). רכבל עולה כמעט עד הפסגה.'],
   ['שוק באק הא','שוק של יום ראשון, כשעתיים וחצי מסאפה. צבעוני מאוד.'],
   ['עמק מואנג הואה','הטרסות הכי מצולמות, במרחק הליכה קצר מהעיירה.']],
  season:'ספטמבר-נובמבר (בספטמבר הטרסות צהובות לפני הקציר) ומרץ-מאי. בחורף יכול לרדת מתחת ל-5 מעלות, לפעמים יורד שלג.',
  getting:'כחמש-שש שעות באוטובוס מהאנוי, או רכבת לילה ללאו קאי ומשם כשעה בכביש.',
  kids:'הרכבל לפנסיפן מתאים לכל הגילאים. טרקים ארוכים - לבדוק מראש את רמת הקושי.',
  kosher:{level:'cert',name:'בית חב"ד סאפה',q:'12A Thác Bạc, Sa Pa',addr:'12A Thác Bạc, כ-7 דקות הליכה מהמרכז',note:'אוכל כשר בהזמנה, וארוחות שבת בהרשמה. וואטסאפ: ‎+84 90 180 2770.',src:['חב"ד סאפה','https://info.chabadsapa.com']},
  sources:[VNT('סאפה','place-to-go/northern-midlands-mountains/sapa/')]
 },
 hagiang:{
  do:[
   ['הלולאה','כ-350 ק"מ של מעברי הרים בשלושה-ארבעה ימים. רוב המטיילים נוסעים עם נהג אופנוע מקומי (Easy Rider).'],
   ['מעבר מא פי לנג','הקטע הכי דרמטי: קניון עמוק ונהר ירוק מתחת.'],
   ['דונג ואן','עיירה עתיקה קרובה לגבול סין, עם שוק בימי ראשון.'],
   ['רמת האבן','נוף סלעי שונה מכל מקום אחר בווייטנאם.']],
  season:'ספטמבר-נובמבר הכי יפה (באוקטובר-נובמבר פורחת פריחת הכוסמת). במרץ-מאי נעים. ביולי-אוגוסט גשום, ויש מפולות בדרכים.',
  getting:'כשש שעות באוטובוס מהאנוי, ברוב המקרים באוטובוס לילה.',
  kids:'לא מומלץ עם ילדים קטנים: שעות ארוכות על אופנוע בדרכי הרים. ברכב פרטי עם נהג זה אפשרי, אבל מעייף.',
  kosher:{level:'none',note:'אין בית חב"ד ואין משלוחים לאזור. כדאי להצטייד מהאנוי. מנות אורז, ירקות וביצים מצויות בכל כפר.'},
  sources:[VNT('הא ג\'יאנג','place-to-go/northern-midlands-mountains/ha-giang/'),VNT('לולאת הא ג\'יאנג','things-to-do/ha-giang-loop-four-day-road-trip/')]
 },
 caobang:{
  do:[
   ['מפלי באן ז\'יוק','מהמפלים המרשימים באסיה, ממש על גבול סין. שייט רפסודה קצר עד מתחת למפל.'],
   ['מערת נגואם נגאו','מערת נטיפים גדולה, במרחק כמה דקות מהמפלים.'],
   ['פאק בו','עמק ירוק עם נחל בצבע טורקיז.'],
   ['כפרי טאי ונונג','כמעט בלי תיירים. אפשר לישון אצל משפחה מקומית.']],
  season:'ספטמבר-אוקטובר, כשהמפלים מלאים והאורז צהוב. בעונה היבשה (ינואר-מרץ) המפלים חלשים יותר.',
  getting:'כשש-שבע שעות מהאנוי. אפשר לשלב עם לולאת הא ג\'יאנג.',
  kosher:{level:'none',note:'אין בית חב"ד. להצטייד מהאנוי.'},
  sources:[VNT('קאו באנג','place-to-go/northern-midlands-mountains/cao-bang/')]
 },
 phongnha:{
  do:[
   ['מערת גן עדן','מערה באורך של כ-31 ק"מ. הקילומטר הראשון פתוח למבקרים, על שבילי עץ בין נטיפים ענקיים.'],
   ['מערת פונג נה','שייט בסירה לתוך המערה על הנהר.'],
   ['מערת האור והזיפליין','גלישה באומגה מעל הנהר ושחייה בבוץ בתוך המערה.'],
   ['סון דונג','המערה הגדולה בעולם. משלחת של כמה ימים, יקרה, ומוזמנת חודשים מראש.']],
  season:'פברואר-אוגוסט. בספטמבר-דצמבר עונת גשמים ושיטפונות, וחלק מהמערות נסגרות.',
  getting:'טיסה או רכבת לדונג הוי, ומשם כשעה ברכב.',
  kids:'מערות גן עדן ופונג נה מתאימות למשפחות. בסיורי המערות הקשים יש מגבלות גיל.',
  kosher:{level:'none',note:'אין בית חב"ד. כדאי להזמין משלוח מראש.'},
  sources:[UNESCO(951,'פונג נה-קה באנג'),VNT('המדריך לפונג נה','things-to-do/complete-guide-phong-nha/')]
 },
 hue:{
  do:[
   ['העיר הקיסרית','המצודה של שושלת נגוין, בירת וייטנאם עד 1945. צריך חצי יום לפחות.'],
   ['קברי הקיסרים','מתחמי קבורה מפוארים לאורך נהר הבושם. של טו דוק ושל קאי דין הם היפים.'],
   ['פגודת תיין מו','פגודה בת שבע קומות על גדת הנהר. אפשר להגיע בשייט.'],
   ['מעבר האי ואן','הכביש היפה לדה נאנג, לאורך הים. שווה לנסוע בו ולא במנהרה.']],
  season:'פברואר-אוגוסט. בספטמבר-דצמבר גשום מאוד, ולפעמים יש שיטפונות בעיר.',
  getting:'טיסה, או רכבת מהאנוי (לילה) ומדה נאנג (כשלוש שעות, נוף מטורף). מדה נאנג כשעתיים וחצי ברכב.',
  kosher:{level:'none',note:'אין בית חב"ד. חב"ד הוי אן במרחק כשלוש שעות.'},
  sources:[UNESCO(678,'אתרי הואה'),VNT('קברי הקיסרים','things-to-do/an-inside-guide-hue-tombs/')]
 },
 danang:{
  do:[
   ['חוף מיי קה','חוף עירוני ארוך ונקי, טוב לשחייה בעונה.'],
   ['גבעות באנה','רכבל ארוך ו"גשר הזהב" המפורסם, בתוך פארק שעשועים. הכי טוב לבוא בפתיחה.'],
   ['הרי השיש','מערות ומקדשים בתוך גבעות שיש, בדרך להוי אן.'],
   ['גשר הדרקון','בסופי שבוע בערב הדרקון "יורק" אש ומים.']],
  season:'פברואר-אוגוסט. בספטמבר-דצמבר גשמים, ולפעמים טייפונים.',
  getting:'נמל תעופה בינלאומי בתוך העיר. להוי אן כ-45 דקות.',
  kids:'מהיעדים הכי נוחים למשפחות: חוף, מלונות טובים ופארקים.',
  kosher:{level:'near',note:'אין בית חב"ד בעיר. חב"ד הוי אן כ-45 דקות נסיעה (ראו בהוי אן).'},
  sources:[VNT('גבעות באנה','things-to-do/10-ways-spend-day-ba-na-hills-danang/'),VNT('הרי השיש','things-to-do/around-marble-mountains/')]
 },
 hoian:{
  do:[
   ['העיר העתיקה','בתים צהובים, מקדשים ו"הגשר היפני". בערב נדלקים הפנסים והעיר נסגרת לרכבים.'],
   ['חייטים','תופרים חליפה או שמלה לפי מידה תוך יום-יומיים. כדאי להגיע עם דוגמה.'],
   ['שדות האורז','רכיבה באופניים לכפרים ולחוף אן באנג.'],
   ['מיי סון','שרידי מקדשי צ\'אם בג\'ונגל, כשעה נסיעה. אתר מורשת עולמית.'],
   ['שיעור בישול','מתחילים בשוק ומבשלים עם משפחה מקומית.']],
  season:'פברואר-אפריל הכי נעים. מאי-אוגוסט חם מאוד. אוקטובר-נובמבר גשום, ולפעמים העיר העתיקה מוצפת.',
  getting:'כ-45 דקות מנמל התעופה של דה נאנג.',
  kids:'מתאים מאוד למשפחות. העיר העתיקה שטוחה ונוחה לעגלות.',
  kosher:{level:'cert',name:'בית חב"ד הוי אן',q:'570A Cửa Đại, Hội An',addr:'570A Cửa Đại, Cẩm Châu',note:'מסעדה כשרה: ראשון-חמישי 12:00-21:00, שישי 11:30-14:30. ארוחות שבת בהרשמה. הבית בתקופת מעבר, והפרטים יכולים להשתנות. טלפון: ‎+84 90 135 6770.',src:['חב"ד הוי אן','https://www.jewishvietnam.com/5715178']},
  sources:[UNESCO(948,'העיר העתיקה הוי אן'),UNESCO(949,'מיי סון'),VNT('העיר העתיקה','things-to-do/the-best-ways-to-explore-the-ancient-town-of-hoi-an/')]
 },
 quynhon:{
  do:[
   ['חוף קי קו','מפרץ קטן עם מים צלולים. מגיעים בסירה או בנסיעה קצרה.'],
   ['אאו זיו','שביל לאורך צוקים מעל הים.'],
   ['מגדלי צ\'אם','מגדלי לבנים בני מאות שנים, חלקם בתוך העיר.'],
   ['כפרי דייגים','סירות סל עגולות ושוק דגים בבוקר.']],
  season:'פברואר-אוגוסט. בספטמבר-דצמבר גשם וים סוער.',
  getting:'טיסה לנמל התעופה פו קאט, כ-30 דקות מהעיר.',
  kosher:{level:'none',note:DELIVERY},
  sources:[]
 },
 nhatrang:{
  do:[
   ['האיים','יום שייט לאיים, עם שנירקול בשמורה הימית של הון מון.'],
   ['צלילה','אחד המרכזים המוכרים בווייטנאם לקורסי צלילה.'],
   ['מגדלי פו נגר','מקדש צ\'אם על גבעה מעל הנהר.'],
   ['מעיינות בוץ','אמבטיות בוץ ומים חמים מחוץ לעיר. מתאים לילדים.']],
  season:'ינואר-אוגוסט. בספטמבר-דצמבר גשום, והים סוער.',
  getting:'נמל התעופה קאם ראן, כ-40 דקות מהעיר.',
  kids:'מתאים למשפחות: חוף עירוני, פארקי מים ופארק שעשועים באי.',
  kosher:{level:'none',note:DELIVERY},
  sources:[VNT('7 סיבות לנה טראנג','things-to-do/7-reasons-visit-nha-trang/')]
 },
 dalat:{
  do:[
   ['קניונינג','גלישה בחבלים לאורך מפלים. החוויה הכי פופולרית כאן בקרב צעירים.'],
   ['מפלים ואגמים','מפלי דטנלה ופונגור, ואגם שואן הואנג במרכז העיר.'],
   ['חוות קפה ופרחים','העיר יושבת בגובה של כ-1,500 מטר, וכל האזור מגדל קפה, תותים ופרחים.'],
   ['"בית המשוגעים"','בית מלון-פסל סוריאליסטי שאפשר לסייר בו.']],
  season:'כל השנה נעים יחסית (15-25 מעלות). דצמבר-מרץ יבש. במאי-אוקטובר יורד גשם אחר הצהריים.',
  getting:'נמל התעופה ליין קואנג, כ-40 דקות מהעיר.',
  kosher:{level:'none',note:DELIVERY},
  sources:[VNT('דה לאט','place-to-go/south-central-coast-central-highlands/dalat/')]
 },
 muine:{
  do:[
   ['הדיונות הלבנות','נוף מדברי ליד הים. מגיעים לזריחה, לפני החום.'],
   ['הדיונות האדומות','קרובות לכפר. מושלם לשקיעה.'],
   ['כפר הדייגים','מאות סירות סל בבוקר.'],
   ['קייטסרפינג','מנובמבר עד מרץ יש רוח חזקה וקבועה.']],
  season:'נובמבר-אפריל, יבש עם רוח. במאי-אוקטובר גשם קצר אחר הצהריים.',
  getting:'כארבע שעות מהו צ\'י מין ברכב או באוטובוס.',
  kosher:{level:'none',note:DELIVERY},
  sources:[VNT('מוי נה','things-to-do/wind-sand-and-sea-mui-nes-must-do-list/')]
 },
 hcmc:{
  do:[
   ['מנהרות קו צ\'י','רשת המנהרות מהמלחמה, כשעה וחצי מהעיר. אפשר לזחול בקטע מורחב.'],
   ['מוזיאון שרידי המלחמה','קשה רגשית, אבל חשוב להבנת המדינה.'],
   ['שוק בן טאן','השוק המרכזי. בערב נפתח סביבו שוק לילה.'],
   ['רובע 1','בניינים קולוניאליים, הדואר המרכזי ובר על גג עם נוף.']],
  season:'דצמבר-אפריל יבש. מאי-נובמבר עונת גשמים, בעיקר מטחים קצרים אחר הצהריים.',
  getting:'נמל התעופה טאן סון נהאט, כ-30 דקות מהמרכז (בפקקים יותר).',
  kosher:{level:'cert',name:'חב"ד וייטנאם - הו צ\'י מין',q:'5A Nguyễn Đình Chiểu, District 1, Ho Chi Minh City',addr:'5A Nguyễn Đình Chiểu, רובע 1',note:'הבית המרכזי בווייטנאם: מסעדה כשרה, מכולת כשרה (Kosher Mart) עם בשר, עוף ויין. Kosher Saigon שולחים משלוחים לכל המדינה. טלפון: ‎+84 28 3910 0181.',src:['חב"ד וייטנאם','https://www.jewishvietnam.com/5718785']},
  sources:[]
 },
 mekong:{
  do:[
   ['השוק הצף קאי ראנג','בקאן טו. מתחיל עם עלות השחר, ובשעה 9 הוא כבר כמעט נגמר.'],
   ['תעלות בסירה קטנה','שייט בין מטעי פירות וכפרים.'],
   ['לינה אצל משפחה','לילה בבית על הנהר, עם ארוחה ביתית.'],
   ['רכיבה בכפרים','שבילים שטוחים בין עצי קוקוס.']],
  season:'דצמבר-אפריל יבש. ספטמבר-נובמבר עונת השיטפון, וחלק מהשבילים מוצפים.',
  getting:'כשלוש-ארבע שעות מהו צ\'י מין לקאן טו. יש גם סיורי יום מסייגון.',
  kosher:{level:'none',note:'אין בית חב"ד. חב"ד הו צ\'י מין במרחק כשלוש-ארבע שעות - אפשר לקחת אוכל לדרך.'},
  sources:[VNT('דלתת המקונג','place-to-go/mekong-delta/')]
 },
 phuquoc:{
  do:[
   ['חוף סאו','חול לבן ומים טורקיז בצד המזרחי של האי.'],
   ['רכבל הון טום','אחד הרכבלים הארוכים בעולם מעל הים, אל אי עם פארק מים.'],
   ['שנירקול באיים הדרומיים','יום שייט בין איים קטנים.'],
   ['שקיעה בחוף לונג','כל החוף המערבי פונה לשקיעה.']],
  season:'נובמבר-אפריל, יבש וים רגוע. מאי-אוקטובר גשום, והים בצד המערבי סוער.',
  getting:'טיסה של כשעה מהו צ\'י מין, או טיסה ישירה מהאנוי.',
  kids:'מצוין למשפחות: חופים רגועים בעונה, פארקי מים וריזורטים גדולים.',
  kosher:{level:'none',note:DELIVERY},
  sources:[VNT('פו קוק','place-to-go/mekong-delta/phu-quoc/')]
 },
 condao:{
  do:[
   ['הפארק הלאומי','רוב הארכיפלג שמור. מסלולי הליכה בג\'ונגל אל חופים ריקים.'],
   ['צבי ים','בעונת ההטלה (בערך מאי-אוקטובר) אפשר לצפות בהם בסיור מאורגן של הפארק.'],
   ['צלילה ושנירקול','שוניות שמורות יחסית.'],
   ['בית הכלא ההיסטורי','חלק מעברו הקשה של האי, ומקום עלייה לרגל לווייטנאמים.']],
  season:'מרץ-יוני הים הכי רגוע. בספטמבר-נובמבר רוחות וגלים.',
  getting:'טיסה של כשעה מהו צ\'י מין. הטיסות קטנות, ומזמינים מראש.',
  kosher:{level:'none',note:DELIVERY},
  sources:[VNT('קון דאו','place-to-go/southeastern-vietnam/con-dao/')]
 }
};
window.VP_CHABAD_SRC = CHABAD_VN;

;
/* hotels.js */
// ויאטפדיה - מלונות נבחרים לפי רמת תקציב
// low = עד כ-$40 ללילה, mid = כ-$40-120, high = מעל $120 (לכל ההרכב, הערכה - המחיר האמיתי בבוקינג)
// city = שם היעד לחיפוש בבוקינג
window.VP_HOTELS = {
 hanoi:{city:'Hanoi Old Quarter',list:[
  ['low','Little Charm Hanoi Hostel','הוסטל עם חדרים פרטיים, ברובע העתיק.'],
  ['mid','La Siesta Classic Ma May','מלון בוטיק ברחוב שקט יחסית ברובע העתיק. שירות שזוכה לשבחים.'],
  ['high','Sofitel Legend Metropole Hanoi','המלון ההיסטורי של העיר, מ-1901. ליד בית האופרה.']]},
 halong:{city:'Ha Long',list:[
  ['mid','Novotel Ha Long Bay','מלון עם נוף למפרץ, נוח ללילה לפני או אחרי השייט.'],
  ['high','Vinpearl Resort & Spa Ha Long','ריזורט על אי פרטי עם חוף. מתאים למשפחות.']]},
 ninhbinh:{city:'Ninh Binh',list:[
  ['mid','Ninh Binh Hidden Charm Hotel & Resort','בריכה ונוף לצוקים, קרוב לטאם קוק.'],
  ['high','Emeralda Resort Ninh Binh','ריזורט גדול ושקט ליד שמורת ואן לונג.']]},
 sapa:{city:'Sa Pa',list:[
  ['mid','Pao\'s Sapa Leisure Hotel','חדרים עם מרפסת ונוף לעמק, ובריכה מחוממת.'],
  ['high','Hotel de la Coupole - MGallery','מלון עיצוב צבעוני במרכז העיירה.']]},
 hagiang:{city:'Ha Giang',list:[
  ['high','H\'mong Village Resort Ha Giang','בקתות על צלע ההר עם בריכת אינסוף. נוף מטורף.']]},
 caobang:{city:'Cao Bang',list:[
  ['mid','Saigon Ban Gioc Resort','המלון הכי קרוב למפלים, עם נוף לעמק.']]},
 phongnha:{city:'Phong Nha',list:[
  ['low','Easy Tiger Hostel','הוסטל מוכר בכפר, עם מידע וסיורים למערות.'],
  ['mid','Phong Nha Farmstay','בית חווה בין שדות אורז, עם בריכה.'],
  ['mid','Chay Lap Farmstay Phong Nha','בקתות על הנהר, ליד הכניסה לפארק.']]},
 hue:{city:'Hue',list:[
  ['mid','Pilgrimage Village Boutique Resort & Spa','ריזורט ירוק בין בריכות לוטוס, קצת מחוץ למרכז.'],
  ['high','Azerai La Residence Hue','בית המושל הצרפתי לשעבר, על גדת נהר הבושם.']]},
 danang:{city:'Da Nang',list:[
  ['mid','Haian Beach Hotel & Spa','מול חוף מיי קה, עם בריכה על הגג.'],
  ['high','InterContinental Danang Sun Peninsula Resort','ריזורט על מדרון ההר מעל מפרץ פרטי. מהמפורסמים באסיה.']]},
 hoian:{city:'Hoi An',list:[
  ['mid','Little Riverside. A Luxury Hotel & Spa','על הנהר, חמש דקות הליכה מהעיר העתיקה.'],
  ['high','Four Seasons Resort The Nam Hai','וילות על חוף הא מיי, כ-15 דקות מהוי אן.']]},
 quynhon:{city:'Quy Nhon',list:[
  ['mid','Seagull Hotel','מלון ותיק על טיילת החוף במרכז העיר.'],
  ['high','Anantara Quy Nhon Villas','וילות עם בריכה פרטית על מפרץ שקט.']]},
 nhatrang:{city:'Nha Trang',list:[
  ['mid','Liberty Central Nha Trang','במרכז, דקה מהחוף, עם בריכה על הגג.'],
  ['high','Six Senses Ninh Van Bay','וילות על מפרץ מבודד שמגיעים אליו בסירה.']]},
 dalat:{city:'Da Lat',list:[
  ['mid','Dalat Wonder Resort','ריזורט על אגם טויין לאם, מחוץ לעיר.'],
  ['high','Dalat Palace Heritage Hotel','מלון קולוניאלי מ-1922 מול האגם.']]},
 muine:{city:'Mui Ne',list:[
  ['low','Mui Ne Backpacker Village','הוסטל עם בריכה וחדרים פרטיים, על הרחוב הראשי.'],
  ['mid','Victoria Phan Thiet Beach Resort & Spa','בונגלוס בגינה טרופית על החוף.'],
  ['high','Anantara Mui Ne Resort','ריזורט על החוף עם וילות בריכה.']]},
 hcmc:{city:'Ho Chi Minh City District 1',list:[
  ['mid','Liberty Central Saigon Riverside','על גדת הנהר ברובע 1, בריכה על הגג.'],
  ['high','Park Hyatt Saigon','במרכז רובע 1, ליד בית האופרה.']]},
 mekong:{city:'Can Tho',list:[
  ['mid','Victoria Can Tho Resort','ריזורט קולוניאלי על הנהר. יוצאים ממנו בסירה לשוק הצף.'],
  ['high','Azerai Can Tho','ריזורט על אי בנהר, מגיעים בסירה.']]},
 phuquoc:{city:'Phu Quoc',list:[
  ['mid','Salinda Resort Phu Quoc Island','על חוף לונג, קרוב לעיירה.'],
  ['high','JW Marriott Phu Quoc Emerald Bay Resort & Spa','ריזורט מעוצב כמו קמפוס של אוניברסיטה צרפתית, על חוף קם.']]},
 condao:{city:'Con Dao',list:[
  ['mid','Poulo Condor Boutique Resort & Spa','ריזורט שקט מול הים.'],
  ['high','Six Senses Con Dao','וילות על חוף פרטי, מהמבודדים בווייטנאם.']]}
};

;
/* attr.js */
// ויאטפדיה - פרטי האטרקציות: מיקום, רמת קושי, גיל ומשך
// הפריטים הראשונים מתאימים לפי הסדר לרשימת "מה עושים" ב-content.js. פריטים עם n ו-t הם אטרקציות נוספות.
// ll = [קו אורך, קו רוחב] משוער לתצוגה במפה. q = שם לחיפוש בניווט.
// lv: 1 קל, 2 בינוני, 3 מאתגר. m = גיל מינימום של המפעיל. r = גיל מומלץ (המלצה שלנו). dur = משך משוער.
window.VP_ATTR={
 hanoi:[
  {ll:[105.8505,21.0345],q:'Hanoi Old Quarter',lv:1,dur:'חצי יום'},
  {ll:[105.8525,21.0287],q:'Hoan Kiem Lake',lv:1,dur:'שעה-שעתיים'},
  {ll:[105.8355,21.0287],q:'Temple of Literature Hanoi',lv:1,dur:'כשעה'},
  {ll:[105.8536,21.0318],q:'Thang Long Water Puppet Theatre',lv:1,dur:'כ-50 דקות'},
  {ll:[105.8524,21.0362],q:'Ta Hien Street Hanoi',lv:1,dur:'ערב'},
  {n:'מתחם הו צ\'י מין',t:'המאוזוליאום, בית הכלונסאות שבו חי ופגודת העמוד האחד. נפתח בבוקר בלבד, ונדרש לבוש צנוע.',ll:[105.8345,21.0368],q:'Ho Chi Minh Mausoleum',lv:1,dur:'שעתיים',tag:'culture'},
  {n:'האגם המערבי ופגודת טראן קווק',t:'הפגודה העתיקה בעיר, על חצי אי באגם. מסביב טיילת לאופניים ובתי קפה.',ll:[105.8366,21.0479],q:'Tran Quoc Pagoda',lv:1,dur:'שעתיים',tag:'culture'},
  {n:'גשר לונג ביין',t:'גשר פלדה מתקופת הצרפתים מעל הנהר האדום. הולכים עליו בשקיעה ורואים את הרכבות חולפות.',ll:[105.8572,21.0436],q:'Long Bien Bridge',lv:1,dur:'כשעה',tag:'culture'}],
 halong:[
  {ll:[107.04,20.915],q:'Tuan Chau International Marina',lv:1,dur:'לילה אחד או שניים'},
  {ll:[107.07,20.77],q:'Lan Ha Bay',boat:'חלק ממסלול השייט',lv:1,dur:'יום'},
  {ll:[107.083,20.856],q:'Sung Sot Cave',boat:'חלק ממסלול השייט',lv:1,dur:'כשעה'},
  {ll:[107.06,20.89],q:'Luon Cave Ha Long Bay',boat:'חלק ממסלול השייט',lv:2,r:8,dur:'כשעה'},
  {n:'אי טי טופ',t:'עולים כ-400 מדרגות לתצפית על המפרץ, ויורדים לחוף קטן. רוב השייטים עוצרים כאן.',ll:[107.0817,20.8603],q:'Ti Top Island',boat:'חלק ממסלול השייט',lv:2,dur:'שעה-שעתיים',tag:'nature'},
  {n:'הפארק הלאומי קאט בא',t:'יער על האי הגדול של המפרץ. מסלול קצר ותלול לתצפית נגו לאם, או מסלולים ארוכים יותר עם מדריך.',ll:[107.04,20.80],q:'Cat Ba National Park',lv:2,r:8,dur:'חצי יום',tag:'nature'}],
 ninhbinh:[
  {ll:[105.894,20.254],q:'Trang An Scenic Landscape Complex',lv:1,dur:'כ-3 שעות'},
  {ll:[105.927,20.214],q:'Tam Coc',lv:1,dur:'שעתיים'},
  {ll:[105.936,20.232],q:'Hang Mua',lv:2,r:6,dur:'שעה-שעתיים'},
  {ll:[105.945,20.222],q:'Tam Coc rice fields',lv:1,dur:'חצי יום'},
  {n:'פגודת באי דין',t:'מתחם המקדשים הבודהיסטי הגדול בווייטנאם, עם מסדרון של מאות פסלי ארהט. אפשר לנסוע ברכב חשמלי בין החלקים.',ll:[105.85,20.275],q:'Bai Dinh Pagoda',lv:1,dur:'שעתיים-שלוש',tag:'culture'},
  {n:'הואה לו, הבירה העתיקה',t:'שרידי הבירה של המאה העשירית, עם שני מקדשים לשושלות הראשונות. קטן ושקט.',ll:[105.905,20.285],q:'Hoa Lu Ancient Capital',lv:1,dur:'כשעה',tag:'culture'},
  {n:'שמורת ואן לונג',t:'שייט שקט בביצה בין צוקים, עם פחות תיירים מטאם קוק. אם יש מזל רואים קופי לנגור.',ll:[105.87,20.35],q:'Van Long Nature Reserve',lv:1,dur:'כשעה וחצי',tag:'nature'}],
 sapa:[
  {ll:[103.872,22.305],q:'Lao Chai Ta Van Sapa',lv:2,r:8,dur:'יום'},
  {ll:[103.775,22.303],q:'Fansipan Legend',lv:1,dur:'חצי יום',x:'ברכבל. הטיפוס ברגל לפסגה מאתגר מאוד, יומיים, ולמבוגרים בכושר'},
  {ll:[104.291,22.539],q:'Bac Ha Market',lv:1,dur:'יום כולל נסיעה'},
  {ll:[103.86,22.318],q:'Muong Hoa Valley',lv:2,dur:'חצי יום'},
  {n:'כפר קאט קאט',t:'כפר המונג במרחק הליכה מהעיירה, עם מפל קטן ונהר. מתוייר מאוד, אבל נוח גם עם ילדים.',ll:[103.835,22.327],q:'Cat Cat Village',lv:1,dur:'שעתיים-שלוש',tag:'culture'},
  {n:'מעבר או קוי הו ומפל הכסף',t:'הכביש ההררי הגבוה בווייטנאם, עם תצפיות לעמק. מגיעים ברכב, ובשקיעה זה מרהיב.',ll:[103.79,22.35],q:'O Quy Ho Pass',lv:1,dur:'חצי יום',tag:'nature'}],
 hagiang:[
  {ll:[104.984,22.823],q:'Ha Giang',lv:3,r:14,dur:'3-4 ימים',x:'רק כנוסעים עם נהג מקומי. נהיגה עצמית רק עם רישיון אופנוע'},
  {ll:[105.405,23.232],q:'Ma Pi Leng Pass',lv:1,dur:'שעה-שעתיים'},
  {ll:[105.362,23.278],q:'Dong Van Old Quarter',lv:1,dur:'חצי יום'},
  {ll:[105.03,23.07],q:'Quan Ba Heaven Gate',lv:1,dur:'כשעה'},
  {n:'מגדל הדגל לונג קו',t:'הנקודה הצפונית ביותר בווייטנאם, עם מגדל ודגל ענק. עולים כמה מאות מדרגות.',ll:[105.316,23.364],q:'Lung Cu Flag Tower',lv:2,dur:'כשעה',tag:'culture'},
  {n:'ארמון מלך ההמונג',t:'אחוזת משפחת ואונג מתחילת המאה ה-20, באדריכלות שמשלבת סגנון סיני וצרפתי.',ll:[105.25,23.27],q:'Vuong Family Mansion Sa Phin',lv:1,dur:'כשעה',tag:'culture'},
  {n:'שייט בנהר נו קואה',t:'סירה בתחתית הקניון של מא פי לנג, בין קירות סלע ירוקים.',ll:[105.40,23.24],q:'Nho Que River boat',lv:1,dur:'כשעתיים',tag:'nature'}],
 caobang:[
  {ll:[106.724,22.855],q:'Ban Gioc Waterfall',lv:1,dur:'חצי יום'},
  {ll:[106.703,22.842],q:'Nguom Ngao Cave',lv:1,dur:'כשעה'},
  {ll:[106.05,22.98],q:'Pac Bo Cao Bang',lv:1,dur:'חצי יום'},
  {ll:[106.67,22.85],q:'Phong Nam Valley Cao Bang',lv:1,dur:'חצי יום'},
  {n:'אגם טאנג הן',t:'אגם בין הרים, שמופיע ונעלם עם העונות. מקום שקט לעצירה בדרך.',ll:[106.44,22.79],q:'Thang Hen Lake',lv:1,dur:'שעה-שעתיים',tag:'nature'},
  {n:'כפר האבן חואי קי',t:'בתים מסורתיים של בני הטאי, בנויים מאבן, ליד המפלים. מוכרים שם פירות ותה.',ll:[106.70,22.84],q:'Khuoi Ky Stone Village',lv:1,dur:'כשעה',tag:'culture'}],
 phongnha:[
  {ll:[106.228,17.532],q:'Paradise Cave Quang Binh',lv:2,dur:'חצי יום',x:'עלייה של כ-500 מדרגות לכניסה, או רכב חשמלי לחלק מהדרך'},
  {ll:[106.285,17.58],q:'Phong Nha Cave',lv:1,dur:'שעתיים-שלוש'},
  {ll:[106.251,17.565],q:'Dark Cave Phong Nha',lv:2,r:10,dur:'חצי יום',x:'כדאי לשחות טוב'},
  {ll:[106.29,17.46],q:'Son Doong Cave',boat:'רק במשלחת מאורגנת',lv:3,m:18,dur:'4 ימים',x:'המפעיל (Oxalis) מקבל מגיל 18 בלבד ודורש מבחן כושר'},
  {n:'הגן הבוטני',t:'מסלול קצר ביער עד מפל עם בריכה טבעית לרחצה. מתאים מאוד למשפחות.',ll:[106.31,17.54],q:'Phong Nha Botanic Garden',lv:1,dur:'שעתיים-שלוש',tag:'nature'},
  {n:'מערת אן',t:'טרק של יומיים עם לינה בתוך המערה השלישית בגודלה בעולם. בהזמנה דרך Oxalis, לבעלי כושר טוב.',ll:[106.27,17.47],q:'Hang En Cave Oxalis',boat:'רק בטרק מאורגן',lv:3,r:16,dur:'יומיים',tag:'adventure'}],
 hue:[
  {ll:[107.578,16.469],q:'Imperial City Hue',lv:1,dur:'חצי יום'},
  {ll:[107.59,16.40],q:'Tomb of Khai Dinh',lv:1,dur:'חצי יום'},
  {ll:[107.545,16.453],q:'Thien Mu Pagoda',lv:1,dur:'כשעה'},
  {ll:[108.12,16.19],q:'Hai Van Pass',lv:1,dur:'חצי יום'},
  {n:'קבר טו דוק',t:'הקבר הכי פיוטי מבין קברי הקיסרים: אגם לוטוס, ביתנים ועצי אורן. הקיסר השתמש בו גם כמקום מנוחה.',ll:[107.567,16.434],q:'Tomb of Tu Duc',lv:1,dur:'שעה-שעתיים',tag:'culture'},
  {n:'שוק דונג בא',t:'השוק הגדול של העיר, על גדת הנהר. מקום טוב לטעום את המטבח הקיסרי הפשוט של הואה.',ll:[107.588,16.473],q:'Dong Ba Market',lv:1,dur:'כשעה',tag:'food'},
  {n:'גשר טאן טואן',t:'גשר עץ מקורה בן מאות שנים בכפר בין שדות אורז. נחמד לרכיבה באופניים מהעיר.',ll:[107.67,16.48],q:'Thanh Toan Bridge',lv:1,dur:'שעתיים',tag:'culture'}],
 danang:[
  {ll:[108.247,16.06],q:'My Khe Beach',lv:1,dur:'כמה שרוצים'},
  {ll:[107.996,15.995],q:'Sun World Ba Na Hills',lv:1,dur:'יום'},
  {ll:[108.263,16.004],q:'Marble Mountains Da Nang',lv:2,r:5,dur:'חצי יום',x:'הרבה מדרגות, ויש מעלית לחלק מהדרך'},
  {ll:[108.227,16.061],q:'Dragon Bridge Da Nang',lv:1,dur:'ערב'},
  {n:'חצי האי סון טרה',t:'פסל הבודהה הלבן הענק של פגודת לין אונג, וכביש יפה בין יער לים. מגיעים ברכב.',ll:[108.277,16.10],q:'Linh Ung Pagoda Son Tra',lv:1,dur:'חצי יום',tag:'nature'},
  {n:'מוזיאון הפיסול הצ\'אמי',t:'האוסף הגדול בעולם של פסלי ממלכת צ\'אמפה. שעה טובה ביום חם.',ll:[108.223,16.060],q:'Museum of Cham Sculpture',lv:1,dur:'כשעה',tag:'culture'},
  {n:'שוק האן',t:'שוק מקורה במרכז העיר. אוכל, פירות, ובקומה השנייה בדים וחייטים.',ll:[108.224,16.068],q:'Han Market Da Nang',lv:1,dur:'כשעה',tag:'food'}],
 hoian:[
  {ll:[108.328,15.877],q:'Hoi An Ancient Town',lv:1,dur:'יום'},
  {ll:[108.331,15.879],q:'Hoi An Ancient Town tailors',lv:1,dur:'2-3 מפגשים'},
  {ll:[108.338,15.903],q:'Tra Que Vegetable Village',lv:1,dur:'חצי יום'},
  {ll:[108.124,15.764],q:'My Son Sanctuary',lv:1,dur:'חצי יום'},
  {ll:[108.335,15.906],q:'Tra Que Village cooking class',lv:1,r:6,dur:'חצי יום'},
  {n:'סירות הסל ביער הקוקוס',t:'שייט בסירות עגולות בין דקלי מים בכפר קאם טאן. כיף גדול לילדים.',ll:[108.37,15.885],q:'Bay Mau Coconut Forest',lv:1,dur:'שעה-שעתיים',tag:'nature'},
  {n:'חוף אן באנג',t:'החוף הקרוב לעיר, עם מסעדות על החול. 10 דקות באופניים.',ll:[108.345,15.912],q:'An Bang Beach',lv:1,dur:'כמה שרוצים',tag:'beach'},
  {n:'איי צ\'אם',t:'יום שייט לשמורה ימית עם שנירקול. בעונה הגשומה (בערך אוקטובר-ינואר) הסירות לא יוצאות.',ll:[108.51,15.95],q:'Cham Islands',boat:'בסיור שייט מהוי אן או מנמל קואה דאי',lv:1,r:6,dur:'יום',tag:'beach'}],
 quynhon:[
  {ll:[109.297,13.88],q:'Ky Co Beach',lv:1,dur:'חצי יום'},
  {ll:[109.302,13.893],q:'Eo Gio',lv:2,dur:'שעה-שעתיים'},
  {ll:[109.205,13.785],q:'Twin Towers Quy Nhon',lv:1,dur:'כשעה'},
  {ll:[109.29,13.865],q:'Nhon Ly fishing village',lv:1,dur:'בוקר'},
  {n:'גנה ראנג וחוף המלכה',t:'חוף אבנים עגולות מתחת לצוק, ליד העיר. נוף יפה מהתצפית.',ll:[109.235,13.745],q:'Ghenh Rang Tien Sa',lv:1,dur:'שעה-שעתיים',tag:'nature'},
  {n:'באי שפ',t:'כפר דייגים קטן על מפרץ עם חוף רגוע ובתי הארחה. טוב למנוחה.',ll:[109.243,13.705],q:'Bai Xep Quy Nhon',lv:1,dur:'חצי יום',tag:'relax'}],
 nhatrang:[
  {ll:[109.30,12.17],q:'Hon Mun Island',boat:'בסיור שייט מנמל נה טראנג',lv:1,r:5,dur:'יום'},
  {ll:[109.28,12.185],q:'Nha Trang diving',lv:2,m:10,dur:'חצי יום-יום',x:'צלילת ניסיון לפי תקן PADI מגיל 10. שנירקול מתאים גם לקטנים'},
  {ll:[109.195,12.265],q:'Po Nagar Cham Towers',lv:1,dur:'כשעה'},
  {ll:[109.17,12.282],q:'Thap Ba Hot Spring Center',lv:1,dur:'חצי יום'},
  {n:'פגודת לונג סון',t:'בודהה לבן גדול על הגבעה, עם נוף לעיר. עולים כ-150 מדרגות.',ll:[109.18,12.25],q:'Long Son Pagoda',lv:1,dur:'כשעה',tag:'culture'},
  {n:'מפלי בה הו',t:'שלוש בריכות טבעיות ביער, עם טיפוס קל על סלעים. כ-25 ק"מ צפונה מהעיר.',ll:[109.21,12.40],q:'Ba Ho Waterfall',lv:2,r:8,dur:'חצי יום',tag:'nature'}],
 dalat:[
  {ll:[108.452,11.903],q:'Datanla Waterfall',lv:3,r:12,dur:'חצי יום',x:'הגיל המינימלי משתנה בין המפעילים'},
  {ll:[108.44,11.94],q:'Xuan Huong Lake',lv:1,dur:'שעתיים'},
  {ll:[108.38,11.89],q:'Me Linh Coffee Garden',lv:1,dur:'שעתיים'},
  {ll:[108.431,11.935],q:'Hang Nga Crazy House',lv:1,dur:'כשעה'},
  {n:'הר לאנגביאנג',t:'ההר שמעל העיר. עולים ברגל (בינוני, כ-3 שעות) או בג\'יפ, ורואים את כל הרמה.',ll:[108.43,12.05],q:'Langbiang Mountain',lv:2,r:8,dur:'חצי יום',tag:'nature'},
  {n:'רכבל טרוק לאם',t:'רכבל מעל יער האורנים אל מנזר זן שקט מעל אגם טויין לאם.',ll:[108.435,11.905],q:'Truc Lam Monastery Dalat cable car',lv:1,dur:'שעתיים',tag:'nature'},
  {n:'שוק הלילה',t:'אוכל רחוב, ותירס ותותים צלויים בערב קריר. מתאים לכל המשפחה.',ll:[108.437,11.943],q:'Da Lat Night Market',lv:1,dur:'ערב',tag:'food'}],
 muine:[
  {ll:[108.39,11.07],q:'White Sand Dunes Mui Ne',lv:2,dur:'חצי יום'},
  {ll:[108.30,10.95],q:'Red Sand Dunes Mui Ne',lv:1,dur:'שעה-שעתיים'},
  {ll:[108.283,10.94],q:'Mui Ne Fishing Village',lv:1,dur:'כשעה'},
  {ll:[108.24,10.94],q:'Mui Ne kitesurfing',lv:3,r:10,dur:'שיעור של כמה שעות'},
  {n:'נחל הפיות',t:'הליכה יחפה במים רדודים בין צוקי חול אדומים ולבנים. כשעה הלוך וחזור.',ll:[108.29,10.946],q:'Fairy Stream Mui Ne',lv:1,dur:'שעה-שעתיים',tag:'nature'},
  {n:'מגדלי פו שאנו',t:'מגדלי צ\'אם קטנים על גבעה, עם נוף למפרץ. טוב לשקיעה.',ll:[108.235,10.935],q:'Po Shanu Cham Towers',lv:1,dur:'כשעה',tag:'culture'}],
 hcmc:[
  {ll:[106.46,11.142],q:'Cu Chi Tunnels',lv:2,dur:'חצי יום',x:'הזחילה במנהרה לא חובה. צר ולא מתאים לסובלים מקלסטרופוביה'},
  {ll:[106.692,10.779],q:'War Remnants Museum',lv:1,r:12,dur:'שעתיים',x:'יש בו תמונות קשות'},
  {ll:[106.698,10.772],q:'Ben Thanh Market',lv:1,dur:'שעה-שעתיים'},
  {ll:[106.699,10.78],q:'Saigon Central Post Office',lv:1,dur:'חצי יום'},
  {n:'ארמון העצמאות',t:'ארמון הנשיאות של דרום וייטנאם, שנשאר כמעט כמו ב-1975, כולל חדרי הפיקוד במרתף.',ll:[106.695,10.777],q:'Independence Palace',lv:1,dur:'שעה-שעתיים',tag:'culture'},
  {n:'צ\'ולון, הרובע הסיני',t:'שוק בין טאי ומקדש טיין האו עם סלילי הקטורת הענקיים. פחות תיירותי מהמרכז.',ll:[106.661,10.753],q:'Binh Tay Market',lv:1,dur:'חצי יום',tag:'culture'},
  {n:'רחוב בוי ויין',t:'רחוב הבילויים של התרמילאים. רועש מאוד בלילה. מעניין לראות, פחות מתאים לילדים בשעות המאוחרות.',ll:[106.693,10.767],q:'Bui Vien Walking Street',lv:1,r:18,dur:'ערב',tag:'nightlife'}],
 mekong:[
  {ll:[105.75,10.0],q:'Cai Rang Floating Market',lv:1,dur:'בוקר מוקדם'},
  {ll:[105.69,10.005],q:'Phong Dien Can Tho',lv:1,dur:'חצי יום'},
  {ll:[105.97,10.25],q:'Vinh Long homestay',lv:1,dur:'לילה'},
  {ll:[106.37,10.24],q:'Ben Tre',lv:1,r:6,dur:'חצי יום'},
  {n:'טיילת נין קיו',t:'הטיילת של קאן טו על הנהר, עם שוק לילה. מכאן יוצאות הסירות לשוק הצף.',ll:[105.788,10.034],q:'Ninh Kieu Wharf',lv:1,dur:'ערב',tag:'food'},
  {n:'יער טרה סו',t:'יער מלאלויקה מוצף עם אלפי ציפורים, בשייט בסירה קטנה. רחוק יותר, ליד צ\'או דוק.',ll:[105.06,10.58],q:'Tra Su Cajuput Forest',lv:1,dur:'חצי יום',tag:'nature'}],
 phuquoc:[
  {ll:[104.03,10.05],q:'Sao Beach Phu Quoc',lv:1,dur:'חצי יום'},
  {ll:[104.01,10.03],q:'Hon Thom Cable Car',lv:1,dur:'חצי יום-יום'},
  {ll:[104.0,9.95],q:'An Thoi Islands',boat:'בסיור שייט מאן טוי',lv:1,r:5,dur:'יום'},
  {ll:[103.97,10.18],q:'Long Beach Phu Quoc',lv:1,dur:'ערב'},
  {n:'שוק הלילה דונג דונג',t:'פירות ים ופירות טרופיים בעיירה הראשית. מתאים לערב קליל.',ll:[103.958,10.215],q:'Phu Quoc Night Market',lv:1,dur:'ערב',tag:'food'},
  {n:'ספארי וינפרל',t:'פארק חיות פתוח גדול בצפון האי, עם סיור באוטובוס בין החיות. יום משפחתי.',ll:[103.88,10.33],q:'Vinpearl Safari Phu Quoc',lv:1,dur:'חצי יום-יום',tag:'nature'},
  {n:'חוף כוכבי הים',t:'מים רדודים וצלולים בכפר ראך ואם בצפון, עם כוכבי ים בקרקעית. מסתכלים ולא מוציאים מהמים.',ll:[103.99,10.37],q:'Rach Vem Starfish Beach',lv:1,dur:'שעתיים',tag:'beach'}],
 condao:[
  {ll:[106.62,8.70],q:'Con Dao National Park',lv:2,r:8,dur:'חצי יום'},
  {ll:[106.69,8.67],q:'Bay Canh Island',boat:'בסירה, דרך הפארק הלאומי',lv:1,dur:'לילה',x:'בתיאום מראש עם הפארק הלאומי'},
  {ll:[106.65,8.66],q:'Con Dao diving',lv:2,m:10,dur:'חצי יום-יום',x:'צלילת ניסיון מגיל 10. שנירקול גם לקטנים'},
  {ll:[106.607,8.684],q:'Con Dao Prison',lv:1,r:12,dur:'שעתיים',x:'מקום של סבל היסטורי, עם תצוגות קשות'},
  {n:'חוף דאם טראו',t:'מפרץ קטן ויפה ליד שדה התעופה. המטוסים עוברים נמוך מעל החוף.',ll:[106.65,8.725],q:'Dam Trau Beach',lv:1,dur:'חצי יום',tag:'beach'},
  {n:'בית העלמין האנג זואנג',t:'מקום קבורת האסירים. מבקרים בו בלילה עם קטורת, בטקס שקט וחשוב לווייטנאמים.',ll:[106.613,8.685],q:'Hang Duong Cemetery',lv:1,r:12,dur:'כשעה',tag:'culture'}]
};
// עלות משוערת לאדם (מבוגר), בדולרים, לפי מחירים מפורסמים ב-2025-2026. המחירים משתנים - כדאי לבדוק לפני.
// לפי הסדר של VP_ATTR. null = לא ידוע / משתנה מאוד
window.VP_COST={
 hanoi:['חינם','חינם, מקדש נגוק סון כ-2 דולר','כ-3 דולר','כ-4-8 דולר','סיור אוכל מודרך כ-25-40 דולר','כ-1-2 דולר','חינם','חינם'],
 halong:['שייט עם לינה כ-120-400 דולר ומעלה','כלול ברוב השייטים','כלול בשייט','כלול בשייט','כלול בשייט','כ-3 דולר'],
 ninhbinh:['כ-10 דולר','כ-10 דולר כולל סירה','כ-4 דולר','השכרת אופניים כ-2-4 דולר','חינם (רכב חשמלי בתשלום)','כ-1 דולר','כ-1 דולר + סירה'],
 sapa:['טרק מודרך כ-20-40 דולר','רכבל כ-30-35 דולר','חינם','חינם','כ-6 דולר','חינם'],
 hagiang:['חבילה עם נהג כ-150-300 דולר','חינם','חינם','חינם','כ-1 דולר','כ-1-2 דולר','כ-6-10 דולר'],
 caobang:['כ-2 דולר','כ-2 דולר','חינם','חינם','חינם','חינם'],
 phongnha:['כ-10 דולר','כ-6 דולר + סירה','כ-18 דולר','כ-8,000 דולר (משלחת)','כ-2 דולר','כ-300-400 דולר'],
 hue:['כ-8 דולר','כ-6 דולר','חינם','חינם','כ-6 דולר','חינם','חינם'],
 danang:['חינם','כ-35-40 דולר','כ-2 דולר','חינם','חינם','כ-2 דולר','חינם'],
 hoian:['כרטיס לעיר העתיקה כ-5 דולר','חליפה מ-100 דולר ומעלה','חינם','כ-6 דולר','כ-25-40 דולר','כ-4-6 דולר','חינם','כ-25-40 דולר'],
 quynhon:['כ-4 דולר','כ-1 דולר','חינם','חינם','כ-1 דולר','חינם'],
 nhatrang:['כ-15-30 דולר','צלילת ניסיון כ-60-90 דולר','כ-1 דולר','כ-8-20 דולר','חינם','חינם'],
 dalat:['כ-50-70 דולר','כ-2 דולר','חינם','כ-3 דולר','כ-2-6 דולר','כ-4-6 דולר','חינם'],
 muine:['ג\'יפ או טרקטורון כ-15-25 דולר','חינם','חינם','שיעור כ-50-80 דולר לשעה','חינם','כ-1 דולר'],
 hcmc:['כ-5-6 דולר','כ-2 דולר','חינם','חינם','כ-2-3 דולר','חינם','חינם'],
 mekong:['סירה כ-10-20 דולר','סירה כ-10-15 דולר','כ-20-40 דולר ללילה','סיור כ-25-40 דולר','חינם','כ-6-8 דולר'],
 phuquoc:['חינם','כ-25-30 דולר','סיור כ-25-40 דולר','חינם','חינם','כ-25 דולר','חינם'],
 condao:['כ-1 דולר','סיור צבים בתשלום לפארק','צלילת ניסיון כ-80-120 דולר','כ-2 דולר','חינם','חינם']
};

;
/* getto.js */
// ויאטפדיה - איך מגיעים לכל יעד: אפשרויות, יתרונות, חסרונות ואיך מזמינים
// זמנים ומחירים משוערים לאדם, לפי מצב 2026. המחיר העדכני תמיד באתר ההזמנה.
// b = מפתח לאתר הזמנה מתוך VP_BOOK
window.VP_BOOK={
 '12go':['12Go','https://12go.asia/en'],
 vexere:['Vexere','https://vexere.com/en-US'],
 rail:['רכבות וייטנאם (האתר הרשמי)','https://dsvn.vn'],
 vna:['Vietnam Airlines','https://www.vietnamairlines.com'],
 vj:['VietJet','https://www.vietjetair.com'],
 grab:['Grab','https://www.grab.com/vn/en/'],
 xanh:['Xanh SM','https://www.xanhsm.com/en'],
 oxalis:['Oxalis','https://oxalisadventure.com'],
 superdong:['Superdong','https://superdong.com.vn'],
 klook:['Klook','https://www.klook.com/en-US/'],
 gyg:['GetYourGuide','https://www.getyourguide.com']
};
window.VP_GET={
 hanoi:[
  {m:'טיסה',ic:'plane',f:'מישראל או מערים אחרות בווייטנאם',t:'כ-2 שעות מהו צ\'י מין',p:'כ-40-100 דולר בטיסה פנימית',pro:'נמל התעופה נוי באי הוא שער הכניסה הראשי לצפון.',con:'מנמל התעופה למרכז כ-45 דקות.',b:['vna','vj']},
  {m:'רכבת',ic:'train',f:'מהואה, דה נאנג או סייגון',t:'מהואה כ-13 שעות, לרוב בלילה',p:'כ-30-60 דולר בתא שינה',pro:'נוח, בטוח, וחוסך לילה במלון.',con:'איטי. ללילה אחד זה כיף, יותר מזה מתיש.',b:['rail','12go']}],
 halong:[
  {m:'הסעה של השייט',ic:'bus',f:'מהרובע העתיק בהאנוי',t:'כ-2.5-3 שעות',p:'כלולה ברוב השייטים או בתוספת קטנה',pro:'הכי פשוט: איסוף מהמלון ישר לנמל.',con:'שעות קבועות לפי השייט.',b:['klook','gyg']},
  {m:'מיניבוס לימוזינה',ic:'bus',f:'מהאנוי',t:'כ-2.5-3 שעות',p:'כ-10-15 דולר',pro:'מושבים נוחים וזול.',con:'צריך להגיע בעצמכם לנמל הנכון.',b:['vexere','12go']},
  {m:'רכב פרטי',ic:'car',f:'מהאנוי או מנין בין',t:'כ-2.5 שעות',p:'כ-70-100 דולר לרכב',pro:'גמיש, ומשתלם למשפחה או לקבוצה.',con:'יקר לזוג.',b:['grab','klook']}],
 ninhbinh:[
  {m:'רכבת',ic:'train',f:'מהאנוי',t:'כ-2-2.5 שעות',p:'כ-5-10 דולר',pro:'נוף כפרי, זול ונוח.',con:'מעט רכבות ביום, והתחנה בעיר. משם עוד כ-20 דקות לטאם קוק.',b:['rail','12go']},
  {m:'מיניבוס לימוזינה',ic:'bus',f:'מהאנוי',t:'כ-2 שעות',p:'כ-8-12 דולר',pro:'איסוף מהמלון בהאנוי והורדה בטאם קוק.',con:'עוצר לאסוף נוסעים, אז לפעמים לוקח יותר.',b:['vexere','12go']},
  {m:'סיור יום',ic:'car',f:'מהאנוי',t:'יום שלם',p:'כ-35-60 דולר כולל שייט וארוחה',pro:'בלי לחשוב על כלום.',con:'דחוס, ורואים את הכל בשעות העומס.',b:['klook','gyg']}],
 sapa:[
  {m:'אוטובוס לימוזינה או שינה',ic:'bus',f:'מהאנוי',t:'כ-5-6 שעות בכביש המהיר',p:'כ-12-20 דולר',pro:'מוריד במרכז סאפה, ויש הרבה שעות.',con:'כביש הררי בסוף. מי שסובל מבחילות שייקח כדור.',b:['vexere','12go']},
  {m:'רכבת לילה',ic:'train',f:'מהאנוי ללאו קאי',t:'כ-8 שעות, ומשם כשעה בכביש',p:'כ-30-60 דולר בקרון פרטי',pro:'חוויה, ומגיעים בבוקר בלי לבזבז יום.',con:'עוד העברה מלאו קאי, והשינה לא תמיד טובה.',b:['rail','12go']}],
 hagiang:[
  {m:'אוטובוס שינה',ic:'bus',f:'מהאנוי',t:'כ-6-7 שעות',p:'כ-12-18 דולר',pro:'הכי נפוץ, ורוב החברות מאספות מהרובע העתיק.',con:'לילי ולא תמיד נוח לגבוהים.',b:['vexere','12go']},
  {m:'חבילת לולאה מאורגנת',ic:'moto',f:'מהאנוי, כולל אוטובוס, נהג אופנוע ולינה',t:'3-4 ימים',p:'כ-150-300 דולר',pro:'הכי בטוח: נהג מקומי מנוסה, ביטוח ולינה מסודרים.',con:'פחות גמיש.',b:['12go','gyg']}],
 caobang:[
  {m:'אוטובוס',ic:'bus',f:'מהאנוי',t:'כ-6-8 שעות',p:'כ-12-18 דולר',pro:'זול, ויש גם אוטובוסי לילה.',con:'ארוך. ומהעיר עוד כשעתיים למפלים.',b:['vexere','12go']},
  {m:'רכב פרטי או סיור',ic:'car',f:'מהאנוי או בהמשך ללולאת הא זיאנג',t:'כ-6-7 שעות',p:'כ-150-200 דולר לרכב',pro:'עוצרים איפה שרוצים בדרך.',con:'יקר לזוג.',b:['klook','gyg']}],
 phongnha:[
  {m:'טיסה לדונג הוי',ic:'plane',f:'מהאנוי או מהו צ\'י מין',t:'כשעה עד שעה וחצי, ומשם כ-50 דקות ברכב',p:'כ-40-90 דולר',pro:'הכי מהיר מהערים הגדולות.',con:'מעט טיסות ביום.',b:['vna','vj']},
  {m:'רכבת',ic:'train',f:'מהאנוי (לילה) או מהואה',t:'מהואה כ-3 שעות, מהאנוי כ-10 שעות',p:'כ-10-50 דולר',pro:'נוח, וחוסך לילה במלון כשבאים מהאנוי.',con:'מתחנת דונג הוי עוד נסיעה לכפר.',b:['rail','12go']},
  {m:'אוטובוס',ic:'bus',f:'מהואה או מהאנוי',t:'מהואה כ-4 שעות',p:'כ-10-20 דולר',pro:'מוריד ישר בכפר פונג נה.',con:'איטי יותר מרכב פרטי.',b:['vexere','12go']}],
 hue:[
  {m:'רכבת',ic:'train',f:'מדה נאנג, דרך מעבר האי ואן',t:'כ-2.5-3 שעות',p:'כ-4-10 דולר',pro:'אחד מקטעי הרכבת היפים בעולם, על צוקים מעל הים.',con:'לא עוצרים בתצפיות.',b:['rail','12go']},
  {m:'רכב פרטי דרך מעבר האי ואן',ic:'car',f:'מדה נאנג או מהוי אן',t:'כ-3-4 שעות עם עצירות',p:'כ-50-80 דולר לרכב',pro:'עוצרים בתצפית, בחוף לאנג קו ובמיי סון בדרך.',con:'יקר יותר מהרכבת.',b:['klook','gyg']},
  {m:'טיסה',ic:'plane',f:'מהאנוי או מהו צ\'י מין',t:'כשעה עד שעה וחצי',p:'כ-40-90 דולר',pro:'נמל התעופה פו באי קרוב לעיר.',con:'רוב הטיולים מגיעים בכל מקרה דרך דה נאנג.',b:['vna','vj']}],
 danang:[
  {m:'טיסה',ic:'plane',f:'מהאנוי או מהו צ\'י מין',t:'כשעה ורבע',p:'כ-40-90 דולר',pro:'הרבה טיסות ביום, ונמל התעופה עשר דקות מהחוף.',con:'אין.',b:['vna','vj']},
  {m:'רכבת',ic:'train',f:'מהואה (או מנה טראנג)',t:'מהואה כ-2.5-3 שעות',p:'כ-4-10 דולר',pro:'נוף מרהיב במעבר האי ואן.',con:'מנה טראנג כ-9-10 שעות.',b:['rail','12go']}],
 hoian:[
  {m:'מונית או Grab מדה נאנג',ic:'car',f:'מנמל התעופה של דה נאנג',t:'כ-45 דקות',p:'כ-12-18 דולר לרכב',pro:'פשוט, מזמינים באפליקציה, והמחיר ידוע מראש.',con:'אין להוי אן נמל תעופה או תחנת רכבת.',b:['grab','xanh']},
  {m:'הסעה משותפת',ic:'bus',f:'מנמל התעופה של דה נאנג',t:'כשעה',p:'כ-5 דולר',pro:'זול לנוסע יחיד.',con:'מחכים לנוסעים אחרים.',b:['12go','klook']}],
 quynhon:[
  {m:'טיסה',ic:'plane',f:'מהאנוי או מהו צ\'י מין',t:'כשעה וחצי, ומשם כ-40 דקות לעיר',p:'כ-40-90 דולר',pro:'הדרך המהירה.',con:'נמל התעופה פו קאט רחוק מהעיר.',b:['vna','vj']},
  {m:'רכבת',ic:'train',f:'מדה נאנג או מנה טראנג',t:'כ-5-6 שעות',p:'כ-10-25 דולר',pro:'נוף חוף וכפרים.',con:'התחנה הראשית (דיאו טרי) כ-20 דקות מהעיר.',b:['rail','12go']}],
 nhatrang:[
  {m:'טיסה',ic:'plane',f:'מהאנוי, מדה נאנג או מהו צ\'י מין',t:'כשעה עד שעתיים, ומשם כ-40 דקות לעיר',p:'כ-40-90 דולר',pro:'נוח ומהיר.',con:'נמל התעופה קאם ראן רחוק מהעיר.',b:['vna','vj']},
  {m:'רכבת',ic:'train',f:'מהו צ\'י מין או מדה נאנג',t:'כ-8-9 שעות מכל אחת',p:'כ-15-40 דולר',pro:'התחנה במרכז העיר, ויש רכבות לילה.',con:'ארוך.',b:['rail','12go']},
  {m:'אוטובוס',ic:'bus',f:'מדאלאט',t:'כ-4 שעות',p:'כ-8-12 דולר',pro:'הדרך היחידה הנוחה מדאלאט.',con:'כביש הררי עם הרבה סיבובים.',b:['vexere','12go']}],
 dalat:[
  {m:'טיסה',ic:'plane',f:'מהאנוי, דה נאנג או הו צ\'י מין',t:'כשעה עד שעתיים, ומשם כ-40 דקות',p:'כ-40-90 דולר',pro:'חוסכת כביש הררי ארוך.',con:'פחות טיסות מלערים הגדולות.',b:['vna','vj']},
  {m:'אוטובוס שינה או לימוזינה',ic:'bus',f:'מהו צ\'י מין, נה טראנג או מוי נה',t:'מסייגון כ-7-8 שעות, מנה טראנג כ-4',p:'כ-10-15 דולר',pro:'זול, והרבה שעות.',con:'כבישים מתפתלים.',b:['vexere','12go']}],
 muine:[
  {m:'אוטובוס או לימוזינה',ic:'bus',f:'מהו צ\'י מין',t:'כ-4 שעות בכביש המהיר',p:'כ-8-12 דולר',pro:'מוריד ליד המלון ברחוב הראשי.',con:'עצירות בדרך.',b:['vexere','12go']},
  {m:'רכבת לפאן טייט',ic:'train',f:'מתחנת סייגון',t:'כ-4 שעות, ומשם כ-30 דקות במונית',p:'כ-6-12 דולר',pro:'נוח יותר מאוטובוס, ויש שירותים.',con:'מעט רכבות ביום, ועוד מונית בסוף.',b:['rail','12go']},
  {m:'רכב פרטי',ic:'car',f:'מהו צ\'י מין',t:'כ-3.5 שעות',p:'כ-80-110 דולר לרכב',pro:'מתאים למשפחה עם מזוודות.',con:'יקר לזוג.',b:['grab','klook']}],
 hcmc:[
  {m:'טיסה',ic:'plane',f:'מישראל (בקונקשן) או מכל עיר בווייטנאם',t:'מהאנוי כשעתיים',p:'כ-40-100 דולר בטיסה פנימית',pro:'נמל התעופה טאן סון נהאט קרוב למרכז.',con:'פקקים קשים בשעות העומס.',b:['vna','vj']},
  {m:'רכבת',ic:'train',f:'מנה טראנג, דה נאנג או האנוי',t:'מנה טראנג כ-8 שעות',p:'כ-15-80 דולר',pro:'נוח, עם רכבות לילה.',con:'מהאנוי כ-30 שעות. רק לחובבי רכבות.',b:['rail','12go']}],
 mekong:[
  {m:'אוטובוס',ic:'bus',f:'מהו צ\'י מין לקאן טו',t:'כ-3.5-4 שעות',p:'כ-8-10 דולר',pro:'חברות גדולות כמו פוונג טראנג (FUTA) יוצאות כל שעה.',con:'התחנה בקאן טו מחוץ למרכז.',b:['vexere','12go']},
  {m:'סיור מאורגן',ic:'boat',f:'מהו צ\'י מין',t:'יום או יומיים',p:'כ-40-120 דולר',pro:'כולל סירות ולינה אצל משפחה, בלי לסדר כלום.',con:'סיורי יום רואים מעט, ובדרך כלל רק את בן טרה.',b:['klook','gyg']},
  {m:'טיסה לקאן טו',ic:'plane',f:'מהאנוי או מדה נאנג',t:'כשעתיים',p:'כ-50-100 דולר',pro:'טוב כשבאים מהצפון.',con:'מעט טיסות.',b:['vna','vj']}],
 phuquoc:[
  {m:'טיסה',ic:'plane',f:'מהו צ\'י מין, האנוי, דה נאנג ומחו"ל',t:'מסייגון כשעה',p:'כ-30-90 דולר',pro:'הרבה טיסות, גם בינלאומיות.',con:'בחגים מתמלא ומתייקר.',b:['vna','vj']},
  {m:'מעבורת מהירה',ic:'boat',f:'מראך זיה או מהא טיין',t:'כ-1.5-2.5 שעות',p:'כ-10-15 דולר',pro:'מתאים כשממשיכים מהמקונג.',con:'גלים בעונה הגשומה, ולפעמים מבטלים.',b:['superdong','12go']}],
 condao:[
  {m:'טיסה',ic:'plane',f:'מהו צ\'י מין',t:'כשעה',p:'כ-80-150 דולר',pro:'הדרך המהירה והנוחה.',con:'מטוסים קטנים ומעט מקום, אז מזמינים מוקדם. מגבלת משקל מזוודות נמוכה.',b:['vna']},
  {m:'מעבורת מהירה',ic:'boat',f:'מוונג טאו או מטראן דה (סוק טראנג)',t:'כ-3-4 שעות',p:'כ-25-40 דולר',pro:'זול יותר.',con:'הים פתוח וגלי. מבוטלת לא מעט במזג אוויר סוער.',b:['superdong','12go']}]
};

;
/* food.js */
// ויאטפדיה - איפה אוכלים
// star = כוכב מישלן, green = כוכב ירוק, bib = ביב גורמן (טוב ומשתלם לפי מישלן), fam = מקומות מפורסמים מחוץ למישלן
// מקור מישלן: MICHELIN Guide Vietnam 2026 (יוני 2026). מישלן מכסה כרגע את האנוי, הו צ'י מין ודה נאנג.
// [שם, מה אוכלים / הערה, מחיר: 1 זול, 2 בינוני, 3 יקר]
window.VP_FOOD_SRC=['מדריך מישלן וייטנאם 2026','https://guide.michelin.com/en/article/michelin-guide-ceremony/michelin-guide-vietnam-2026'];
window.VP_FOOD={
 hanoi:{
  star:[['Tầm Vị','בישול ביתי צפון וייטנאמי. מבעלי הכוכב הנגישים במחיר',2],['Gia','מטבח וייטנאמי מודרני בתפריט טעימות',3],['Hibana by Koki','טפניאקי יפני במלון קפלה',3],['ONVIT','חדש ב-2026. תפריט טעימות קוריאני-וייטנאמי',3]],
  green:[['Lamai Garden','מטבח וייטנאמי עם דגש על חקלאות מקומית',2]],
  bib:[['Phở Gia Truyền (Bát Đàn)','פו בקר קלאסי. עומדים בתור ומתיישבים על שרפרף',1],['Bún Chả Ta (Nguyen Huu Huan)','בון צ\'ה, המנה הכי האנוי שיש',1],['Chả Cá Thăng Long','דג עם שמיר וכורכום שמטגנים ליד השולחן',1],['Miến Lươn Đông Thịnh','אטריות זכוכית עם צלופח',1],['Bánh Cuốn Gia Truyền Thanh Vân','בן קואן: יריעות אורז מאודות וממולאות',1],['Ưu Đàm','מסעדה צמחונית מעוצבת',1],['Luk Lak','מטבח וייטנאמי בחלל יפה, טוב לארוחת ערב רגועה',2],['The East','אוכל וייטנאמי ביתי ברמה גבוהה',2]],
  fam:[['Bún chả Hương Liên','המקום שבו אכלו אובמה ואנתוני בורדיין. מתוייר, אבל טעים',1],['Café Giảng','הבית של קפה הביצה. מקום קטן בסמטה',1],['Phở Thìn Lò Đúc','פו עם בשר מוקפץ, מוסד מ-1979',1]]},
 hcmc:{
  star:[['Ănăn Saigon','אוכל רחוב וייטנאמי בגרסה מודרנית ויצירתית',3],['Long Trieu','מטבח קנטונזי במלון The Reverie',3],['Akuna','תפריט טעימות',3],['CieL','תפריט טעימות',3],['CoCo Dining','תפריט טעימות',3],['Upstairs','חדש ב-2026. תפריט טעימות וייטנאמי מודרני',3]],
  green:[['Tales by Chapter','חדש ב-2026. מנות צמחיות ובלי בזבוז',2]],
  bib:[['Bánh Xèo 46A','פנקייק אורז פריך וענק עם שרימפס ונבטים',1],['Cục Gạch Quán','אוכל ביתי דרומי בבית ישן ומקסים',2],['Cơm Tấm Ba Ghiền','אורז שבור עם צלע חזיר על הגריל',1],['Bánh Canh Cua Bà Ba','מרק אטריות עבות עם סרטנים',1],['Phở Minh','פו בסמטה, מוסד ותיק',1],['Hum Garden','מסעדה צמחונית בגינה שקטה',2],['Chay Garden','צמחוני, טוב ומשתלם',1],['Bún Bò Huế 14B','מרק אטריות חריף בסגנון הואה',1]],
  fam:[['Bánh Mì Huỳnh Hoa','הבאן מי הכי מפורסם בעיר. כריך ענק ועמוס',1],['Phở Hòa Pasteur','פו דרומי מתוק יותר, מוסד מ-1968',1]]},
 danang:{
  star:[['La Maison 1888','מטבח צרפתי באחוזה בתוך האינטרקונטיננטל, בסון טרה',3]],
  green:[['Nén Danang','תפריט טעימות עונתי מחומרי גלם מקומיים',3]],
  bib:[['Bà Vui','מרק אטריות עוף ואורז דביק עם עוף',1],['Bún Bò Huế Bà Thương','מרק אטריות בקר חריף',1],['Bánh Xèo 76','פנקייק אורז פריך',1],['Quê Xưa','אוכל מרכז וייטנאמי, מנות משפחתיות',1],['Lê Gia Khang','מרק בקר בסגנון הואה',1],['Bánh Bèo - Bánh Đập','עוגיות אורז מאודות, מנה מקומית',1],['Năm Hiền','מנות מקומיות פשוטות',1]],
  fam:[]},
 hoian:{
  fam:[['Bánh Mì Phượng','הבאן מי שבורדיין קרא לו הטוב בווייטנאם. יש תור',1],['Madam Khánh - The Bánh Mì Queen','המתחרה הגדולה, וחביבה על הרבה מטיילים',1],['Cơm Gà Bà Buội','אורז עוף בסגנון הוי אן, מוסד ותיק',1],['Morning Glory','מנות מקומיות במסעדה מסודרת בעיר העתיקה',2]]},
 hue:{
  fam:[['Madam Thu','אוכל קיסרי של הואה במגש טעימות, מתאים להתחלה',1],['Quán Hạnh','באן קואי (פנקייק פריך) ומנות מאודות של הואה',1]]},
 nhatrang:{fam:[['Lạc Cảnh','בקר על גריל שעל השולחן, מוסד ותיק',2]]},
 phuquoc:{fam:[['Bún Quậy Kiến Xây','מרק אטריות שאתם מתבלים בעצמכם. יש תור בערב',1]]}
};
// מה לטעום בכל יעד
window.VP_DISH={
 hanoi:'פו בקר, בון צ\'ה, צ\'ה קה, באן קואן, וקפה ביצה.',
 halong:'פירות ים טריים. על הסירה מגישים ארוחות קבועות, ואת ההעדפות (צמחוני, בלי פירות ים) מעדכנים מראש.',
 ninhbinh:'בשר עז (דה) ואורז שרוף פריך (קום צ\'אי). המנה המקומית המפורסמת.',
 sapa:'שיפודים על גחלים ברחוב, סלמון ופורל מהגידולים בהרים, וסיר חם (לאו).',
 hagiang:'אוכל פשוט אצל המשפחות בהומסטיי, ויין תירס חזק. זהירות איתו לפני רכיבה.',
 caobang:'עוגות אורז דביק ועוגת בבנה (באן קואון לה). מעט מסעדות, בעיקר במלון.',
 phongnha:'עוף ועז על האש בחוות, ושיפודים בכפר.',
 hue:'בון בו הואה (מרק בקר חריף), באן קואי, ומנות קטנות מאודות בעלי בננה.',
 danang:'מי קואנג (אטריות כורכום), באן שאו, ופירות ים בשוק.',
 hoian:'קאו לאו (אטריות שנמצאות רק כאן), באן מי, ואורז עוף.',
 quynhon:'פירות ים פשוטים על החוף, ובאן שאו קטנים.',
 nhatrang:'נם נואנג (קציצות בגריל), פירות ים, ומרק דגיגונים (בון קה).',
 dalat:'באן טראנג נואנג ("הפיצה הווייטנאמית"), חלב סויה חם, ותותים.',
 muine:'פירות ים חיים מהבריכות במסעדות החוף. בוחרים ומשלמים לפי משקל.',
 hcmc:'באן מי, קום טאם (אורז שבור), באן שאו, ואוכל של הרובע הסיני.',
 mekong:'דג אוזן הפיל המטוגן, פירות טרופיים מהמטעים, ואטריות על הסירה בשוק הצף.',
 phuquoc:'פירות ים בשוק הלילה, מרק בון קוואי, וטעימת רוטב הדגים המפורסם.',
 condao:'פירות ים טריים, ושקדים ממקומיים (באנג) שגדלים על האי.'
};
// מה המקומיים ממליצים: מתוך מדריכי אוכל וייטנאמיים (VnExpress, Znews, Mia.vn, VinWonders, Vietnamnet, GreenSM). נבדק דצמבר 2026
// [שם, מנה וכתובת, מחיר 1-3]
(function(L){for(const k in L){window.VP_FOOD[k]=window.VP_FOOD[k]||{};window.VP_FOOD[k].loc=L[k];}})({
 hanoi:[['Sen Tây Hồ','בופה ענק עם יותר מ-200 מנות וייטנאמיות ובינלאומיות ליד האגם המערבי, אהוב על משפחות מקומיות. כ-17-21 דולר לאדם, ובצהרי חול הכי זול ופחות עמוס. מזמינים מקום מראש בסוף שבוע · 614 Lạc Long Quân, טאי הו',2],['Xôi Yến','אורז דביק עם תוספות, ארוחת בוקר מקומית · 35B Nguyễn Hữu Huân',1],['Mì vằn thắn Hàng Chiếu','מרק אטריות וכיסונים · רחוב Hàng Chiếu',1],['Phở cuốn Hương Mai','גלילי פו טריים · 25 Ngũ Xã',1],['Bánh mì sốt vang','באן מי עם תבשיל בקר ביין · 252 Hàng Bông',1],['Bún thang Bà Đức','מרק אטריות עדין של האנוי · 48 Cầu Gỗ',1],['Bánh rán Tuyết Béo','סופגניות אורז מטוגנות · 1 Hàng Chiếu',1]],
 hoian:[['Quán Thanh','קאו לאו, המנה של הוי אן · 26 Thái Phiên',1],['Bông Hồng Trắng (White Rose)','"הוורד הלבן" - כיסוני שרימפס מאודים · 533 Hai Bà Trưng',1],['Bánh xèo giếng Bá Lễ','באן שאו ליד הבאר העתיקה · 45/51 Trần Hưng Đạo',1],['Bánh bèo Bà Bảy','עוגיות אורז מאודות · 2 Hoàng Văn Thụ',1],['Hoành thánh Vạn Lộc','וונטון מטוגן בסגנון הוי אן · 27 Trần Phú',1]],
 danang:[['Mì Quảng 1A','מי קואנג קלאסי · 5 Hải Phòng',1],['Bún chả cá Hờn','מרק דגים עם עוגות דג · 113/3 Nguyễn Chí Thanh',1],['Bún mắm Vân','אטריות עם רוטב דגים וחזיר צלוי, לאמיצים · 23/14 Trần Kế Xương',1],['Bánh tráng kẹp Dì Hoàng','"פיצת" נייר אורז על גחלים · סמטה ליד Điện Biên Phủ',1]],
 hue:[['Bún bò Mệ Kéo','בון בו הואה. נפתח בשש ונגמר מוקדם · רחוב Bạch Đằng',1],['Bún bò Bà Tuyết','בון בו הואה, ותיק ואהוב · רחוב Nguyễn Công Trứ',1],['Bún bò O Phượng','בון בו הואה · רחוב Nguyễn Khuyến',1]],
 hcmc:[['Hủ tíu Nam Vang Thành Đạt','אטריות בסגנון פנום פן, ארוחת בוקר · 22B Nguyễn Hữu Cầu',1],['Bún bò Huế 31','בון בו הואה בסייגון · 31 Mạc Đĩnh Chi',1],['Cơm Niêu Thiên Lý','אורז בסיר חרס עם תבשילים ביתיים · 16 Nguyễn Đình Chiểu',2],['Quán Bụi Original','אוכל ביתי דרומי באווירה נעימה · 19 Ngô Văn Năm',2],['Ốc Đào','שבלולי ים ופירות ים, ערב של מקומיים · 212B/D48 Nguyễn Trãi',1],['Súp cua Nhà thờ Đức Bà','מרק סרטנים ליד הקתדרלה · רחוב Nguyễn Du',1]]
});
window.VP_FOOD_LOC_SRC=[['VnExpress','https://vnexpress.net/10-quan-an-noi-tieng-hoi-an-3321391.html'],['Znews','https://znews.vn/5-quan-bun-bo-ngon-nuc-tieng-o-hue-post1109063.html'],['Mia.vn','https://mia.vn/cam-nang-du-lich/quan-an-ngon-da-nang-19541'],['VinWonders','https://vinwonders.com/vi/wonderpedia/news/quan-an-ngon-ha-noi/'],['GreenSM','https://www.greensm.com/vn-vi/news/quan-an-quan-1']];

;
/* roads.js */
// ויאטפדיה - רשת דרכים מקורבת לציור מסלולים על היבשה (לא ניווט!)
// צמתים: יעדים (לפי id) ונקודות ביניים לאורך הכבישים הראשיים. קשתות: [מ, אל, נקודות ביניים]
window.VP_ROADS={
 n:{ // נקודות ביניים [lng,lat]
  viettri:[105.43,21.30],yenbai:[104.87,21.72],baoyen:[104.42,22.15],laocai:[103.98,22.46],
  tuyen:[105.22,21.82],vinhtuy:[104.95,22.27],thainguyen:[105.84,21.59],backan:[105.83,22.15],cbcity:[106.25,22.67],
  baolac:[105.67,22.95],meovac:[105.41,23.16],bacha:[104.29,22.54],xinman:[104.49,22.63],
  haiduong:[106.33,20.94],uongbi:[106.78,21.02],hlcity:[107.08,20.96],
  phuly:[105.92,20.54],thanhhoa:[105.78,19.81],vinh:[105.68,18.68],hatinh:[105.90,18.34],kyanh:[106.29,18.07],donghoi:[106.60,17.47],
  dongha:[107.10,16.82],langco:[108.07,16.25],haivan:[108.14,16.16],
  tamky:[108.48,15.57],quangngai:[108.80,15.12],ducpho:[108.93,14.80],bongson:[109.02,14.43],
  tuyhoa:[109.29,13.09],songcau:[109.20,13.45],ninhhoa:[109.12,12.49],camranh:[109.12,11.93],phanrang:[108.98,11.57],
  khanhvinh:[108.90,12.27],donduong:[108.60,11.80],dilinh:[108.07,11.58],baoloc:[107.80,11.55],
  phanthiet:[108.10,10.93],hamtan:[107.75,10.72],daugiay:[107.20,10.95],bienhoa:[106.84,10.95],
  mytho:[106.36,10.36],vinhlong:[105.97,10.25]},
 e:[
  ['hanoi','viettri'],['viettri','yenbai'],['yenbai','baoyen'],['baoyen','laocai'],['laocai','sapa'],
  ['laocai','bacha'],['bacha','xinman'],['xinman','hagiang'],
  ['hanoi','tuyen'],['tuyen','vinhtuy'],['vinhtuy','hagiang'],
  ['hanoi','thainguyen'],['thainguyen','backan'],['backan','cbcity'],['cbcity','caobang'],
  ['hagiang','meovac'],['meovac','baolac'],['baolac','cbcity'],
  ['hanoi','haiduong'],['haiduong','uongbi'],['uongbi','hlcity'],['hlcity','halong',1],
  ['hanoi','phuly'],['phuly','ninhbinh'],['ninhbinh','thanhhoa'],['ninhbinh','haiduong'],
  ['thanhhoa','vinh'],['vinh','hatinh'],['hatinh','kyanh'],['kyanh','donghoi'],['donghoi','phongnha'],
  ['donghoi','dongha'],['dongha','hue'],['hue','langco'],['langco','haivan'],['haivan','danang'],
  ['danang','hoian'],['hoian','tamky'],['danang','tamky'],['tamky','quangngai'],['quangngai','ducpho'],['ducpho','bongson'],['bongson','quynhon'],
  ['quynhon','songcau'],['songcau','tuyhoa'],['tuyhoa','ninhhoa'],['ninhhoa','nhatrang'],['nhatrang','camranh'],['camranh','phanrang'],
  ['nhatrang','khanhvinh'],['khanhvinh','dalat'],['phanrang','donduong'],['donduong','dalat'],
  ['dalat','dilinh'],['dilinh','baoloc'],['baoloc','daugiay'],['dilinh','phanthiet'],
  ['phanrang','phanthiet'],['phanthiet','muine'],['phanthiet','hamtan'],['hamtan','daugiay'],['daugiay','bienhoa'],['bienhoa','hcmc'],
  ['hcmc','mytho'],['mytho','vinhlong'],['vinhlong','mekong']]
};

;
/* tips.js */
// ויאטפדיה - טיפים, ויזה וטיסות. נבדק: דצמבר 2026
window.VP_TIPS = {
 checked:'דצמבר 2026',
 flights:{
  direct:[
   ['ארקיע','תל אביב - האנוי','החברה הישראלית היחידה שטסה ישיר לווייטנאם. כ-11.5 שעות, בערך פעמיים בשבוע (נכון לסתיו 2026). מחירים מכ-1,250 דולר הלוך-חזור. הקו חדש ולוח הזמנים משתנה, אז בודקים באתר ארקיע.'],
   ['ארקיע','תל אביב - הו צ\'י מין','הוכרז קו ישיר, אבל לא מצאנו עדיין לוח טיסות פעיל. כדאי לבדוק באתר ארקיע.']],
  directNote:'אל על תכננה קו ישיר להאנוי מאוקטובר 2026, אבל ביטלה אותו באוגוסט 2026 כי לא התקבלו אישורי הביטחון. במקומו היא מציעה טיסה דרך בנגקוק.',
  connect:[
   ['בנגקוק','אל על, ארקיע או ישראייר לבנגקוק, ומשם וייטנאם איירליינס, וייטג\'ט או אייר אסיה','האפשרות הנפוצה בקרב ישראלים. מבנגקוק כשעה וחצי-שעתיים לכל יעד בווייטנאם, והרבה טיסות ביום. נוח גם לשילוב עם תאילנד. כשקונים כרטיסים נפרדים, משאירים לפחות 3-4 שעות בין הטיסות.'],
   ['דובאי','פליידובאי מתל אביב, ומשם טיסת המשך','הרבה טיסות ביום להאנוי ולהו צ\'י מין. כדאי לסגור כרטיס אחד, כדי שהמזוודה תעבור ישר.'],
   ['אבו דאבי','איתיחאד','איתיחאד טסה גם לתל אביב וגם להאנוי. בדרך כלל עצירה של כמה שעות.']],
  connectNote:'דרך טורקיה ישראלים לא טסים כיום. לוחות הזמנים באזור משתנים לפי המצב הביטחוני, לכן כדאי לבדוק מול חברת התעופה לפני ההזמנה ולהעדיף כרטיס אחד לכל הדרך.',
  inside:'בתוך וייטנאם טסים עם וייטנאם איירליינס, וייטג\'ט ועוד כמה חברות קטנות. טיסה האנוי - הו צ\'י מין לוקחת כשעתיים. יש גם רכבת לילה לאורך כל החוף.'
 },
 visa:[
  ['צריך ויזה','ישראלים צריכים ויזה לווייטנאם. מגישים ויזה אלקטרונית (e-Visa) לפני הטיסה.'],
  ['איפה מגישים','רק בפורטל הרשמי של ממשלת וייטנאם: evisa.gov.vn. יש אתרים שנראים רשמיים וגובים הרבה יותר - הכתובת הרשמית מסתיימת ב-gov.vn.'],
  ['כמה זה עולה','25 דולר לכניסה אחת, 50 דולר לכניסות מרובות. אפשר לשהות עד 90 יום.'],
  ['מתי להגיש','הטיפול לוקח בדרך כלל כמה ימי עבודה. כדאי להגיש לפחות שבועיים לפני הטיסה, ולהדפיס את האישור.'],
  ['דרכון','הדרכון צריך להיות בתוקף לפחות 6 חודשים מיום הכניסה.']],
 visaSrc:[['פורטל הוויזה הרשמי','https://evisa.gov.vn'],['מדיניות הוויזה של וייטנאם','https://en.wikipedia.org/wiki/Visa_policy_of_Vietnam']],
 prep:[
  ['כסף','המטבע הוא דונג וייטנאמי. בערים משלמים גם בכרטיס, אבל בשווקים, בכפרים ובאוכל רחוב רק במזומן. יש כספומטים כמעט בכל מקום.'],
  ['סים ואינטרנט','הכי נוח לקנות eSIM לפני הטיסה, ואז יש אינטרנט כבר בנחיתה.'],
  ['תחבורה בעיר','אפליקציית Grab עובדת כמו מונית או טרמפ על קטנוע, במחיר קבוע מראש.'],
  ['ביטוח','חובה ביטוח נסיעות שמכסה גם פעילויות כמו רכיבה על אופנוע וקניונינג. בלי רישיון מתאים, רוב הביטוחים לא מכסים תאונת אופנוע.'],
  ['בריאות','כדאי להתייעץ במרפאת מטיילים כמה שבועות לפני הנסיעה. שותים רק מים בבקבוקים.'],
  ['מזג אוויר','הצפון, המרכז והדרום שונים מאוד באותו חודש. בדף כל יעד כתוב מתי הכי כדאי לבוא.']]
};

window.VP_TIPS.transport=[
 ['טיסות פנים','הדרך הכי מהירה לחצות את המדינה. וייטנאם איירליינס היא חברת הדגל, וייטג\'ט ובמבו זולות יותר. בחברות הזולות מחיר הכבודה לא כלול - כדאי לקנות מראש באתר. עיכובים קורים, אז לא לקבוע טיסה בינלאומית צמוד לטיסת פנים.'],
 ['רכבת','קו אחד לאורך החוף, מהאנוי להו צ\'י מין. איטית, אבל נוחה ויפה. בלילה מזמינים תא שינה רך (soft sleeper) לארבעה. הקטע הואה - דה נאנג נחשב לאחד המסלולים היפים באסיה.'],
 ['אוטובוס לילה','הכי זול, עם מיטות קצרות שמתאימות פחות לגבוהים. נפוץ לסאפה, להא ג\'יאנג ולדה לאט. משאירים תיק עם דברים חשובים צמוד אליכם.'],
 ['Grab ומוניות','בערים משתמשים באפליקציית Grab, כמו אובר: מחיר ידוע מראש, ברכב או על קטנוע. במוניות מהרחוב לבקש מונה, או לסגור מחיר לפני.'],
 ['השכרת קטנוע','מאוד נפוץ, אבל כדאי לדעת: לפי החוק צריך רישיון אופנוע. רוב ביטוחי הנסיעות לא מכסים תאונה בלי רישיון מתאים. קסדה תמיד.'],
 ['נהג עם רכב','לקבוצות ולמשפחות זה לפעמים משתלם יותר מכמה כרטיסים, ונוח מאוד במסלולי הצפון.'],
 ['מעבורות וסירות','לאיים כמו קאט בא ופו קוק יש מעבורות. בעונת הסערות הן מבוטלות לפעמים, אז לא לתכנן אותן ביום האחרון.']];
window.VP_TIPS.apps=[
 ['Grab','הסעות, משלוחי אוכל ותשלום. הכי שימושי בערים.'],
 ['Google Maps','לא לשכוח להוריד מפה לשימוש בלי אינטרנט לפני כל יעד.'],
 ['Google Translate','להוריד את חבילת הווייטנאמית לשימוש אופליין. מצלמת התרגום עוזרת מאוד בתפריטים.'],
 ['12Go או Vexere','הזמנת אוטובוסים, רכבות ומעבורות באנגלית, במקום לעמוד בתחנה.'],
 ['XE','המרת מטבע. עם כל האפסים של הדונג, זה חוסך טעויות.'],
 ['וואטסאפ וזאלו','רוב העסקים בווייטנאם משתמשים ב-Zalo. שווה להתקין.']];
window.VP_TIPS.checklist=[
 ['חודש-חודשיים לפני',['להזמין טיסות','לבדוק שהדרכון בתוקף 6 חודשים לפחות','ביטוח נסיעות שמכסה את הפעילויות שתכננתם','להתייעץ במרפאת מטיילים']],
 ['שבועיים לפני',['להגיש ויזה אלקטרונית ב-evisa.gov.vn','להזמין לינה ללילות הראשונים','להזמין שייט בהאלונג או טרק בסאפה אם זו עונה עמוסה','לתאם ארוחות שבת בבית חב"ד, אם רלוונטי']],
 ['שבוע לפני',['לקנות eSIM','להוריד מפות אופליין ואת חבילת התרגום','להדפיס את אישור הוויזה ואת הביטוח','להודיע לבנק על נסיעה לחו"ל']],
 ['יום לפני',['מזומן בדולרים למקרה חירום','מטען וסוללה ניידת','צילום של הדרכון בטלפון ובמייל']]];
window.VP_TIPS.packing={
 base:['מתאם לשקע (בווייטנאם שקעים שטוחים ועגולים, 220V)','קרם הגנה ודוחה יתושים','בקבוק מים רב-פעמי','תרופות קבועות ועזרה ראשונה','נעלי הליכה נוחות','כיסוי לכתפיים ולברכיים למקדשים'],
 season:[
  ['דצמבר-פברואר בצפון','קר ולח: סוודר, מעיל קל ואפילו כובע וכפפות לסאפה ולהא ג\'יאנג. בדרום באותו זמן חם וקיצי.'],
  ['עונת הגשמים','מעיל גשם קל או פונצ\'ו, סנדלים שמתייבשים מהר, ושקית אטומה לטלפון.'],
  ['קיץ וחוף','בגדים קלים, כובע, משקפי שמש וחולצה עם הגנה מהשמש לשנירקול.'],
  ['טרקים','נעליים עם אחיזה טובה, תיק יום קטן ופנס.']]};
window.VP_TIPS.emergency=[
 ['משטרה','113'],['כיבוי אש','114'],['אמבולנס','115']];
window.VP_TIPS.embassy=['שגרירות ישראל בהאנוי','https://embassies.gov.il/vietnam/'];
window.VP_TIPS.tet='טט, השנה החדשה הסינית-וייטנאמית, יוצא בסוף ינואר או בפברואר. בשבוע שסביבו הכל עמוס, המחירים עולים והרבה עסקים סגורים. כדאי לבדוק את התאריך לפני שקובעים טיסות.';

;
/* guide.js */
// ויאטפדיה - מדריך מומחה: כסף, עוקצים, אופנוע, תרבות. נבדק דצמבר 2026
window.VP_GUIDE={
 money:{
  intro:'המטבע הוא דונג וייטנאמי (VND). בגלל כל האפסים קל להתבלבל: 100,000 דונג הם בערך 4 דולר. טריק פשוט: מורידים שלושה אפסים ומחלקים ב-25, ומקבלים דולרים בערך.',
  items:[
   ['כרטיס או מזומן?','במלונות, בקניונים, ברשתות ובאפליקציית Grab משלמים בכרטיס בלי בעיה. בשווקים, באוכל רחוב, בכפרים, בהומסטיי ובאופנועים מקומיים - רק מזומן. חלק מהעסקים מוסיפים 2-3% על תשלום בכרטיס.'],
   ['עמלת ההמרה בכרטיס הישראלי','ברוב כרטיסי האשראי בישראל יש עמלת עסקה במטבע חוץ של עד כ-3%. לפני הנסיעה שווה לבדוק בכרטיס שלכם: יש מסלולים בלי עמלה, ויש חשבונות וארנקים במט"ח (למשל של מקס, או LAYA) שבהם קונים דולרים מראש ומשלמים מהיתרה. משווים את העלות הכוללת ולא רק את שם המסלול.'],
   ['תמיד לשלם בדונג','כשהמסוף או הכספומט שואלים אם לחייב בשקלים או בדולרים, בוחרים דונג (VND). ההמרה "הנוחה" של המסוף כמעט תמיד יקרה יותר בכמה אחוזים.'],
   ['כספומטים','רוב הכספומטים גובים עמלה קבועה של בערך 1-4 דולר למשיכה, ומגבילים משיכה לכ-2-5 מיליון דונג. יש בנקים עם תקרה גבוהה יותר ועמלה נמוכה (TPBank נחשב לאחד מהם), אבל זה משתנה. עדיף למשוך פחות פעמים סכום גדול, ולהשתמש בכספומט בתוך בנק או קניון.'],
   ['להביא דולרים','מביאים דולרים בשטרות של 100, חדשים ונקיים: שטר קרוע או ישן מקבל שער גרוע או נדחה. שקלים כמעט לא ממירים בווייטנאם.'],
   ['איפה ממירים','בשדה התעופה ממירים רק מעט, לימים הראשונים. השער הטוב בדרך כלל בחנויות הזהב והתכשיטים המורשות (בהאנוי ברחוב הא צ\'ונג, ליד הקתדרלה) ובבנקים. סופרים את הכסף מול הפקיד לפני שהולכים.'],
   ['השטרות המבלבלים','שטר 20,000 ושטר 500,000 כמעט באותו צבע כחול, ו-10,000 דומה ל-200,000. מסדרים את השטרות בארנק לפי גודל, ובודקים את העודף.']]},
 scams:[
  ['מוניות מזויפות','בשדות התעופה ובתחנות יש מוניות עם מונה "מהיר" ושמות שמחקים חברות מוכרות. מזמינים ב-Grab או ב-Xanh SM, או לוקחים רק Mai Linh ו-Vinasun מהתור הרשמי.'],
  ['החלפת שטרות','משלמים ב-500,000, והמוכר "מגלה" שנתתם 20,000. משלמים לאט, אומרים את הסכום בקול ומחכים לעודף לפני שמוסרים שטר נוסף.'],
  ['מוכרי סלסלות וצחצוח נעליים','בהאנוי מניחים על הכתף מוט עם סלסלות לתמונה, או מתחילים לצחצח נעל, ואז דורשים כסף. אם לא מעוניינים, אומרים בנימוס "לא, תודה" וממשיכים ללכת.'],
  ['ציקלו ואופנוע בלי מחיר','המחיר "לאדם" הופך באמצע הדרך ל"לכל 10 דקות". סוגרים מחיר כולל מראש, כותבים אותו בטלפון, או פשוט מזמינים ב-Grab.'],
  ['"נזק" לקטנוע מושכר','בהחזרה מגלים פתאום שריטה ישנה. מצלמים את הקטנוע מכל הצדדים לפני שיוצאים, ולא משאירים דרכון: משאירים פיקדון כספי או צילום.'],
  ['פירות ים לפי משקל','המחיר בתפריט הוא ל-100 גרם, לא למנה. שואלים כמה עולה המנה שבחרתם, ומבקשים לראות את השקילה.'],
  ['חברות טיולים מחקות','שמות כמו "Sinh Cafe" מועתקים בעשרות משרדים. מזמינים באתר הרשמי או בפלטפורמה מוכרת, ולא אצל מי שתופס אתכם ברחוב.'],
  ['שייט זול מדי בהאלונג','שייט במחיר נמוך מאוד חוסך בבטיחות, באוכל ובמסלול, ולפעמים מחליף סירה בלי הודעה. בוחרים לפי שם הסירה וביקורות עדכניות.'],
  ['אתרי ויזה מתחזים','אתרים שנראים רשמיים גובים פי שלושה. מגישים רק ב-evisa.gov.vn.'],
  ['"החנות של הדוד"','נהג או מדריך שמתעקש לעצור בחנות מסוימת מקבל עמלה. מותר לסרב, ואין חובה לקנות.']],
 moto:{
  intro:'רכיבה על קטנוע היא חלק מהחוויה, אבל גם הסיבה המובילה לפציעות של מטיילים בווייטנאם. אם לא רכבתם על אופנוע בבית, וייטנאם היא לא המקום ללמוד.',
  items:[
   ['רישיון וביטוח','לפי החוק בווייטנאם צריך רישיון אופנוע בתוקף ורישיון בינלאומי לפי אמנת וינה 1968, עם הרשאה לאופנוע. רישיון בינלאומי לפי אמנת 1949 לא מוכר שם. בלי רישיון מתאים, רוב ביטוחי הנסיעות לא יכסו תאונה, גם בבית חולים. בדקו את זה מול חברת הביטוח לפני הנסיעה.'],
   ['אפס אלכוהול','בווייטנאם אסור לנהוג עם אלכוהול בכלל, ויש מחסומים, בעיקר בערבים ובחגים. גם בירה אחת היא עבירה.'],
   ['קסדה','חובה לפי החוק, גם לנוסע. מבקשים קסדה שסוגרת היטב עם רצועת סנטר, לא כובע פלסטיק דק.'],
   ['איך נוסעים שם','הכלל העיקרי הוא לזרום. נוסעים לאט ובקצב קבוע, בלי תנועות פתאומיות, והאחרים יעקפו אתכם. הצופר אומר "אני כאן" ולא "זוז". המשאית והאוטובוס תמיד מקבלים זכות קדימה, גם אם לפי החוק לא.'],
   ['בהרים','בהא ג\'יאנג ובסאפה יש חצץ בסיבובים, בוץ אחרי גשם ומשאיות בעליות. לא רוכבים בחושך, ולא בגשם חזק. בירידות מורידים הילוך ולא מחזיקים את הבלמים כל הזמן.'],
   ['לפני היציאה','בודקים בלמים, צמיגים ואורות, ומצלמים את הקטנוע. מתדלקים רק בתחנות דלק. ממלאים את המיכל לפני קטעים ארוכים בהרים, כי התחנות רחוקות.'],
   ['האלטרנטיבה החכמה','נהג אופנוע מקומי (Easy Rider) שאתם יושבים מאחוריו. נהנים מהנוף, הוא מכיר את הדרך, ובדרך כלל זה גם עם ביטוח. זו הבחירה של רוב המטיילים בלולאת הא ג\'יאנג.']]},
 culture:[
  ['האנשים','הווייטנאמים חמים, סקרנים ומכניסי אורחים, וחרוצים בצורה מעוררת השראה. ילדים יגידו לכם "Hello" מכל מרפסת, ובכפרים יזמינו אתכם לכוס תה. חשוב להם לשמור על כבוד ועל "פנים": מרימים קול רק במקרה קיצון, וכעס בפומבי לא יקדם אתכם לשום מקום. חיוך וסבלנות פותחים כל דלת.'],
  ['צפון מול דרום','זו כמעט חוויה של שתי מדינות. בצפון, סביב האנוי, האנשים שמורים ורשמיים יותר, המסורת חזקה, החורף קריר והאוכל עדין ומלוח. בדרום, סביב סייגון, האווירה פתוחה, מסחרית ומהירה, תמיד חם, והאוכל מתוק יותר ועמוס בעשבי תיבול. גם המבטא שונה מאוד, וגם המילים לפעמים.'],
  ['החוויה הקומוניסטית','וייטנאם נשלטת בידי המפלגה הקומוניסטית, וזה מורגש בעיקר באווירה: דגלים אדומים עם פטיש ומגל, כרזות תעמולה צבעוניות, תמונות של הו צ\'י מין, ובשכונות מסוימות בהאנוי עדיין רמקולים ברחוב. בדרום, שאיבד במלחמה ב-1975, יש רובד מורכב יותר: הכלכלה שם קפיטליסטית לגמרי, והזיכרון של המלחמה שונה בין משפחות. מתייחסים לנושא בכבוד ובסקרנות. לא מתווכחים על פוליטיקה ולא מצלמים מתקנים צבאיים.'],
  ['ביה הוי ברחוב','ביה הוי היא בירה טרייה מהחבית, שמבושלת כל יום ונגמרת עד הערב. יושבים על שרפרפי פלסטיק נמוכים על המדרכה, הכוס עולה כ-10-20 אלף דונג (פחות מדולר), ומרימים כוסית עם השכנים לשולחן: "מוט, האי, באה, דו!" (אחת, שתיים, שלוש, לחיים). פינת הביה הוי בהאנוי, ליד רחוב טא היין, היא הכי מפורסמת, אבל מקומות של מקומיים בשכונות אותנטיים יותר.'],
  ['נימוסים קטנים','מורידים נעליים בכניסה לבית ולמקדש. מכסים כתפיים וברכיים במקדשים. מעבירים ומקבלים דברים בשתי ידיים. לא נועצים מקלות אכילה זקופים באורז, זה סימן של אבל.']],
 expert:[
  ['תכננו סביב החגים','בשבוע של טט (ינואר-פברואר), ב-30 באפריל עד 1 במאי וב-2 בספטמבר כל המדינה בדרכים. המחירים קופצים, והרכבות והטיסות מתמלאות שבועות מראש. בטט גם הרבה מסעדות ועסקים סגורים.'],
  ['הירח המלא בהוי אן','בערב הירח המלא בכל חודש (ה-14 בחודש הירחי) העיר העתיקה מכבה אורות ומדליקה פנסים, ואין כלי רכב. שווה לתאם את הלילה בהוי אן לתאריך הזה.'],
  ['ימי ראשון בהרים','השווקים הגדולים של בני המיעוטים, כמו באק הא ודונג ואן, הם בעיקר ביום ראשון. מתכננים את הימים בצפון סביבם.'],
  ['סים בהרים','בצפון ההררי לוויאטל (Viettel) יש את הקליטה הכי טובה. כשקונים eSIM, בודקים על איזו רשת הוא עובד.'],
  ['ברכבת הלילה','לוקחים תא שינה רך עם ארבע מיטות (Soft sleeper), ובקו ללאו קאי יש קרונות פרטיים נוחים יותר. אם אפשר, מזמינים מיטה תחתונה.'],
  ['הדרכון במלון','המלון חייב לרשום אתכם במשטרה, לכן מבקשים את הדרכון. זה חוקי, אבל מבקשים לקבל אותו בחזרה אחרי הסריקה.'],
  ['מיקוח','בשווקים מתחילים בערך מחצי מהמחיר שנאמר, בחיוך, ועוזבים אם לא מסתדרים. בסופר, בחנויות עם מחירים ובמסעדות לא מתמקחים.'],
  ['טיפים','אין חובה, אבל במסעדות טובות משאירים בערך 5-10%, ומדריך ונהג של יום שלם מקבלים בערך 5-10 דולר כל אחד.'],
  ['תכנון לפי החום','בדרום ובמרכז יוצאים מוקדם בבוקר, נחים בצהריים וחוזרים לרחוב אחרי ארבע. ככה חיים המקומיים.'],
  ['קפה','מעבר לקפה הביצה של האנוי: קפה מלח בהואה, קפה קוקוס בחום של הדרום, וקפה עם חלב מרוכז וקרח בכל מקום. הקפה הווייטנאמי חזק מאוד.'],
  ['רפואה','בכל רחוב יש בית מרקחת (Nhà thuốc). בערים הגדולות יש מרפאות בינלאומיות עם רופאים דוברי אנגלית. שומרים בטלפון את מספר מוקד הסיוע של ביטוח הנסיעות.']]
};
Object.assign(window.VP_GUIDE,{
 arrival:[
  ['נוחתים בהאנוי (נוי באי)','לרובע העתיק כ-45 דקות. Grab או מונית רשמית: כ-300-400 אלף דונג. האוטובוס הציבורי 86 (הכתום) עוצר ליד הרובע העתיק ועולה כ-45 אלף דונג לאדם.'],
  ['נוחתים בהו צ\'י מין (טאן סון נהאט)','לרובע 1 כ-30-60 דקות, תלוי בפקקים. Grab: כ-150-250 אלף דונג. אוטובוס 109 נוסע לשוק בן טאן.'],
  ['נוחתים בדה נאנג','שדה התעופה בתוך העיר: 10-15 דקות לחוף, וכ-45 דקות להוי אן.'],
  ['בביקורת הגבולות','מציגים דרכון ואת אישור הוויזה המודפס. בשעות עומס התור ארוך, אז שווה להיות בין הראשונים לצאת מהמטוס.'],
  ['סים, כסף ואפליקציות','בשדה יש דוכני סים (Viettel ו-Vinaphone) וכספומטים. אם קניתם eSIM מראש, מפעילים אותו לפני היציאה מהשדה ומזמינים Grab מהאפליקציה.']],
 health:[
  ['לפני הנסיעה','קובעים תור במרפאת מטיילים 4-6 שבועות לפני. שם יתאימו לכם חיסונים (בדרך כלל דלקת כבד A וטיפוס, ולפעמים עוד לפי המסלול).'],
  ['יתושים','קדחת דנגי נפוצה, בעיקר בעונת הגשמים. מורחים דוחה יתושים עם DEET או איקרידין, גם ביום. הסיכון למלריה באזורי התיירות נמוך.'],
  ['מים ואוכל','שותים רק מים בבקבוק. הקרח בערים מגיע בדרך כלל ממפעל (קוביות עם חור באמצע). אוכל רחוב טרי ומבושל מול העיניים הוא בדרך כלל בטוח.'],
  ['זיהום אוויר','בחורף בהאנוי איכות האוויר לפעמים גרועה. בודקים את מדד ה-AQI באפליקציה, ובימים קשים כדאי מסכה.'],
  ['איפה מקבלים טיפול','בערים הגדולות יש מרפאות ובתי חולים בינלאומיים, כמו Family Medical Practice ו-Vinmec. מתקשרים קודם למוקד של ביטוח הנסיעות. מספר האמבולנס הוא 115.']],
 phrases:[
  ['Xin chào','סין צ\'או','שלום'],['Cảm ơn','גאם און','תודה'],['Không, cảm ơn','חוֹנג, גאם און','לא, תודה'],['Xin lỗi','סין לוֹי','סליחה'],
  ['Bao nhiêu tiền?','באו ניֶאוּ טיֶן?','כמה זה עולה?'],['Đắt quá','דאט קוואה','יקר מדי'],['Tính tiền','טין טיֶן','חשבון, בבקשה'],
  ['Ngon quá','נגון קוואה','טעים מאוד'],['Không cay','חוֹנג קאי','בלי חריף'],['Tôi ăn chay','טוֹי אן צ\'אי','אני צמחוני'],
  ['Không thịt heo','חוֹנג טִית הֶאוּ','בלי חזיר'],['Không hải sản','חוֹנג האי סאן','בלי פירות ים'],['Không đá','חוֹנג דא','בלי קרח'],
  ['Nhà vệ sinh ở đâu?','ניָה וֶה סין או דאו?','איפה השירותים?'],['Dừng ở đây','זוּנג או דאי','עצור כאן'],
  ['Một, hai, ba, dô!','מוֹט, האי, באה, דוֹ!','אחת, שתיים, שלוש, לחיים!'],['Giúp tôi với!','זוּפ טוֹי ווֹי!','עזרה!'],['Bệnh viện','בֶּן וִיֶן','בית חולים']],
 events:[
  ['טט - השנה החדשה','סוף ינואר או פברואר, לפי לוח השנה הירחי. אווירה חגיגית ופריחה, אבל הרבה עסקים סגורים כשבוע, והתחבורה עמוסה ויקרה.'],
  ['הירח המלא בהוי אן','בכל חודש, ביום ה-14 בחודש הירחי. העיר העתיקה מכבה את האורות ומדליקה פנסים.'],
  ['חג אמצע הסתיו (טט טרונג טו)','בערך בספטמבר. פנסים, תהלוכות ריקודי אריות ועוגות ירח. חג של ילדים, והרחוב האנג מה בהאנוי חוגג במיוחד.'],
  ['30 באפריל ו-1 במאי','יום האיחוד ויום הפועלים. כל המדינה בחופשה, החופים מלאים והמחירים עולים.'],
  ['2 בספטמבר','היום הלאומי. דגלים בכל מקום, ותנועה פנימית גדולה.']],
 faq:[
  ['כמה ימים צריך?','שבוע מספיק לצפון (האנוי, נין בין והאלונג). שבועיים מאפשרים צפון ומרכז, או צפון וחוף בדרום. שלושה שבועות מספיקים לכל המדינה בקצב סביר.'],
  ['מתי הכי טוב לנסוע?','אין חודש מושלם לכל המדינה. מרץ-אפריל ואוקטובר-נובמבר טובים לצפון, פברואר-אוגוסט למרכז, ודצמבר-אפריל לדרום. במפה, בכל יעד, מופיע גרף לכל חודש.'],
  ['האם בטוח לטייל?','וייטנאם נחשבת בטוחה למטיילים. הסכנות העיקריות הן תאונות דרכים, בעיקר על קטנועים, וגניבה מהירה של טלפונים ברחוב בערים הגדולות.'],
  ['מה עם אוכל כשר?','יש בתי חב"ד עם אוכל כשר בהאנוי, בסאפה, בהוי אן ובהו צ\'י מין. בדף כל יעד מופיע מה יש בו.'],
  ['צריך לדעת וייטנאמית?','לא. באזורי תיירות מסתדרים באנגלית ובאפליקציית תרגום. כמה מילים בסיסיות משמחות מאוד את המקומיים.']]
});
// מסלולים מוכנים: [שם, תיאור, [[יעד, ימים]]]
window.VP_PRESETS=[
 ['שבוע בצפון','האנוי, הנופים של נין בין ולילה על שייט במפרץ',[['hanoi',3],['ninhbinh',2],['halong',2]]],
 ['10 ימים: צפון ומרכז','הצפון הקלאסי, וטיסה להוי אן',[['hanoi',3],['ninhbinh',2],['halong',2],['hoian',3]]],
 ['שבועיים קלאסי','מהאנוי עד סייגון, בלי לרוץ',[['hanoi',3],['ninhbinh',2],['halong',2],['hue',2],['hoian',3],['hcmc',2]]],
 ['שבועיים עם חופים','הצפון, הוי אן, ומנוחה בפו קוק',[['hanoi',3],['ninhbinh',2],['halong',2],['hoian',3],['phuquoc',4]]],
 ['משפחה עם ילדים','מעט מעברים, הרבה ים ומים',[['hanoi',3],['halong',2],['hoian',4],['phuquoc',4]]],
 ['שלושה שבועות, כל המדינה','מההרים בצפון ועד הדלתא',[['hanoi',3],['sapa',3],['ninhbinh',2],['halong',2],['hue',2],['hoian',3],['dalat',2],['hcmc',2],['mekong',2]]]];
// עלות משוערת ליום לאדם בדולרים לפי רמת תקציב: [לינה (חצי חדר זוגי), אוכל, תחבורה מקומית, אטרקציות]
window.VP_BUDGET={low:[15,10,5,8],mid:[45,22,10,18],high:[130,50,25,40],flight:60,longRide:15};

;
/* extra.js */
// תמונות אטרקציות מ-Wikimedia Commons, ברישיונות חופשיים (קרדיט לכל תמונה)
window.VP_EXTRA={"hanoi": [{"a": 0, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Street_seller_of_fingered_citrons_in_Old_Town_of_Hanoi%2C_20240204_1335_5772.jpg/1920px-Street_seller_of_fingered_citrons_in_Old_Town_of_Hanoi%2C_20240204_1335_5772.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Street_seller_of_fingered_citrons_in_Old_Town_of_Hanoi%2C_20240204_1335_5772.jpg/960px-Street_seller_of_fingered_citrons_in_Old_Town_of_Hanoi%2C_20240204_1335_5772.jpg", "by": "Jakub Hałun", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:Street_seller_of_fingered_citrons_in_Old_Town_of_Hanoi,_20240204_1335_5772.jpg"}, {"a": 1, "u": "https://upload.wikimedia.org/wikipedia/commons/8/88/Hoan_kiem_lake_huc_bridge_hanoi_2007_01.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/8/88/Hoan_kiem_lake_huc_bridge_hanoi_2007_01.jpg", "by": "Rolf Müller (User:Rolfmueller)", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Hoan_kiem_lake_huc_bridge_hanoi_2007_01.jpg"}, {"a": 2, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Main_gate_of_the_Temple_of_Literature%2C_Hanoi%2C_Vietnam%2C_20240123_0929_3068.jpg/1920px-Main_gate_of_the_Temple_of_Literature%2C_Hanoi%2C_Vietnam%2C_20240123_0929_3068.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Main_gate_of_the_Temple_of_Literature%2C_Hanoi%2C_Vietnam%2C_20240123_0929_3068.jpg/960px-Main_gate_of_the_Temple_of_Literature%2C_Hanoi%2C_Vietnam%2C_20240123_0929_3068.jpg", "by": "Jakub Hałun", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:Main_gate_of_the_Temple_of_Literature,_Hanoi,_Vietnam,_20240123_0929_3068.jpg"}, {"a": 3, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Hanoi_Vietnam_Thang-Long-Water-Puppet-Theatre-01.jpg/1920px-Hanoi_Vietnam_Thang-Long-Water-Puppet-Theatre-01.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Hanoi_Vietnam_Thang-Long-Water-Puppet-Theatre-01.jpg/960px-Hanoi_Vietnam_Thang-Long-Water-Puppet-Theatre-01.jpg", "by": "CEphoto, Uwe Aranas", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Hanoi_Vietnam_Thang-Long-Water-Puppet-Theatre-01.jpg"}, {"a": 4, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/T%E1%BA%A1_Hi%E1%BB%87n_Street%2C_Hanoi%2C_Vietnam_15.jpg/1920px-T%E1%BA%A1_Hi%E1%BB%87n_Street%2C_Hanoi%2C_Vietnam_15.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/T%E1%BA%A1_Hi%E1%BB%87n_Street%2C_Hanoi%2C_Vietnam_15.jpg/960px-T%E1%BA%A1_Hi%E1%BB%87n_Street%2C_Hanoi%2C_Vietnam_15.jpg", "by": "Ltn12345", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:T%E1%BA%A1_Hi%E1%BB%87n_Street%2C_Hanoi%2C_Vietnam_15.jpg"}, {"a": 5, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Hanoi_Vietnam_Mausoleum-of-Ho-Chi-Minh-03.jpg/1920px-Hanoi_Vietnam_Mausoleum-of-Ho-Chi-Minh-03.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Hanoi_Vietnam_Mausoleum-of-Ho-Chi-Minh-03.jpg/960px-Hanoi_Vietnam_Mausoleum-of-Ho-Chi-Minh-03.jpg", "by": "CEphoto, Uwe Aranas", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Hanoi_Vietnam_Mausoleum-of-Ho-Chi-Minh-03.jpg"}, {"a": 6, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Tran_Quoc_Pagoda%2C_Hanoi%2C_Vietnam%2C_20240204_1409_5812.jpg/1920px-Tran_Quoc_Pagoda%2C_Hanoi%2C_Vietnam%2C_20240204_1409_5812.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Tran_Quoc_Pagoda%2C_Hanoi%2C_Vietnam%2C_20240204_1409_5812.jpg/960px-Tran_Quoc_Pagoda%2C_Hanoi%2C_Vietnam%2C_20240204_1409_5812.jpg", "by": "Jakub Hałun", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:Tran_Quoc_Pagoda%2C_Hanoi%2C_Vietnam%2C_20240204_1409_5812.jpg"}, {"a": 7, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Long_Bien_Bridge_3796092037_9c2b2a236a.jpg/1920px-Long_Bien_Bridge_3796092037_9c2b2a236a.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Long_Bien_Bridge_3796092037_9c2b2a236a.jpg/960px-Long_Bien_Bridge_3796092037_9c2b2a236a.jpg", "by": "Tuabiht Rellahcs", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Long_Bien_Bridge_3796092037_9c2b2a236a.jpg"}], "halong": [{"a": 1, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Lan_Ha_bay_panorama_ter.jpg/1920px-Lan_Ha_bay_panorama_ter.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Lan_Ha_bay_panorama_ter.jpg/960px-Lan_Ha_bay_panorama_ter.jpg", "by": "Velvet", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Lan_Ha_bay_panorama_ter.jpg"}, {"a": 2, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Sung_Sot_Cave%2C_Ha_Long_Bay%2C_Vietnam%2C_20240128_1607_3880.jpg/1920px-Sung_Sot_Cave%2C_Ha_Long_Bay%2C_Vietnam%2C_20240128_1607_3880.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Sung_Sot_Cave%2C_Ha_Long_Bay%2C_Vietnam%2C_20240128_1607_3880.jpg/960px-Sung_Sot_Cave%2C_Ha_Long_Bay%2C_Vietnam%2C_20240128_1607_3880.jpg", "by": "Jakub Hałun", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:Sung_Sot_Cave,_Ha_Long_Bay,_Vietnam,_20240128_1607_3880.jpg"}, {"a": 2, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/H%E1%BA%A1_Long_Bay%2C_Ti_T%E1%BB%91p_Island%2C_2020-01_CN-01.jpg/1920px-H%E1%BA%A1_Long_Bay%2C_Ti_T%E1%BB%91p_Island%2C_2020-01_CN-01.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/H%E1%BA%A1_Long_Bay%2C_Ti_T%E1%BB%91p_Island%2C_2020-01_CN-01.jpg/960px-H%E1%BA%A1_Long_Bay%2C_Ti_T%E1%BB%91p_Island%2C_2020-01_CN-01.jpg", "by": "Steffen Schmitz", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:H%E1%BA%A1_Long_Bay,_Ti_T%E1%BB%91p_Island,_2020-01_CN-01.jpg"}, {"a": 3, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Kayaking_in_Ha_Long_Bay_2.jpg/1920px-Kayaking_in_Ha_Long_Bay_2.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Kayaking_in_Ha_Long_Bay_2.jpg/960px-Kayaking_in_Ha_Long_Bay_2.jpg", "by": "Christophe95", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Kayaking_in_Ha_Long_Bay_2.jpg"}, {"a": 0, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Asia_Cruise_Junk_in_Halong_bay.JPG/1920px-Asia_Cruise_Junk_in_Halong_bay.JPG", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Asia_Cruise_Junk_in_Halong_bay.JPG/960px-Asia_Cruise_Junk_in_Halong_bay.JPG", "by": "Arianos", "lic": "Public domain", "src": "https://commons.wikimedia.org/wiki/File:Asia_Cruise_Junk_in_Halong_bay.JPG"}, {"a": 4, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/H%E1%BA%A1_Long_Bay%2C_Ti_T%E1%BB%91p_Island%2C_2020-01_CN-01.jpg/1920px-H%E1%BA%A1_Long_Bay%2C_Ti_T%E1%BB%91p_Island%2C_2020-01_CN-01.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/H%E1%BA%A1_Long_Bay%2C_Ti_T%E1%BB%91p_Island%2C_2020-01_CN-01.jpg/960px-H%E1%BA%A1_Long_Bay%2C_Ti_T%E1%BB%91p_Island%2C_2020-01_CN-01.jpg", "by": "Steffen Schmitz", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:H%E1%BA%A1_Long_Bay%2C_Ti_T%E1%BB%91p_Island%2C_2020-01_CN-01.jpg"}, {"a": 5, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Ao_Ech%2C_Cat_Ba_National_Park%2C_Vietnam%2C_20240131_1027_4568.jpg/1920px-Ao_Ech%2C_Cat_Ba_National_Park%2C_Vietnam%2C_20240131_1027_4568.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Ao_Ech%2C_Cat_Ba_National_Park%2C_Vietnam%2C_20240131_1027_4568.jpg/960px-Ao_Ech%2C_Cat_Ba_National_Park%2C_Vietnam%2C_20240131_1027_4568.jpg", "by": "Jakub Hałun", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:Ao_Ech%2C_Cat_Ba_National_Park%2C_Vietnam%2C_20240131_1027_4568.jpg"}], "ninhbinh": [{"a": 0, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Trang_An_Landscape_Complex%2C_Ninh_Binh_Province%2C_Vietnam%2C_20240202_1456_5313.jpg/1920px-Trang_An_Landscape_Complex%2C_Ninh_Binh_Province%2C_Vietnam%2C_20240202_1456_5313.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Trang_An_Landscape_Complex%2C_Ninh_Binh_Province%2C_Vietnam%2C_20240202_1456_5313.jpg/960px-Trang_An_Landscape_Complex%2C_Ninh_Binh_Province%2C_Vietnam%2C_20240202_1456_5313.jpg", "by": "Jakub Hałun", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:Trang_An_Landscape_Complex,_Ninh_Binh_Province,_Vietnam,_20240202_1456_5313.jpg"}, {"a": 1, "u": "https://upload.wikimedia.org/wikipedia/commons/1/1a/TamCoc.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/1/1a/TamCoc.jpg", "by": "Doron", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:TamCoc.jpg"}, {"a": 2, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/View_from_Hang_Mua.jpg/1920px-View_from_Hang_Mua.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/View_from_Hang_Mua.jpg/960px-View_from_Hang_Mua.jpg", "by": "Shyamal", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:View_from_Hang_Mua.jpg"}, {"a": 3, "u": "https://upload.wikimedia.org/wikipedia/commons/1/1a/TamCoc.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/TamCoc.jpg/960px-TamCoc.jpg", "by": "Doron", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:TamCoc.jpg"}, {"a": 4, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Bai_Dinh_Pagoda_%2836519413585%29.jpg/1920px-Bai_Dinh_Pagoda_%2836519413585%29.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Bai_Dinh_Pagoda_%2836519413585%29.jpg/960px-Bai_Dinh_Pagoda_%2836519413585%29.jpg", "by": "Felix Nagel", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Bai_Dinh_Pagoda_%2836519413585%29.jpg"}, {"a": 5, "u": "https://upload.wikimedia.org/wikipedia/commons/b/be/Temple_comm%C3%A9moratif_au_roi_Dinh_Tien_Hoang_%28Hoa_Lu%29.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Temple_comm%C3%A9moratif_au_roi_Dinh_Tien_Hoang_%28Hoa_Lu%29.jpg/960px-Temple_comm%C3%A9moratif_au_roi_Dinh_Tien_Hoang_%28Hoa_Lu%29.jpg", "by": "Jean-Pierre Dalbéra", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Temple_comm%C3%A9moratif_au_roi_Dinh_Tien_Hoang_%28Hoa_Lu%29.jpg"}, {"a": 6, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Van_Long_Swamp_%2824135913297%29.jpg/1920px-Van_Long_Swamp_%2824135913297%29.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Van_Long_Swamp_%2824135913297%29.jpg/960px-Van_Long_Swamp_%2824135913297%29.jpg", "by": "Hòa Nguyễn", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Van_Long_Swamp_%2824135913297%29.jpg"}], "sapa": [{"a": 0, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Road_and_paddy_fields_in_Sa_Pa%2C_Vietnam%2C_20240126_1202_3586.jpg/1920px-Road_and_paddy_fields_in_Sa_Pa%2C_Vietnam%2C_20240126_1202_3586.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Road_and_paddy_fields_in_Sa_Pa%2C_Vietnam%2C_20240126_1202_3586.jpg/960px-Road_and_paddy_fields_in_Sa_Pa%2C_Vietnam%2C_20240126_1202_3586.jpg", "by": "Jakub Hałun", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:Road_and_paddy_fields_in_Sa_Pa,_Vietnam,_20240126_1202_3586.jpg"}, {"a": 3, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/M%C6%B0%E1%BB%9Dng_Hoa_Valley_06.jpg/1920px-M%C6%B0%E1%BB%9Dng_Hoa_Valley_06.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/M%C6%B0%E1%BB%9Dng_Hoa_Valley_06.jpg/960px-M%C6%B0%E1%BB%9Dng_Hoa_Valley_06.jpg", "by": "Christophe95", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:M%C6%B0%E1%BB%9Dng_Hoa_Valley_06.jpg"}, {"a": 1, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Fansipan_Summit_Mark.jpg/1920px-Fansipan_Summit_Mark.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Fansipan_Summit_Mark.jpg/960px-Fansipan_Summit_Mark.jpg", "by": "MinhVN123", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Fansipan_Summit_Mark.jpg"}, {"a": 2, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Bac_Ha_market_day%2C_Vietnam.jpg/1920px-Bac_Ha_market_day%2C_Vietnam.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Bac_Ha_market_day%2C_Vietnam.jpg/960px-Bac_Ha_market_day%2C_Vietnam.jpg", "by": "Peter Olshevsky", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Bac_Ha_market_day%2C_Vietnam.jpg"}, {"a": 4, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Water_wheels_in_Cat_Cat_village%2C_Sa_Pa%2C_Vietnam%2C_20240126_1220_3606.jpg/1920px-Water_wheels_in_Cat_Cat_village%2C_Sa_Pa%2C_Vietnam%2C_20240126_1220_3606.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Water_wheels_in_Cat_Cat_village%2C_Sa_Pa%2C_Vietnam%2C_20240126_1220_3606.jpg/960px-Water_wheels_in_Cat_Cat_village%2C_Sa_Pa%2C_Vietnam%2C_20240126_1220_3606.jpg", "by": "Jakub Hałun", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:Water_wheels_in_Cat_Cat_village%2C_Sa_Pa%2C_Vietnam%2C_20240126_1220_3606.jpg"}, {"a": 5, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Sunset_on_O_Quy_Ho_pass.jpg/1920px-Sunset_on_O_Quy_Ho_pass.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Sunset_on_O_Quy_Ho_pass.jpg/960px-Sunset_on_O_Quy_Ho_pass.jpg", "by": "Dansapa", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Sunset_on_O_Quy_Ho_pass.jpg"}], "hagiang": [{"a": 1, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/M%C3%A3_P%C3%AD_L%C3%A8ng_Pass%2C_Vietnam.jpg/1920px-M%C3%A3_P%C3%AD_L%C3%A8ng_Pass%2C_Vietnam.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/M%C3%A3_P%C3%AD_L%C3%A8ng_Pass%2C_Vietnam.jpg/960px-M%C3%A3_P%C3%AD_L%C3%A8ng_Pass%2C_Vietnam.jpg", "by": "Hoach Le Dinh", "lic": "CC0", "src": "https://commons.wikimedia.org/wiki/File:M%C3%A3_P%C3%AD_L%C3%A8ng_Pass,_Vietnam.jpg"}, {"a": 3, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Karst%40SinhLung_DongVan_HaGiang.jpg/1920px-Karst%40SinhLung_DongVan_HaGiang.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Karst%40SinhLung_DongVan_HaGiang.jpg/960px-Karst%40SinhLung_DongVan_HaGiang.jpg", "by": "BacLuong", "lic": "Public domain", "src": "https://commons.wikimedia.org/wiki/File:Karst@SinhLung_DongVan_HaGiang.jpg"}, {"a": 0, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Mountain_road_at_M%C3%A3_P%C3%AD_L%C3%A8ng_Pass%2C_H%C3%A0_Giang_Province%2C_Vietnam.jpg/1920px-Mountain_road_at_M%C3%A3_P%C3%AD_L%C3%A8ng_Pass%2C_H%C3%A0_Giang_Province%2C_Vietnam.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Mountain_road_at_M%C3%A3_P%C3%AD_L%C3%A8ng_Pass%2C_H%C3%A0_Giang_Province%2C_Vietnam.jpg/960px-Mountain_road_at_M%C3%A3_P%C3%AD_L%C3%A8ng_Pass%2C_H%C3%A0_Giang_Province%2C_Vietnam.jpg", "by": "Khánh Hmoong", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Mountain_road_at_M%C3%A3_P%C3%AD_L%C3%A8ng_Pass%2C_H%C3%A0_Giang_Province%2C_Vietnam.jpg"}, {"a": 4, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Lung_Cu_flag_tower_of_Ha_Giang_in_2014_04.jpg/1920px-Lung_Cu_flag_tower_of_Ha_Giang_in_2014_04.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Lung_Cu_flag_tower_of_Ha_Giang_in_2014_04.jpg/960px-Lung_Cu_flag_tower_of_Ha_Giang_in_2014_04.jpg", "by": "Vuong Tri Binh", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Lung_Cu_flag_tower_of_Ha_Giang_in_2014_04.jpg"}, {"a": 6, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/S%C3%B4ng_Nho_Qu%E1%BA%BF_2022_-_NKS.jpg/1920px-S%C3%B4ng_Nho_Qu%E1%BA%BF_2022_-_NKS.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/S%C3%B4ng_Nho_Qu%E1%BA%BF_2022_-_NKS.jpg/960px-S%C3%B4ng_Nho_Qu%E1%BA%BF_2022_-_NKS.jpg", "by": "NKSTTSSHNVN", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:S%C3%B4ng_Nho_Qu%E1%BA%BF_2022_-_NKS.jpg"}], "caobang": [{"a": 0, "u": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Ban_Gioc_-_Detian_Falls2.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Ban_Gioc_-_Detian_Falls2.jpg", "by": "jankgo", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Ban_Gioc_-_Detian_Falls2.jpg"}, {"a": 1, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/%C4%90%E1%BB%99ng_Ng%C6%B0%E1%BB%9Dm_Ngao.jpg/1920px-%C4%90%E1%BB%99ng_Ng%C6%B0%E1%BB%9Dm_Ngao.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/%C4%90%E1%BB%99ng_Ng%C6%B0%E1%BB%9Dm_Ngao.jpg/960px-%C4%90%E1%BB%99ng_Ng%C6%B0%E1%BB%9Dm_Ngao.jpg", "by": "Bùi Thụy Đào Nguyên", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:%C4%90%E1%BB%99ng_Ng%C6%B0%E1%BB%9Dm_Ngao.jpg"}, {"a": 2, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/P%C3%A1c_B%C3%B3.jpg/1920px-P%C3%A1c_B%C3%B3.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/P%C3%A1c_B%C3%B3.jpg/960px-P%C3%A1c_B%C3%B3.jpg", "by": "Tycho", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:P%C3%A1c_B%C3%B3.jpg"}], "phongnha": [{"a": 0, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Cueva_Para%C3%ADso%2C_Parque_Nacional_Phong_Nha_-_Ke_Bang%2C_Vietnam_%2841309962172%29.jpg/1920px-Cueva_Para%C3%ADso%2C_Parque_Nacional_Phong_Nha_-_Ke_Bang%2C_Vietnam_%2841309962172%29.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Cueva_Para%C3%ADso%2C_Parque_Nacional_Phong_Nha_-_Ke_Bang%2C_Vietnam_%2841309962172%29.jpg/960px-Cueva_Para%C3%ADso%2C_Parque_Nacional_Phong_Nha_-_Ke_Bang%2C_Vietnam_%2841309962172%29.jpg", "by": "Edgardo W. Olivera", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Cueva_Para%C3%ADso,_Parque_Nacional_Phong_Nha_-_Ke_Bang,_Vietnam_(41309962172).jpg"}, {"a": 1, "u": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Phong_Nha_cave_entrance.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Phong_Nha_cave_entrance.jpg", "by": "Tycho", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Phong_Nha_cave_entrance.jpg"}, {"a": 3, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Son_Doong_Cave_DB_%281%29.jpg/1920px-Son_Doong_Cave_DB_%281%29.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Son_Doong_Cave_DB_%281%29.jpg/960px-Son_Doong_Cave_DB_%281%29.jpg", "by": "Dave Bunnell", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Son_Doong_Cave_DB_(1).jpg"}, {"a": 5, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Hang_%C3%89n_Cave_-_201505_-_JB.jpg/1920px-Hang_%C3%89n_Cave_-_201505_-_JB.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Hang_%C3%89n_Cave_-_201505_-_JB.jpg/960px-Hang_%C3%89n_Cave_-_201505_-_JB.jpg", "by": "Jérémie B.", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Hang_%C3%89n_Cave_-_201505_-_JB.jpg"}], "hue": [{"a": 0, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Hu%E1%BA%BF_%282024%29_-_Meridian_Gate_-_Ng%E1%BB%8D_M%C3%B4n_%28Ho%C3%A0ng_th%C3%A0nh_Hu%E1%BA%BF%29_-_img_07.jpg/1920px-Hu%E1%BA%BF_%282024%29_-_Meridian_Gate_-_Ng%E1%BB%8D_M%C3%B4n_%28Ho%C3%A0ng_th%C3%A0nh_Hu%E1%BA%BF%29_-_img_07.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Hu%E1%BA%BF_%282024%29_-_Meridian_Gate_-_Ng%E1%BB%8D_M%C3%B4n_%28Ho%C3%A0ng_th%C3%A0nh_Hu%E1%BA%BF%29_-_img_07.jpg/960px-Hu%E1%BA%BF_%282024%29_-_Meridian_Gate_-_Ng%E1%BB%8D_M%C3%B4n_%28Ho%C3%A0ng_th%C3%A0nh_Hu%E1%BA%BF%29_-_img_07.jpg", "by": "Chainwit.", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:Hu%E1%BA%BF_(2024)_-_Meridian_Gate_-_Ng%E1%BB%8D_M%C3%B4n_(Ho%C3%A0ng_th%C3%A0nh_Hu%E1%BA%BF)_-_img_07.jpg"}, {"a": 1, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Hu%E1%BA%BF_%282024%29_-_Mausoleum_of_Emperor_Kh%E1%BA%A3i_%C4%90%E1%BB%8Bnh_-_exterior_-_img_01.jpg/1920px-Hu%E1%BA%BF_%282024%29_-_Mausoleum_of_Emperor_Kh%E1%BA%A3i_%C4%90%E1%BB%8Bnh_-_exterior_-_img_01.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Hu%E1%BA%BF_%282024%29_-_Mausoleum_of_Emperor_Kh%E1%BA%A3i_%C4%90%E1%BB%8Bnh_-_exterior_-_img_01.jpg/960px-Hu%E1%BA%BF_%282024%29_-_Mausoleum_of_Emperor_Kh%E1%BA%A3i_%C4%90%E1%BB%8Bnh_-_exterior_-_img_01.jpg", "by": "Chainwit.", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:Hu%E1%BA%BF_(2024)_-_Mausoleum_of_Emperor_Kh%E1%BA%A3i_%C4%90%E1%BB%8Bnh_-_exterior_-_img_01.jpg"}, {"a": 1, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Hue_Vietnam_Tomb-of-Emperor-Tu-Duc-05.jpg/1920px-Hue_Vietnam_Tomb-of-Emperor-Tu-Duc-05.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Hue_Vietnam_Tomb-of-Emperor-Tu-Duc-05.jpg/960px-Hue_Vietnam_Tomb-of-Emperor-Tu-Duc-05.jpg", "by": "CEphoto, Uwe Aranas", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Hue_Vietnam_Tomb-of-Emperor-Tu-Duc-05.jpg"}, {"a": 2, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Hue_Vietnam_Thien-Mu-Temple-and-Pagoda-01.jpg/1920px-Hue_Vietnam_Thien-Mu-Temple-and-Pagoda-01.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Hue_Vietnam_Thien-Mu-Temple-and-Pagoda-01.jpg/960px-Hue_Vietnam_Thien-Mu-Temple-and-Pagoda-01.jpg", "by": "CEphoto, Uwe Aranas", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Hue_Vietnam_Thien-Mu-Temple-and-Pagoda-01.jpg"}, {"a": 3, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/L%C4%83ng_C%C3%B4%2C_H%E1%BA%A3i_V%C3%A2n_Pass%2C_2020-01_CN-01.jpg/1920px-L%C4%83ng_C%C3%B4%2C_H%E1%BA%A3i_V%C3%A2n_Pass%2C_2020-01_CN-01.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/L%C4%83ng_C%C3%B4%2C_H%E1%BA%A3i_V%C3%A2n_Pass%2C_2020-01_CN-01.jpg/960px-L%C4%83ng_C%C3%B4%2C_H%E1%BA%A3i_V%C3%A2n_Pass%2C_2020-01_CN-01.jpg", "by": "Steffen Schmitz", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:L%C4%83ng_C%C3%B4,_H%E1%BA%A3i_V%C3%A2n_Pass,_2020-01_CN-01.jpg"}, {"a": 4, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Hue_Vietnam_Tomb-of-Emperor-Tu-Duc-05.jpg/1920px-Hue_Vietnam_Tomb-of-Emperor-Tu-Duc-05.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Hue_Vietnam_Tomb-of-Emperor-Tu-Duc-05.jpg/960px-Hue_Vietnam_Tomb-of-Emperor-Tu-Duc-05.jpg", "by": "CEphoto, Uwe Aranas", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Hue_Vietnam_Tomb-of-Emperor-Tu-Duc-05.jpg"}, {"a": 5, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Dong_Ba_Market_%28Hue%29_-_Ch%E1%BB%A3_%C4%90%C3%B4ng_Ba_Hu%E1%BA%BF_%28July_2024%29_-_img_02.jpg/1920px-Dong_Ba_Market_%28Hue%29_-_Ch%E1%BB%A3_%C4%90%C3%B4ng_Ba_Hu%E1%BA%BF_%28July_2024%29_-_img_02.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Dong_Ba_Market_%28Hue%29_-_Ch%E1%BB%A3_%C4%90%C3%B4ng_Ba_Hu%E1%BA%BF_%28July_2024%29_-_img_02.jpg/960px-Dong_Ba_Market_%28Hue%29_-_Ch%E1%BB%A3_%C4%90%C3%B4ng_Ba_Hu%E1%BA%BF_%28July_2024%29_-_img_02.jpg", "by": "Chainwit.", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:Dong_Ba_Market_%28Hue%29_-_Ch%E1%BB%A3_%C4%90%C3%B4ng_Ba_Hu%E1%BA%BF_%28July_2024%29_-_img_02.jpg"}, {"a": 6, "u": "https://upload.wikimedia.org/wikipedia/commons/2/25/C%E1%BA%A7u_ng%C3%B3i_Thanh_To%C3%A0n1.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/C%E1%BA%A7u_ng%C3%B3i_Thanh_To%C3%A0n1.jpg/960px-C%E1%BA%A7u_ng%C3%B3i_Thanh_To%C3%A0n1.jpg", "by": "Lưu Ly", "lic": "Public domain", "src": "https://commons.wikimedia.org/wiki/File:C%E1%BA%A7u_ng%C3%B3i_Thanh_To%C3%A0n1.jpg"}], "danang": [{"a": 1, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Golden_Bridge_at_Ba_Na_Hills_20250718.jpg/1920px-Golden_Bridge_at_Ba_Na_Hills_20250718.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Golden_Bridge_at_Ba_Na_Hills_20250718.jpg/960px-Golden_Bridge_at_Ba_Na_Hills_20250718.jpg", "by": "DvTor8303", "lic": "CC0", "src": "https://commons.wikimedia.org/wiki/File:Golden_Bridge_at_Ba_Na_Hills_20250718.jpg"}, {"a": 2, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Da_Nang_Marble_Mountains_2020_IMG_4008.jpg/1920px-Da_Nang_Marble_Mountains_2020_IMG_4008.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Da_Nang_Marble_Mountains_2020_IMG_4008.jpg/960px-Da_Nang_Marble_Mountains_2020_IMG_4008.jpg", "by": "Kuroczynski", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Da_Nang_Marble_Mountains_2020_IMG_4008.jpg"}, {"a": 3, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Dragon_Bridge%2C_Da_Nang%2C_2026_04_30_Reunification_Day_anniversary.jpg/1920px-Dragon_Bridge%2C_Da_Nang%2C_2026_04_30_Reunification_Day_anniversary.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Dragon_Bridge%2C_Da_Nang%2C_2026_04_30_Reunification_Day_anniversary.jpg/960px-Dragon_Bridge%2C_Da_Nang%2C_2026_04_30_Reunification_Day_anniversary.jpg", "by": "Shenzybaby", "lic": "CC0", "src": "https://commons.wikimedia.org/wiki/File:Dragon_Bridge,_Da_Nang,_2026_04_30_Reunification_Day_anniversary.jpg"}, {"a": 4, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Son-Tra-Peninsula_Da-Nang_Vietnam_Linh-Ung-Pagoda-03.jpg/1920px-Son-Tra-Peninsula_Da-Nang_Vietnam_Linh-Ung-Pagoda-03.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Son-Tra-Peninsula_Da-Nang_Vietnam_Linh-Ung-Pagoda-03.jpg/960px-Son-Tra-Peninsula_Da-Nang_Vietnam_Linh-Ung-Pagoda-03.jpg", "by": "CEphoto, Uwe Aranas", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Son-Tra-Peninsula_Da-Nang_Vietnam_Linh-Ung-Pagoda-03.jpg"}, {"a": 5, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/0040323_Nandi%2C_Cham_Hindu_artwork%2C_Museum_of_Cham_Sculpture%2C_Da_Nang_Vietnam.jpg/1920px-0040323_Nandi%2C_Cham_Hindu_artwork%2C_Museum_of_Cham_Sculpture%2C_Da_Nang_Vietnam.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/0040323_Nandi%2C_Cham_Hindu_artwork%2C_Museum_of_Cham_Sculpture%2C_Da_Nang_Vietnam.jpg/960px-0040323_Nandi%2C_Cham_Hindu_artwork%2C_Museum_of_Cham_Sculpture%2C_Da_Nang_Vietnam.jpg", "by": "Ms Sarah Welch", "lic": "CC0", "src": "https://commons.wikimedia.org/wiki/File:0040323_Nandi%2C_Cham_Hindu_artwork%2C_Museum_of_Cham_Sculpture%2C_Da_Nang_Vietnam.jpg"}, {"a": 6, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Han_Market_Da_Nang.JPG/1920px-Han_Market_Da_Nang.JPG", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Han_Market_Da_Nang.JPG/960px-Han_Market_Da_Nang.JPG", "by": "Dragfyre", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Han_Market_Da_Nang.JPG"}], "hoian": [{"a": 0, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/H%E1%BB%99i_An%2C_Ch%C3%B9a_C%E1%BA%A7u%2C_2020-01_CN-02.jpg/1920px-H%E1%BB%99i_An%2C_Ch%C3%B9a_C%E1%BA%A7u%2C_2020-01_CN-02.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/H%E1%BB%99i_An%2C_Ch%C3%B9a_C%E1%BA%A7u%2C_2020-01_CN-02.jpg/960px-H%E1%BB%99i_An%2C_Ch%C3%B9a_C%E1%BA%A7u%2C_2020-01_CN-02.jpg", "by": "Steffen Schmitz", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:H%E1%BB%99i_An,_Ch%C3%B9a_C%E1%BA%A7u,_2020-01_CN-02.jpg"}, {"a": 3, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/2024_-_M%E1%BB%B9_S%C6%A1n_Sanctuary_Temple_E7_-_img_01.jpg/1920px-2024_-_M%E1%BB%B9_S%C6%A1n_Sanctuary_Temple_E7_-_img_01.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/2024_-_M%E1%BB%B9_S%C6%A1n_Sanctuary_Temple_E7_-_img_01.jpg/960px-2024_-_M%E1%BB%B9_S%C6%A1n_Sanctuary_Temple_E7_-_img_01.jpg", "by": "Chainwit.", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:2024_-_M%E1%BB%B9_S%C6%A1n_Sanctuary_Temple_E7_-_img_01.jpg"}, {"a": 1, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Ants_Silk_Tailoring_shop_of_Hoi_An_in_2015.jpg/1920px-Ants_Silk_Tailoring_shop_of_Hoi_An_in_2015.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Ants_Silk_Tailoring_shop_of_Hoi_An_in_2015.jpg/960px-Ants_Silk_Tailoring_shop_of_Hoi_An_in_2015.jpg", "by": "Vuong Tri Binh", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Ants_Silk_Tailoring_shop_of_Hoi_An_in_2015.jpg"}, {"a": 2, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Tra_Que_Village%2C_Hoi_An_%2846404326471%29.jpg/1920px-Tra_Que_Village%2C_Hoi_An_%2846404326471%29.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Tra_Que_Village%2C_Hoi_An_%2846404326471%29.jpg/960px-Tra_Que_Village%2C_Hoi_An_%2846404326471%29.jpg", "by": "Isabell Schulz", "lic": "CC BY-SA 2.0", "src": "https://commons.wikimedia.org/wiki/File:Tra_Que_Village%2C_Hoi_An_%2846404326471%29.jpg"}, {"a": 4, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Hoi_An_cooking_classes_and_restaurants_in_2015.jpg/1920px-Hoi_An_cooking_classes_and_restaurants_in_2015.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Hoi_An_cooking_classes_and_restaurants_in_2015.jpg/960px-Hoi_An_cooking_classes_and_restaurants_in_2015.jpg", "by": "Vuong Tri Binh", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Hoi_An_cooking_classes_and_restaurants_in_2015.jpg"}, {"a": 7, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Cu_Lao_Cham_Marine_Park%2C_Vietnam.jpg/1920px-Cu_Lao_Cham_Marine_Park%2C_Vietnam.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Cu_Lao_Cham_Marine_Park%2C_Vietnam.jpg/960px-Cu_Lao_Cham_Marine_Park%2C_Vietnam.jpg", "by": "Kok Leng Yeo", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Cu_Lao_Cham_Marine_Park%2C_Vietnam.jpg"}], "quynhon": [{"a": 0, "u": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Ky-Co-Beach%2C-Quy-Nhon%2C-Vietnam-1300px.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Ky-Co-Beach%2C-Quy-Nhon%2C-Vietnam-1300px.jpg", "by": "Lê Hồ Bắc", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Ky-Co-Beach,-Quy-Nhon,-Vietnam-1300px.jpg"}, {"a": 1, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Eo_Gi%C3%B3_-_Nh%C6%A1n_L%C3%BD.jpg/1920px-Eo_Gi%C3%B3_-_Nh%C6%A1n_L%C3%BD.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Eo_Gi%C3%B3_-_Nh%C6%A1n_L%C3%BD.jpg/960px-Eo_Gi%C3%B3_-_Nh%C6%A1n_L%C3%BD.jpg", "by": "Hưng Hồ Bá", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Eo_Gi%C3%B3_-_Nh%C6%A1n_L%C3%BD.jpg"}, {"a": 3, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Nhon_Ly%2C_Quy_Nhon%2C_Vietnam_%2853001404016%29.jpg/1920px-Nhon_Ly%2C_Quy_Nhon%2C_Vietnam_%2853001404016%29.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Nhon_Ly%2C_Quy_Nhon%2C_Vietnam_%2853001404016%29.jpg/960px-Nhon_Ly%2C_Quy_Nhon%2C_Vietnam_%2853001404016%29.jpg", "by": "Pulencio", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Nhon_Ly%2C_Quy_Nhon%2C_Vietnam_%2853001404016%29.jpg"}], "nhatrang": [{"a": 0, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Island_in_Nha_Trang_Bay.jpg/1920px-Island_in_Nha_Trang_Bay.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Island_in_Nha_Trang_Bay.jpg/960px-Island_in_Nha_Trang_Bay.jpg", "by": "Baoothersks", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Island_in_Nha_Trang_Bay.jpg"}, {"a": 2, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Po_Nagar_Cham_Towers_fa%C3%A7ade_%2814636082242%29.jpg/1920px-Po_Nagar_Cham_Towers_fa%C3%A7ade_%2814636082242%29.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Po_Nagar_Cham_Towers_fa%C3%A7ade_%2814636082242%29.jpg/960px-Po_Nagar_Cham_Towers_fa%C3%A7ade_%2814636082242%29.jpg", "by": "Erwin Verbruggen", "lic": "CC BY-SA 2.0", "src": "https://commons.wikimedia.org/wiki/File:Po_Nagar_Cham_Towers_fa%C3%A7ade_(14636082242).jpg"}, {"a": 0, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Hon_Mun_island_%28H%C3%B2n_Mun%29%2C_Cam_Ranh%2C_Nha_Trang%2C_Vi%E1%BB%87t_Nam_20140518_105634_%28taken_with_Samsung_Galaxy_Note_3%29.jpg/1920px-Hon_Mun_island_%28H%C3%B2n_Mun%29%2C_Cam_Ranh%2C_Nha_Trang%2C_Vi%E1%BB%87t_Nam_20140518_105634_%28taken_with_Samsung_Galaxy_Note_3%29.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Hon_Mun_island_%28H%C3%B2n_Mun%29%2C_Cam_Ranh%2C_Nha_Trang%2C_Vi%E1%BB%87t_Nam_20140518_105634_%28taken_with_Samsung_Galaxy_Note_3%29.jpg/960px-Hon_Mun_island_%28H%C3%B2n_Mun%29%2C_Cam_Ranh%2C_Nha_Trang%2C_Vi%E1%BB%87t_Nam_20140518_105634_%28taken_with_Samsung_Galaxy_Note_3%29.jpg", "by": "Nguyen Hung Vu", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Hon_Mun_island_(H%C3%B2n_Mun),_Cam_Ranh,_Nha_Trang,_Vi%E1%BB%87t_Nam_20140518_105634_(taken_with_Samsung_Galaxy_Note_3).jpg"}, {"a": 4, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Long_Son_Pagoda_2.jpg/1920px-Long_Son_Pagoda_2.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Long_Son_Pagoda_2.jpg/960px-Long_Son_Pagoda_2.jpg", "by": "Christophe95", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Long_Son_Pagoda_2.jpg"}], "dalat": [{"a": 1, "u": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Datanla_Waterfall_1.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Datanla_Waterfall_1.jpg", "by": "Du Tran", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Datanla_Waterfall_1.jpg"}, {"a": 1, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Da_Lat_-_Xuan_Huong_Lake.jpg/1920px-Da_Lat_-_Xuan_Huong_Lake.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Da_Lat_-_Xuan_Huong_Lake.jpg/960px-Da_Lat_-_Xuan_Huong_Lake.jpg", "by": "P. Hughes", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:Da_Lat_-_Xuan_Huong_Lake.jpg"}, {"a": 3, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Hang_Nga_guesthouse_2.jpg/1920px-Hang_Nga_guesthouse_2.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Hang_Nga_guesthouse_2.jpg/960px-Hang_Nga_guesthouse_2.jpg", "by": "hector garcia", "lic": "CC BY-SA 2.0", "src": "https://commons.wikimedia.org/wiki/File:Hang_Nga_guesthouse_2.jpg"}, {"a": 0, "u": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Datanla_Waterfall_1.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Datanla_Waterfall_1.jpg/960px-Datanla_Waterfall_1.jpg", "by": "Du Tran", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Datanla_Waterfall_1.jpg"}, {"a": 4, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Langbiang_Mountain.JPG/1920px-Langbiang_Mountain.JPG", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Langbiang_Mountain.JPG/960px-Langbiang_Mountain.JPG", "by": "Tilamdong", "lic": "Public domain", "src": "https://commons.wikimedia.org/wiki/File:Langbiang_Mountain.JPG"}, {"a": 6, "u": "https://upload.wikimedia.org/wikipedia/commons/8/87/Da_Lat_night.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Da_Lat_night.jpg/960px-Da_Lat_night.jpg", "by": "The exiler", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Da_Lat_night.jpg"}], "muine": [{"a": 0, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Mui_Ne_-_White_sanddunes.JPG/1920px-Mui_Ne_-_White_sanddunes.JPG", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Mui_Ne_-_White_sanddunes.JPG/960px-Mui_Ne_-_White_sanddunes.JPG", "by": "Chris Blackhead", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Mui_Ne_-_White_sanddunes.JPG"}, {"a": 2, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Vietnam%2C_Fishing_boats_in_Mui_Ne_harbor.jpg/1920px-Vietnam%2C_Fishing_boats_in_Mui_Ne_harbor.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Vietnam%2C_Fishing_boats_in_Mui_Ne_harbor.jpg/960px-Vietnam%2C_Fishing_boats_in_Mui_Ne_harbor.jpg", "by": "Vyacheslav Argenberg", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:Vietnam,_Fishing_boats_in_Mui_Ne_harbor.jpg"}, {"a": 4, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Fairy_Stream_at_Mui_Ne_-_2003.jpg/1920px-Fairy_Stream_at_Mui_Ne_-_2003.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Fairy_Stream_at_Mui_Ne_-_2003.jpg/960px-Fairy_Stream_at_Mui_Ne_-_2003.jpg", "by": "Benoît Prieur", "lic": "CC0", "src": "https://commons.wikimedia.org/wiki/File:Fairy_Stream_at_Mui_Ne_-_2003.jpg"}], "hcmc": [{"a": 1, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/War_Remnants_Museum%2C_HCMC%2C_front.JPG/1920px-War_Remnants_Museum%2C_HCMC%2C_front.JPG", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/War_Remnants_Museum%2C_HCMC%2C_front.JPG/960px-War_Remnants_Museum%2C_HCMC%2C_front.JPG", "by": "Prenn", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:War_Remnants_Museum,_HCMC,_front.JPG"}, {"a": 3, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Clock_and_exterior_of_Saigon_Central_Post_Office.JPG/1920px-Clock_and_exterior_of_Saigon_Central_Post_Office.JPG", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Clock_and_exterior_of_Saigon_Central_Post_Office.JPG/960px-Clock_and_exterior_of_Saigon_Central_Post_Office.JPG", "by": "Prenn", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Clock_and_exterior_of_Saigon_Central_Post_Office.JPG"}, {"a": 0, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Cu_Chi_Tunnels_Vietnam_war.jpg/1920px-Cu_Chi_Tunnels_Vietnam_war.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Cu_Chi_Tunnels_Vietnam_war.jpg/960px-Cu_Chi_Tunnels_Vietnam_war.jpg", "by": "Andre Hospers", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Cu_Chi_Tunnels_Vietnam_war.jpg"}, {"a": 4, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/2023-12-10_Interiors_of_Independence_Palace%2C_Saigon_06.jpg/1920px-2023-12-10_Interiors_of_Independence_Palace%2C_Saigon_06.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/2023-12-10_Interiors_of_Independence_Palace%2C_Saigon_06.jpg/960px-2023-12-10_Interiors_of_Independence_Palace%2C_Saigon_06.jpg", "by": "源義信", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:2023-12-10_Interiors_of_Independence_Palace%2C_Saigon_06.jpg"}, {"a": 5, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Binh_Tay_Market%2C_Cholon%2C_Ho_Chi_Minh_City%2C_Vietnam_%2849057698702%29.jpg/1920px-Binh_Tay_Market%2C_Cholon%2C_Ho_Chi_Minh_City%2C_Vietnam_%2849057698702%29.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Binh_Tay_Market%2C_Cholon%2C_Ho_Chi_Minh_City%2C_Vietnam_%2849057698702%29.jpg/960px-Binh_Tay_Market%2C_Cholon%2C_Ho_Chi_Minh_City%2C_Vietnam_%2849057698702%29.jpg", "by": "Nick", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Binh_Tay_Market%2C_Cholon%2C_Ho_Chi_Minh_City%2C_Vietnam_%2849057698702%29.jpg"}, {"a": 6, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/B%C3%B9i_vi%E1%BB%87n_street-Ph%E1%BA%A1m_Ng%C5%A9_L%C3%A3o%2C_Qu%E1%BA%ADn_1%2C_TPHCM%2C_Vi%E1%BB%87t_Nam_-_panoramio.jpg/1920px-B%C3%B9i_vi%E1%BB%87n_street-Ph%E1%BA%A1m_Ng%C5%A9_L%C3%A3o%2C_Qu%E1%BA%ADn_1%2C_TPHCM%2C_Vi%E1%BB%87t_Nam_-_panoramio.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/B%C3%B9i_vi%E1%BB%87n_street-Ph%E1%BA%A1m_Ng%C5%A9_L%C3%A3o%2C_Qu%E1%BA%ADn_1%2C_TPHCM%2C_Vi%E1%BB%87t_Nam_-_panoramio.jpg/960px-B%C3%B9i_vi%E1%BB%87n_street-Ph%E1%BA%A1m_Ng%C5%A9_L%C3%A3o%2C_Qu%E1%BA%ADn_1%2C_TPHCM%2C_Vi%E1%BB%87t_Nam_-_panoramio.jpg", "by": "trungydang", "lic": "CC BY 3.0", "src": "https://commons.wikimedia.org/wiki/File:B%C3%B9i_vi%E1%BB%87n_street-Ph%E1%BA%A1m_Ng%C5%A9_L%C3%A3o%2C_Qu%E1%BA%ADn_1%2C_TPHCM%2C_Vi%E1%BB%87t_Nam_-_panoramio.jpg"}], "mekong": [{"a": 0, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Cai_Rang_Floating_Market_1.jpg/1920px-Cai_Rang_Floating_Market_1.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Cai_Rang_Floating_Market_1.jpg/960px-Cai_Rang_Floating_Market_1.jpg", "by": "Christophe95", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Cai_Rang_Floating_Market_1.jpg"}, {"a": 1, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Canal_in_Mekong_Delta_-_My_Tho_-_Vietnam_%2815912635245%29.jpg/1920px-Canal_in_Mekong_Delta_-_My_Tho_-_Vietnam_%2815912635245%29.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Canal_in_Mekong_Delta_-_My_Tho_-_Vietnam_%2815912635245%29.jpg/960px-Canal_in_Mekong_Delta_-_My_Tho_-_Vietnam_%2815912635245%29.jpg", "by": "Esin Üstün", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Canal_in_Mekong_Delta_-_My_Tho_-_Vietnam_(15912635245).jpg"}, {"a": 3, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Ben_Tre_Cocoa-coconut_candy_%281%29.jpg/1920px-Ben_Tre_Cocoa-coconut_candy_%281%29.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Ben_Tre_Cocoa-coconut_candy_%281%29.jpg/960px-Ben_Tre_Cocoa-coconut_candy_%281%29.jpg", "by": "Fumikas Sagisavas", "lic": "CC0", "src": "https://commons.wikimedia.org/wiki/File:Ben_Tre_Cocoa-coconut_candy_%281%29.jpg"}, {"a": 4, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Ninh_Kieu_Quay.jpg/1920px-Ninh_Kieu_Quay.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Ninh_Kieu_Quay.jpg/960px-Ninh_Kieu_Quay.jpg", "by": "Christophe95", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Ninh_Kieu_Quay.jpg"}, {"a": 5, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Tr%C3%A0_S%C6%B0_1.jpg/1920px-Tr%C3%A0_S%C6%B0_1.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Tr%C3%A0_S%C6%B0_1.jpg/960px-Tr%C3%A0_S%C6%B0_1.jpg", "by": "Bùi Thụy Đào Nguyên", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Tr%C3%A0_S%C6%B0_1.jpg"}], "phuquoc": [{"a": 0, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Bai-sao-phu-quoc-tuonglamphotos.jpg/1920px-Bai-sao-phu-quoc-tuonglamphotos.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Bai-sao-phu-quoc-tuonglamphotos.jpg/960px-Bai-sao-phu-quoc-tuonglamphotos.jpg", "by": "Trantuonglam", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Bai-sao-phu-quoc-tuonglamphotos.jpg"}, {"a": 1, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/H%C3%B2n_Th%C6%A1m_cable_car_above_the_An_Th%E1%BB%9Bi_township.jpg/1920px-H%C3%B2n_Th%C6%A1m_cable_car_above_the_An_Th%E1%BB%9Bi_township.jpg", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/H%C3%B2n_Th%C6%A1m_cable_car_above_the_An_Th%E1%BB%9Bi_township.jpg/960px-H%C3%B2n_Th%C6%A1m_cable_car_above_the_An_Th%E1%BB%9Bi_township.jpg", "by": "Klientos", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:H%C3%B2n_Th%C6%A1m_cable_car_above_the_An_Th%E1%BB%9Bi_township.jpg"}, {"a": 2, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/An_Thoi_fishing_harbour_Sunset_Town_Sun_World_Phu_Quoc_Vietnam.jpg/1920px-An_Thoi_fishing_harbour_Sunset_Town_Sun_World_Phu_Quoc_Vietnam.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/An_Thoi_fishing_harbour_Sunset_Town_Sun_World_Phu_Quoc_Vietnam.jpg/960px-An_Thoi_fishing_harbour_Sunset_Town_Sun_World_Phu_Quoc_Vietnam.jpg", "by": "Vivu Vietnam", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:An_Thoi_fishing_harbour_Sunset_Town_Sun_World_Phu_Quoc_Vietnam.jpg"}, {"a": 4, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Fish_for_sale_in_Phu_Quoc_night_market_Vietnam.jpg/1920px-Fish_for_sale_in_Phu_Quoc_night_market_Vietnam.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Fish_for_sale_in_Phu_Quoc_night_market_Vietnam.jpg/960px-Fish_for_sale_in_Phu_Quoc_night_market_Vietnam.jpg", "by": "FrogsLegs71", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Fish_for_sale_in_Phu_Quoc_night_market_Vietnam.jpg"}, {"a": 5, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Vinpearl_Safari_Ph%C3%BA_Qu%E1%BB%91c.jpg/1920px-Vinpearl_Safari_Ph%C3%BA_Qu%E1%BB%91c.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Vinpearl_Safari_Ph%C3%BA_Qu%E1%BB%91c.jpg/960px-Vinpearl_Safari_Ph%C3%BA_Qu%E1%BB%91c.jpg", "by": "Khoitran1957", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Vinpearl_Safari_Ph%C3%BA_Qu%E1%BB%91c.jpg"}, {"a": 6, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Starfishes_on_the_Starfish_Beach%2C_Phu_Quoc%2C_Vietnam.jpg/1920px-Starfishes_on_the_Starfish_Beach%2C_Phu_Quoc%2C_Vietnam.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Starfishes_on_the_Starfish_Beach%2C_Phu_Quoc%2C_Vietnam.jpg/960px-Starfishes_on_the_Starfish_Beach%2C_Phu_Quoc%2C_Vietnam.jpg", "by": "Alexey Komarov", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Starfishes_on_the_Starfish_Beach%2C_Phu_Quoc%2C_Vietnam.jpg"}], "condao": [{"a": 3, "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Nh%C3%A0_t%C3%B9_C%C3%B4n_%C4%90%E1%BA%A3o.JPG/1920px-Nh%C3%A0_t%C3%B9_C%C3%B4n_%C4%90%E1%BA%A3o.JPG", "s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Nh%C3%A0_t%C3%B9_C%C3%B4n_%C4%90%E1%BA%A3o.JPG/960px-Nh%C3%A0_t%C3%B9_C%C3%B4n_%C4%90%E1%BA%A3o.JPG", "by": "Tycho", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Nh%C3%A0_t%C3%B9_C%C3%B4n_%C4%90%E1%BA%A3o.JPG"}, {"a": 5, "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Ngh%C4%A9a_Trang_H%C3%A0ng_D%C6%B0%C6%A1ng_V%C3%B5_Th%E1%BB%8B_S%C3%A1u_C%C3%B4n_%C4%90%E1%BA%A3o_V%C5%A9ng_T%C3%A0u_%2802-09-2014%29_-_panoramio.jpg/1920px-Ngh%C4%A9a_Trang_H%C3%A0ng_D%C6%B0%C6%A1ng_V%C3%B5_Th%E1%BB%8B_S%C3%A1u_C%C3%B4n_%C4%90%E1%BA%A3o_V%C5%A9ng_T%C3%A0u_%2802-09-2014%29_-_panoramio.jpg", "s": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Ngh%C4%A9a_Trang_H%C3%A0ng_D%C6%B0%C6%A1ng_V%C3%B5_Th%E1%BB%8B_S%C3%A1u_C%C3%B4n_%C4%90%E1%BA%A3o_V%C5%A9ng_T%C3%A0u_%2802-09-2014%29_-_panoramio.jpg/960px-Ngh%C4%A9a_Trang_H%C3%A0ng_D%C6%B0%C6%A1ng_V%C3%B5_Th%E1%BB%8B_S%C3%A1u_C%C3%B4n_%C4%90%E1%BA%A3o_V%C5%A9ng_T%C3%A0u_%2802-09-2014%29_-_panoramio.jpg", "by": "Lam Tr Th", "lic": "CC BY-SA 3.0", "src": "https://commons.wikimedia.org/wiki/File:Ngh%C4%A9a_Trang_H%C3%A0ng_D%C6%B0%C6%A1ng_V%C3%B5_Th%E1%BB%8B_S%C3%A1u_C%C3%B4n_%C4%90%E1%BA%A3o_V%C5%A9ng_T%C3%A0u_%2802-09-2014%29_-_panoramio.jpg"}]};
// תמונות מקומיות נבחרות (מספר תמונה, אינדקס אטרקציה)
window.VP_LOCAL={"phongnha": [[1, null]], "danang": [[1, 0]], "nhatrang": [[1, 1]], "hcmc": [[1, 2]], "phuquoc": [[1, 3]], "quynhon": [[2, 0]], "muine": [[2, 3]], "condao": [[2, 0]]};

;
/* more.js */
// ויאטפדיה - הרחבה לכל אטרקציה (לפי הסדר של VP_ATTR): איך עושים את זה נכון
window.VP_MORE={
 hanoi:[
  'מתחילים מוקדם, לפני שהקטנועים ממלאים את הרחובות. רחוב הא מה, רחוב הכסף (האנג באק) וסמטאות השוק דונג שואן שווים הליכה איטית. בערב, בסופי שבוע, חלק מהרחובות הופכים למדרחוב.',
  'בבוקר המקומיים מתעמלים ורוקדים סביב האגם. נכנסים למקדש נגוק סון דרך הגשר האדום. בשישי עד ראשון בערב הרחובות סביב האגם סגורים לרכב, עם הופעות רחוב ומשחקים לילדים.',
  'מגיעים בפתיחה, בסביבות שמונה, לפני הקבוצות. בתקופת המבחנים סטודנטים באים להתפלל להצלחה, וזה מחזה מרגש. לבוש צנוע.',
  'יש כמה הצגות ביום. כדאי להזמין כרטיסים יום-יומיים מראש באתר התיאטרון. מושבים בשורות הראשונות שווים את התוספת. ההצגה בווייטנאמית, אבל אין צורך להבין.',
  'יושבים איפה שהמקומיים יושבים, על שרפרף נמוך. מקום עמוס הוא סימן טוב, ומקום שמתמחה במנה אחת עדיף על תפריט ארוך. סיור אוכל מודרך בערב הראשון חוסך הרבה ניחושים.',
  'המאוזוליאום פתוח בבקרים בלבד, בדרך כלל לא בימי שני ושישי, ונסגר לתחזוקה לכמה חודשים בשנה. נכנסים בשקט, בלי לצלם ובלבוש צנוע. התור זז מהר.',
  'הכי יפה בשקיעה. אפשר לשכור אופניים ולהקיף את האגם (כ-17 ק"מ), או לשבת בבית קפה על המים. ברחוב טו נגוק ואן סביב האגם נמצא גם בית חב"ד.',
  'עולים לגשר ממדרגות ליד שוק לונג ביין. הולכים בצד של המדרכה ולא בנתיב הקטנועים. בשקיעה הנוף לנהר ולעיר יפה במיוחד.'],
 halong:[
  'לילה אחד מספיק כדי לטעום, אבל ביום הראשון חלק מהזמן הולך על נסיעה מהאנוי. שני לילות מאפשרים להגיע לאזורים שקטים יותר. כל הפרטים במדריך השייטים למטה.',
  'החלק הדרומי של המפרץ, ליד האי קאט בא. פחות סירות מבמפרץ הא לונג הקלאסי, ומים טובים לקיאק ולשחייה. שייטים רבים יוצאים לשם.',
  'מערת סונג סוט היא הגדולה במפרץ, עם שביל מואר. היא עמוסה בשעות השיא. רוב השייטים כוללים מערה אחת.',
  'חותרים בקיאק או שטים בסירת במבוק לתוך לגונה סגורה בין צוקים. הכי יפה בשעות אחר הצהריים, עם אור רך.',
  'המדרגות תלולות וחמות בצהריים. שווה לעלות מוקדם או לקראת השקיעה, ואז לרדת לשחות בחוף.',
  'מהעיירה קאט בא נוסעים כ-20 דקות לכניסה. המסלול לתצפית נגו לאם קצר אבל תלול וחלקלק אחרי גשם. נעליים טובות חובה.'],
 ninhbinh:[
  'שייט של כשעתיים-שלוש בסירת משוטים דרך מערות וצוקים, עם עצירות במקדשים. יש שלושה מסלולים, וכולם יפים. מגיעים מוקדם בבוקר כדי להימנע מהתורים.',
  'שייט קצר יותר מטראנג אן, בין שדות אורז וצוקים. החותרות מנווטות ברגליים. נהוג לתת טיפ קטן בסוף.',
  'כ-500 מדרגות אל ראש צוק עם פסל דרקון ותצפית מטורפת על טאם קוק. הכי יפה בשקיעה, אבל גם הכי עמוס. בצהריים חם מאוד.',
  'הדרך הכי טובה להכיר את האזור. כבישים שטוחים ושקטים בין השדות. אפשר לשכור אופניים במלון, ולרוב גם בחינם.',
  'מתחם ענק: מסדרון של 500 פסלי ארהט ומגדל פגודה גבוה. רכב חשמלי מחבר בין החניה למקדשים. מתאים לשלב באותו יום עם טראנג אן.',
  'הבירה של וייטנאם במאה ה-10. מתחם קטן ושקט, טוב לשעה בדרך בין האטרקציות.',
  'שייט רגוע בביצה בין צוקים, עם הרבה ציפורים. פחות מתוייר, ומתאים במיוחד לבוקר מוקדם.'],
 sapa:[
  'הטרק הקלאסי יוצא מהעיירה ויורד לכפרים לאו צ\'אי וטה ואן. מדריכה מקומית עושה את כל ההבדל. אפשר להזמין דרך המלון, או אצל קואופרטיבים של נשות ההמונג. הלינה בבית משפחה היא חוויה בפני עצמה.',
  'מגיעים ברכבל מהעיירה (רכבת קטנה ורכבל), ומשם מדרגות ורכבת אחרונה עד לפסגה. בבוקר צלול יש יותר סיכוי לנוף. למעלה קר מאוד, גם כשבעיירה חם.',
  'השוק הגדול של בני הפלאוור המונג, ביום ראשון בבוקר. יוצאים מסאפה מוקדם או לנים בבאק הא. מוכרים שם בעלי חיים, בדים ואוכל.',
  'העמק שבין סאפה לכפרים. אפשר להתחיל בשביל ההליכה ולחזור במונית. בספטמבר הטרסות זהובות.',
  'כפר מתוייר מאוד, אבל קרוב ונוח. נכנסים בתשלום, ויורדים במדרגות למפל. מתאים לחצי יום עם ילדים.',
  'מעבר ההרים הגבוה בווייטנאם. בדרך יש תצפיות ומפל הכסף. בשקיעה, ביום צלול, הנוף מדהים.'],
 hagiang:[
  'רוב המטיילים מזמינים חבילה של 3 או 4 ימים בעיר הא ג\'יאנג: נהג אופנוע, לינות והסעה מהאנוי. בוחרים חברה עם ביקורות עדכניות על בטיחות, ולא את הזולה ביותר.',
  'הכביש מתפתל על שפת קניון עמוק מעל נהר הנו קואה. עוצרים בתצפיות המסודרות, ולא בשוליים בסיבוב.',
  'עיירה עם בתים ישנים ושוק ביום ראשון. נחמד ללון בה לילה אחד בלולאה.',
  'נקודת התצפית הראשונה בלולאה. ביום צלול רואים את שתי גבעות "השדיים של הפיה".',
  'עולים מדרגות או ברכב חשמלי. הדרך לשם עוברת בכפרים יפים.',
  'אחוזה מעניינת בעמק סה פין, בדרך מדונג ואן. שעה מספיקה.',
  'יורדים לנהר מהעיירה מא פי לנג בדרך קצרה. השייט עולה בתשלום נפרד, ולא כלול בכל החבילות.'],
 caobang:[
  'המפלים על הגבול עם סין. אפשר לשוט בסירת במבוק עד קרוב למים. מגיעים מוקדם, לפני הקבוצות מהאנוי.',
  'מערה גדולה עם שבילים מוארים, כ-10 דקות מהמפלים. משלבים באותו יום.',
  'המערה שבה הו צ\'י מין חי כשחזר לווייטנאם ב-1941, ונחל צלול לידה. אתר חשוב לווייטנאמים.',
  'עמק ירוק עם כפרים ושדות. אופניים או אופנוע הם הדרך הכי טובה.',
  'עצירה נוף בדרך, במיוחד בעונת הגשמים כשהאגם מלא.',
  'כפר קטן עם בתי אבן. ביקור קצר בדרך מהמפלים.'],
 phongnha:[
  'מגיעים ברכב חשמלי לחלק מהדרך, ומשם עולים מדרגות. בפנים הולכים על שביל עץ ארוך בין נטיפים ענקיים. עדיף להגיע מוקדם.',
  'סירה מהכפר שטה לתוך המערה. מוכרים את הכרטיס לסירה בנפרד, אז כדאי להצטרף לעוד אנשים כדי לחלק.',
  'מגיעים באומגה, שוחים לתוך המערה, מתפלשים בבוץ ומסיימים בקיאק. מביאים בגד ים. מתאים לבעלי כושר בסיסי.',
  'נמכר רק דרך Oxalis, והמקומות לשנה הבאה נגמרים מהר. נדרש מבחן כושר מוקדם.',
  'מסלול קצר ביער עם מפל ובריכה. טוב לבוקר רגוע או ליום עם ילדים.',
  'טרק של יומיים עם לינה בתוך מערה ענקית, ליד נהר. אחת החוויות המיוחדות בווייטנאם. מזמינים מראש דרך Oxalis.'],
 hue:[
  'המצודה והעיר האסורה. הרבה ממנה נהרס במלחמה ושוקם. שווה לקחת מדריך או אודיו. בבוקר פחות חם.',
  'מפוזרים מחוץ לעיר. הכי נוח עם נהג או אופנוע ליום שלם. של קאי דין הוא הכי מקושט, של טו דוק הכי שליו.',
  'פגודה עם מגדל בן שבע קומות על גדת הנהר. אפשר להגיע בסירת דרקון מהעיר.',
  'הכביש בין הואה לדה נאנג. אפשר עם רכב ונהג, באופנוע מודרך, או ברכבת. בתצפית למעלה יש שרידים של מבצר.',
  'אגם, ביתנים ואורנים. מגיעים בבוקר כשהאור רך.',
  'השוק הכי גדול בעיר. מחפשים את הדוכנים שמגישים את המנות הקטנות והמאודות של הואה.',
  'נוסעים באופניים כ-30 דקות מהעיר דרך כפרים ושדות.'],
 danang:[
  'חוף ארוך ורחב בעיר, עם מקלחות וכסאות. בבוקר המקומיים שוחים. בעונת הגשמים יש לפעמים דגל אדום.',
  'פארק שעשועים בהרים, עם הגשר המוזהב שמחזיקות ידיים ענקיות. מגיעים בפתיחה. הכרטיס כולל את הרכבל. למעלה קר יותר.',
  'חמש גבעות שיש עם מערות ומקדשים. עולים במעלית לחלק העליון, ויורדים במדרגות. יש מערה אחת עמוקה ומרשימה במיוחד.',
  'בסופי שבוע בתשע בערב הדרקון יורק אש ומים. מגיעים מוקדם לגדה המזרחית.',
  'הפסל הגבוה בווייטנאם של אלת הרחמים, עם נוף לעיר. כדאי להמשיך בכביש היפה מסביב לחצי האי.',
  'מוזיאון קטן, ממוזג ועשיר. טוב לשעה חמה.',
  'שוק מקומי לטעימות ולקניית פירות.'],
 hoian:[
  'נכנסים בכרטיס כניסה, שכולל גם כניסה לכמה בתים עתיקים. הכי יפה בשקיעה ובערב, כשהפנסים נדלקים. בבוקר מוקדם העיר שקטה.',
  'מזמינים ביום הראשון, וחוזרים למדידות. חנות עם ביקורות טובות עדיפה על הזולה ביותר. מביאים תמונה של מה שרוצים.',
  'כפר ירקות בין העיר לים. מגיעים באופניים, ואפשר לעבוד בשדה עם החקלאים.',
  'מקדשים של ממלכת צ\'אמפה בעמק בג\'ונגל. מגיעים בפתיחה, לפני החום והקבוצות.',
  'רוב השיעורים כוללים שוק, נסיעה בסירה ובישול. מתאים מאוד לילדים.',
  'שייט בסירות עגולות בין דקלי מים. המשוטאים "מסובבים" את הסירה. כיף לילדים.',
  'חוף רגוע עם מסעדות על החול. 10 דקות באופניים מהעיר.',
  'יום שייט לשמורה ימית עם שנירקול. בעונה בלבד.'],
 quynhon:[
  'חוף עם מים צלולים במיוחד. מגיעים בסירה מהכפר נון לי או בכביש. מגיעים מוקדם.',
  'שביל על צוקים מעל הים, עם תצפיות. הכי יפה בשקיעה.',
  'מגדלים צ\'אמיים בעיר, שקטים ופחות מתויירים.',
  'כפר דייגים צבעוני. בבוקר מוקדם הסירות חוזרות.',
  'חוף אבנים עגולות. מתאים לחצי שעה.',
  'מפרץ קטן ושקט עם בתי הארחה. אפשר לשכור קיאק.'],
 nhatrang:[
  'יום שייט לאיים, עם שנירקול וארוחה. בוחרים סיור עם פחות אנשים בסירה.',
  'מועדוני צלילה מוכרים מציעים צלילת ניסיון וקורסים. הראות הכי טובה בעונה היבשה.',
  'מקדש הינדו-צ\'אמי עתיק על גבעה. לבוש צנוע.',
  'אמבטיות בוץ חם ובריכות. נחמד לחצי יום, וילדים נהנים.',
  'בודהה לבן על הגבעה. עולים במדרגות, יש נוף לעיר.',
  'שלוש בריכות טבעיות ביער. מגיעים מוקדם.'],
 dalat:[
  'קניונינג עם מדריכים מוסמכים: גלישה בחבל לאורך מפלים, קפיצות למים וגלישה על סלעים. בוחרים חברה עם ביקורות טובות על בטיחות.',
  'הליכה סביב אגם שואן הואנג. בבוקר יש אווירה נעימה. אפשר לשוט בסירת ברבור.',
  'שדות קפה עם נוף לעמק. טועמים קפה מקומי, כולל קפה סמור (קופי לואק).',
  'בית מוזר ומרהיב שתכננה אדריכלית. מסתובבים בגשרים ובמעברים.',
  'עולים ברגל או בג\'יפ. בפסגה נוף על כל האזור.',
  'רכבל מעל יער אורנים אל מנזר זן שקט. משלבים עם אגם טויין לאם.',
  'בערב יש בשוק אוכל רחוב, תותים ובגדים חמים.'],
 muine:[
  'מגיעים לפני הזריחה, כשהחול קר והאור רך. שוכרים טרקטורון או ג\'יפ, או הולכים ברגל.',
  'קרובות לכפר. מגיעים לשקיעה, ואפשר לגלוש על החול.',
  'מאות סירות סל צבעוניות. מגיעים מוקדם בבוקר, כשהדייגים חוזרים ומוכרים את השלל.',
  'בתי ספר לקייט עם מדריכים מוסמכים. הרוח הכי חזקה מנובמבר עד מרץ.',
  'הולכים יחפים במים רדודים לאורך צוקים. שווה להגיע אחר הצהריים.',
  'מגדלים צ\'אמיים עם נוף למפרץ. טוב לשקיעה.'],
 hcmc:[
  'יוצאים מוקדם בבוקר ומגיעים לבן דין, האתר המרכזי. אפשר להגיע גם בסירה על הנהר, וזה נעים יותר.',
  'קשה מאוד רגשית. מתאים לבני נוער ומבוגרים. שעתיים מספיקות.',
  'שוק עמוס עם הרבה מזכרות, ומחירים לתיירים. מתמקחים. בערב נפתח שוק לילה סביבו.',
  'הדואר הקולוניאלי, הקתדרלה, בית האופרה ושדרת נגוין הואה. אפשר לעשות ברגל בבוקר אחד.',
  'הארמון שבו נגמרה המלחמה ב-1975. בחדרי הפיקוד במרתף רואים איך זה נראה בזמנו.',
  'השוק הסיני הגדול והמקדשים מסביב. פחות תיירים ויותר חיים מקומיים.',
  'רחוב הבילויים. מעניין לעבור בו, אבל רועש מאוד בלילה.'],
 mekong:[
  'השוק הצף הגדול בדלתא, ליד קאן טו. יוצאים בסירה בחמש וחצי בבוקר. אחרי שמונה השוק כבר נגמר.',
  'שטים בסירה קטנה בין מטעים ובתי משפחות. רגוע מאוד.',
  'לנים אצל משפחה מקומית על הנהר, עם ארוחה ביתית. חוויה אמיתית.',
  'מטעי קוקוס וסדנאות לממתקי קוקוס. ביקור טוב מסייגון.',
  'הטיילת של העיר. בערב יש שוק לילה ואווירה נעימה.',
  'יער מוצף עם אלפי ציפורים, ליד הגבול עם קמבודיה. רחוק, אבל מיוחד.'],
 phuquoc:[
  'חוף עם חול לבן ומים טורקיז בדרום-מזרח האי. מסעדות פשוטות על החול.',
  'רכבל מעל הים אל אי עם פארק מים וחוף. קונים כרטיס משולב.',
  'סיור שייט בין האיים הקטנים בדרום, עם שנירקול. הים רגוע בעונה היבשה.',
  'חוף בצד המערבי, עם שקיעה מעל הים. ברים ומסעדות לאורך החוף.',
  'שוק לילה גדול בעיירה הראשית, עם פירות ים ופירות טרופיים.',
  'פארק חיות גדול בצפון האי. סיור באוטובוס בין החיות.',
  'חוף רדוד בצפון. מסתכלים על כוכבי הים במים, בלי להוציא אותם.'],
 condao:[
  'מסלולי הליכה ביער אל חופים ריקים. צריך אישור ומדריך לחלק מהמסלולים.',
  'בעונת ההטלה, הפארק מארגן לילה באי עם צפייה בצבים מטילים ובוקעים. מתאמים מראש עם הפארק.',
  'צלילה ושנירקול בשוניות שמורות. יש מועדוני צלילה על האי.',
  'בית הכלא שבו כלאו הצרפתים והאמריקאים אסירים פוליטיים. ביקור קשה וחשוב.',
  'חוף קטן ויפה ליד שדה התעופה. המטוסים נוחתים ממש מעל.',
  'מקום קבורת אסירים. מבקרים בלילה בטקס שקט.']
};

;
/* season.js */
// ויאטפדיה - עונות. לכל יעד 12 תווים (ינואר עד דצמבר): G מצוין, O אפשרי, B פחות מומלץ
// t = הסבר קצר לחודשים הפחות טובים. a = אטרקציות לפי אינדקס: on = חודשים שבהם פועלת, soft = חודשים עם הערה
window.VP_SEASON={
 hanoi:{m:'OOGGOOOOOGGG',t:{1:'קר ולח, עם טפטוף ושמיים אפורים. עדיין נעים לטייל עם מעיל.',2:'קריר ולח, וסביב טט הרבה עסקים סגורים.',5:'מתחיל להיות חם ולח מאוד.',6:'חם ולח מאוד, עם סופות אחר הצהריים.',7:'חם ולח מאוד, עונת הגשמים.',8:'שיא הגשמים, עם סופות קצרות וחזקות.',9:'סוף הגשמים, עדיין חם.'}},
 halong:{m:'OOOGGOOOOGGO',t:{1:'קר וערפילי, לפעמים לא רואים את הצוקים.',2:'ערפילי וקריר.',3:'ערפילי, אבל מתחמם.',6:'חם, ומתחילה עונת הסופות.',7:'עונת סופות טרופיות: שייטים מבוטלים לפעמים בהתראה קצרה. בוחרים חברה עם מדיניות החזר ברורה.',8:'עונת סופות טרופיות: שייטים מבוטלים לפעמים בהתראה קצרה.',9:'עונת סופות טרופיות, ביטולים אפשריים.',12:'קר יחסית, הרבה פעמים מעונן.'}},
 ninhbinh:{m:'OOGGGGOOOGGO',t:{1:'קריר ואפור, השדות ריקים.',2:'קריר, ובחגי טט עמוס במקומיים.',7:'חם מאוד ולח.',8:'חם מאוד וגשום.',9:'גשום, אבל השדות ירוקים.',12:'קריר ואפור.'},a:{3:{soft:[7,8,9,10,11,12,1,2],t:'האורז זהוב בעיקר בסוף מאי ותחילת יוני, וירוק במרץ-אפריל. בחורף השדות ריקים.'}}},
 sapa:{m:'BOGGGOOOGGGO',t:{1:'קר מאוד, לפעמים קרוב לאפס, וערפל סמיך שמסתיר את הנוף.',2:'קר, עם ערפל. פריחת השזיפים יפה.',6:'עונת הגשמים: שבילים בוציים ואפשרות למפולות.',7:'שיא הגשמים: שבילים בוציים ומפולות.',8:'גשום, אבל הטרסות ירוקות ויפות.',12:'קר, אבל לפעמים צלול ויפה.'},a:{0:{soft:[12,1,2,6,7],t:'בחורף קר ובוצי, ובקיץ גשום. הנוף הכי יפה בספטמבר-אוקטובר, עם קציר האורז.'},3:{soft:[11,12,1,2,3,4],t:'הטרסות ירוקות במאי-אוגוסט וזהובות בספטמבר. בחורף הן חומות וריקות.'}}},
 hagiang:{m:'OOGGOOBOGGGO',t:{1:'קר מאוד בלילות, ולפעמים ערפל במעברים.',2:'קר, אבל פריחת השזיפים והאפרסקים מרהיבה.',5:'חם וגשם מתחיל.',6:'עונת הגשמים, כבישים בוציים.',7:'שיא הגשמים: מפולות וכבישים חסומים. לא מומלץ לרכיבה.',8:'גשום, עם סיכון למפולות.',12:'קר מאוד, אבל השמיים לרוב צלולים.'}},
 caobang:{m:'OOOOOOOGGGOO',t:{1:'קר. המפלים חלשים בחורף.',2:'קר, המפלים חלשים.',3:'המפלים עדיין חלשים.',4:'המפלים חלשים יחסית.',11:'המים מתחילים לרדת.',12:'קר, המפלים חלשים.'},a:{0:{soft:[12,1,2,3,4,5],t:'המפלים במלוא עוצמתם באוגוסט-אוקטובר. בחורף ובאביב יש הרבה פחות מים.'}}},
 phongnha:{m:'OOGGGGGGOBBO',t:{1:'קריר וגשום לפעמים.',2:'קריר, חלק מהסיורים עוד לא פתוחים.',9:'תחילת עונת הגשמים.',10:'עונת השיטפונות: מערות וסיורים נסגרים, וכבישים מוצפים לפעמים.',11:'עונת השיטפונות: מערות וסיורים נסגרים.',12:'גשום וקריר.'},a:{2:{on:[1,2,3,4,5,6,7,8,9,12],t:'בדרך כלל סגור בעונת השיטפונות, בערך אוקטובר-נובמבר.'},3:{on:[2,3,4,5,6,7,8],t:'המשלחות יוצאות רק בערך מפברואר עד אוגוסט.'},5:{on:[2,3,4,5,6,7,8],t:'יוצא רק בעונה היבשה, בערך פברואר-אוגוסט.'}}},
 hue:{m:'OGGGGOOOOBBO',t:{1:'קריר וגשום לפעמים.',6:'חם מאוד, לפעמים מעל 38 מעלות.',7:'חם מאוד.',8:'חם מאוד.',9:'תחילת עונת הגשמים.',10:'עונת הגשמים והשיטפונות, ימים שלמים של גשם.',11:'שיא הגשמים והשיטפונות.',12:'גשום וקריר.'}},
 danang:{m:'OGGGGGGGOBBO',t:{1:'קריר, הים סוער ולא תמיד מתאים לשחייה.',9:'תחילת עונת הגשמים, אפשרות לסופות.',10:'עונת הגשמים והסופות. הים סוער.',11:'שיא הגשמים, הים סוער.',12:'גשום, הים סוער.'},a:{0:{soft:[10,11,12,1],t:'מאוקטובר עד ינואר הים סוער, ולעיתים קרובות אסור לשחות.'}}},
 hoian:{m:'OGGGGGGGOBBO',t:{1:'קריר וגשום לפעמים.',9:'תחילת עונת הגשמים.',10:'עונת השיטפונות: העיר העתיקה מוצפת לפעמים, ושטים בה בסירות.',11:'שיא השיטפונות.',12:'גשום וקריר.'},a:{7:{on:[3,4,5,6,7,8,9],t:'הסירות לאיי צ\'אם יוצאות בערך ממרץ עד ספטמבר. מחוץ לעונה הים סוער.'},6:{soft:[10,11,12,1],t:'מאוקטובר עד ינואר הים סוער ולא תמיד מתאים לשחייה.'}}},
 quynhon:{m:'OGGGGGGGOBBO',t:{1:'נעים, אבל הים עוד קצת סוער.',9:'תחילת עונת הגשמים.',10:'עונת הגשמים, הים סוער.',11:'שיא הגשמים.',12:'גשום.'},a:{0:{soft:[10,11,12],t:'בעונת הגשמים הסירות לחוף לא תמיד יוצאות.'}}},
 nhatrang:{m:'GGGGGGGGOBBO',t:{9:'תחילת עונת הגשמים.',10:'עונת הגשמים: הים עכור וסוער.',11:'שיא הגשמים, ראות גרועה בצלילה.',12:'גשום.'},a:{0:{soft:[10,11,12],t:'בעונת הגשמים הסירות לא תמיד יוצאות, והים עכור.'},1:{soft:[10,11,12],t:'הראות במים הכי טובה בפברואר-ספטמבר. בעונת הגשמים היא גרועה.'}}},
 dalat:{m:'GGGOOOOOOOGG',t:{4:'חם יחסית, ומתחילות להגיע הסופות.',5:'עונת הגשמים: מטחים אחר הצהריים.',6:'עונת הגשמים: מטחים אחר הצהריים.',7:'גשום, בעיקר אחר הצהריים.',8:'גשום, בעיקר אחר הצהריים.',9:'גשום.',10:'סוף הגשמים.'},a:{0:{soft:[6,7,8,9,10],t:'בעונת הגשמים המפלים חזקים מאוד, ולפעמים מבטלים סיורים. בודקים מול המפעיל.'}}},
 muine:{m:'GGGGOOOOOOGG',t:{5:'עונת הגשמים מתחילה, בעיקר מטחים קצרים.',6:'גשום חלק מהימים.',7:'גשום חלק מהימים.',8:'גשום חלק מהימים.',9:'גשום.',10:'גשום, אבל שקט ונעים.'},a:{3:{on:[11,12,1,2,3,4],t:'הרוח החזקה לקייטסרפינג נושבת בערך מנובמבר עד אפריל.'}}},
 hcmc:{m:'GGGOOOOOOOOG',t:{4:'החודש החם ביותר.',5:'עונת הגשמים: מטח קצר וחזק כמעט כל יום אחר הצהריים.',6:'מטחים אחר הצהריים.',7:'מטחים אחר הצהריים.',8:'מטחים אחר הצהריים.',9:'מטחים חזקים אחר הצהריים.',10:'מטחים חזקים, ולפעמים הצפות ברחובות.',11:'סוף הגשמים.'}},
 mekong:{m:'GGGOOOOOOOOG',t:{4:'חם מאוד.',5:'עונת הגשמים מתחילה.',6:'מטחים אחר הצהריים.',7:'מטחים אחר הצהריים.',8:'גשום, הנהר עולה.',9:'עונת ההצפות של הדלתא: מפלס גבוה, נופים אחרים.',10:'עונת ההצפות, מפלס גבוה.',11:'המים יורדים.'}},
 phuquoc:{m:'GGGGOOOBOOGG',t:{5:'מתחילה עונת הגשמים.',6:'עונת הגשמים, הים במערב גלי.',7:'גשום, הים במערב גלי.',8:'שיא הגשמים: ים סוער וסיורי שייט מבוטלים לפעמים.',9:'גשום וגלי.',10:'סוף הגשמים.'},a:{2:{soft:[6,7,8,9,10],t:'בעונת הגשמים הים גלי יותר והראות פחותה. לפעמים מבטלים.'},3:{soft:[6,7,8,9],t:'בעונת הגשמים השקיעות מעוננות יותר.'}}},
 condao:{m:'OOGGGGOOOOOO',t:{1:'רוח צפון-מזרחית: ים גלי, ומעבורות מבוטלות לפעמים.',2:'רוח צפון-מזרחית, ים גלי.',7:'עונת הגשמים מתחילה.',8:'גשום.',9:'גשום.',10:'גשום.',11:'רוח צפון-מזרחית, ים גלי.',12:'רוח צפון-מזרחית: ים גלי ומעבורות מבוטלות לפעמים.'},a:{1:{on:[5,6,7,8,9,10],t:'הצבים מטילים ביצים בערך ממאי עד אוקטובר.'},2:{soft:[11,12,1,2],t:'הראות והים הכי טובים בערך ממרץ עד ספטמבר.'}}}
};

;
/* cruise.js */
// ויאטפדיה - מדריך שייטים במפרץ האלונג. מחירים משוערים לאדם, בחדר זוגי, נכון ל-2026
window.VP_CRUISE={
 intro:'השייט הוא כל הסיפור במפרץ האלונג: יושבים על הסיפון, ומאות צוקים ירוקים עולים מהמים מסביב. ההחלטות העיקריות הן לאיזה חלק של המפרץ, לכמה לילות ובאיזו רמת סירה.',
 areas:[
  {n:'מפרץ הא לונג הקלאסי',t:'החלק המפורסם, עם המערות הגדולות ואי טי טופ. הכי הרבה סירות, ובשעות השיא זה מורגש.',f:'יוצאים מנמל טואן צ\'או או מהעיר הא לונג.'},
  {n:'מפרץ לאן הא',t:'בדרום, ליד האי קאט בא. פחות סירות, לגונות טובות לקיאק וחופים קטנים לשחייה. הבחירה של רבים היום.',f:'יוצאים מנמל גוט או מקאט בא. מהאנוי מעט יותר רחוק.'},
  {n:'מפרץ באי טו לונג',t:'בצפון-מזרח. הכי שקט ופראי, עם כפרי דייגים ומעט סירות.',f:'יוצאים מהעיר הא לונג. מגיעים לשם בעיקר שייטים של לילה או שניים.'}],
 len:[
  {n:'שייט יום',p:'כ-40-80 דולר כולל הסעה מהאנוי',t:'כ-4-5 שעות על המים, וכ-5 שעות נסיעה הלוך-חזור. מתאים כשאין זמן, אבל רואים מעט, ובשעות הכי עמוסות.'},
  {n:'לילה אחד',p:'כ-120-400 דולר לפי רמת הסירה',t:'הכי נפוץ. עולים לסירה בצהריים, ויורדים למחרת לפני הצהריים. מספיק כדי לחוות שקיעה, לילה וזריחה במפרץ.',rec:1},
  {n:'שני לילות',p:'כ-250-800 דולר',t:'מגיעים לאזורים רחוקים ושקטים, וביום השני יש יותר זמן לקיאק, לשחייה ולאיים. מומלץ לקצב רגוע ולמי שבא בשביל המפרץ.'},
  {n:'לילה ביבשה ושייט יום',p:'מלון בקאט בא או בהא לונג, ועוד כ-30-60 דולר לשייט',t:'זול וגמיש יותר, וטוב למשפחות עם תינוקות או למי שחושש מלינה על סירה. מפספסים את הלילה הקסום על המים.'}],
 tiers:[
  {n:'סטנדרט',p:'כ-100-160 דולר ללילה',t:'סירה פשוטה ונקייה, חדר קטן עם מקלחת, ארוחות בסגנון מזנון. מתאים לתרמילאים ולתקציב נמוך. כדאי לקרוא ביקורות עדכניות במיוחד.'},
  {n:'בינוני-מפנק',p:'כ-150-250 דולר ללילה',t:'סירות חדשות יחסית, חדרים עם חלון גדול או מרפסת, אוכל טוב יותר ופחות נוסעים. התמורה הכי טובה לרוב המטיילים.'},
  {n:'יוקרה',p:'כ-250-500 דולר ללילה ומעלה',t:'סוויטות עם מרפסת ואמבטיה, ספא, שירות אישי ומסלולים לאזורים שקטים. יש גם סירות פרטיות לקבוצה או למשפחה.'}],
 doing:['קיאק או סירת במבוק לתוך לגונות סגורות','שחייה מהסירה או בחוף קטן','ביקור במערה, למשל סונג סוט','טיפוס לתצפית באי טי טופ','שיעור בישול נמי (אגרולים) על הסיפון','דיג דיונונים בלילה','טאי צ\'י על הסיפון בזריחה','ביקור בכפר דייגים צף או בחוות פנינים'],
 tips:[
  'בוחרים לפי שם הסירה וביקורות מהחודשים האחרונים, לא לפי שם חברת הטיולים.',
  'בודקים מה כלול: הסעה מהאנוי, קיאק, כרטיסי כניסה ושתייה. השתייה כמעט אף פעם לא כלולה.',
  'משפחות: מבקשים חדר משפחתי או חדרים צמודים, ובודקים שיש מעקות גבוהים ואפודות לילדים.',
  'צמחונים ושומרי כשרות מעדכנים מראש. אפשר לבקש תפריט צמחוני ופירות, ולהביא אוכל ארוז מבית חב"ד בהאנוי.',
  'ביולי-ספטמבר יש סופות טרופיות, והרשויות סוגרות את המפרץ לפעמים בהתראה קצרה. מזמינים עם מדיניות החזר ברורה.',
  'המפרץ רגוע מאוד, ורוב האנשים לא סובלים ממחלת ים.'],
 img:[
  {u:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Asia_Cruise_Junk_in_Halong_bay.JPG/960px-Asia_Cruise_Junk_in_Halong_bay.JPG',cap:'סירת שייט במפרץ',by:'Arianos',lic:'Public domain',src:'https://commons.wikimedia.org/wiki/File:Asia_Cruise_Junk_in_Halong_bay.JPG'},
  {u:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Kayaking_in_Ha_Long_Bay_1.jpg/960px-Kayaking_in_Ha_Long_Bay_1.jpg',cap:'קיאק בין הצוקים',by:'Christophe95',lic:'CC BY-SA 4.0',src:'https://commons.wikimedia.org/wiki/File:Kayaking_in_Ha_Long_Bay_1.jpg'},
  {u:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Cua_Van_Floating_Village.jpg/960px-Cua_Van_Floating_Village.jpg',cap:'כפר הדייגים הצף קואה ואן',by:'David Stanley',lic:'CC BY 4.0',src:'https://commons.wikimedia.org/wiki/File:Cua_Van_Floating_Village.jpg'},
  {u:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Lan_Ha_bay_jonques.jpg/960px-Lan_Ha_bay_jonques.jpg',cap:'סירות במפרץ לאן הא',by:'Velvet',lic:'CC BY-SA 4.0',src:'https://commons.wikimedia.org/wiki/File:Lan_Ha_bay_jonques.jpg'},
  {u:'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Lan_Ha_Bay_and_Ha_Long_Bay.jpg/960px-Lan_Ha_Bay_and_Ha_Long_Bay.jpg',cap:'לאן הא והא לונג מלמעלה',by:'Christophe95',lic:'CC BY-SA 4.0',src:'https://commons.wikimedia.org/wiki/File:Lan_Ha_Bay_and_Ha_Long_Bay.jpg'}],
 // אזורים במפה (קירוב) ונמלים
 zones:[
  {n:'מפרץ הא לונג',c:'#f5a524',p:[[106.99,20.93],[107.12,20.95],[107.17,20.88],[107.13,20.80],[107.03,20.81],[106.99,20.86]]},
  {n:'מפרץ באי טו לונג',c:'#5ec8ff',p:[[107.20,20.97],[107.40,21.06],[107.52,20.98],[107.42,20.86],[107.24,20.84],[107.18,20.90]]},
  {n:'מפרץ לאן הא',c:'#2fbf9b',p:[[106.98,20.79],[107.12,20.79],[107.14,20.71],[107.06,20.67],[106.97,20.70]]}],
 ports:[[107.005,20.922,'נמל טואן צ\'או'],[106.93,20.80,'נמל גוט'],[107.05,20.722,'קאט בא']]
};

;
/* shop.js */
// ויאטפדיה - קניות, מזכרות ועיסויים
// עיסויים: רק מקומות שמופיעים בכמה רשימות המלצה ובדירוג גבוה עם הרבה ביקורות (נבדק דצמבר 2026)
window.VP_SOUV=[
 {n:'פנס משי',t:'הסמל של הוי אן. יש פנסים מתקפלים שנכנסים למזוודה. שם גם מכינים פנס בעצמכם בסדנה קצרה.',w:'הוי אן',img:{u:'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Lantern_Shop_in_Hoi_An_1.jpg/960px-Lantern_Shop_in_Hoi_An_1.jpg',by:'Christophe95',lic:'CC BY-SA 4.0',src:'https://commons.wikimedia.org/wiki/File:Lantern_Shop_in_Hoi_An_1.jpg'}},
 {n:'כובע נון לה',t:'הכובע החרוטי. בהואה מוכרים גרסה דקה עם שירים וציורים שנראים רק מול האור.',w:'בכל מקום, הכי יפה בהואה',img:{u:'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Non_La_2_-_Flickr_-_Lucas_Jans.jpg/960px-Non_La_2_-_Flickr_-_Lucas_Jans.jpg',by:'Lucas Jans',lic:'CC BY-SA 2.0',src:'https://commons.wikimedia.org/wiki/File:Non_La_2_-_Flickr_-_Lucas_Jans.jpg'}},
 {n:'כלי לכה',t:'קופסאות, קערות ותמונות בלכה מבריקה עם שיבוצי צדף. הכלים האמיתיים כבדים ועבודת יד. הזולים בשוק הם לרוב פלסטיק.',w:'האנוי והו צ\'י מין',img:{u:'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Gift_box_for_proposal_ritual%2C_Hanoi%2C_early_20th_century%2C_wood%2C_lacquer_-_Vietnamese_Women%27s_Museum_-_Hanoi%2C_Vietnam_-_DSC04342.JPG/960px-Gift_box_for_proposal_ritual%2C_Hanoi%2C_early_20th_century%2C_wood%2C_lacquer_-_Vietnamese_Women%27s_Museum_-_Hanoi%2C_Vietnam_-_DSC04342.JPG',by:'Daderot',lic:'CC0',src:'https://commons.wikimedia.org/wiki/File:Gift_box_for_proposal_ritual,_Hanoi,_early_20th_century,_wood,_lacquer_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC04342.JPG'}},
 {n:'קרמיקה מבאט צ\'אנג',t:'כפר הקדרים הוותיק, כ-40 דקות מהאנוי. קונים ישר מהסדנאות, ואפשר לעצב כלי על האובניים.',w:'האנוי',img:{u:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Bat-Trang-Ceramic-Village12.jpg/960px-Bat-Trang-Ceramic-Village12.jpg',by:'Steven C. Price',lic:'CC BY-SA 4.0',src:'https://commons.wikimedia.org/wiki/File:Bat-Trang-Ceramic-Village12.jpg'}},
 {n:'קפה ופילטר פין',t:'הקפה הווייטנאמי (בעיקר רובוסטה) עם פילטר המתכת הקטן. מתנה זולה וטובה. קונים פולים או טחון בחנות קפה מקומית ולא בדוכן תיירים.',w:'דאלאט, הו צ\'י מין, האנוי',img:{u:'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Vietnamese_coffee_brewing_with_metal_filter.jpg/960px-Vietnamese_coffee_brewing_with_metal_filter.jpg',by:'HungryHuy',lic:'CC BY 2.0',src:'https://commons.wikimedia.org/wiki/File:Vietnamese_coffee_brewing_with_metal_filter.jpg'}},
 {n:'אריגים של בני ההרים',t:'רקמות ובדים צבועים באינדיגו של בני ההמונג והדזאו. קונים ישר מהנשים בכפרים ובשווקים, וכך הכסף מגיע אליהן.',w:'סאפה, באק הא, הא ג\'יאנג',img:{u:'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Hmong_women_at_Coc_Ly_market%2C_Sapa%2C_Vietnam.jpg/960px-Hmong_women_at_Coc_Ly_market%2C_Sapa%2C_Vietnam.jpg',by:'Brian Snelson',lic:'CC BY 2.0',src:'https://commons.wikimedia.org/wiki/File:Hmong_women_at_Coc_Ly_market,_Sapa,_Vietnam.jpg'}},
 {n:'פלפל מפו קוק',t:'פלפל שחור, אדום ולבן מהחוות של האי. ארוז היטב, קל וזול. מבקרים בחווה וקונים ישר מהמגדלים.',w:'פו קוק',img:{u:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Pepper_farm_in_vietnam.JPG/960px-Pepper_farm_in_vietnam.JPG',by:'Tonbi ko',lic:'CC BY-SA 4.0',src:'https://commons.wikimedia.org/wiki/File:Pepper_farm_in_vietnam.JPG'}},
 {n:'שווקים',t:'שוק בן טאן בסייגון ודונג שואן בהאנוי הם חוויה, אבל המחירים בהם לתיירים. מתמקחים בחיוך, ומשווים מחיר בכמה דוכנים לפני שקונים.',w:'הו צ\'י מין והאנוי',img:{u:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Ben_Thanh_Market%2C_2023_%2805%29.jpg/960px-Ben_Thanh_Market%2C_2023_%2805%29.jpg',by:'Bahnfrend',lic:'CC BY-SA 4.0',src:'https://commons.wikimedia.org/wiki/File:Ben_Thanh_Market,_2023_(05).jpg'}}
];
window.VP_SOUV_TIPS=[
 'רוטב דגים: חברות תעופה רבות מגבילות או אוסרות אותו, גם במזוודה. אם בכל זאת לוקחים, בודקים מול החברה ואורזים בבקבוק פלסטיק סגור היטב.',
 'מותגים "מקוריים" בשווקים (בגדים, תיקים, נעלי ספורט) הם כמעט תמיד חיקויים. במכס בישראל אפשר להיתקל בבעיה עם כמות גדולה.',
 'פנינים ואבני חן: יש הרבה זיופים. קונים רק בחנות עם תעודה וקבלה.',
 'משלוח הביתה: חפצים כבדים כמו פסלי שיש או ריהוט, שולחים בדואר או בחברת שילוח. מבקשים קבלה ומספר מעקב.'];
window.VP_SHOP={
 hanoi:'רחוב האנג גאי למשי, רקמות והזמנת בגדים. רחוב האנג מה לקישוטי נייר וחגים. שוק הלילה ברובע העתיק בסופי שבוע. כפר הקרמיקה באט צ\'אנג לחצי יום.',
 sapa:'אריגים, תיקים ובדים באינדיגו, ישר מהנשים בכפרים או בשוק באק הא ביום ראשון. מתמקחים בעדינות, ההפרש בשבילכן משמעותי.',
 hagiang:'בדים ותיקים רקומים בשווקי יום ראשון, ויין תירס בבקבוקים (בתוך המזוודה).',
 hue:'כובעי נון לה דקים עם שירים, ממתקי שומשום (מה סונג) ותה לוטוס.',
 danang:'פסלי אבן מהרי השיש (כבדים, שולחים בדואר), ושוק האן לקפה, לפירות מיובשים ולבגדים קלים.',
 hoian:'חייטים (חליפות, שמלות ונעלי עור לפי מידה, תוך יום-יומיים), פנסי משי, ועבודות יד בחנויות הסחר ההוגן ברובע העתיק.',
 dalat:'תה ארטישוק, פירות מיובשים, ריבת תותים, יין מקומי וקפה מהחוות.',
 hcmc:'כלי לכה ובוטיקים של מעצבים מקומיים באזור דונג קוי, שוק בן טאן למזכרות, ושוק בין טאי לסחורה במחירי סיטונאות.',
 mekong:'ממתקי קוקוס ומוצרי קוקוס ישר מהסדנאות בבן טרה.',
 phuquoc:'פלפל מהחוות, ובשוק הלילה מוצרי ים מיובשים. פנינים רק בחנות עם תעודה.',
 nhatrang:'מוצרי ים מיובשים ומזכרות בשוק דאם.',
 muine:'רוטב דגים מפאן טייט (ראו את ההערה על טיסות), ודגים מיובשים.'
};
// [שם, הערה, רמת מחיר 1-3]
// עיסויים: מקומות שמופיעים בלפחות שתי רשימות המלצה של אתרים וייטנאמיים (Toplist.vn, Mia.vn, VinWonders, Muaban.net). נבדק דצמבר 2026
// [שם, כתובת, הערה, רמת מחיר 1-3]
window.VP_SPA={
 hanoi:[['Serene Spa','68 Mã Mây, הרובע העתיק','מהמוכרים ברובע העתיק, ממש ברחוב התיירים.',2],['Hà Nội Classic Spa','31 Hàng Giầy, הרובע העתיק','עיסוי מסורתי במחירים נוחים.',1],['La Belle Vie Spa','48 Lương Văn Can, הרובע העתיק','כמה סניפים ברובע, ברמות מחיר שונות.',2]],
 hoian:[['White Rose Spa','529 Hai Bà Trưng','ידוע במיוחד בחפיפת שיער ועיסוי ראש.',1],['Aaron Spa','16 Hùng Vương','דירוג גבוה ואלפי ביקורות.',1],['Herbal Spa Hội An','48 Bà Triệu','סניף של רשת מוכרת מדה נאנג, עם טיפולי צמחים.',2],['White Orchids Spa','15 Mạc Đĩnh Chi','שקט וקצת מחוץ להמולה.',1]],
 danang:[['Herbal Spa','201 Dương Đình Nghệ (ועוד סניפים)','הרשת הכי מוכרת בעיר, עם אבנים חמות וצמחים.',2],['Queen Spa','144 Phạm Cự Lượng','פופולרי מאוד באזור החוף.',2],['Cham Spa & Massage','5 Lê Quang Hòa (ועוד סניף)','עיסוי מסורתי, אהוב על מקומיים.',1],['Babylon Spa','30 Hà Bổng (ועוד סניפים)','קרוב לחוף מיי קה.',2]],
 hcmc:[['Miu Miu Spa','4 Chu Mạnh Trinh, רובע 1 (ועוד סניפים)','המחיר כולל טיפ. מומלץ כמעט בכל רשימה.',1],["AN's Spa",'18Bis Nguyễn Thị Minh Khai, רובע 1 (ועוד סניפים)','שקט ומקצועי.',2],['Sen Spa','10B Lê Thánh Tôn, רובע 1','ותיק ומוכר, בסגנון וייטנאמי.',2],['Khỏe Spa','6A Thi Sách, רובע 1','מחירים טובים ושירות עקבי.',1],['Temple Leaf Spa','5/7 Nguyễn Siêu, רובע 1','עם סאונה ואווירה שקטה. קצת יותר יקר.',2]]
};
window.VP_SPA_SRC=[['Toplist.vn','https://toplist.vn'],['Mia.vn','https://mia.vn/cam-nang-du-lich/spa-massage-ha-noi-21294'],['VinWonders','https://vinwonders.com/vi/wonderpedia/news/massage-ha-noi/'],['Muaban.net','https://muaban.net/blog/massage-tphcm-590066/']];
window.VP_SPA_TIPS='עיסוי של שעה בספא טוב עולה בערך 12-30 דולר, ובמלון יוקרה 60-150 דולר. בחלק מהמקומות מצפים לטיפ של כ-50-100 אלף דונג, ובחלק הוא כבר כלול, אז שואלים מראש. בערב מזמינים מקום מראש. אומרים למעסה מה מתאים לכם: "nhẹ" (ניה) זה עדין, "mạnh" (מאן) זה חזק. במקומות זולים מאוד באזורי בילוי, במיוחד בלילה, לא תמיד מדובר רק בעיסוי.';

;
/* clim.js */
// ויאטפדיה - ממוצעים חודשיים: [מקסימום יום, מינימום לילה, משקעים במ"מ, ימי גשם]
// מקור: ERA5 דרך Open-Meteo Historical Weather API, ממוצע 2019-2024 (CC BY 4.0). נקודת רשת של כ-25 ק"מ, לכן זה קירוב.
window.VP_CLIM={
hanoi:[[21,14,61,13],[23,16,69,12],[26,19,83,14],[29,22,106,14],[31,25,215,18],[34,27,280,18],[33,26,287,21],[32,26,427,25],[31,25,407,21],[28,22,193,14],[27,19,56,7],[22,14,21,5]],
halong:[[20,15,51,10],[21,16,65,12],[24,19,50,13],[26,22,89,14],[29,25,167,19],[31,27,260,22],[31,27,257,25],[30,27,429,27],[30,26,325,23],[28,23,146,11],[26,20,32,7],[21,15,10,4]],
ninhbinh:[[21,15,58,13],[23,16,48,10],[26,19,61,11],[29,22,81,10],[31,25,194,18],[34,27,174,15],[34,27,235,18],[32,26,335,24],[31,25,379,23],[28,22,228,16],[26,19,99,9],[22,15,29,6]],
sapa:[[14,8,113,13],[16,10,106,13],[20,13,123,15],[23,15,168,16],[23,17,243,25],[24,18,260,29],[24,19,316,29],[23,18,447,29],[22,17,328,26],[20,14,249,22],[18,12,84,16],[14,8,84,13]],
hagiang:[[20,13,176,20],[22,15,153,21],[26,18,170,24],[29,21,221,22],[31,23,401,25],[32,24,500,27],[32,25,363,27],[32,24,351,26],[31,23,342,20],[28,20,172,14],[25,18,107,14],[20,13,94,13]],
caobang:[[18,10,88,14],[19,12,118,15],[23,16,99,17],[26,18,155,19],[29,21,280,23],[30,23,322,24],[31,24,215,23],[30,23,279,27],[29,22,232,20],[26,18,115,12],[23,15,55,9],[18,10,30,7]],
phongnha:[[23,17,131,20],[25,19,111,17],[29,21,100,16],[32,24,110,14],[33,26,145,16],[36,28,48,8],[35,27,134,16],[34,27,169,15],[31,25,446,24],[27,23,882,27],[26,21,328,25],[22,17,253,23]],
hue:[[24,18,166,16],[26,19,87,11],[29,22,61,10],[32,24,130,8],[33,25,128,17],[35,26,106,14],[34,26,135,15],[34,26,162,18],[31,25,339,23],[28,23,761,27],[27,22,364,24],[24,19,349,23]],
danang:[[24,20,169,21],[25,20,61,12],[27,23,48,10],[30,25,88,8],[32,26,62,12],[34,27,52,9],[33,27,100,14],[33,27,112,16],[31,26,278,23],[28,24,568,28],[27,23,351,24],[24,21,308,25]],
hoian:[[24,20,169,20],[25,20,66,12],[28,22,45,8],[31,24,78,9],[33,26,86,12],[35,27,56,12],[34,27,125,14],[34,27,134,18],[31,25,318,23],[28,24,602,27],[27,23,401,25],[24,21,357,26]],
quynhon:[[25,20,101,17],[26,21,42,12],[29,22,48,11],[31,24,41,10],[33,26,114,17],[35,27,52,11],[34,26,135,17],[35,26,125,16],[32,25,295,25],[29,24,463,27],[28,23,347,24],[26,21,174,24]],
nhatrang:[[26,21,86,13],[27,22,38,10],[29,23,54,10],[31,25,50,11],[32,26,61,13],[33,26,37,9],[32,26,82,14],[33,26,74,14],[31,25,174,21],[29,24,266,26],[28,23,375,22],[27,22,169,17]],
dalat:[[22,13,23,6],[24,14,15,5],[26,14,45,9],[26,16,96,16],[25,17,210,26],[24,17,177,27],[23,17,232,30],[23,17,219,27],[23,16,316,28],[23,16,275,26],[22,16,157,15],[22,14,37,6]],
muine:[[30,22,16,2],[31,22,1,0],[31,23,9,2],[32,25,42,7],[32,25,128,20],[32,25,149,21],[31,25,174,26],[31,25,163,24],[30,24,207,25],[30,24,209,21],[30,24,104,9],[30,22,36,5]],
hcmc:[[32,23,22,3],[34,24,11,2],[35,25,19,4],[34,26,102,13],[33,26,242,25],[32,25,269,27],[31,25,321,29],[31,25,302,29],[31,25,381,29],[30,24,325,27],[31,24,146,18],[31,23,46,7]],
mekong:[[30,23,34,6],[32,23,14,3],[34,24,19,3],[34,25,100,14],[33,26,219,25],[31,25,263,28],[30,25,348,30],[31,25,289,29],[30,24,355,29],[30,24,354,28],[30,24,198,21],[30,23,61,8]],
phuquoc:[[30,23,49,12],[31,23,39,11],[32,24,52,15],[32,25,141,22],[31,25,240,29],[29,25,303,28],[29,24,462,30],[29,24,350,30],[28,24,453,28],[29,24,362,29],[30,24,193,20],[29,23,57,11]],
condao:[[25,25,28,3],[26,25,4,1],[27,26,10,2],[29,27,38,7],[30,28,158,20],[29,27,202,25],[29,27,283,25],[29,27,220,25],[29,27,305,25],[28,26,295,26],[28,26,271,21],[26,25,100,9]]
};

;
/* dishes.js */
// תמונות של המנות (לא של המסעדות עצמן), מ-Wikimedia Commons ברישיון חופשי
window.VP_DISHIMG={"pho": {"s": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Pho_on_the_window_table.jpg/320px-Pho_on_the_window_table.jpg", "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Pho_on_the_window_table.jpg/960px-Pho_on_the_window_table.jpg", "by": "Andy Li", "lic": "CC0", "src": "https://commons.wikimedia.org/wiki/File:Pho_on_the_window_table.jpg"}, "buncha": {"s": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Bun_cha_Hanoi.jpg/320px-Bun_cha_Hanoi.jpg", "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Bun_cha_Hanoi.jpg/960px-Bun_cha_Hanoi.jpg", "by": "Weetjesman", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Bun_cha_Hanoi.jpg"}, "chaca": {"s": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Cha_ca_La_Vong.jpg/320px-Cha_ca_La_Vong.jpg", "u": "https://upload.wikimedia.org/wikipedia/commons/0/02/Cha_ca_La_Vong.jpg", "by": "tuhang", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Cha_ca_La_Vong.jpg"}, "banhcuon": {"s": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Banh_cuon_nhan_thit_cha_lua%2C_Banh_Cuon_Thang_Long.jpg/320px-Banh_cuon_nhan_thit_cha_lua%2C_Banh_Cuon_Thang_Long.jpg", "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Banh_cuon_nhan_thit_cha_lua%2C_Banh_Cuon_Thang_Long.jpg/960px-Banh_cuon_nhan_thit_cha_lua%2C_Banh_Cuon_Thang_Long.jpg", "by": "Ser Amantio di Nicolao", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Banh_cuon_nhan_thit_cha_lua%2C_Banh_Cuon_Thang_Long.jpg"}, "caolau": {"s": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Cao_l%E1%BA%A7u_H%E1%BB%99i_An_%282024%29.jpg/320px-Cao_l%E1%BA%A7u_H%E1%BB%99i_An_%282024%29.jpg", "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Cao_l%E1%BA%A7u_H%E1%BB%99i_An_%282024%29.jpg/960px-Cao_l%E1%BA%A7u_H%E1%BB%99i_An_%282024%29.jpg", "by": "Chainwit.", "lic": "CC BY 4.0", "src": "https://commons.wikimedia.org/wiki/File:Cao_l%E1%BA%A7u_H%E1%BB%99i_An_%282024%29.jpg"}, "miquang": {"s": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Mi_Quang_1A_Danang.jpg/320px-Mi_Quang_1A_Danang.jpg", "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Mi_Quang_1A_Danang.jpg/960px-Mi_Quang_1A_Danang.jpg", "by": "Jpatokal", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:Mi_Quang_1A_Danang.jpg"}, "bunbohue": {"s": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/B%C3%BAn_b%C3%B2_Hu%E1%BA%BF_minh28397.jpg/320px-B%C3%BAn_b%C3%B2_Hu%E1%BA%BF_minh28397.jpg", "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/B%C3%BAn_b%C3%B2_Hu%E1%BA%BF_minh28397.jpg/960px-B%C3%BAn_b%C3%B2_Hu%E1%BA%BF_minh28397.jpg", "by": "Minh28397", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:B%C3%BAn_b%C3%B2_Hu%E1%BA%BF_minh28397.jpg"}, "banhxeo": {"s": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/B%C3%A1nh_x%C3%A8o_1.jpg/320px-B%C3%A1nh_x%C3%A8o_1.jpg", "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/B%C3%A1nh_x%C3%A8o_1.jpg/960px-B%C3%A1nh_x%C3%A8o_1.jpg", "by": "Kent Wang", "lic": "CC BY-SA 2.0", "src": "https://commons.wikimedia.org/wiki/File:B%C3%A1nh_x%C3%A8o_1.jpg"}, "comtam": {"s": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/C%C6%A1m_T%E1%BA%A5m%2C_Da_Nang%2C_Vietnam.jpg/320px-C%C6%A1m_T%E1%BA%A5m%2C_Da_Nang%2C_Vietnam.jpg", "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/C%C6%A1m_T%E1%BA%A5m%2C_Da_Nang%2C_Vietnam.jpg/960px-C%C6%A1m_T%E1%BA%A5m%2C_Da_Nang%2C_Vietnam.jpg", "by": "Christopher Crouzet", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:C%C6%A1m_T%E1%BA%A5m%2C_Da_Nang%2C_Vietnam.jpg"}, "hutieu": {"s": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/H%E1%BB%A7_ti%E1%BA%BFu_Nam_vang_gi%C3%B2.jpg/320px-H%E1%BB%A7_ti%E1%BA%BFu_Nam_vang_gi%C3%B2.jpg", "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/H%E1%BB%A7_ti%E1%BA%BFu_Nam_vang_gi%C3%B2.jpg/960px-H%E1%BB%A7_ti%E1%BA%BFu_Nam_vang_gi%C3%B2.jpg", "by": "Phương Huy", "lic": "Public domain", "src": "https://commons.wikimedia.org/wiki/File:H%E1%BB%A7_ti%E1%BA%BFu_Nam_vang_gi%C3%B2.jpg"}, "xoi": {"s": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/X%C3%B4i_G%C3%A0_Tr%E1%BB%A9ng_Non_L%E1%BA%A1p_X%C6%B0%E1%BB%9Bng_%28Sticky_rice_with_chicken_and_eggs%2C_and_chinese_sausages%29.jpg/320px-X%C3%B4i_G%C3%A0_Tr%E1%BB%A9ng_Non_L%E1%BA%A1p_X%C6%B0%E1%BB%9Bng_%28Sticky_rice_with_chicken_and_eggs%2C_and_chinese_sausages%29.jpg", "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/X%C3%B4i_G%C3%A0_Tr%E1%BB%A9ng_Non_L%E1%BA%A1p_X%C6%B0%E1%BB%9Bng_%28Sticky_rice_with_chicken_and_eggs%2C_and_chinese_sausages%29.jpg/960px-X%C3%B4i_G%C3%A0_Tr%E1%BB%A9ng_Non_L%E1%BA%A1p_X%C6%B0%E1%BB%9Bng_%28Sticky_rice_with_chicken_and_eggs%2C_and_chinese_sausages%29.jpg", "by": "Souradeep.Dasgupta", "lic": "CC0", "src": "https://commons.wikimedia.org/wiki/File:X%C3%B4i_G%C3%A0_Tr%E1%BB%A9ng_Non_L%E1%BA%A1p_X%C6%B0%E1%BB%9Bng_%28Sticky_rice_with_chicken_and_eggs%2C_and_chinese_sausages%29.jpg"}, "bunrieu": {"s": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/B%C3%BAn_ri%C3%AAu_%C4%91%E1%BA%B7c_bi%E1%BB%87t.jpg/320px-B%C3%BAn_ri%C3%AAu_%C4%91%E1%BA%B7c_bi%E1%BB%87t.jpg", "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/B%C3%BAn_ri%C3%AAu_%C4%91%E1%BA%B7c_bi%E1%BB%87t.jpg/960px-B%C3%BAn_ri%C3%AAu_%C4%91%E1%BA%B7c_bi%E1%BB%87t.jpg", "by": "TarnishedPath", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:B%C3%BAn_ri%C3%AAu_%C4%91%E1%BA%B7c_bi%E1%BB%87t.jpg"}, "banhbeo": {"s": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/B%C3%A1nh_b%C3%A8o_sucr%C3%A9.jpg/320px-B%C3%A1nh_b%C3%A8o_sucr%C3%A9.jpg", "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/B%C3%A1nh_b%C3%A8o_sucr%C3%A9.jpg/960px-B%C3%A1nh_b%C3%A8o_sucr%C3%A9.jpg", "by": "Vietcuongdao", "lic": "CC BY-SA 4.0", "src": "https://commons.wikimedia.org/wiki/File:B%C3%A1nh_b%C3%A8o_sucr%C3%A9.jpg"}, "eggcoffee": {"s": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Egg_Coffee_%286923068614%29.jpg/320px-Egg_Coffee_%286923068614%29.jpg", "u": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Egg_Coffee_%286923068614%29.jpg/960px-Egg_Coffee_%286923068614%29.jpg", "by": "David McKelvey", "lic": "CC BY 2.0", "src": "https://commons.wikimedia.org/wiki/File:Egg_Coffee_%286923068614%29.jpg"}};
window.VP_DISHRX=[['pho',/ph[oở]|פו /i],['buncha',/b[uú]n ch[aả](?! c)|בון צ'ה/i],['chaca',/ch[aả] c[aá]|צ'ה קה|דג עם שמיר/i],['banhcuon',/cu[oố]n|בן קואן|באן קואן/i],['caolau',/cao l[aầ]u|קאו לאו/i],['miquang',/m[iìỳ] qu[aả]ng|מי קואנג/i],['bunbohue',/b[uú]n b[oò]|בון בו|בשר בקר חריף|בסגנון הואה/i],['banhxeo',/x[eè]o|באן שאו|פנקייק/i],['comtam',/c[oơ]m t[aấ]m|אורז שבור/i],['hutieu',/h[uủ] t[iíi]|פנום פן/i],['xoi',/x[oô]i|אורז דביק/i],['bunrieu',/ri[eê]u|סרטנים/i],['banhbeo',/b[eè]o|עוגיות אורז מאודות/i],['eggcoffee',/caf[eé] gi[aả]ng|קפה הביצה/i]];
window.VP_DISHOF=t=>{for(const [k,r] of window.VP_DISHRX)if(r.test(t))return window.VP_DISHIMG[k];return null;};

;
/* app.js */
// ויאטפדיה - שלב 1: שאלון, מפה תלת-ממדית, פאנל יעד
{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D=window.VP_DEST, TAGS=window.VP_TAGS;

/* ---------- אייקונים ---------- */
const P={
 city:'<path d="M3 21h18M5 21V9l5-3v15M10 21V4l7 3v14M14 9h1M14 12h1M14 15h1M7 12h1M7 15h1"/>',
 bay:'<path d="M2 18c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1"/><path d="M5 15c0-6 1-9 2-9s2 4 2 9M11 15c0-4 1-7 2-7s2 3 2 7M16 15c0-5 1-8 2-8s1 4 1 8"/>',
 karst:'<path d="M2 20h20M4 20c0-8 2-12 3-12s3 4 3 12M10 20c0-10 2-15 3-15s3 6 3 15M16 20c0-6 1-9 2-9s2 3 2 9"/>',
 mountain:'<path d="M2 20l7-12 4 6 3-4 6 10z"/><path d="M7 11l2 1 2-1"/>',
 road:'<path d="M4 21c4-4 0-8 4-12s8 0 12-6"/><path d="M8 21c4-4 0-8 4-12s6-1 8-3" opacity=".5"/>',
 waterfall:'<path d="M4 4h16M7 4v12M11 4v14M15 4v12M19 4v10"/><path d="M3 20c3-2 6-2 9 0s6 2 9 0"/>',
 cave:'<path d="M3 20V12a9 9 0 0 1 18 0v8z"/><path d="M8 20v-5a4 4 0 0 1 8 0v5"/>',
 temple:'<path d="M3 21h18M5 21v-8M19 21v-8M3 13h18L12 6zM8 9L12 3l4 6M10 21v-4h4v4"/>',
 beach:'<path d="M3 20c3-2 6-2 9 0s6 2 9 0"/><circle cx="17" cy="7" r="3"/><path d="M4 16l6-9 3 5"/>',
 lantern:'<path d="M12 2v3M9 5h6M8 7c-2 3-2 7 0 10h8c2-3 2-7 0-10zM9 19h6M12 19v3"/>',
 island:'<path d="M2 19c3-2 6-2 10 0s7 2 10 0"/><path d="M8 16c1-3 3-4 6-4s4 2 4 4"/><path d="M13 12V5M13 5c-3 0-5 1-6 3M13 5c3 0 5 1 6 3"/>',
 pine:'<path d="M12 2l5 7h-3l4 6h-4l3 5H7l3-5H6l4-6H7z"/><path d="M12 20v2"/>',
 dune:'<path d="M2 19c4-6 8-6 11-2s6 3 9-1"/><path d="M2 15c3-4 6-4 8-2"/><circle cx="18" cy="6" r="2.5"/>',
 river:'<path d="M3 6c4 0 4 4 9 4s5-4 9-4M3 13c4 0 4 4 9 4s5-4 9-4"/><path d="M6 20l3-3h6l3 3"/>',
 palm:'<path d="M12 22c0-6 1-10 3-13"/><path d="M15 9c-3-3-7-3-10-1M15 9c1-4 4-6 7-5M15 9c3-1 6 0 7 3M15 9c-1 4-4 6-7 6"/>',
 turtle:'<ellipse cx="12" cy="13" rx="6" ry="5"/><path d="M18 13h3M6 13H3M8 17l-2 3M16 17l2 3M8 9L6 6M16 9l2-3M10 11l2 2 2-2"/>',
 // שאלון
 solo:'<circle cx="12" cy="6" r="3"/><path d="M8 22v-6l-2-1 2-6h8l2 6-2 1v6"/><rect x="15" y="9" width="5" height="7" rx="1"/>',
 backpack:'<rect x="6" y="6" width="12" height="15" rx="3"/><path d="M9 6V4h6v2M6 13h12M10 13v3h4v-3"/>',
 heart:'<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
 couple:'<circle cx="8" cy="6" r="2.5"/><circle cx="16" cy="6" r="2.5"/><path d="M4 21v-7a4 4 0 0 1 8 0M12 14a4 4 0 0 1 8 0v7"/>',
 family:'<circle cx="7" cy="5" r="2.5"/><circle cx="17" cy="5" r="2.5"/><circle cx="12" cy="11" r="2"/><path d="M3 21v-6a4 4 0 0 1 8 0M13 21v-6a4 4 0 0 1 8 0M10 21v-4a2 2 0 0 1 4 0v4"/>',
 friends:'<circle cx="6" cy="7" r="2.3"/><circle cx="12" cy="5" r="2.3"/><circle cx="18" cy="7" r="2.3"/><path d="M2 20v-5a4 4 0 0 1 7-2M8 20v-6a4 4 0 0 1 8 0v6M15 13a4 4 0 0 1 7 2v5"/>',
 senior:'<circle cx="10" cy="5" r="2.5"/><path d="M7 22l2-8-2-3 3-3h2l3 4M17 12v10"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
 food:'<path d="M3 11h18a9 9 0 0 1-18 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4M7 20h10"/>',
 moon:'<path d="M20 15A8 8 0 1 1 9 4a6 6 0 0 0 11 11z"/>',
 leaf:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l8-8"/>',
 snail:'<path d="M3 18h14a4 4 0 0 0 0-8 4 4 0 0 0-8 0v8"/><path d="M13 14a2 2 0 1 1 0-4M19 10l2-4M17 10l0-4"/>',
 bike:'<circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="M6 17l4-8h5l3 8M10 9l2 8M14 6h3"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 coin:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10c0-1 1-2 2.5-2s2.5.8 2.5 2-1 1.6-2.5 2-2.5 1-2.5 2 1 2 2.5 2 2.5-1 2.5-2"/>',
 case:'<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V4h6v3M4 12h16"/>',
 gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l3 6 3-6M12 9v12"/>',
 road2:'<path d="M8 21l2-18M16 21l-2-18M12 5v2M12 11v2M12 17v2"/>',
 veg:'<path d="M7 21c-2-4 0-9 5-12 5 3 7 8 5 12z"/><path d="M12 9V3M9 4l3 2 3-2"/>',
 fish:'<path d="M3 12c4-6 11-6 15 0-4 6-11 6-15 0zM18 12l3-3v6z"/><circle cx="8" cy="11" r=".8"/>',
 seal:'<circle cx="12" cy="10" r="6"/><path d="M9 10l2 2 4-4M8 15l-2 7 6-3 6 3-2-7"/>',
 plane:'<path d="M2 16l20-7-2-2-7 2-5-5H6l3 6-4 1-2-2H2l1 4z"/>',
 train:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/><circle cx="9" cy="14" r=".8"/><circle cx="15" cy="14" r=".8"/>',
 bus:'<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 10h16M7 21v-3M17 21v-3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',
 car:'<path d="M3 16v-4l2-5h14l2 5v4z"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/><path d="M3 12h18"/>',
 boat:'<path d="M3 15h18l-3 5H6zM12 3v12M12 4l6 8h-6"/>',
 moto:'<circle cx="5.5" cy="16" r="3.2"/><circle cx="18.5" cy="16" r="3.2"/><path d="M5.5 16l5-6h5l3 6M10 10l-2-3H6M15 10l1-3h2"/>',
 house:'<path d="M3 11l9-7 9 7v10H3z"/><path d="M9 21v-5h6v5M10 9v2M14 9v2"/>'
};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${P[k]||''}</svg>`;

/* ---------- פרופיל ---------- */
const KEY='vp_profile';
let prof=null; try{prof=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(prof))}catch(e){}};

const STEPS=[
 {k:'who',t:'מי יוצא לטיול?',s:'נתאים את ההמלצות להרכב שלכם',multi:false,o:[
  ['solo','יחיד/ה','solo'],['backpackers','תרמילאים','backpack'],['romantic','זוג - רומנטי','heart'],['couple','זוג - חופשה','couple'],['family','משפחה עם ילדים','family'],['friends','חברים','friends'],['seniors','גיל הזהב','senior']]},
 {k:'party',t:'כמה אתם?',s:'כדי שהחיפוש במלונות יתאים בדיוק'},
 {k:'ages',t:'מה טווח הגילאים?',s:'מהצעיר ביותר עד המבוגר ביותר בקבוצה'},
 {k:'when',t:'מתי אתם נוסעים?',s:'נתאים את ההמלצות למזג האוויר באותה עונה'},
 {k:'likes',t:'מה מושך אתכם?',s:'אפשר לבחור כמה',multi:true,o:[
  ['nature','טבע והרים','leaf'],['beach','חופים','sun'],['culture','תרבות והיסטוריה','temple'],['food','אוכל','food'],['adventure','הרפתקאות','bike'],['nightlife','חיי לילה','moon'],['relax','מנוחה','beach']]},
 {k:'pace',t:'באיזה קצב?',s:'זה קובע כמה ימים נמליץ בכל יעד',multi:false,o:[
  ['slow','רגוע','snail','פחות יעדים, יותר זמן'],['balanced','מאוזן','bike','קצב נוח'],['fast','אינטנסיבי','bolt','לראות כמה שיותר']]},
 {k:'budget',t:'תקציב ללילה, לכל ההרכב',s:'נציג מלונות ברמה שמתאימה לכם',multi:false,o:[
  ['low','חסכוני','coin','עד 40 דולר ללילה'],['mid','בינוני','case','40-120 דולר ללילה'],['high','מפנק','gem','מעל 120 דולר ללילה']]},
 {k:'kosher',t:'כשרות',s:'נדגיש בכל יעד בתי חב"ד ומסעדות שמתאימים לכם',multi:false,o:[
  ['none','לא רלוונטי','road2'],['veg','מספיק צמחוני','veg'],['nopork','בלי חזיר ופירות ים','fish'],['cert','רק עם תעודת כשרות','seal'],['chabad','קרוב לבית חב"ד','house']]}
];
let st=0, draft={};
const QIMG={who:'who',likes:'like',pace:'pace',budget:'budget',kosher:'kosher'};
const QMAP={veg:'vegetarian',cert:'certified',romantic:'romantic'};
const CR=window.VP_CREDITS||{};
const credit=k=>{const c=CR[k];return c?`צילום: ${esc(c.by)} · <a href="${esc(c.src)}" target="_blank" rel="noopener">${esc(c.lic)}</a>`:'';};

function renderTrack(){
 $('#qtrack').innerHTML=STEPS.map((_,i)=>(i?`<i class="${i<=st?'done':''}"></i>`:'')+`<b class="${i<st?'done':i===st?'cur':''}"></b>`).join('');
}
function renderStep(){
 const S=STEPS[st]; renderTrack();
 $('#qback').style.visibility=st?'visible':'hidden';
 $('#qnext').textContent=st===STEPS.length-1?'לבנות לי את המפה':'המשך';

 if(S.k==='party'){
  const fam=draft.who==='family';
  if(!draft.party||draft.partyFor!==draft.who)draft.party=fam?{ad:2,ch:2,inf:0}:{ad:draft.who==='seniors'?2:4,ch:0,inf:0};
  draft.partyFor=draft.who;const P=draft.party;
  const rows=fam?[['ad','מבוגרים','מגיל 12',1,6],['ch','ילדים','גילאי 2-11',0,6],['inf','תינוקות','עד גיל 2',0,3]]:[['ad','מטיילים','כולל אתכם',2,12]];
  $('#qbody').innerHTML=`<h2>${S.t}</h2><p class="sub">${S.s}</p><div class="party">${rows.map(r=>`<div class="prow"><div><b>${r[1]}</b><small>${r[2]}</small></div><div class="pctl"><button data-k="${r[0]}" data-d="-1" aria-label="פחות">−</button><span id="pv-${r[0]}">${P[r[0]]}</span><button data-k="${r[0]}" data-d="1" aria-label="עוד">+</button></div></div>`).join('')}</div>${fam?'<p class="agehint">ההגדרות לפי המקובל במלונות ובטיסות בווייטנאם. בהזמנה עצמה בודקים את תנאי המלון.</p>':''}`;
  $('#qbody').querySelectorAll('.pctl button').forEach(b=>b.onclick=()=>{const r=rows.find(x=>x[0]===b.dataset.k);P[r[0]]=Math.max(r[3],Math.min(r[4],P[r[0]]+ +b.dataset.d));$('#pv-'+r[0]).textContent=P[r[0]];});
  return;
 }
 if(S.k==='ages'){
  const single=['solo','romantic','couple'].includes(draft.who);
  // טווח וברירת מחדל לפי ההרכב
  const R={solo:[16,85,[28,28]],backpackers:[18,60,[22,30]],romantic:[18,85,[30,34]],couple:[18,85,[32,36]],family:[0,85,[5,42]],friends:[16,85,[25,32]],seniors:[50,90,[62,70]]}[draft.who]||[0,85,[25,35]];
  const [mn,mx]=R;
  let a=(draft.ages&&draft.agesFor===draft.who)?draft.ages:R[2];
  a=[Math.max(mn,Math.min(mx,a[0])),Math.max(mn,Math.min(mx,a[1]))];
  draft.ages=a;draft.agesFor=draft.who;
  const pct=v=>(v-mn)/(mx-mn)*100;
  $('#qbody').innerHTML=`<h2>${single?(draft.who==='solo'?'בן/בת כמה את/ה?':'בני כמה אתם?'):S.t}</h2><p class="sub">${single?'גיל אחד מספיק, או טווח אם יש פער':S.s}</p>
  <div class="ages"><div class="agebig" id="agebig"></div>
  <div class="dual"><div class="rail"></div><div class="fill" id="afill"></div>
  <input type="range" id="a1" min="${mn}" max="${mx}" value="${a[0]}" aria-label="הגיל הצעיר"><input type="range" id="a2" min="${mn}" max="${mx}" value="${a[1]}" aria-label="הגיל המבוגר"></div>
  <p class="agehint" id="agehint"></p></div>`;
  const up=()=>{let x=+$('#a1').value,y=+$('#a2').value;if(x>y)[x,y]=[y,x];draft.ages=[x,y];
   $('#agebig').textContent=x===y?`${x}`:`${x} - ${y}`;
   $('#afill').style.left=pct(x)+'%';$('#afill').style.width=(pct(y)-pct(x))+'%';
   $('#agehint').textContent=x<6?'עם פעוטות: נסמן יעדים ומסלולים נוחים במיוחד':x<12?'עם ילדים: נסמן יעדים שפחות מתאימים לגילאים צעירים':y>=65?'נעדיף מעברים נוחים ופחות טרקים מאתגרים':'';};
  $('#a1').oninput=up;$('#a2').oninput=up;up();return;
 }
 if(S.k==='when'){
  const m=+draft.month||0;
  $('#qbody').innerHTML=`<h2>${S.t}</h2><p class="sub">${S.s}</p><div class="months">${MON.map((n,i)=>`<button class="mo${m===i+1?' on':''}" data-m="${i+1}">${n}</button>`).join('')}<button class="mo wide${draft.month===0?' on':''}" data-m="0">עוד לא יודעים</button></div>
  <details class="qdates"${draft.d1?' open':''}><summary>יש לי תאריכים מדויקים</summary><div><label>הלוך<input type="date" id="qd1" value="${draft.d1||''}"></label><label>חזור<input type="date" id="qd2" value="${draft.d2||''}"></label></div></details>`;
  $('#qbody').querySelectorAll('.mo').forEach(b=>b.onclick=()=>{draft.month=+b.dataset.m;$('#qbody').querySelectorAll('.mo').forEach(x=>x.classList.toggle('on',x===b));});
  const dd=()=>{const a=$('#qd1').value,b=$('#qd2').value;draft.d1=a;draft.d2=b;if(a){draft.month=+a.slice(5,7);$('#qbody').querySelectorAll('.mo').forEach(x=>x.classList.toggle('on',+x.dataset.m===draft.month));}};
  $('#qd1').onchange=dd;$('#qd2').onchange=dd;return;
 }
 const cur=draft[S.k];
 $('#qbody').innerHTML=`<h2>${S.t}</h2><p class="sub">${S.s}</p><div class="opts">${S.o.map((o,i)=>{
  const on=S.multi?(cur||[]).includes(o[0]):cur===o[0];
  return `<button class="opt${on?' on':''}" data-v="${o[0]}" style="animation-delay:${i*45}ms"><img src="img/quiz/${QIMG[S.k]}-${QMAP[o[0]]||o[0]}.webp" alt="" loading="lazy"><span>${o[1]}</span>${o[3]?`<small>${o[3]}</small>`:''}</button>`}).join('')}</div>`;
 $('#qbody').querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
  const v=b.dataset.v;
  if(S.multi){const a=new Set(draft[S.k]||[]);a.has(v)?a.delete(v):a.add(v);draft[S.k]=[...a];b.classList.toggle('on');}
  else{draft[S.k]=v;$('#qbody').querySelectorAll('.opt').forEach(x=>x.classList.toggle('on',x===b));setTimeout(next,260);}
 });
}
const skipStep=k=>k==='party'&&['solo','romantic','couple'].includes(draft.who);
function next(){
 const S=STEPS[st];
 if(S.k!=='ages'&&S.k!=='party'&&S.k!=='when'&&!S.multi&&!draft[S.k]){$('#qnext').animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:260});return;}
 if(st<STEPS.length-1){st++;if(skipStep(STEPS[st].k))st++;renderStep();}else finish();
}
function finish(){prof={...draft,likes:draft.likes||[]};if(prof.d1&&prof.d2){const n=Math.round((new Date(prof.d2)-new Date(prof.d1))/864e5);if(n>=3&&n<=40){R.days=Math.min(35,Math.max(5,n));saveR();}}save();closeQuiz();applyProfile();}
function openQuiz(){draft=prof?{...prof}:{};st=0;$('#quiz').hidden=false;renderStep();}
function closeQuiz(){$('#quiz').hidden=true;}
$('#qnext').onclick=next;
$('#qback').onclick=()=>{if(st){st--;if(skipStep(STEPS[st].k))st--;renderStep();}};
$('#qskip').onclick=()=>{closeQuiz();if(!prof){prof={skipped:true,likes:[]};save();}applyProfile();};
$('#meBtn').onclick=openQuiz;

const WHO={solo:'יחיד/ה',backpackers:'תרמילאים',romantic:'זוג רומנטי',couple:'זוג',family:'משפחה',friends:'חברים',seniors:'גיל הזהב'};
function applyProfile(){
 const set=prof&&!prof.skipped;
 $('#meBtn').classList.toggle('set',!!set);
 $('#meLabel').textContent=set?`${WHO[prof.who]||'הפרופיל שלי'} · עריכה`:'מי אתם?';
 renderFilters();refreshPins();
 if(curDest)showDest(curDest,false);
}

/* ---------- המלצת ימים ---------- */
function recDays(d){
 let n=d.days[1];const why=[];
 if(prof&&!prof.skipped){
  if(prof.pace==='slow'){n=Math.min(d.days[2],n+1);why.push('קצב רגוע');}
  if(prof.pace==='fast'){n=d.days[0];why.push('קצב אינטנסיבי');}
  const hit=(prof.likes||[]).filter(t=>d.tags.includes(t));
  if(hit.length>=2&&prof.pace!=='fast'){n=Math.min(d.days[2],n+1);why.push('מתאים למה שאתם אוהבים');}
  if(prof.who==='family'&&d.id==='hagiang'){why.push('דורש רכיבה ארוכה על אופנוע - פחות מתאים לילדים צעירים');}
 }
 return {n,why};
}
const score=d=>prof&&!prof.skipped?(prof.likes||[]).filter(t=>d.tags.includes(t)).length:0;


/* ---------- תוכן יעד ---------- */
const KL={cert:['בהשגחה','בית חב"ד עם אוכל כשר בהשגחת Kosher Vietnam (KV)'],near:['קרוב','אין במקום, אבל יש בית חב"ד קרוב'],none:['אין במקום','אין בית חב"ד או מסעדה כשרה ביעד']};
const navQ=(q)=>q+', Vietnam';
const gmaps=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(navQ(q));
const waze=q=>'https://waze.com/ul?q='+encodeURIComponent(navQ(q))+'&navigate=yes';
/* ---------- עונה וחודש ---------- */
const MON=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
const curMonth=()=>prof&&prof.month?+prof.month:null;
const SVERD={G:'מצוין לביקור',O:'אפשרי, עם הסתייגות',B:'פחות מומלץ'};
function seasonOf(d,m=curMonth()){const S=(window.VP_SEASON||{})[d.id];if(!S||!m)return null;return {g:S.m[m-1],t:(S.t||{})[m]};}
function attSeason(did,i,m=curMonth()){const r=(((window.VP_SEASON||{})[did]||{}).a||{})[i];if(!r||!m)return null;
 if(r.on&&!r.on.includes(m))return {off:1,t:r.t};if(r.soft&&r.soft.includes(m))return {soft:1,t:r.t};return null;}
function setMonth(m){if(!prof)prof={skipped:true,likes:[]};prof.month=m;save();applyProfile();if(R.stops.length&&document.querySelector('.tab.on')?.dataset.view==='route')showRoute();}

/* ---------- הטיול שלי: אטרקציות שמורות ---------- */
let SV={};try{SV=JSON.parse(localStorage.getItem('vp_saved')||'{}')}catch(e){}
const saveSV=()=>{try{localStorage.setItem('vp_saved',JSON.stringify(SV))}catch(e){}tcount();};
const isSaved=(did,i)=>(SV[did]||[]).includes(i);
function toggleSave(did,i){const a=new Set(SV[did]||[]);a.has(i)?a.delete(i):a.add(i);SV[did]=[...a].sort((x,y)=>x-y);if(!SV[did].length)delete SV[did];saveSV();}
function tcount(){const n=Object.values(SV).reduce((a,v)=>a+v.length,0)+(R.stops.length?1:0);const b=$('#tcount');if(b){b.hidden=!n;b.textContent=Object.values(SV).reduce((a,v)=>a+v.length,0)||'✓';}}
const saveBtn=(did,i)=>`<button class="savebtn${isSaved(did,i)?' on':''}" data-sd="${did}" data-si="${i}" type="button">${isSaved(did,i)?'✓ בטיול שלי':'+ להוסיף לטיול שלי'}</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('.savebtn');if(!b)return;e.stopPropagation();toggleSave(b.dataset.sd,+b.dataset.si);
 document.querySelectorAll(`.savebtn[data-sd="${b.dataset.sd}"][data-si="${b.dataset.si}"]`).forEach(x=>{const on=isSaved(b.dataset.sd,+b.dataset.si);x.classList.toggle('on',on);x.textContent=on?'✓ בטיול שלי':'+ להוסיף לטיול שלי';});},true);

/* ---------- אטרקציות: קושי, גיל, מיקום ---------- */
function ATT(d){const C=(window.VP_CONTENT||{})[d.id]||{do:[]};const A=(window.VP_ATTR||{})[d.id]||[];const K=(window.VP_COST||{})[d.id]||[];const M=(window.VP_MORE||{})[d.id]||[];
 const ex=i=>({did:d.id,c:K[i],mo:M[i],ss:attSeason(d.id,i)});
 const L=C.do.map((x,i)=>({...(A[i]||{}),n:x[0],t:x[1],i,...ex(i)}));
 A.slice(C.do.length).forEach((a,j)=>{const i=C.do.length+j;L.push({...a,i,...ex(i),extra:1});});return L;}
const LV={1:'קל',2:'בינוני',3:'מאתגר'};
function youngest(){if(!prof||prof.skipped)return null;const P=prof.party;if(prof.who==='family'&&P&&P.inf)return 1;return prof.ages?prof.ages[0]:null;}
function ageNote(x){const y=youngest();const lim=x.m||x.r||0;
 if(y==null||y>=lim)return null;
 return x.m?'לא מתאים לצעיר בקבוצה':'פחות מתאים לגיל '+y;}
function meta(x){
 const age=x.m?'מגיל '+x.m:x.r?'מומלץ מגיל '+x.r:'מכל גיל';const w=ageNote(x);
 const m=curMonth();const ssl=x.ss?(x.ss.off?`<i class="soff">לא בעונה ב${MON[m-1]}</i>`:`<i class="ssoft">פחות מומלץ ב${MON[m-1]}</i>`):'';
 return `<div class="meta">${ssl}${x.boat?`<i class="boat">${esc(x.boat)}</i>`:''}<i class="lv l${x.lv||1}">${LV[x.lv||1]}</i><i class="age${w?' warn':''}">${age}</i>${x.dur?`<i>${esc(x.dur)}</i>`:''}${x.c?`<i class="cost">${esc(x.c)}</i>`:''}${w?`<em>${w}</em>`:''}</div>`;}
const navBtns=x=>x.boat?'':`<a href="${esc(gmaps(x.q||x.n))}" target="_blank" rel="noopener">גוגל מפות</a><a href="${esc(waze(x.q||x.n))}" target="_blank" rel="noopener">Waze</a>`;
function more(x){return `<div class="more">${x.ss?`<p class="sst${x.ss.off?' off':''}">${esc(x.ss.t)}</p>`:''}${x.mo?`<p class="mo">${esc(x.mo)}</p>`:''}${x.x?`<p class="mx">${esc(x.x)}</p>`:''}<div class="nav">${saveBtn(x.did,x.i)}${navBtns(x)}</div>${x.c?'<small>המחירים משוערים ומשתנים. כדאי לבדוק לפני ההגעה.</small>':''}</div>`;}

/* ---------- ציון התאמה ---------- */
const KIDOK=['phuquoc','danang','hoian','halong','nhatrang'];
function match(d){
 if(!prof||prof.skipped)return null;
 const likes=prof.likes||[];const hit=likes.filter(t=>d.tags.includes(t));
 let s=55;const plus=[],minus=[];
 if(likes.length){s+=Math.round(38*Math.min(1,hit.length/Math.min(likes.length,3)))-12;
  if(hit.length)plus.push('יש כאן '+hit.map(t=>TAGS[t]).join(', '));else minus.push('לא בדיוק מה שאתם מחפשים');}
 if((VAL[d.id]||0)>=8){s+=5;plus.push('מהיעדים הבולטים בווייטנאם');}
 const w=prof.who;
 if(kidsYoung()){if(d.id==='hagiang'){s-=40;minus.push('ימים ארוכים על אופנוע בהרים, קשה עם ילדים צעירים');}
  else if(d.id==='caobang'){s-=12;minus.push('נסיעות ארוכות מאוד');}
  else if(KIDOK.includes(d.id)){s+=8;plus.push('נוח מאוד עם ילדים');}}
 if(w==='seniors'&&MOUNT[d.id]){s-=10;minus.push('דרכים הרריות ונסיעות ארוכות');}
 if(w==='backpackers'&&['hagiang','phongnha','dalat'].includes(d.id)){s+=8;plus.push('אהוב מאוד על תרמילאים');}
 if(w==='romantic'&&['hoian','phuquoc','halong','dalat','condao'].includes(d.id)){s+=8;plus.push('רומנטי במיוחד');}
 if(w==='friends'&&d.tags.includes('nightlife')){s+=5;plus.push('יש לאן לצאת בערב');}
 const y=youngest();
 if(y!=null){const A=ATT(d);const bad=A.reduce((a,x)=>a+(ageNote(x)?(x.m?1:.5):0),0),ok=A.length-bad;
  if(ok/A.length<.6){s-=10;minus.push('חלק מהאטרקציות לא מתאימות לגיל '+y);}
  else if(y<12&&ok===A.length){s+=4;plus.push('כל האטרקציות מתאימות לגילאים שלכם');}}
 if(prof.kosher==='cert'||prof.kosher==='chabad'){const k=((window.VP_CONTENT||{})[d.id]||{}).kosher||{};
  if(k.level==='cert'){s+=7;plus.push('יש בית חב"ד עם אוכל כשר');}else if(k.level==='none'){s-=8;minus.push('אין אוכל כשר במקום');}}
 const so=seasonOf(d);if(so){if(so.g==='G'){s+=8;plus.push('עונה מצוינת ב'+MON[curMonth()-1]);}else if(so.g==='B'){s-=16;minus.push('פחות מומלץ ב'+MON[curMonth()-1]+(so.t?': '+so.t.split('.')[0]:''));}}
 if(prof.pace==='fast'&&d.days[0]>=3){s-=5;minus.push('דורש כמה ימים כדי ליהנות');}
 s=Math.max(18,Math.min(98,s));
 return {p:s,l:s>=80?'התאמה גבוהה':s>=62?'התאמה טובה':s>=45?'התאמה חלקית':'פחות מתאים לכם',plus,minus};
}
function matchBox(d){const m=match(d);
 if(!m)return `<button class="matchbox empty" data-quiz>${svg('heart')}<span><b>כמה ${esc(d.he)} מתאים לכם?</b><small>עונים על כמה שאלות ומקבלים ציון התאמה לכל יעד</small></span></button>`;
 return `<section class="matchbox" style="--p:${m.p};--c:${m.p>=62?'var(--jade)':m.p>=45?'var(--gold)':'var(--ember)'}"><div class="ring"><b>${m.p}</b><small>%</small></div><div><h4>${m.l}</h4>
 <ul>${m.plus.map(t=>`<li class="pl">${esc(t)}</li>`).join('')}${m.minus.map(t=>`<li class="mi">${esc(t)}</li>`).join('')}</ul><small>לפי ההרכב וההעדפות ששמרתם</small></div></section>`;}

/* ---------- איפה אוכלים ---------- */
const PR={1:'זול',2:'בינוני',3:'יקר'};
function food(d){const F=(window.VP_FOOD||{})[d.id]||{};const dish=(window.VP_DISH||{})[d.id];const S=window.VP_FOOD_SRC;
 const row=(r,cls)=>{const im=window.VP_DISHOF?window.VP_DISHOF(r[0]+' '+r[1]):null;return `<li class="${cls}${im?' wim':''}">${im?`<img class="dimg" src="${esc(im.s)}" data-u="${esc(im.u)}" data-by="${esc(im.by)}" data-lic="${esc(im.lic)}" data-src="${esc(im.src)}" alt="" loading="lazy" title="המנה, לא המסעדה עצמה">`:''}<a href="${esc(gmaps(r[0].replace(/\(.*\)/,'')+' '+d.en))}" target="_blank" rel="noopener"><b>${esc(r[0])}</b><span>${esc(r[1])}</span></a><i class="pr p${r[2]}">${PR[r[2]]}</i></li>`;};
 const grp=(t,list,cls,sub)=>list&&list.length?`<h4 class="fh ${cls}">${t}${sub?`<small>${sub}</small>`:''}</h4><ul class="food">${list.map(r=>row(r,cls)).join('')}</ul>`:'';
 const any=F.star||F.bib||F.fam||F.loc;
 if(!dish&&!any)return '';
 const kos=prof&&['cert','chabad'].includes(prof.kosher);
 return `<section class="eat"><h3>איפה אוכלים</h3>${dish?`<p class="dish"><b>מה לטעום:</b> ${esc(dish)}</p>`:''}
 ${kos?'<p class="fnote">המסעדות כאן אינן כשרות. את האפשרויות הכשרות תמצאו בתיבת הכשרות למעלה.</p>':''}
 ${F.loc?`${grp('מה המקומיים ממליצים',F.loc.map(r=>[r[0],r[1],r[2]]),'loc','מתוך מדריכי אוכל וייטנאמיים')}<p class="fnote">מקורות: ${(window.VP_FOOD_LOC_SRC||[]).map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join(' · ')}</p>`:''}
 ${grp('כוכב מישלן',F.star,'st','ארוחה מיוחדת. מזמינים מראש')}${grp('כוכב ירוק של מישלן',F.green,'gr','מסעדות עם דגש על קיימות')}${grp('ביב גורמן: טעים וזול',F.bib,'bib','בחירות מישלן לאוכל טוב במחיר נמוך')}${grp('מוסדות מפורסמים',F.fam,'fam','')}
 ${any?`<p class="fnote">לחיצה פותחת את המקום בגוגל מפות, עם הדירוג והביקורות העדכניים.${F.star||F.bib?` מקור: <a href="${esc(S[1])}" target="_blank" rel="noopener">${esc(S[0])}</a>.`:''}</p>`:''}</section>`;}

/* ---------- איך מגיעים ---------- */
function getto(d,C){const G=(window.VP_GET||{})[d.id];const B=window.VP_BOOK||{};
 if(!G)return `<div class="facts"><div><h4>איך מגיעים</h4><p>${esc(C.getting)}</p></div></div>`;
 return `<section class="getto"><h3>איך מגיעים</h3><p class="gsum">${esc(C.getting)}</p>
 ${G.map((g,i)=>`<details class="gopt"${i===0?' open':''}><summary><span class="gic">${svg(g.ic)}</span><span><b>${esc(g.m)}</b><small>${esc(g.f)}</small></span><span class="gt">${esc(g.t)}</span></summary>
  <div class="gbody"><p class="gp">מחיר משוער: ${esc(g.p)}</p><p class="pro"><b>יתרון</b>${esc(g.pro)}</p><p class="con"><b>חיסרון</b>${esc(g.con)}</p>
  <div class="gbook"><span>איפה מזמינים:</span>${g.b.map(k=>B[k]?`<a href="${esc(B[k][1])}" target="_blank" rel="noopener">${esc(B[k][0])}</a>`:'').join('')}</div></div></details>`).join('')}
 <small class="gnote">זמנים ומחירים משוערים. המחיר והלו"ז העדכניים באתר ההזמנה.</small></section>`;}

/* ---------- עונה ומזג אוויר ביעד ---------- */
function whenBox(d,C){
 const m=curMonth();const so=seasonOf(d);const S=(window.VP_SEASON||{})[d.id]||{m:''};const CL=(window.VP_CLIM||{})[d.id];
 const maxR=CL?Math.max(...CL.map(c=>c[2]),1):1;
 const chart=CL?`<div class="clim" aria-label="ממוצעים חודשיים">${CL.map((c,i)=>`<button class="cm g-${S.m[i]||'O'}${m===i+1?' on':''}" data-m="${i+1}" title="${MON[i]}: ${c[0]}° ביום, ${c[1]}° בלילה, ${c[3]} ימי גשם"><b>${c[0]}°</b><span class="rb" style="height:${Math.max(3,Math.round(c[2]/maxR*54))}px"></span><small>${MON[i].slice(0,3)}</small></button>`).join('')}</div>
 <p class="clegend"><i class="g-G"></i>עונה מצוינת <i class="g-O"></i>אפשרי <i class="g-B"></i>פחות מומלץ <span>· עמודה כחולה: כמות גשם · מספר: טמפרטורת יום ממוצעת</span></p>`:'';
 const c=CL&&m?CL[m-1]:null;
 return `<section class="when"><h3>מתי לבוא ומזג אוויר</h3>
 ${so?`<div class="sv g-${so.g}"><b>${MON[m-1]}: ${SVERD[so.g]}</b>${c?`<span>בערך ${c[0]}° ביום ו-${c[1]}° בלילה, כ-${c[3]} ימי גשם בחודש</span>`:''}${so.t?`<p>${esc(so.t)}</p>`:''}</div>`:`<p class="pickm">בחרו חודש, ונתאים את ההמלצות למזג האוויר:</p>`}
 ${chart}<p class="sline">${esc(C.season)}</p>
 <div class="wnow" id="wnow" data-id="${d.id}"></div>
 <small class="csrc">ממוצעים לפי נתוני ERA5 בשנים 2019-2024 (Open-Meteo, CC BY 4.0). תחזית: MET Norway, CC BY 4.0.</small></section>`;}
function bindWhen(d){document.querySelectorAll('#pdest .clim .cm').forEach(b=>b.onclick=()=>setMonth(+b.dataset.m));loadNow(d);}

/* ---------- מזג אוויר חי (MET Norway) ---------- */
const WXI=s=>{s=s||'';return s.includes('thunder')?'⛈':s.includes('snow')||s.includes('sleet')?'🌨':s.includes('rainshowers')?'🌦':s.includes('rain')?'🌧':s.includes('fog')?'🌫':s.includes('partlycloudy')?'⛅':s.includes('fair')?'🌤':s.includes('cloudy')?'☁️':s.includes('clearsky')?'☀️':'·';};
const wxMem={};
async function wxGet(d){
 if(wxMem[d.id])return wxMem[d.id];
 try{const c=JSON.parse(localStorage.getItem('vp_wx_'+d.id)||'null');if(c&&c.exp>Date.now())return wxMem[d.id]=c.v;}catch(e){}
 const [lo,la]=d.ll;const r=await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${la.toFixed(3)}&lon=${lo.toFixed(3)}`);
 if(!r.ok)throw new Error('wx');const j=await r.json();const ts=j.properties.timeseries;
 const now=ts[0];const v={t:Math.round(now.data.instant.details.air_temperature),s:(now.data.next_1_hours||now.data.next_6_hours||{}).summary?.symbol_code,days:[]};
 const by={};for(const x of ts){const loc=new Date(new Date(x.time).getTime()+7*36e5);const k=loc.toISOString().slice(0,10);const h=loc.getUTCHours();const t=x.data.instant.details.air_temperature;
  const o=by[k]=by[k]||{mx:-99,mn:99,s:null,p:0};o.mx=Math.max(o.mx,t);o.mn=Math.min(o.mn,t);if(h>=11&&h<=14&&!o.s)o.s=(x.data.next_6_hours||x.data.next_1_hours||{}).summary?.symbol_code;o.p+=(x.data.next_1_hours?.details?.precipitation_amount||0);}
 v.days=Object.entries(by).slice(0,5).map(([k,o])=>({k,mx:Math.round(o.mx),mn:Math.round(o.mn),s:o.s}));
 const exp=Date.parse(r.headers.get('Expires')||'')||Date.now()+36e5;try{localStorage.setItem('vp_wx_'+d.id,JSON.stringify({exp,v}))}catch(e){}
 return wxMem[d.id]=v;}
const DN=['א\'','ב\'','ג\'','ד\'','ה\'','ו\'','ש\''];
async function loadNow(d){const el=document.getElementById('wnow');if(!el)return;
 try{const v=await wxGet(d);if(el.dataset.id!==d.id)return;
  el.innerHTML=`<div class="wcur"><span class="wi">${WXI(v.s)}</span><b>${v.t}°</b><small>עכשיו ב${esc(d.he)}</small></div><div class="wdays">${v.days.map((x,i)=>`<div><small>${i?'יום '+DN[new Date(x.k).getUTCDay()]:'היום'}</small><span>${WXI(x.s)}</span><b>${x.mx}°</b><i>${x.mn}°</i></div>`).join('')}</div>`;}
 catch(e){el.innerHTML='';}}
let wxOn=false;
async function wxMap(){wxOn=!wxOn;$('#wxBtn').classList.toggle('on',wxOn);document.body.classList.toggle('wx-on',wxOn);
 if(!wxOn)return;for(const d of D){const el=pins[d.id];if(!el||el.querySelector('.wx'))continue;
  try{const v=await wxGet(d);const b=document.createElement('span');b.className='wx';b.textContent=WXI(v.s)+' '+v.t+'°';el.appendChild(b);}catch(e){}
  await new Promise(r=>setTimeout(r,120));}}

/* ---------- מדריך שייטים בהאלונג ---------- */
function cruiseBox(){const K=window.VP_CRUISE;if(!K)return '';
 const card=(o,cls)=>`<div class="ccard ${cls||''}${o.rec?' rec':''}"><b>${esc(o.n)}${o.rec?'<em>הכי נפוץ</em>':''}</b>${o.p?`<span class="cp">${esc(o.p)}</span>`:''}<p>${esc(o.t)}</p>${o.f?`<small>${esc(o.f)}</small>`:''}</div>`;
 return `<section class="cruise"><h3>מדריך השייטים</h3><p>${esc(K.intro)}</p>
 <div class="cgal">${K.img.map((m,i)=>`<figure><img src="${esc(m.u)}" alt="${esc(m.cap)}" data-ci="${i}" loading="lazy"><figcaption>${esc(m.cap)}</figcaption></figure>`).join('')}</div>
 <h4>לאן שטים</h4><div class="cgrid">${K.areas.map(o=>card(o,'area')).join('')}</div>
 <h4>כמה זמן</h4><div class="cgrid">${K.len.map(o=>card(o)).join('')}</div>
 <h4>איזו סירה</h4><div class="cgrid">${K.tiers.map(o=>card(o,'tier')).join('')}</div>
 <h4>מה עושים בשייט</h4><ul class="cdo">${K.doing.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 <h4>איך בוחרים נכון</h4><ul class="tl">${K.tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 <small class="gnote">המחירים משוערים, לאדם בחדר זוגי, ומשתנים לפי עונה וסירה.</small></section>`;}
function bindCruise(){const K=window.VP_CRUISE;if(!K)return;const L=K.img.map(m=>({u:m.u,cap:m.cap,by:m.by,lic:m.lic,src:m.src}));
 document.querySelectorAll('#pdest .cgal img').forEach(im=>{im.style.cursor='zoom-in';im.onclick=()=>lightbox(L,+im.dataset.ci);});}
let zoneMk=[];
function showZones(){if(!map||!window.VP_CRUISE)return;const K=window.VP_CRUISE;
 const fc={type:'FeatureCollection',features:K.zones.map(z=>({type:'Feature',properties:{c:z.c},geometry:{type:'Polygon',coordinates:[[...z.p,z.p[0]]]}}))};
 try{if(map.getSource('zones'))map.getSource('zones').setData(fc);else{map.addSource('zones',{type:'geojson',data:fc});
  map.addLayer({id:'zones-f',type:'fill',source:'zones',paint:{'fill-color':['get','c'],'fill-opacity':.14}});
  map.addLayer({id:'zones-l',type:'line',source:'zones',paint:{'line-color':['get','c'],'line-width':2,'line-dasharray':[2,2],'line-opacity':.8}});}}catch(e){}
 const lab=(ll,t,c,cls)=>{const el=document.createElement('div');el.className=cls;el.style.setProperty('--zc',c);el.textContent=t;zoneMk.push(new maplibregl.Marker({element:el}).setLngLat(ll).addTo(map));};
 K.zones.forEach(z=>{const n=z.p.length;const ll=[z.p.reduce((a,p)=>a+p[0],0)/n,z.p.reduce((a,p)=>a+p[1],0)/n-.03];lab(ll,z.n,z.c,'zlab');});
 K.ports.forEach(p=>lab([p[0],p[1]],'⚓ '+p[2],'#fff','plab'));}
function clearZones(){zoneMk.forEach(m=>m.remove());zoneMk=[];try{if(map&&map.getSource&&map.getSource('zones'))map.getSource('zones').setData({type:'FeatureCollection',features:[]});}catch(e){}}

/* ---------- קניות ועיסויים ---------- */
const SOUVD=[['hoian'],['hue','hoian','hanoi'],['hanoi','hcmc'],['hanoi'],['dalat','hcmc','hanoi'],['sapa','hagiang'],['phuquoc'],['hcmc','hanoi']];
const souvCard=(o,i)=>`<figure class="souv"><img src="${esc(o.img.u)}" alt="${esc(o.n)}" data-si="${i}" loading="lazy"><figcaption><b>${esc(o.n)}</b><span>${esc(o.t)}</span><small>צילום: ${esc(o.img.by)} · <a href="${esc(o.img.src)}" target="_blank" rel="noopener">${esc(o.img.lic)}</a></small></figcaption></figure>`;
function shopBox(d){const S=(window.VP_SHOP||{})[d.id];const SP=(window.VP_SPA||{})[d.id];const SV_=(window.VP_SOUV||[]).map((o,i)=>[o,i]).filter(([o,i])=>(SOUVD[i]||[]).includes(d.id));
 if(!S&&!SP)return '';
 return `<section class="shop"><h3>קניות ומזכרות</h3>${S?`<p>${esc(S)}</p>`:''}
 ${SV_.length?`<div class="souvs">${SV_.map(([o,i])=>souvCard(o,i)).join('')}</div>`:''}
 ${SP?`<h3>עיסוי טוב</h3><p class="fnote">מקומות שמופיעים בכמה רשימות המלצה של אתרים וייטנאמיים, ולא רק באתרים לתיירים.</p><ul class="food">${SP.map(r=>`<li><a href="${esc(gmaps(r[0]+' '+r[1].replace(/,.*$/,'').replace(/\(.*\)/,'')+' '+d.en))}" target="_blank" rel="noopener"><b>${esc(r[0])}</b><span>${esc(r[2])}</span><small class="addr">${esc(r[1])}</small></a><i class="pr p${r[3]}">${PR[r[3]]}</i></li>`).join('')}</ul><p class="fnote">מקורות: ${(window.VP_SPA_SRC||[]).map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join(' · ')}</p><p class="fnote">${esc(window.VP_SPA_TIPS||'')}</p>`:''}</section>`;}
document.addEventListener('click',e=>{const im=e.target.closest('.dimg');if(!im)return;lightbox([{u:im.dataset.u,cap:'המנה (צילום להמחשה, לא מהמסעדה)',by:im.dataset.by,lic:im.dataset.lic,src:im.dataset.src}],0);});
function bindSouv(){const L=(window.VP_SOUV||[]).map(o=>({u:o.img.u,cap:o.n,by:o.img.by,lic:o.img.lic,src:o.img.src}));
 document.querySelectorAll('.souv img').forEach(im=>{im.style.cursor='zoom-in';im.onclick=()=>lightbox(L,+im.dataset.si);});}

function body(d){
 const C=(window.VP_CONTENT||{})[d.id];if(!C)return '';
 const kpref=prof&&prof.kosher&&prof.kosher!=='none';
 const kskip=prof&&prof.kosher==='none';
 const k=C.kosher||{level:'none',note:''};
 const kbox=`<section class="kbox lv-${k.level}${kpref?' pref':''}"><div class="khead"><b>כשרות</b><span class="klv">${KL[k.level][0]}</span></div>
  ${k.name?`<p class="kname">${esc(k.name)}</p><p class="kaddr">${esc(k.addr)}</p><div class="nav"><a href="${esc(gmaps(k.q||k.addr))}" target="_blank" rel="noopener">גוגל מפות</a><a href="${esc(waze(k.q||k.addr))}" target="_blank" rel="noopener">Waze</a></div>`:''}
  <p>${esc(k.note)}</p>${k.src?`<a href="${esc(k.src[1])}" target="_blank" rel="noopener">${esc(k.src[0])} ↗</a>`:''}
  <small>נבדק ב${esc(window.VP_CHECKED||'')}. כדאי לאמת מול הבית לפני ההגעה.</small></section>`;
 const kids=C.kids&&prof&&prof.who==='family'?`<p class="kids"><b>עם ילדים:</b> ${esc(C.kids)}</p>`:'';
 const src=[...(C.sources||[]),...(k.src?[]:[])];
 return `${kpref&&!kskip?kbox:''}
 ${matchBox(d)}
 <h3>מה עושים <small class="gcount">${ATT(d).length}</small></h3><p class="maphint">${svg('road')}<span>כל המקומות מסומנים במספרים על המפה. לוחצים על מקום כדי לראות אותו.</span></p><ol class="todo">${ATT(d).map(x=>{const im=photos(d).find(e=>e.a===x.i);return `<li data-i="${x.i}" class="${im?'wimg':''}${x.ss&&x.ss.off?' off':''}"><b>${esc(x.n)}<u aria-hidden="true">⌄</u></b><span>${esc(x.t)}</span>${meta(x)}${more(x)}${im?`<button class="tthumb" data-g="${esc(im.u)}"><img src="${esc(im.s)}" alt="${esc(x.n)}" loading="lazy"></button>`:''}</li>`}).join('')}</ol>
 ${kids}
 ${d.id==='halong'?cruiseBox():''}
 ${whenBox(d,C)}
 ${getto(d,C)}
 ${kpref||kskip?'':kbox}
 ${food(d)}
 ${shopBox(d)}
 <h3>תמונות <small class="gcount">${photos(d).length}</small></h3><div class="gal">${photos(d).slice(1).map(e=>`<figure><img src="${esc(e.s)}" data-g="${esc(e.u)}" alt="${esc(e.cap)}" loading="lazy"><figcaption><b>${esc(e.cap)}</b> · צילום: ${esc(e.by||'')} · <a href="${esc(e.src||'#')}" target="_blank" rel="noopener">${esc(e.lic||'')}</a></figcaption></figure>`).join('')}</div>
 ${src.length?`<p class="srcs">מקורות: ${src.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(' · ')}</p>`:''}
 ${hotels(d)}`;
}



/* ---------- תמונות והגדלה ---------- */
const EX=d=>(window.VP_EXTRA||{})[d.id]||[];
function photos(d){const C=(window.VP_CONTENT||{})[d.id];const ln=(window.VP_LOCAL||{})[d.id]||[];
 const loc=k=>{const c=CR[k]||{};return{u:'img/dest/'+k+'.webp',s:'img/dest/s/'+k+'.webp',by:c.by,lic:c.lic,src:c.src};};
 const cap=a=>a!=null&&C&&C.do[a]?C.do[a][0]:d.he;
 return [{...loc(d.id+'-hero'),cap:d.he,a:null},...ln.map(([n,a])=>({...loc(d.id+'-'+n),cap:cap(a),a})),...EX(d).map(e=>({u:e.u,s:e.s,cap:cap(e.a),a:e.a,by:e.by,lic:e.lic,src:e.src}))];}
function lightbox(list,start){
 let lb=document.getElementById('lb');if(!lb){lb=document.createElement('div');lb.id='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');document.body.appendChild(lb);}
 lb.innerHTML=`<button class="lbx" aria-label="סגירה">✕</button><div class="lbs">${list.map(p=>`<figure><img src="${esc(p.u)}" alt="${esc(p.cap)}" loading="lazy"><figcaption><b>${esc(p.cap)}</b>${p.by?` · צילום: ${esc(p.by)} · <a href="${esc(p.src)}" target="_blank" rel="noopener">${esc(p.lic)}</a>`:''}</figcaption></figure>`).join('')}</div><button class="lbp" aria-label="הקודמת">›</button><button class="lbn" aria-label="הבאה">‹</button><div class="lbc"></div>`;
 lb.hidden=false;document.body.classList.add('lb-open');
 const s=lb.querySelector('.lbs'),figs=[...s.children];const go=i=>{i=Math.max(0,Math.min(figs.length-1,i));figs[i].scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});};
 const cur=()=>{const r=s.getBoundingClientRect();let b=0,bd=1e9;figs.forEach((f,i)=>{const d=Math.abs(f.getBoundingClientRect().left-r.left);if(d<bd){bd=d;b=i;}});return b;};
 const cnt=()=>lb.querySelector('.lbc').textContent=(cur()+1)+' / '+figs.length;
 s.addEventListener('scroll',()=>requestAnimationFrame(cnt));
 requestAnimationFrame(()=>{figs[start].scrollIntoView({inline:'center',block:'nearest'});cnt();});
 const close=()=>{lb.hidden=true;document.body.classList.remove('lb-open');document.removeEventListener('keydown',key);};
 const key=e=>{if(e.key==='Escape')close();if(e.key==='ArrowLeft')go(cur()+1);if(e.key==='ArrowRight')go(cur()-1);};
 document.addEventListener('keydown',key);
 lb.querySelector('.lbx').onclick=close;lb.querySelector('.lbn').onclick=()=>go(cur()+1);lb.querySelector('.lbp').onclick=()=>go(cur()-1);
}
function bindPhotos(d){
 const list=photos(d);
 document.querySelectorAll('#pdest .hero img,#pdest .gal img,#pdest .tthumb').forEach(el=>{el.style.cursor='zoom-in';el.onclick=()=>{const u=el.dataset.g||el.getAttribute('src');let i=list.findIndex(p=>p.u===u);lightbox(list,i<0?0:i);};});
}

/* ---------- מלונות ---------- */
const AFF={bookingAid:''};
const TIER={low:['חסכוני','עד 40 דולר'],mid:['בינוני','40-120 דולר'],high:['מפנק','מעל 120 דולר']};
const PRICE={low:'0-40',mid:'40-120',high:'120-2000'};
function party(){const w=prof&&prof.who;const P=prof&&prof.party;
 if(w==='solo')return{ad:1,ch:[]};if(['romantic','couple'].includes(w)||!w)return{ad:2,ch:[]};
 if(P)return{ad:P.ad,ch:[...Array(P.ch||0).fill(7),...Array(P.inf||0).fill(1)]};
 return w==='family'?{ad:2,ch:[7,7]}:{ad:2,ch:[]};}
function bk(q,tier){const p=party();let u='https://www.booking.com/searchresults.he.html?ss='+encodeURIComponent(q)+'&group_adults='+p.ad+'&no_rooms=1&group_children='+p.ch.length+p.ch.map(a=>'&age='+a).join('');
 if(tier)u+='&nflt='+encodeURIComponent('price=USD-'+PRICE[tier]+'-1');if(AFF.bookingAid)u+='&aid='+encodeURIComponent(AFF.bookingAid);return u;}
let htier=null;
function hotels(d){
 const H=(window.VP_HOTELS||{})[d.id];if(!H)return '';
 const t=htier||(prof&&prof.budget)||'mid';
 const list=H.list.filter(h=>h[0]===t);
 const p=party();
 return `<section class="hotels" id="hotels"><h3>איפה לישון</h3>
 <div class="htabs">${Object.keys(TIER).map(k=>`<button class="htab${k===t?' on':''}" data-t="${k}">${TIER[k][0]}<small>${TIER[k][1]}</small></button>`).join('')}</div>
 ${list.length?list.map(h=>`<div class="hcard"><div><b>${esc(h[1])}</b><p>${esc(h[2])}</p></div><a class="hbtn" href="${esc(bk(h[1]+', '+H.city))}" target="_blank" rel="sponsored noopener">מחירים בבוקינג</a></div>`).join(''):`<p class="hnone">עוד לא בחרנו מלון ברמה הזו ביעד. החיפוש למטה מציג את כל האפשרויות.</p>`}
 <a class="hall" href="${esc(bk(H.city,t))}" target="_blank" rel="sponsored noopener">כל המלונות ב${esc(d.he)} ברמת ${TIER[t][0]} ←</a>
 <p class="hnote">החיפוש נפתח ל-${p.ad} מבוגרים${p.ch.length?' ו-'+p.ch.length+' ילדים ותינוקות':''}. את התאריכים והמספר המדויק משנים בבוקינג. המחירים, הזמינות והתנאים נקבעים שם. זה קישור שותפים: ההזמנה לא עולה לכם יותר.</p></section>`;
}
function bindHotels(d){document.querySelectorAll('.htab').forEach(b=>b.onclick=()=>{htier=b.dataset.t;const s=document.getElementById('hotels');s.outerHTML=hotels(d);bindHotels(d);});}

/* ---------- פאנל יעד ---------- */
let curDest=null;
function showDest(d,fly=true){
 curDest=d;const r=recDays(d);$('#panel').classList.add('sheet');document.body.classList.add('sheet-open');
 $('#pintro').hidden=true;const el=$('#pdest');el.hidden=false;
 el.innerHTML=`<button class="back" id="pback">→ כל היעדים</button>
 <figure class="hero"><img src="img/dest/s/${d.id}-hero-m.webp" data-g="img/dest/${d.id}-hero.webp" alt="${esc(d.he)}" decoding="async" fetchpriority="high"><figcaption>${credit(d.id+'-hero')}</figcaption></figure>
 <div class="reg">${esc(d.region)}</div>
 <h2>${esc(d.he)}${d.tier==='niche'?'<span class="badge">פחות מתוייר</span>':''}</h2>
 <p class="en">${esc(d.en)}</p>
 <p>${esc(d.blurb)}</p>
 <div class="days"><b>${r.n}</b><span>${r.n===1?'יום':'ימים'} מומלצים<small>${r.why.length?esc(r.why.join(' · ')):'בקצב מאוזן · '+d.days[0]+'-'+d.days[2]+' ימים'}</small></span></div>
 <div class="tagrow">${d.tags.map(t=>`<span class="${prof&&(prof.likes||[]).includes(t)?'hit':''}">${TAGS[t]}</span>`).join('')}</div>
 ${body(d)}`;
 bindHotels(d);bindPhotos(d);bindAtt(d);bindWhen(d);bindCruise();bindSouv();
 $('#pback').onclick=()=>{clearPois();$('#panel').classList.remove('sheet');document.body.classList.remove('sheet-open');curDest=null;el.hidden=true;$('#pintro').hidden=false;refreshPins();map&&map.flyTo({padding:{top:0,bottom:0,left:0,right:0},center:[106.1,16.1],zoom:startZoom(),pitch:42,bearing:-6,duration:1600});};
 refreshPins();
 showPois(d,fly);
 $('#panel').scrollTop=0;
}

/* ---------- נקודות עניין על המפה ---------- */
let poiMk=[],poiPop=null;
const padFor=()=>innerWidth<980?{bottom:Math.round(innerHeight*.56)+20,top:70,left:30,right:30}:{top:80,bottom:60,left:70,right:70};
function clearPois(){clearZones();poiMk.forEach(m=>m.remove());poiMk=[];if(poiPop){poiPop.remove();poiPop=null;}$('#map')&&$('#map').classList.remove('exploring');}
function showPois(d,fly){
 clearPois();if(!map||!window.maplibregl)return;
 const A=ATT(d).filter(x=>x.ll);$('#map').classList.add('exploring');if(d.id==='halong')showZones();
 A.forEach(x=>{const el=document.createElement('button');el.type='button';el.className='poi'+(x.extra?' ex':'')+(ageNote(x)||(x.ss&&x.ss.off)?' warn':'')+(x.boat?' sea':'');el.dataset.i=x.i;
  el.setAttribute('aria-label',x.n);el.innerHTML=`<span class="pn">${x.i+1}</span><span class="pl">${esc(x.n)}</span>`;
  el.onclick=e=>{e.stopPropagation();openPoi(d,x.i,false);};
  poiMk.push(new maplibregl.Marker({element:el,anchor:'center'}).setLngLat(x.ll).addTo(map));el.setAttribute('aria-label',x.n);});
 if(!fly)return;
 const b=new maplibregl.LngLatBounds(d.ll,d.ll);A.forEach(x=>b.extend(x.ll));
 map.fitBounds(b,{padding:padFor(),maxZoom:13,pitch:55,bearing:-15,duration:2200,essential:true});
}
function openPoi(d,i,fly=true){
 const x=ATT(d).find(a=>a.i===i);if(!x||!x.ll||!map)return;
 poiMk.forEach(m=>m.getElement().classList.toggle('on',+m.getElement().dataset.i===i));
 const im=photos(d).find(e=>e.a===i);
 if(poiPop)poiPop.remove();
 poiPop=new maplibregl.Popup({offset:18,maxWidth:'290px',className:'poipop',closeButton:true,focusAfterOpen:false}).setLngLat(x.ll)
  .setHTML(`<div dir="rtl">${im?`<img src="${esc(im.s)}" alt="${esc(x.n)}" data-g="${esc(im.u)}">`:''}<div class="pp"><b><span>${i+1}</span>${esc(x.n)}</b><p>${esc(x.t)}</p>${meta(x)}${x.ss?`<p class="sst">${esc(x.ss.t)}</p>`:''}<div class="nav">${saveBtn(x.did,x.i)}${navBtns(x)}</div></div></div>`).addTo(map);
 poiPop.on('close',()=>poiMk.forEach(m=>m.getElement().classList.remove('on')));
 const pi=poiPop.getElement().querySelector('img');if(pi)pi.onclick=()=>{const L=photos(d);lightbox(L,Math.max(0,L.findIndex(p=>p.u===pi.dataset.g)));};
 if(fly)map.flyTo({center:x.ll,zoom:Math.max(map.getZoom(),12.5),padding:padFor(),pitch:60,duration:1500,essential:true});
}
function bindAtt(d){
 document.querySelectorAll('#pdest .todo li').forEach(li=>li.onclick=e=>{if(e.target.closest('.tthumb,a'))return;
  const i=+li.dataset.i;const was=li.classList.contains('on');document.querySelectorAll('#pdest .todo li').forEach(l=>l.classList.toggle('on',l===li&&!was));
  if(!was)openPoi(d,i);});
 const q=document.querySelector('#pdest [data-quiz]');if(q)q.onclick=openQuiz;
}

/* ---------- סינון ---------- */
let filt=null;
function renderFilters(){
 const keys=Object.keys(TAGS);
 $('#filters').innerHTML=`<button class="chip${!filt?' on':''}" data-t="">הכל</button>`+keys.map(k=>`<button class="chip${filt===k?' on':''}" data-t="${k}">${TAGS[k]}</button>`).join('');
 $('#filters').querySelectorAll('.chip').forEach(c=>c.onclick=()=>{filt=c.dataset.t||null;renderFilters();refreshPins();});
}

/* ---------- מפה ---------- */
const startZoom=()=>innerWidth<640?4.55:5.2;
const STYLE={version:8,
 sources:{
  omt:{type:'vector',url:'https://tiles.openfreemap.org/planet'},
  sat:{type:'raster',tiles:['https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_ShadedRelief_Bathymetry/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg'],tileSize:256,maxzoom:8,attribution:'Imagery: NASA Blue Marble (GIBS)'},
  dem:{type:'raster-dem',tiles:['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],tileSize:256,encoding:'terrarium',maxzoom:13,attribution:'Terrain: Mapzen/AWS'}
 },
 layers:[
  {id:'bg',type:'background',paint:{'background-color':'#0b3f6b'}},
  {id:'sat',type:'raster',source:'sat',paint:{'raster-saturation':.25,'raster-contrast':.12,'raster-brightness-min':.04,'raster-opacity':['interpolate',['linear'],['zoom'],7.5,1,10,.55]}},
  {id:'wood',type:'fill',source:'omt','source-layer':'landcover',filter:['in','class','wood','forest'],paint:{'fill-color':'#1d5a33','fill-opacity':['interpolate',['linear'],['zoom'],7,0,9,.45]}},
  {id:'farm',type:'fill',source:'omt','source-layer':'landcover',filter:['in','class','farmland','grass'],paint:{'fill-color':'#4d7a3a','fill-opacity':['interpolate',['linear'],['zoom'],7,0,9,.35]}},
  {id:'urban',type:'fill',source:'omt','source-layer':'landuse',filter:['in','class','residential','commercial','industrial'],paint:{'fill-color':'#c9b48a','fill-opacity':['interpolate',['linear'],['zoom'],7,0,10,.35]}},
  {id:'hill',type:'hillshade',source:'dem',minzoom:6,paint:{'hillshade-shadow-color':'#021612','hillshade-highlight-color':'#f5c46a','hillshade-accent-color':'#06302a','hillshade-exaggeration':.35}},
  {id:'water',type:'fill',source:'omt','source-layer':'water',paint:{'fill-color':['interpolate',['linear'],['zoom'],6,'#0a6f86',10,'#12a3b0'],'fill-opacity':['interpolate',['linear'],['zoom'],6.5,0,9,.9]}},
  {id:'rivers',type:'line',source:'omt','source-layer':'waterway',minzoom:6,paint:{'line-color':'#2fb3c2','line-width':['interpolate',['linear'],['zoom'],6,.4,10,1.6]}},
  {id:'roads',type:'line',source:'omt','source-layer':'transportation',minzoom:7,filter:['in','class','motorway','trunk','primary'],paint:{'line-color':'#f5a524','line-opacity':.22,'line-width':['interpolate',['linear'],['zoom'],7,.5,12,2]}},
  {id:'border',type:'line',source:'omt','source-layer':'boundary',filter:['all',['==','admin_level',2],['!=','maritime',1]],paint:{'line-color':'#f5a524','line-width':['interpolate',['linear'],['zoom'],4,1.2,9,2.4],'line-opacity':.75,'line-blur':.4}}
 ],
 sky:{'sky-color':'#0a2a44','horizon-color':'#3b8fb0','fog-color':'#0a2236','sky-horizon-blend':.6,'horizon-fog-blend':.7,'fog-ground-blend':.4}
};
let map=null;const pins={};
function refreshPins(){
 for(const d of D){const el=pins[d.id];if(!el)continue;
  el.classList.toggle('act',curDest&&curDest.id===d.id);
  el.classList.toggle('dim',!!filt&&!d.tags.includes(filt));
  const m=match(d);el.classList.toggle('match',!!m&&m.p>=80);
  const pc=el.querySelector('.pct');if(pc){pc.textContent=m?m.p+'%':'';pc.hidden=!m;}}
}
function initMap(){
 if(!window.maplibregl){$('#map').innerHTML='<p style="padding:24px">המפה לא נטענה. נסו לרענן.</p>';return;}
 map=new maplibregl.Map({container:'map',style:STYLE,pixelRatio:Math.min(devicePixelRatio||1,innerWidth<980?1.5:2),renderWorldCopies:false,fadeDuration:200,center:[106.1,16.1],zoom:startZoom(),pitch:42,bearing:-6,maxPitch:75,minZoom:3.5,maxZoom:14,
  maxBounds:[[96,4],[116,27]],attributionControl:{compact:true,customAttribution:'© OpenFreeMap © OpenMapTiles © OpenStreetMap'}});
 const far=()=>$('#map').classList.toggle('far',map.getZoom()<6.3);
 map.on('zoom',far);
 map.on('load',()=>{far();$('#mapcard').classList.add('ready');
  // תלת-ממד רק כשמתקרבים: חוסך עשרות אריחי גובה וזמן עיבוד בתצוגת המדינה
  let ter=false;const terr=()=>{const z=map.getZoom();if(z>=6.8&&!ter){ter=true;map.setTerrain({source:'dem',exaggeration:1.6});}else if(z<6.2&&ter){ter=false;map.setTerrain(null);}};
  map.on('zoomend',terr);terr();
  for(const d of D){
   const el=document.createElement('button');el.className='pin '+d.tier;el.type='button';el.setAttribute('aria-label',d.he);
   el.innerHTML=`<span class="peek"><img data-src="img/dest/s/${d.id}-hero.webp" alt=""></span><span class="ic">${svg(d.icon)}</span><span class="nm">${esc(d.he)}<span class="pct" hidden></span></span>`;
   el.onclick=e=>{e.stopPropagation();showDest(d);};
   el.addEventListener('mouseenter',()=>{const im=el.querySelector('.peek img');if(im&&!im.src)im.src=im.dataset.src;},{once:true});
   pins[d.id]=el;new maplibregl.Marker({element:el,anchor:'bottom'}).setLngLat(d.ll).addTo(map);el.setAttribute('aria-label',d.he);
  }
  refreshPins();
 });
 // הטיה עדינה עם העכבר
 const card=$('#mapcard');
 $('#mapwrap').addEventListener('mousemove',e=>{if(innerWidth<640)return;const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`rotateX(${6-y*3}deg) rotateY(${x*3}deg) translateY(-4px)`;});
 $('#mapwrap').addEventListener('mouseleave',()=>card.style.transform='');
}

/* ---------- בונה מסלול ---------- */
const SPINE=['hagiang','caobang','sapa','hanoi','ninhbinh','halong','phongnha','hue','danang','hoian','quynhon','nhatrang','dalat','muine','hcmc','mekong','phuquoc','condao'];
const REG={hagiang:'N',caobang:'N',sapa:'N',hanoi:'N',ninhbinh:'N',halong:'N',phongnha:'C',hue:'C',danang:'C',hoian:'C',quynhon:'C',nhatrang:'S',dalat:'S',muine:'S',hcmc:'S',mekong:'S',phuquoc:'S',condao:'S'};
const RNAME={N:'הצפון',C:'המרכז',S:'הדרום'};
const RIN={N:'בצפון',C:'במרכז',S:'בדרום'};
const ISLAND={phuquoc:1,condao:1};
const GATE={hanoi:1,danang:1,hcmc:1,phuquoc:1};
const LAND={hanoi:'האנוי',danang:'דה נאנג',hcmc:'הו צ\'י מין',phuquoc:'פו קוק'};
// ערך בסיסי: כמה היעד "חובה" לביקור ראשון בווייטנאם (1-10)
const VAL={hanoi:9,hoian:9,halong:9,ninhbinh:8,sapa:7,phuquoc:7,hue:6.5,hcmc:6.5,hagiang:6,phongnha:6,danang:6,mekong:5.5,dalat:5.5,nhatrang:4.5,caobang:4.5,muine:4,quynhon:4,condao:4};
// קבוצות דומות: יעד שני מאותו סוג שווה פחות
const KIND={hanoi:'city',hcmc:'city',danang:'beach',phuquoc:'beach',nhatrang:'beach',muine:'beach',quynhon:'beach',condao:'beach',sapa:'mount',hagiang:'mount',caobang:'mount',dalat:'mount'};
const SIMILAR={sapa:['hagiang','caobang'],hagiang:['sapa','caobang'],caobang:['hagiang','sapa'],halong:['ninhbinh'],ninhbinh:['halong'],phuquoc:['nhatrang','condao','quynhon'],nhatrang:['quynhon','muine','phuquoc'],muine:['nhatrang','dalat'],quynhon:['nhatrang','danang'],condao:['phuquoc'],danang:['hoian','quynhon'],hue:['hoian','phongnha'],dalat:['sapa','muine'],mekong:['hcmc'],hcmc:['mekong'],hanoi:['ninhbinh'],hoian:['hue','danang'],phongnha:['hue']};
const byId=id=>D.find(x=>x.id===id);
const km=(a,b)=>{const R=6371,r=Math.PI/180,[x1,y1]=a.ll,[x2,y2]=b.ll;const dl=(y2-y1)*r,dn=(x2-x1)*r;const h=Math.sin(dl/2)**2+Math.cos(y1*r)*Math.cos(y2*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h));};
const MOUNT={hagiang:1,caobang:1,sapa:1,dalat:1,phongnha:1};
// נמל התעופה הקרוב לכל יעד: [קוד, שם, שעות נסיעה מהיעד לשדה]
const APT={hanoi:['HAN','נוי באי',.75],halong:['HAN','נוי באי',3],ninhbinh:['HAN','נוי באי',2.5],sapa:['HAN','נוי באי',5.5],hagiang:['HAN','נוי באי',6.5],caobang:['HAN','נוי באי',6.5],phongnha:['VDH','דונג הוי',1],hue:['HUI','פו באי',.5],danang:['DAD','דה נאנג',.3],hoian:['DAD','דה נאנג',.9],quynhon:['UIH','פו קאט',.8],nhatrang:['CXR','קאם ראן',.8],dalat:['DLI','ליין קואנג',.6],muine:['SGN','טאן סון נהאט',4],hcmc:['SGN','טאן סון נהאט',.6],mekong:['VCA','קאן טו',.4],phuquoc:['PQC','פו קוק',.3],condao:['VCS','קון דאו',.3]};
const LEGM={};
// קווים ישירים בין שדות (קירוב): האנוי, הו צ'י מין ודה נאנג הם המרכזים
const HUB={HAN:['SGN','DAD','HUI','VDH','UIH','CXR','DLI','VCA','PQC','VCS'],SGN:['HAN','DAD','HUI','VDH','UIH','CXR','DLI','VCA','PQC','VCS'],DAD:['HAN','SGN','DLI','CXR','PQC','VCA']};
function roadKm(a,b){const p=roadPath(a.id,b.id);if(!p)return km(a,b)*1.3;let s=0;for(let i=1;i<p.length;i++)s+=km({ll:p[i-1]},{ll:p[i]});return s*1.12;}
function leg(a,b){
 const key=a.id+'>'+b.id;if(LEGM[key])return LEGM[key];
 const A=APT[a.id],B=APT[b.id];
 let fl=null;if(A&&B&&A[0]!==B[0]){const fh=km(a,b)/650+.6;const direct=HUB[A[0]]?.includes(B[0])||HUB[B[0]]?.includes(A[0]);
  if(!(A[0]==='HUI'&&B[0]==='DAD'||A[0]==='DAD'&&B[0]==='HUI'))fl={h:A[2]+B[2]+fh+2.2+(direct?0:3),conn:!direct};}
 let gr=null;if(!ISLAND[a.id]&&!ISLAND[b.id]){const k=roadKm(a,b);gr={h:Math.max(1,k/60+((MOUNT[a.id]||MOUNT[b.id])?1:.3)),k};}
 let r;
 const useFly=fl&&(!gr||(gr.h>=8&&fl.h<gr.h-1.5)||(gr.h>=12));
 if(useFly){const h=Math.round(fl.h);r={mode:fl.conn?'טיסה עם החלפה':'טיסה',h:'כ-'+h+' שעות מדלת לדלת, כולל נסיעה לשדות',det:'טיסה מ'+A[1]+' ל'+B[1]+(fl.conn?' (דרך האנוי, הו צ\'י מין או דה נאנג)':''),cost:h<=5?.5:1,fly:true,hours:fl.h};}
 else{const h=Math.round(gr.h);const night=h>=8;
  r={mode:night?'אוטובוס לילה או רכבת לילה':h>=5?'רכב פרטי, אוטובוס או רכבת':'רכב או אוטובוס',h:'כ-'+h+' שעות'+(night?' (נוסעים בלילה)':''),cost:night?.5:h>=4?.5:h>=2.5?.25:0,fly:false,hours:gr.h};}
 return LEGM[key]=r;}
let R={days:14,land:'',must:[],stops:[]};
try{const s=JSON.parse(localStorage.getItem('vp_route')||'null');if(s&&s.stops)R=s;}catch(e){}
const saveR=()=>{try{localStorage.setItem('vp_route',JSON.stringify(R))}catch(e){}};
const kidsYoung=()=>prof&&prof.who==='family'&&prof.ages&&prof.ages[0]<12;
function fitMul(d){ // התאמה לפרופיל
 const likes=(prof&&prof.likes)||[];let m=1+.3*likes.filter(t=>d.tags.includes(t)).length;
 if(kidsYoung()){if(d.id==='hagiang')m*=0.05;if(d.id==='caobang')m*=.5;if(['phuquoc','danang','hoian','halong'].includes(d.id))m*=1.15;}
 if(prof&&prof.who==='seniors'&&MOUNT[d.id])m*=.75;
 if(likes.includes('adventure')&&d.id==='hagiang')m*=1.35;
 if(prof&&prof.who==='backpackers'&&['hagiang','phongnha','dalat'].includes(d.id))m*=1.25;
 if(prof&&prof.who==='romantic'&&['hoian','phuquoc','halong','dalat'].includes(d.id))m*=1.2;
 return m;
}
function value(d,chosen){ // ערך שולי בהתחשב במה שכבר נבחר
 let v=(VAL[d.id]||4)*fitMul(d);const so=seasonOf(d);if(so)v*=so.g==='G'?1.12:so.g==='B'?.55:1;
 const same=chosen.filter(id=>KIND[id]&&KIND[id]===KIND[d.id]).length;
 const k=R.days>=18?[.8,.6]:[.5,.3];
 if(same)v*=same===1?k[0]:k[1];
 if(R.must.includes(d.id))v+=1000;
 return v;
}
function why(d,chosen){
 const r=[];const likes=(prof&&prof.likes)||[];const hit=likes.filter(t=>d.tags.includes(t));
 if(R.must.includes(d.id))r.push('סימנתם כיעד חובה');
 else if((VAL[d.id]||0)>=8)r.push('מהיעדים שאסור לפספס בביקור ראשון');
 if(hit.length)r.push('מתאים ל'+hit.map(t=>TAGS[t]).join(' ול'));
 if(R.land===d.id)r.push('כאן נוחתים');
 if(kidsYoung()&&['phuquoc','danang','hoian','halong'].includes(d.id))r.push('נוח מאוד עם ילדים');
 const so=seasonOf(d);if(so&&so.g==='G')r.push('עונה מצוינת');if(so&&so.g==='B')r.push('שימו לב: פחות מומלץ בחודש הזה');
 return r.join(' · ')||'משלים את המסלול באזור';
}
// סדר אופטימלי: מינימום שעות נסיעה (תכנון דינמי), כולל הגעה מנמל תעופה בינלאומי ויציאה אליו
const INTL=['hanoi','hcmc','danang'];
const legH=(a,b)=>{const l=leg(byId(a),byId(b));return l.hours+(l.cost>=1?4:l.cost>=.5?2:0);};
const gateH=id=>INTL.includes(id)?0:Math.min(...INTL.map(g=>legH(g,id)));
const ORDM={};
function orderStops(ids){
 if(ids.length<2)return [...ids];
 const key=[...ids].sort().join(',')+'|'+(R.land||'');if(ORDM[key])return [...ORDM[key]];
 const n=ids.length,L=R.land&&ids.includes(R.land)?ids.indexOf(R.land):-1;
 const C=ids.map(a=>ids.map(b=>a===b?0:legH(a,b)));
 const startCost=i=>L>=0?(i===L?0:1e9):gateH(ids[i]);
 const endCost=i=>gateH(ids[i])*.8;
 const FULL=1<<n,dp=new Float64Array(FULL*n).fill(1e12),par=new Int16Array(FULL*n).fill(-1);
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=startCost(i);
 for(let m=1;m<FULL;m++)for(let i=0;i<n;i++){const v=dp[m*n+i];if(v>=1e11||!(m&(1<<i)))continue;
  for(let j=0;j<n;j++){if(m&(1<<j))continue;const nm=m|(1<<j),nv=v+C[i][j];if(nv<dp[nm*n+j]){dp[nm*n+j]=nv;par[nm*n+j]=i;}}}
 let best=-1,bv=1e12;for(let i=0;i<n;i++){const v=dp[(FULL-1)*n+i]+endCost(i);if(v<bv){bv=v;best=i;}}
 const out=[];let m=FULL-1,i=best;while(i>=0){out.unshift(ids[i]);const p=par[m*n+i];m&=~(1<<i);i=p;}
 ORDM[key]=out;return [...out];
}
function travelCost(stops){let c=0;for(let i=1;i<stops.length;i++)c+=leg(byId(stops[i-1].id),byId(stops[i].id)).cost;return c;}
const hrs=st=>{let h=0;for(let i=1;i<st.length;i++)h+=legH(st[i-1].id,st[i].id);return h+(st.length?gateH(st[0].id)+gateH(st[st.length-1].id):0);};
const total=stops=>stops.reduce((a,s)=>a+s.n,0)+travelCost(stops);
const planDays=d=>prof&&prof.pace==='fast'?d.days[0]:prof&&prof.pace==='slow'?Math.min(d.days[2],d.days[1]+1):d.days[1];
const mkStops=ids=>orderStops(ids).map(id=>({id,n:planDays(byId(id))}));
function plan(regions){ // בונה מסלול בתוך אזורים נתונים, לפי ערך ליום
 const pool=D.filter(d=>regions.includes(REG[d.id])||R.must.includes(d.id)||R.land===d.id).map(d=>d.id);
 let ids=[...new Set([...R.must,...(R.land?[R.land]:[])])].filter(id=>byId(id));
 for(;;){
  let best=null,bv=0;
  for(const id of pool){if(ids.includes(id))continue;const d=byId(id);
   const st=mkStops([...ids,id]);const extra=total(st)-total(mkStops(ids))+(hrs(st)-hrs(mkStops(ids)))/10;
   const minT=st.reduce((a,s)=>a+byId(s.id).days[0],0)+travelCost(st);const slack=prof&&prof.pace==='slow'?1:prof&&prof.pace==='fast'?1.25:1.12;
   if(minT>R.days||total(st)>R.days*slack)continue;
   const v=value(d,ids)/Math.max(1,extra);if(v>bv){bv=v;best=id;}}
  if(!best)break;ids.push(best);
 }
 const st=mkStops(ids);const val=ids.reduce((a,id,i)=>a+value(byId(id),ids.slice(0,i)),0);
 return{st,val};
}
window.__vp={plan:o=>plan(o),value:(id,ch)=>value(byId(id),ch),total:ids=>total(mkStops(ids)),order:ids=>orderStops(ids),R:()=>R};
function autoRoute(){
 const L=R.land?REG[R.land]:null;
 let opts=[['N'],['C'],['S'],['N','C'],['C','S'],['N','S'],['N','C','S']];
 if(L)opts=opts.filter(o=>o.includes(L));
 // מסלולים קצרים: מעדיפים פחות אזורים
 let best=null;
 for(const o of opts){const p=plan(o);const score=p.val-(o.length-1)*(R.days<10?9:R.days<16?6:R.days<22?2.5:.5)*(prof&&prof.pace==='slow'?1.5:1);if(!best||score>best.score)best={...p,score,o};}
 R.stops=best.st;R.regions=best.o;fit();saveR();
}
function fit(){ // מתאים ימים לסך הכל, לא נוגע בימים שהמשתמש קבע
 let guard=0;const free=s=>!s.lock;
 while(total(R.stops)>R.days&&guard++<200){const s=R.stops.filter(s=>free(s)&&s.n>byId(s.id).days[0]).sort((a,b)=>b.n-a.n)[0];if(!s)break;s.n--;}
 while(R.days-total(R.stops)>=1&&guard++<400){const s=R.stops.filter(s=>free(s)&&s.n<byId(s.id).days[2]).sort((a,b)=>value(byId(b.id),[])-value(byId(a.id),[])||a.n-b.n)[0];if(!s)break;s.n++;}
}
function load(){
 const used=total(R.stops),minNeed=R.stops.reduce((a,s)=>a+(s.lock?s.n:byId(s.id).days[0]),0)+travelCost(R.stops);
 const per=R.stops.length?R.stops.reduce((a,s)=>a+s.n,0)/R.stops.length:0;
 const fl=R.stops.filter((s,i)=>i&&leg(byId(R.stops[i-1].id),byId(s.id)).fly).length;
 if(minNeed>R.days+.01)return['over','יומרני מדי','גם במינימום של כל יעד צריך '+Math.ceil(minNeed)+' ימים, ויש לכם '+R.days+'.'];
 if(used>R.days+.01)return['over','יומרני מדי','המסלול דורש '+Math.ceil(used)+' ימים מתוך '+R.days+'.'];
 if(per<2||(fl>=3&&R.days<16))return['busy','צפוף',per<2?'בממוצע פחות משני לילות ביעד. הרבה אריזות ומעברים.':fl+' טיסות פנים במסלול קצר. אפשר לוותר על אזור אחד.'];
 if(R.days-used>=2)return['free','רגוע','נשארו '+Math.floor(R.days-used)+' ימים פנויים. אפשר להוסיף יעד או לנוח.'];
 return['ok','מאוזן','קצב טוב: מספיק זמן בכל מקום, בלי לבזבז ימים.'];
}
function suggestCut(){return R.stops.filter(s=>!R.must.includes(s.id)&&s.id!==R.land).map(s=>({s,v:value(byId(s.id),R.stops.filter(x=>x!==s).map(x=>x.id))})).sort((a,b)=>a.v-b.v)[0]?.s;}
function addCandidates(){
 const ids=R.stops.map(s=>s.id);
 return D.filter(d=>!ids.includes(d.id)).map(d=>{const st=mkStops([...ids,d.id]);const extra=Math.round((total(st)-total(R.stops))*2)/2;const near=ids.some(id=>REG[id]===REG[d.id]);return{d,extra,near,v:value(d,ids)*(near?1.3:1)};}).sort((a,b)=>b.v-a.v);
}
function insertStop(id){ // מוסיף במקום הכי הגיוני גיאוגרפית ושומר על הימים שנקבעו
 const old=R.stops;const n=mkStops([...old.map(s=>s.id),id]).map(s=>old.find(o=>o.id===s.id)||s);R.stops=n;fit();saveR();
}
function shareUrl(){return location.origin+location.pathname+'#r='+R.days+'.'+(R.land||'x')+'.'+R.stops.map(s=>s.id+'-'+s.n).join('_');}
function readHash(){const m=location.hash.match(/^#r=(\d+)\.(\w+)\.(.+)$/);if(!m)return false;
 const st=m[3].split('_').map(x=>{const[i,n]=x.split('-');return byId(i)?{id:i,n:Math.max(1,Math.min(9,+n||2)),lock:true}:null}).filter(Boolean);
 if(!st.length)return false;R={days:Math.max(3,Math.min(45,+m[1])),land:LAND[m[2]]?m[2]:'',must:[],stops:st};saveR();return true;}
let ui={add:false,swap:-1};
function showRoute(){
 $('#pintro').hidden=true;const el=$('#pdest');el.hidden=false;$('#panel').classList.add('sheet');document.body.classList.add('sheet-open');
 const L=load();const cut=L[0]==='over'?suggestCut():null;
 const regs=[...new Set(R.stops.map(s=>REG[s.id]))];
 const first=R.stops[0],last=R.stops[R.stops.length-1];
 const exitGate=last?(GATE[last.id]?last.id:[...R.stops].reverse().find(s=>GATE[s.id])?.id):null;
 const ids=R.stops.map(s=>s.id);
 el.innerHTML=`<button class="back" id="rback">→ חזרה למפה</button>
 <h2>בונה מסלול</h2>
 <div class="rform">
  <label class="rlab" for="rdays">כמה ימים בווייטנאם? <b id="rdv">${R.days}</b></label>
  <input type="range" id="rdays" min="5" max="35" value="${R.days}">
  <span class="rlab">איפה נוחתים? <small>(לא חובה)</small></span>
  <div class="rland">${[['','לא משנה'],...Object.entries(LAND)].map(([k,v])=>`<button class="chip${R.land===k?' on':''}" data-l="${k}">${esc(v)}</button>`).join('')}</div>
  <details class="rmust"${R.must.length?' open':''}><summary>יעדי חובה ${R.must.length?'('+R.must.length+')':''}</summary><div class="rland">${SPINE.map(id=>`<button class="chip${R.must.includes(id)?' on':''}" data-m="${id}">${esc(byId(id).he)}</button>`).join('')}</div></details>
  <button class="cta" id="rgo">${R.stops.length?'בנו לי מסלול מחדש':'תמליצו לי מסלול'}</button>
  <details class="rpre"${R.stops.length?'':' open'}><summary>או בחרו מסלול מוכן</summary><div class="rpres">${(window.VP_PRESETS||[]).map((p,i)=>`<button class="rpbtn" data-pre="${i}"><b>${esc(p[0])}</b><small>${esc(p[1])}</small></button>`).join('')}</div></details>
 </div>
 ${R.stops.length?`<p class="rsum">${R.stops.length} יעדים ${regs.map(r=>RIN[r]).join(' ו')}${first&&GATE[first.id]?` · נחיתה ב${esc(byId(first.id).he)}`:''}${exitGate&&exitGate!==first.id?` · טיסה הביתה מ${esc(byId(exitGate).he)}`:''}</p>
 <div class="meter m-${L[0]}"><div class="mbar"><i style="width:${Math.min(100,total(R.stops)/R.days*100)}%"></i></div><b>${L[1]}</b><p>${esc(L[2])}${cut?` כדאי לשקול לוותר על <a href="#" id="rcut">${esc(byId(cut.id).he)}</a>.`:''}</p></div>
 <ol class="rlist">${R.stops.map((s,i)=>{const d=byId(s.id);const lg=i?leg(byId(R.stops[i-1].id),d):null;
  const alts=(SIMILAR[s.id]||[]).filter(a=>!ids.includes(a));
  return `${lg?`<li class="rleg" style="--lc:${LEGC[(i-1)%LEGC.length]}"><i></i>${lg.fly?'✈':'⇣'} <b>${lg.mode}</b> · ${lg.h}${lg.det?`<small>${esc(lg.det)}</small>`:''}${lg.cost>=1?'<em>יום נסיעה שלם</em>':lg.cost>=.5?'<em>חצי יום נסיעה</em>':''}</li>`:''}<li class="rstop"><span class="rn">${i+1}</span><div><b>${esc(d.he)}${R.must.includes(s.id)?' <em class="rpin">חובה</em>':''}</b><small>${esc(why(d,ids.filter(x=>x!==s.id)))}</small></div>
  <div class="rctl"><button data-a="-" data-i="${i}" aria-label="פחות יום">−</button><span>${s.n} ${s.n===1?'יום':'ימים'}${s.lock?' ✎':''}</span><button data-a="+" data-i="${i}" aria-label="עוד יום">+</button></div>
  <div class="rmv">${alts.length?`<button class="rtxt" data-a="sw" data-i="${i}">החלפה</button>`:''}<button data-a="up" data-i="${i}" aria-label="הזזה למעלה">▲</button><button data-a="dn" data-i="${i}" aria-label="הזזה למטה">▼</button><button data-a="x" data-i="${i}" aria-label="הסרה">✕</button></div>
  ${ui.swap===i?`<div class="rswap"><span>במקום ${esc(d.he)}:</span>${alts.map(a=>`<button class="chip" data-sw="${a}" data-i="${i}">${esc(byId(a).he)}</button>`).join('')}</div>`:''}</li>`}).join('')}</ol>
 <p class="rtot">סה"כ ${R.stops.reduce((a,s)=>a+s.n,0)} ימים ביעדים + כ-${Math.round(travelCost(R.stops)*2)/2} ימי מעבר, מתוך ${R.days}. ✎ = ימים שקבעתם בעצמכם, ההמלצה לא תשנה אותם.</p>
 ${R.stops.length?budgetBox():''}
 <button class="ghost radd" id="radd">${ui.add?'סגירה':'+ הוספת יעד'}</button>
 ${ui.add?`<div class="raddl">${addCandidates().slice(0,10).map(c=>`<button class="addc" data-add="${c.d.id}"><b>${esc(c.d.he)}</b><small>${c.near?'באזור שכבר במסלול':RNAME[REG[c.d.id]]} · מוסיף כ-${c.extra} ימים</small></button>`).join('')}</div>`:''}
 <div class="rshare"><a class="cta" id="rwa" href="https://wa.me/?text=${encodeURIComponent('המסלול שלי בווייטנאם: '+R.stops.map(s=>byId(s.id).he+' '+s.n).join(' ← ')+'\n'+shareUrl())}" target="_blank" rel="noopener">שליחה בוואטסאפ</a><button class="ghost" id="rcopy">העתקת קישור</button></div>`:`<p class="rhint">בחרו מספר ימים ונבנה מסלול לפי הפרופיל שלכם. המערכת בוחרת אזורים לפי משך הטיול: בשבוע מתמקדים באזור אחד, ובשלושה שבועות אפשר את כל המדינה.</p>`}`;
 $('#rdays').oninput=e=>{$('#rdv').textContent=e.target.value};
 $('#rdays').onchange=e=>{R.days=+e.target.value;if(R.stops.length)fit();saveR();showRoute();};
 el.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{R.land=b.dataset.l;if(R.stops.length){if(R.land&&!R.stops.find(s=>s.id===R.land))insertStop(R.land);else{R.stops=orderStops(R.stops.map(s=>s.id)).map(id=>R.stops.find(s=>s.id===id));fit();}}saveR();showRoute();});
 el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const id=b.dataset.m;R.must=R.must.includes(id)?R.must.filter(x=>x!==id):[...R.must,id];if(R.stops.length&&R.must.includes(id)&&!R.stops.find(s=>s.id===id))insertStop(id);saveR();showRoute();});
 el.querySelectorAll('[data-pre]').forEach(b=>b.onclick=()=>{const P=window.VP_PRESETS[+b.dataset.pre];R.stops=orderStops(P[2].map(x=>x[0])).map(id=>({id,n:P[2].find(x=>x[0]===id)[1],lock:true}));R.days=Math.max(5,Math.ceil(total(R.stops)));R.land=R.stops[0].id in LAND?R.stops[0].id:'';saveR();ui={add:false,swap:-1};showRoute();});
 $('#rgo').onclick=()=>{R.stops.forEach(s=>delete s.lock);autoRoute();ui={add:false,swap:-1};showRoute();};
 el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,a=b.dataset.a,s=R.stops[i];
  if(a==='+'){s.n=Math.min(9,s.n+1);s.lock=true;}if(a==='-'){s.n=Math.max(1,s.n-1);s.lock=true;}
  if(a==='x'){R.must=R.must.filter(x=>x!==s.id);R.stops.splice(i,1);fit();}
  if(a==='up'&&i)[R.stops[i-1],R.stops[i]]=[R.stops[i],R.stops[i-1]];if(a==='dn'&&i<R.stops.length-1)[R.stops[i+1],R.stops[i]]=[R.stops[i],R.stops[i+1]];
  if(a==='sw'){ui.swap=ui.swap===i?-1:i;showRoute();return;}
  saveR();showRoute();});
 el.querySelectorAll('[data-sw]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,id=b.dataset.sw;R.must=R.must.filter(x=>x!==R.stops[i].id);R.stops[i]={id,n:planDays(byId(id))};R.stops=orderStops(R.stops.map(s=>s.id)).map(x=>R.stops.find(s=>s.id===x));fit();ui.swap=-1;saveR();showRoute();});
 if($('#radd'))$('#radd').onclick=()=>{ui.add=!ui.add;showRoute();};
 el.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{insertStop(b.dataset.add);ui.add=false;showRoute();});
 if($('#rcut'))$('#rcut').onclick=e=>{e.preventDefault();R.stops=R.stops.filter(s=>s!==cut);fit();saveR();showRoute();};
 if($('#rcopy'))$('#rcopy').onclick=async()=>{try{await navigator.clipboard.writeText(shareUrl());$('#rcopy').textContent='הקישור הועתק';}catch(e){prompt('העתיקו את הקישור:',shareUrl());}};
 $('#rback').onclick=()=>document.querySelector('.tab[data-view=map]').click();
 drawRoute();
}
const LEGC=['#f5a524','#2fbf9b','#ff7a3d','#5ec8ff','#e879c9','#c6e05a','#ffd166','#8fa8ff'];
let RG=null;
function roadGraph(){if(RG)return RG;const W=window.VP_ROADS||{n:{},e:[]};const P={...W.n};D.forEach(d=>P[d.id]=d.ll);const adj={};
 for(const [a,b] of W.e){if(!P[a]||!P[b])continue;const w=km({ll:P[a]},{ll:P[b]});(adj[a]=adj[a]||[]).push([b,w]);(adj[b]=adj[b]||[]).push([a,w]);}
 return RG={P,adj};}
function roadPath(a,b){const {P,adj}=roadGraph();if(!adj[a]||!adj[b])return null;
 const dist={[a]:0},prev={},done=new Set();
 while(true){let u=null,best=1e18;for(const k in dist)if(!done.has(k)&&dist[k]<best){best=dist[k];u=k;}
  if(u===null)return null;if(u===b)break;done.add(u);
  for(const [v,w] of adj[u]){const nd=best+w;if(dist[v]===undefined||nd<dist[v]){dist[v]=nd;prev[v]=u;}}}
 const ids=[b];while(ids[0]!==a)ids.unshift(prev[ids[0]]);return ids.map(k=>P[k]);}
function smooth(pts,n=3){for(let k=0;k<n;k++){if(pts.length<3)return pts;const o=[pts[0]];
 for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1];o.push([x0*.75+x1*.25,y0*.75+y1*.25],[x0*.25+x1*.75,y0*.25+y1*.75]);}
 o.push(pts[pts.length-1]);pts=o;}return pts;}
function arc(a,b){const [x0,y0]=a,[x1,y1]=b;const mx=(x0+x1)/2,my=(y0+y1)/2,dx=x1-x0,dy=y1-y0;const cx=mx+dy*.18,cy=my-dx*.18;
 const o=[];for(let t=0;t<=1.0001;t+=.05)o.push([(1-t)*(1-t)*x0+2*(1-t)*t*cx+t*t*x1,(1-t)*(1-t)*y0+2*(1-t)*t*cy+t*t*y1]);return o;}
function legGeom(a,b){const lg=leg(a,b);if(lg.fly)return{c:arc(a.ll,b.ll),fly:1};
 const p=roadPath(a.id,b.id);return{c:p?smooth(p):[a.ll,b.ll],fly:0};}
function drawRoute(){
 if(!map||!map.isStyleLoaded||!map.isStyleLoaded()){setTimeout(drawRoute,400);return;}
 const feats=[];
 for(let i=1;i<R.stops.length;i++){const g=legGeom(byId(R.stops[i-1].id),byId(R.stops[i].id));
  feats.push({type:'Feature',properties:{c:LEGC[(i-1)%LEGC.length],fly:g.fly},geometry:{type:'LineString',coordinates:g.c}});}
 const data={type:'FeatureCollection',features:feats};
 if(map.getSource('route'))map.getSource('route').setData(data);
 else{map.addSource('route',{type:'geojson',data});
  map.addLayer({id:'route-glow',type:'line',source:'route',filter:['==',['get','fly'],0],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['get','c'],'line-width':12,'line-opacity':.22,'line-blur':5}});
  map.addLayer({id:'route-casing',type:'line',source:'route',filter:['==',['get','fly'],0],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#041a1f','line-width':6.5,'line-opacity':.85}});
  map.addLayer({id:'route',type:'line',source:'route',filter:['==',['get','fly'],0],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['get','c'],'line-width':4}});
  map.addLayer({id:'route-fly',type:'line',source:'route',filter:['==',['get','fly'],1],layout:{'line-cap':'round'},paint:{'line-color':['get','c'],'line-width':2.5,'line-dasharray':[1,2],'line-opacity':.9}});}
 for(const d of D){const el=pins[d.id];if(!el)continue;const i=R.stops.findIndex(s=>s.id===d.id);el.classList.toggle('inroute',i>=0);el.dataset.n=i>=0?i+1:'';el.classList.toggle('dim',R.stops.length>0&&i<0);}
}
function clearRoute(){if(map&&map.getSource&&map.getSource('route'))map.getSource('route').setData({type:'FeatureCollection',features:[]});for(const d of D){const el=pins[d.id];if(el){el.classList.remove('inroute');el.dataset.n='';}}refreshPins();}


/* ---------- הערכת תקציב ---------- */
function budget(){const B=window.VP_BUDGET;const t=(prof&&prof.budget)||'mid';const c=B[t];const p=party();const ppl=p.ad+p.ch.filter(a=>a>=2).length;
 const nights=R.stops.reduce((a,s)=>a+s.n,0);let fl=0,rides=0;for(let i=1;i<R.stops.length;i++){const l=leg(byId(R.stops[i-1].id),byId(R.stops[i].id));if(l.fly)fl++;else if(l.hours>=3)rides++;}
 const day=c.reduce((a,x)=>a+x,0);const per=Math.round(nights*day+fl*B.flight+rides*B.longRide);
 return {t,per,all:per*ppl,ppl,fl,rides,nights,parts:c.map(x=>x*nights)};}
function budgetBox(){const b=budget();const T={low:'חסכוני',mid:'בינוני',high:'מפנק'};const L=['לינה','אוכל','תחבורה בעיר','אטרקציות'];
 return `<section class="rbud"><h3>כמה זה יעלה, בערך</h3><div class="bnum"><b>${b.per.toLocaleString('he-IL')}</b><span>דולר לאדם</span>${b.ppl>1?`<em>כ-${b.all.toLocaleString('he-IL')} דולר ל-${b.ppl} מטיילים</em>`:''}</div>
 <div class="bbar">${b.parts.map((x,i)=>`<i style="flex:${x}" title="${L[i]}"></i>`).join('')}<i style="flex:${b.fl*window.VP_BUDGET.flight+b.rides*window.VP_BUDGET.longRide}" title="נסיעות בין יעדים"></i></div>
 <div class="blegend">${[...L,'נסיעות בין יעדים'].map((x,i)=>`<span><i class="c${i}"></i>${x}</span>`).join('')}</div>
 <small>ברמת "${T[b.t]}", לפי ${b.nights} לילות, ${b.fl} טיסות פנים ו-${b.rides} נסיעות ארוכות. בלי טיסות מישראל וביטוח. הערכה בלבד: המחירים בפועל משתנים לפי עונה ובחירות.</small></section>`;}

/* ---------- הטיול שלי ---------- */
function showTrip(){
 $('#pintro').hidden=true;const el=$('#pdest');el.hidden=false;$('#panel').classList.add('sheet');document.body.classList.add('sheet-open');
 const m=curMonth();const p=party();const rIds=R.stops.map(s=>s.id);
 const ids=[...rIds,...Object.keys(SV).filter(id=>!rIds.includes(id)&&byId(id))];
 const total=R.stops.reduce((a,s)=>a+s.n,0);
 const nSaved=Object.values(SV).reduce((a,v)=>a+v.length,0);
 const head=`<button class="back" id="trback">→ חזרה למפה</button><h2>הטיול שלי</h2>
 <div class="tsum">${R.stops.length?`<span><b>${total}</b> ימים</span><span><b>${R.stops.length}</b> יעדים</span>`:''}<span><b>${nSaved}</b> אטרקציות</span>${m?`<span>ב<b>${MON[m-1]}</b></span>`:''}<span><b>${p.ad}</b> מבוגרים${p.ch.length?` ו-<b>${p.ch.length}</b> ילדים`:''}</span></div>`;
 if(!ids.length){el.innerHTML=head+`<div class="tempty"><p>כאן נאסף כל מה שבחרתם: המסלול, האטרקציות שסימנתם והמלונות. בסוף אפשר לשמור הכל כקובץ PDF.</p><ol><li>בונים מסלול בלשונית "בונה מסלול", או</li><li>פותחים יעד במפה, לוחצים על אטרקציה ובוחרים "להוסיף לטיול שלי".</li></ol><button class="cta" id="trgo">לבנות מסלול</button></div>`;
  $('#trback').onclick=()=>document.querySelector('.tab[data-view=map]').click();$('#trgo').onclick=()=>document.querySelector('.tab[data-view=route]').click();return;}
 let day=1;
 const blocks=ids.map((id,k)=>{const d=byId(id);const st=R.stops.find(s=>s.id===id);const ri=rIds.indexOf(id);const lg=ri>0?leg(byId(rIds[ri-1]),d):null;const legHtml=lg?`<p class="tleg">${lg.fly?'✈':'⇣'} ${esc(lg.mode)} · ${esc(lg.h)}${lg.det?' · '+esc(lg.det):''}</p>`:'';if(lg)day+=lg.cost>=1?1:lg.cost>=.5?.5:0;day=Math.round(day);const A=ATT(d).filter(x=>isSaved(id,x.i));const so=seasonOf(d);
  const H=(window.VP_HOTELS||{})[id];const tier=(prof&&prof.budget)||'mid';const h=H&&(H.list.find(x=>x[0]===tier)||H.list[0]);
  const dr=st?`ימים ${day}-${day+st.n-1}`:'לא במסלול';if(st)day+=st.n;
  return `${legHtml}<section class="tday"><div class="thead"><span class="rn">${st?rIds.indexOf(id)+1:'·'}</span><div><h3>${esc(d.he)}</h3><small>${dr}${st?` · ${st.n} ${st.n===1?'לילה':'לילות'}`:''}${so?` · <em class="g-${so.g}">${SVERD[so.g]}</em>`:''}</small></div><button class="topen" data-open="${id}">לפתוח ביעד</button></div>
  ${A.length?`<ul class="tatt">${A.map(x=>`<li><b>${esc(x.n)}</b><span>${esc(x.mo||x.t)}</span>${meta(x)}${x.ss?`<p class="sst">${esc(x.ss.t)}</p>`:''}<div class="nav">${navBtns(x)}<button class="tdel" data-sd="${id}" data-si="${x.i}">הסרה</button></div></li>`).join('')}</ul>`:`<p class="tnone">עוד לא בחרתם אטרקציות ביעד הזה.</p>`}
  ${h?`<p class="thotel"><b>לינה:</b> ${esc(h[1])} <a href="${esc(bk(h[1]+', '+H.city))}" target="_blank" rel="sponsored noopener">מחירים בבוקינג</a></p>`:''}</section>`;}).join('');
 el.innerHTML=head+`<div class="tact"><button class="cta" id="trpdf">שמירה כ-PDF</button>${R.stops.length?'<button class="ghost" id="trshare">שיתוף המסלול</button>':''}<button class="ghost" id="trroute">עריכת המסלול</button></div>
 ${R.stops.length?budgetBox():''}${blocks}<p class="tfoot">המחירים, הזמנים והעונות משוערים ונכונים ל${esc(window.VP_CHECKED||'')}. כדאי לאמת לפני הנסיעה.</p>`;
 $('#trback').onclick=()=>document.querySelector('.tab[data-view=map]').click();
 $('#trroute').onclick=()=>document.querySelector('.tab[data-view=route]').click();
 $('#trpdf').onclick=()=>{document.body.classList.add('printing');setTimeout(()=>{window.print();document.body.classList.remove('printing');},50);};
 const sh=$('#trshare');if(sh)sh.onclick=()=>{const u=shareUrl();if(navigator.share)navigator.share({title:'המסלול שלי בווייטנאם',url:u}).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(u);sh.textContent='הקישור הועתק';}};
 el.querySelectorAll('.tdel').forEach(b=>b.onclick=()=>{toggleSave(b.dataset.sd,+b.dataset.si);showTrip();});
 el.querySelectorAll('.topen').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.dataset.view==='map'));showDest(byId(b.dataset.open));});
 if(R.stops.length)drawRoute();
 $('#panel').scrollTop=0;
}

/* ---------- טיפים וויזה ---------- */
const AIR={HAN:'האנוי',SGN:'הו צ\'י מין',DAD:'דה נאנג',PQC:'פו קוק'};
function avUrl(to,d1,d2){const p=party();const kids=p.ch.filter(a=>a>=2).length,inf=p.ch.filter(a=>a<2).length;
 const dm=s=>{const[y,m,d]=s.split('-');return d+m;};
 return 'https://www.aviasales.com/search/TLV'+dm(d1)+to+(d2?dm(d2):'')+p.ad+(kids||inf?''+kids+inf:'');}
function guideSecs(sec){const G=window.VP_GUIDE;if(!G)return '';
 const tl=L=>`<ul class="tl">${L.map(v=>`<li><b>${esc(v[0])}</b>${esc(v[1])}</li>`).join('')}</ul>`;
 return sec('money','כסף, כרטיסים והמרה',`<p>${esc(G.money.intro)}</p>${tl(G.money.items)}`)
  +sec('expert','מה שמומחה היה אומר לכם',tl(G.expert))
  +sec('scams','עוקצים נפוצים ואיך להימנע',tl(G.scams))
  +sec('moto','אם שוכרים קטנוע או אופנוע',`<p>${esc(G.moto.intro)}</p>${tl(G.moto.items)}`)
  +sec('culture','האנשים, התרבות והאווירה',tl(G.culture))
  +sec('arrival','רגע הנחיתה',tl(G.arrival||[]))
  +sec('health','בריאות',tl(G.health||[]))
  +sec('phrases','מילים שימושיות בווייטנאמית',`<p class="tnote">ההגייה בעברית היא קירוב. בווייטנאמית יש טונים, אז חיוך ותנועות ידיים עוזרים.</p><div class="phr">${(G.phrases||[]).map(x=>`<div><b>${esc(x[2])}</b><span>${esc(x[1])}</span><small lang="vi">${esc(x[0])}</small></div>`).join('')}</div>`)
  +sec('events','חגים ואירועים',tl(G.events||[]))
  +sec('faq','שאלות נפוצות',tl(G.faq||[]))
  +sec('shop','קניות ומזכרות',`<div class="souvs grid">${(window.VP_SOUV||[]).map(souvCard).join('')}</div><h4>כדאי לדעת</h4><ul class="dots">${(window.VP_SOUV_TIPS||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`);}
function showTips(){
 const T=window.VP_TIPS;if(!T)return;
 $('#pintro').hidden=true;const el=$('#pdest');el.hidden=false;$('#panel').classList.add('sheet');document.body.classList.add('sheet-open');
 let done={};try{done=JSON.parse(localStorage.getItem('vp_check')||'{}')}catch(e){}
 const today=new Date(Date.now()+30*864e5).toISOString().slice(0,10),back=new Date(Date.now()+44*864e5).toISOString().slice(0,10);
 const kos=prof&&prof.kosher&&prof.kosher!=='none';
 const sec=(id,t,body,open)=>`<details class="tsec"${open?' open':''} id="t-${id}"><summary>${t}</summary><div class="tbody">${body}</div></details>`;
 el.innerHTML=`<button class="back" id="tback">→ חזרה למפה</button><h2>טיפים וויזה</h2><p>כל מה שצריך לסגור לפני הנסיעה. המידע נבדק ב${esc(T.checked)}.</p>
 ${sec('visa','ויזה',`<ul class="tl">${T.visa.map(v=>`<li><b>${esc(v[0])}</b>${esc(v[1])}</li>`).join('')}</ul><a class="cta tcta" href="https://evisa.gov.vn" target="_blank" rel="noopener">לפורטל הוויזה הרשמי</a><p class="srcs">מקורות: ${T.visaSrc.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(' · ')}</p>`,true)}
 ${sec('fly','טיסות מישראל',`<h4>טיסות ישירות</h4><ul class="tl">${T.flights.direct.map(f=>`<li><b>${esc(f[0])} · ${esc(f[1])}</b>${esc(f[2])}</li>`).join('')}</ul><p class="tnote">${esc(T.flights.directNote)}</p>
  <h4>עם עצירה</h4><ul class="tl">${T.flights.connect.map(f=>`<li><b>דרך ${esc(f[0])}</b><small>${esc(f[1])}</small>${esc(f[2])}</li>`).join('')}</ul>${T.flights.connectNote?`<p class="tnote">${esc(T.flights.connectNote)}</p>`:''}<p>${esc(T.flights.inside)}</p>
  <div class="fsearch"><h4>חיפוש טיסה</h4><label>לאן<select id="fto">${Object.entries(AIR).map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('')}</select></label>
  <label>הלוך<input type="date" id="fd1" value="${today}"></label><label>חזור<input type="date" id="fd2" value="${back}"></label>
  <a class="cta tcta" id="fgo" href="#" target="_blank" rel="noopener">חיפוש טיסות</a><small>החיפוש נפתח באתר השוואת הטיסות Aviasales, ל-${party().ad} מבוגרים${party().ch.length?' ו-'+party().ch.length+' ילדים ותינוקות':''}.</small></div>`)}
 ${guideSecs(sec)}
 ${sec('move','איך מתניידים',`<ul class="tl">${T.transport.map(v=>`<li><b>${esc(v[0])}</b>${esc(v[1])}</li>`).join('')}</ul>`)}
 ${sec('apps','אפליקציות שכדאי להתקין',`<ul class="tl">${T.apps.map(v=>`<li><b>${esc(v[0])}</b>${esc(v[1])}</li>`).join('')}</ul>`)}
 ${sec('check','צ\'ק ליסט לנסיעה',T.checklist.map((g,gi)=>`<h4>${esc(g[0])}</h4>${g[1].map((x,xi)=>{const k=gi+'-'+xi;return `<label class="chk"><input type="checkbox" data-c="${k}"${done[k]?' checked':''}><span>${esc(x)}</span></label>`}).join('')}`).join('')+'<small>הסימונים נשמרים בדפדפן שלכם.</small>')}
 ${sec('pack','מה לארוז',`<h4>בכל עונה</h4><ul class="dots">${T.packing.base.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${T.packing.season.map(v=>`<h4>${esc(v[0])}</h4><p>${esc(v[1])}</p>`).join('')}`)}
 ${sec('tet','חג טט',`<p>${esc(T.tet)}</p>`)}
 ${kos?sec('kosher','כשרות בווייטנאם',`<p>בתי חב"ד עם אוכל כשר יש בהאנוי, בסאפה, בהוי אן ובהו צ'י מין, בהשגחת Kosher Vietnam. לשאר היעדים אפשר להזמין משלוח מ-Kosher Saigon. הפרטים המלאים מופיעים בדף כל יעד.</p><a href="https://www.jewishvietnam.com/5158433" target="_blank" rel="noopener">חב"ד וייטנאם ↗</a>`):''}
 ${sec('sos','חירום',`<div class="sos">${T.emergency.map(e=>`<div><b>${esc(e[1])}</b><span>${esc(e[0])}</span></div>`).join('')}</div><p><a href="${esc(T.embassy[1])}" target="_blank" rel="noopener">${esc(T.embassy[0])} ↗</a></p>`)}`;
 const upd=()=>{$('#fgo').href=avUrl($('#fto').value,$('#fd1').value,$('#fd2').value);};
 ['fto','fd1','fd2'].forEach(i=>$('#'+i).onchange=upd);upd();
 bindSouv();
 el.querySelectorAll('[data-c]').forEach(c=>c.onchange=()=>{done[c.dataset.c]=c.checked;try{localStorage.setItem('vp_check',JSON.stringify(done))}catch(e){}});
 $('#tback').onclick=()=>document.querySelector('.tab[data-view=map]').click();
 $('#panel').scrollTop=0;
}

/* ---------- ניווט ---------- */
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{clearPois();
 document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x===t));
 if(t.dataset.view==='route'){curDest=null;showRoute();}
 else if(t.dataset.view==='tips'){clearRoute();curDest=null;showTips();}
 else if(t.dataset.view==='trip'){curDest=null;showTrip();}
 else{clearRoute();$('#panel').classList.remove('sheet');document.body.classList.remove('sheet-open');$('#pdest').hidden=true;$('#pintro').hidden=false;}
});
$('#recBtn').onclick=()=>{document.querySelector('.tab[data-view=route]').click();if(!R.stops.length){autoRoute();showRoute();}};

/* ---------- חיפוש ---------- */
let SIDX=null;
function sIndex(){if(SIDX)return SIDX;SIDX=[];
 for(const d of D){SIDX.push({t:d.he,s:d.en+' '+d.region,k:'יעד',d});
  ATT(d).forEach(x=>SIDX.push({t:x.n,s:d.he+' '+(x.q||''),k:'אטרקציה · '+d.he,d,i:x.i}));
  const F=(window.VP_FOOD||{})[d.id]||{};['loc','star','green','bib','fam'].forEach(g=>(F[g]||[]).forEach(r=>SIDX.push({t:r[0],s:r[1]+' '+d.he,k:'אוכל · '+d.he,d,sec:'.eat'})));
  ((window.VP_SPA||{})[d.id]||[]).forEach(r=>SIDX.push({t:r[0],s:'ספא עיסוי '+d.he,k:'עיסוי · '+d.he,d,sec:'.shop'}));}
 [['כסף','money'],['עוקצים','scams'],['ויזה','visa'],['טיסות','fly'],['אופנוע קטנוע','moto'],['בריאות חיסונים','health'],['מילים שימושיות','phrases'],['חגים','events'],['צ\'ק ליסט','check'],['ציוד לארוז','pack'],['נחיתה שדה תעופה','arrival'],['אפליקציות','apps']].forEach(([t,id])=>SIDX.push({t,s:'טיפים',k:'טיפים',tip:id}));
 return SIDX;}
function sRun(q){q=q.trim().toLowerCase();const r=$('#sres');if(!q){r.innerHTML='';return;}
 const L=sIndex().map(x=>({x,sc:x.t.toLowerCase().startsWith(q)?3:x.t.toLowerCase().includes(q)?2:x.s.toLowerCase().includes(q)?1:0})).filter(o=>o.sc).sort((a,b)=>b.sc-a.sc).slice(0,24);
 r.innerHTML=L.length?L.map((o,i)=>`<button data-si="${SIDX.indexOf(o.x)}"><b>${esc(o.x.t)}</b><small>${esc(o.x.k)}</small></button>`).join(''):'<p>לא מצאנו. נסו מילה אחרת.</p>';
 r.querySelectorAll('[data-si]').forEach(b=>b.onclick=()=>{const x=SIDX[+b.dataset.si];$('#sbox').hidden=true;
  if(x.tip){document.querySelector('.tab[data-view=tips]').click();setTimeout(()=>{const t=document.getElementById('t-'+x.tip);if(t){t.open=true;t.scrollIntoView({behavior:'smooth'});}},80);return;}
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.view==='map'));showDest(x.d);
  setTimeout(()=>{if(x.i!=null){const li=document.querySelector(`#pdest .todo li[data-i="${x.i}"]`);if(li){li.click();li.scrollIntoView({behavior:'smooth',block:'center'});}}else if(x.sec){document.querySelector('#pdest '+x.sec)?.scrollIntoView({behavior:'smooth'});}},350);});}
$('#srchBtn').onclick=()=>{$('#sbox').hidden=false;$('#sq').value='';$('#sres').innerHTML='';setTimeout(()=>$('#sq').focus(),30);};
$('#sx').onclick=()=>$('#sbox').hidden=true;$('#sbox').onclick=e=>{if(e.target.id==='sbox')$('#sbox').hidden=true;};
$('#sq').oninput=e=>sRun(e.target.value);document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#sbox').hidden=true;});

renderFilters();initMap();applyProfile();tcount();
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));$('#wxBtn').onclick=wxMap;
if(readHash()){document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.dataset.view==='route'));showRoute();}
if(!prof&&!location.hash.startsWith('#r='))openQuiz();
}
