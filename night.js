// GlobeMaestro - חיי לילה ובתי קפה מיוחדים. מקומות שנבדקו מול מקורות (VnExpress, Vietnam Tourism, Asia's 50 Best Bars, Atlas Obscura ועוד).
// חיי לילה: [סוג, שם, תיאור, קהל, איפה]
//   סוג: roof רופטופ · bar בר קוקטיילים · live מוזיקה חיה · club מסיבות ומועדונים · street רחוב ושוק לילה · show מופע
//   קהל: all מתאים לכולם, גם לילדים · adult למבוגרים, אווירה רגועה · young קהל צעיר ומסיבות
// בתי קפה: [סוג, שם, תיאור, איפה]  סוג: garden גן קסום · koi בריכת קוי · view נוף · concept קונספט · classic מוסד היסטורי
window.VP_NIGHT={
 hanoi:[
  ['roof','Top of Hanoi','בקומה ה-65 של מגדל לוטה, עם נוף פתוח על האגם המערבי והעיר. בערבים קרירים מחלקים שמיכות.','adult','Lotte Center, 54 Liễu Giai'],
  ['bar','The Hudson Rooms','בר הגג של מלון קפלה, במקום ה-46 ברשימת 50 הברים הטובים באסיה ל-2026. קוקטיילים מוקפדים ועיצוב של ניו יורק הישנה.','adult','Capella Hanoi, 11 Lê Phụng Hiểu'],
  ['bar','Workshop14','בר שקט בסטודיו ישן של אדריכל על שפת האגם המערבי, במקום ה-34 באסיה ל-2026. מרפסת שנועדה לישיבה ארוכה.','adult','Tây Hồ'],
  ['live','Binh Minh Jazz Club','מועדון הג\'אז הוותיק של האנוי, ליד בית האופרה. הופעה חיה כל ערב מ-21:00.','adult','1 Tràng Tiền'],
  ['street','רחוב הבירה טה היין','שרפרפים קטנים על המדרכה, בירה מהחבית בכמה אלפי דונג והמון אנשים. הכי תוסס אחרי 20:00.','adult','Tạ Hiện, העיר העתיקה'],
  ['street','מדרחוב סוף השבוע סביב אגם הואן קיאם','בשישי עד ראשון בערב סוגרים את הרחובות לתנועה. מופעי רחוב, משחקים לילדים ושוק לילה.','all','Hồ Hoàn Kiếm'],
  ['club','1900 Le Théâtre','המועדון הכי מוכר של העיר העתיקה, עם די ג\'יי עד מאוחר וקהל צעיר.','young','8B Tạ Hiện']],
 hcmc:[
  ['roof','Saigon Saigon Rooftop Bar','בקומה ה-10 של מלון קרוול, עם עיצוב שכמעט לא השתנה מ-1959, נוף לבית האופרה ולהקה חיה בערב.','adult','Caravelle Hotel, 19 Công Trường Lam Sơn'],
  ['roof','Social Club Rooftop','גג של מלון בוטיק עם בריכה ונוף לעיר. לאונג\' רגוע בשקיעה, ותוסס יותר בסופי שבוע.','adult','Hôtel des Arts, 76-78 Nguyễn Thị Minh Khai'],
  ['roof','Chill Skybar','בקומה ה-26, אחד הגגות הכי מפורסמים בסייגון. לאונג\' עד הערב, ומשם די ג\'יי ומסיבה.','young','AB Tower, 76A Lê Lai'],
  ['live','Sax n\' Art Jazz Club','מועדון ג\'אז קטן ואינטימי במרכז, עם הופעה חיה כל ערב.','adult','28 Lê Lợi'],
  ['street','מדרחוב נגוין הואה','שדרה רחבה שנסגרת לרכבים בערבים. משפחות, מזרקות, מוזיקאי רחוב ונוף לבניין העירייה המואר.','all','Nguyễn Huệ'],
  ['club','רחוב בוי ויין','רחוב המסיבות של סייגון: ברים פתוחים לרחוב, מוזיקה בקולי קולות וקהל צעיר עד הבוקר.','young','Bùi Viện, מחוז 1']],
 danang:[
  ['show','גשר הדרקון יורק אש ומים','בשבת ובראשון ב-21:00 ראש הדרקון יורק אש ואחר כך מים. מגיעים 20 דקות לפני, לגדה המזרחית.','all','Cầu Rồng'],
  ['roof','Sky36','בקומה ה-36 של מלון נובוטל, מעל נהר האן והגשרים. ממשיך עד מאוחר כמועדון.','young','Novotel Danang, 36 Bạch Đằng'],
  ['roof','Brilliant Top Bar','גג רגוע עם נוף לנהר ולגשר הדרקון, טוב לקוקטייל לפני מופע האש.','adult','Brilliant Hotel, 162 Bạch Đằng'],
  ['street','שוק הלילה סון טרה','אוכל רחוב, פירות ים צלויים ומזכרות, ליד גשר הדרקון.','all','Mai Hắc Đế, Sơn Trà']],
 hoian:[
  ['street','שוק הלילה ושייט פנסים','הנהר מתמלא בפנסים צפים, והשוק באי אן הוי פתוח עד מאוחר. סירה קטנה עם פנס היא הקלאסיקה של הערב.','all','Nguyễn Hoàng, אן הוי'],
  ['show','Hoi An Memories','מופע ענק על במה מעל המים, עם מאות משתתפים, על ההיסטוריה של העיר. בודקים מראש את שעת המופע.','all','Hoi An Impression Theme Park']],
 hue:[
  ['show','שירת קה הואה על נהר הבושם','ערב על סירת דרקון עם נגנים וזמרים בשירה המלכותית של הואה. כ-שעה, רגוע וקסום.','all','מזח טואה קאם, נהר הבושם'],
  ['bar','DMZ Bar','בר ותיק מ-1994, עם שולחן ביליארד, מוזיקה וקהל מטיילים.','young','60 Lê Lợi']],
 nhatrang:[
  ['club','Sailing Club','מועדון חוף עם די ג\'יי, מופעי אש וריקודים על החול עד 2-3 בלילה.','young','72-74 Trần Phú'],
  ['roof','Skylight','גג בקומה ה-43 עם נוף 360 מעלות על המפרץ ומסלול הליכה עם רצפת זכוכית. מתחיל כלאונג\' ונגמר כמסיבה.','young','Premier Havana, 38 Trần Phú'],
  ['roof','Altitude','גג אלגנטי ושקט עם נוף פנורמי, מתאים לקוקטייל רומנטי.','adult','voco Scenia Bay'],
  ['show','Do Theater','מופע של תיאטרון בובות מים, מחול מודרני ומוזיקה מסורתית. ויזואלי, ומתאים גם לילדים.','all','Nha Trang'],
  ['street','שוק הלילה','דוכני אוכל, מזכרות ובגדים לאורך הטיילת.','all','Trần Phú']],
 phuquoc:[
  ['show','Kiss of the Sea','מופע מים, אש, לייזר וזיקוקים מול הים בעיר השקיעה. אחד המופעים הגדולים באסיה.','all','Sunset Town, An Thới'],
  ['roof','INK 360','הבר הכי גבוה באי, בקומה ה-19, בעיצוב של אשלי סאטון. שקיעה עם קוקטייל.','adult','InterContinental Phu Quoc, Bãi Trường'],
  ['bar','Sunset Sanato','מועדון חוף עם פסלי ענק בתוך המים. הכי יפה בשקיעה.','all','Bãi Trường'],
  ['street','שוק הלילה דין קאו','פירות ים טריים שבוחרים מהדלי, גלידה מגולגלת ומזכרות.','all','Dương Đông']],
 dalat:[
  ['street','שוק הלילה של דאלאט','מתחיל ב-18:00 במדרגות מעל השוק המרכזי. תירס צלוי, חלב סויה חם ו"פיצה" וייטנאמית על אש.','all','Nguyễn Thị Minh Khai']]
};
window.VP_CAFE={
 hanoi:[
  ['classic','Café Giảng','המקום שבו המציאו את קפה הביצה, ב-1946. נכנסים במסדרון צר לחלל קטן ועמוס, ושותים מהמקור.','39 Nguyễn Hữu Huân'],
  ['view','Café Phố Cổ','נכנסים דרך חנות משי, עוברים חצר של בית ישן ועולים למרפסת עם נוף לאגם הואן קיאם. קפה ביצה מצוין.','11 Hàng Gai'],
  ['koi','Tin\'s Coffee','גן טרופי עם עצי פרי, אבני מדרך מעל בריכת קוי וחממת זכוכית מלאה צמחים. קצת מחוץ למרכז, ושווה את הנסיעה.','Đỗ Xuân Hợp, Mỹ Đình']],
 hcmc:[
  ['koi','Oasis Café','יושבים על שולחנות מעל בריכת קוי ענקית, הולכים על אבני מדרך ומאכילים את הדגים. בקומה השנייה יש "קני ציפור" תלויים.','176/1B Lê Văn Sỹ, Phú Nhuận'],
  ['concept','The Workshop','קלייה בלופט קולוניאלי בקומה השלישית, עם חלונות צרפתיים לצמרות העצים. מהמקומות שהתחילו את הקפה המיוחד בסייגון.','27 Ngô Đức Kế'],
  ['view','The Café Apartment','בניין מגורים ישן שכל דירה בו הפכה לבית קפה או לחנות. עולים, בוחרים מרפסת ומשקיפים על מדרחוב נגוין הואה.','42 Nguyễn Huệ']],
 dalat:[
  ['view','Túi Mơ To','בית עץ מוקף שדות פרחים, מעל העמק. בלילה מקבלים נוף לאורות החממות.','31 Sao Nam'],
  ['garden','Mê Linh Coffee Garden','חוות קפה על גבעה מעל אגם, כ-25 ק"מ מהעיר. רואים את הגידול והקלייה, ושותים מול הנוף.','Tà Nung'],
  ['concept','Là Việt Coffee','קלייה בחלל ענק בסגנון מחסן, עם סיור חינמי במתקן העיבוד. נסו לאטה לבנדר קר.','200 Nguyễn Công Trứ'],
  ['concept','The Married Beans','קפה מ-50 חוות ברמות המרכז, בשטח האחוזה שנבנתה לקיסר האחרון של וייטנאם. יש סדנאות קפה.','44 Hùng Vương']],
 danang:[
  ['koi','43 Factory Coffee Roaster','קלייה ליד חוף מיי קה, עם בריכת קוי מסביב, תאים שקועים וקירות זכוכית. יקר יחסית, ומהיפים בווייטנאם.','422 Ngô Thì Sỹ']],
 hoian:[
  ['concept','Reaching Out Teahouse','בית תה שקט בבית עתיק, שהצוות בו לקוי שמיעה. מזמינים בפתקים ובקוביות עץ, ונהנים מהשקט באמצע העיר העתיקה.','131 Trần Phú'],
  ['view','Faifo Coffee','מרפסת גג עם נוף לגגות הרעפים של העיר העתיקה. הכי יפה בבוקר לפני ההמונים.','130 Trần Phú']],
 hue:[
  ['classic','Cà Phê Muối','המקום שהכניס לעולם את קפה המלח: קפה וייטנאמי חזק עם קצפת מלוחה. מפתיע וממכר.','10 Nguyễn Lương Bằng']],
 nhatrang:[
  ['garden','Rainforest','בית קפה בסגנון בית על העץ בתוך חממה ירוקה, עם נדנדות וגשרים. קפה קוקוס ותפריט צמחוני. ילדים מתים על זה.','146 Võ Trứ']]
};
window.VP_NIGHTT={roof:['רופטופ','sun'],bar:['בר קוקטיילים','moon'],live:['מוזיקה חיה','music'],club:['מסיבות','bolt'],street:['רחוב ושוק לילה','road'],show:['מופע','star']};
window.VP_CAFET={garden:'גן קסום',koi:'בריכת קוי',view:'נוף',concept:'קונספט',classic:'מוסד היסטורי'};
// תמונות של בתי הקפה מ-Wikimedia Commons ברישיון חופשי. k: place = בית הקפה עצמו, drink = המשקה שבגללו באים (להמחשה, לא מבית הקפה)
(()=>{const W='https://upload.wikimedia.org/wikipedia/commons/',T=(p,f)=>({s:W+'thumb/'+p+'/'+f+'/500px-'+f,u:W+'thumb/'+p+'/'+f+'/1280px-'+f});
window.VP_CAFEIMG={
 'Café Giảng':[{...T('c/cb','C%C3%A0_ph%C3%AA_tr%E1%BB%A9ng_Gi%E1%BA%A3ng_%28c%E1%BB%ADa_ti%E1%BB%87m%29.jpg'),k:'place',cap:'הכניסה לסמטה של קפה ג\'יאנג',by:'Phương Huy',lic:'נחלת הכלל',src:'https://commons.wikimedia.org/wiki/File:C%C3%A0_ph%C3%AA_tr%E1%BB%A9ng_Gi%E1%BA%A3ng_(c%E1%BB%ADa_ti%E1%BB%87m).jpg'},
  {...T('b/bf','Giang_Caf%C3%A9_%28Caf%C3%A9_Gi%E1%BA%A3ng%29_-_Nguyen_Huu_Huan_Street%2C_Hanoi%2C_Vietnam_-_DSC03676.JPG'),k:'place',cap:'בפנים, בקפה ג\'יאנג',by:'Daderot',lic:'CC0',src:'https://commons.wikimedia.org/wiki/File:Giang_Caf%C3%A9_(Caf%C3%A9_Gi%E1%BA%A3ng)_-_Nguyen_Huu_Huan_Street,_Hanoi,_Vietnam_-_DSC03676.JPG'},
  {...T('e/e0','Egg_coffee_at_Caf%C3%A9_Giang.jpg'),k:'place',cap:'קפה ביצה בקפה ג\'יאנג',by:'Amenoc',lic:'CC0',src:'https://commons.wikimedia.org/wiki/File:Egg_coffee_at_Caf%C3%A9_Giang.jpg'}],
 'Café Phố Cổ':[{...T('d/dd','Vietnam-Hanoi-Egg_coffee-P1280590.jpg'),k:'drink',cap:'קפה ביצה',by:'mmmmngai',lic:'CC BY-SA 2.0',src:'https://commons.wikimedia.org/wiki/File:Vietnam-Hanoi-Egg_coffee-P1280590.jpg'}],
 'The Café Apartment':[{...T('8/80','42_Nguyen_Hue_Boulevard%2C_Saigon_%2853547606514%29.jpg'),k:'place',cap:'בניין בתי הקפה, 42 נגוין הואה',by:'Werner Bayer',lic:'CC0',src:'https://commons.wikimedia.org/wiki/File:42_Nguyen_Hue_Boulevard,_Saigon_(53547606514).jpg'},
  {...T('0/04','Saigon_cafe_apartment.jpg'),k:'place',cap:'הבניין בערב',by:'Tranminhthong124',lic:'CC BY-SA 4.0',src:'https://commons.wikimedia.org/wiki/File:Saigon_cafe_apartment.jpg'}],
 'Cà Phê Muối':[{...T('2/20','C%C3%A0_Ph%C3%AA_Mu%E1%BB%91i_-_The_Big_Bowl_2024-07-08.jpg'),k:'drink',cap:'קפה מלח',by:'Andy Li',lic:'CC0',src:'https://commons.wikimedia.org/wiki/File:C%C3%A0_Ph%C3%AA_Mu%E1%BB%91i_-_The_Big_Bowl_2024-07-08.jpg'}]
};})();
