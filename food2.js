// GlobeMaestro - איפה אוכלים ביעדים שמחוץ לערים הגדולות (נבדק דצמבר 2026)
// [שם, מה זה · כתובת, מחיר 1-3]. פרטים נוספים ב-VP_FOODX: d מנת דגל, p מחיר לאדם בדונג, f למי מתאים, b הזמנה,
// w = למה שווה לבוא (מתוך המקור), np = יש מנות בלי חזיר ופירות ים גם אם יש בתפריט גם כאלה
(function(L){for(const k in L){window.VP_FOOD[k]=window.VP_FOOD[k]||{};window.VP_FOOD[k].loc=[...(window.VP_FOOD[k].loc||[]),...L[k]];}})({
 sapa:[['Red Dzao House','בית כלונסאות מעץ עם גינה · 4B Thác Bạc',2],['O Quy Ho Restaurant','מטבח ההרים בבית עם קירות אדמה · 8 Thạch Sơn',2],['A Phu Restaurant','מנות של ההרים בבית עץ גדול · 15 Fansipan',2],['Little Vietnam Restaurant','תפריט רחב, גם צמחוני · 14 Mường Hoa',2],['Little Sapa Restaurant','קלאסיקות וייטנאמיות במחיר הוגן · 5 Đồng Lợi',1],['Bollywood Spice','אוכל הודי · 22 Mường Hoa',2],['Chic Restaurant','המסעדה של מלון דה לה קופול',3]],
 ninhbinh:[['Nhà hàng Ninh Bình Thăng Long','עז, המנה של נין בין · Chi Phong, Trường Yên',2],['Nhà hàng dê núi Ba Cửa','עז הרים ליד מזח טראנג אן · Tràng An, Trường Yên',2],['Nhà hàng dê Chính Thư','עז בבקתת במבוק מול שדות האורז · Khê Thượng, Ninh Xuân',2],['Cơm niêu Việt Xưa','אורז בסיר חרס · ליד טאם קוק',1],['Nhà hàng Tam Gia Trang','טופו "אש ועשן" ודגים · 35 Tràng An 2',2],['Miến lươn bà Phấn','אטריות זכוכית עם צלופח · 995 Trần Hưng Đạo',1]],
 halong:[['Bánh cuốn chả mực Gốc Bàng','בן קואן עם עוגת דיונון · סמטה 1 ברחוב Nhà Hát, הון גאי',1],['Nhà hàng Ngọc Phương Nam','מסעדת דגים עם נוף למפרץ · Đỗ Sĩ Họa, Bãi Cháy',3],['Nhà hàng Cua Vàng','מול הים במרכז באי צ\'אי · 2 Phan Chu Trinh',3],['Nhà hàng Hồng Hạnh','רשת פירות ים מקומית ותיקה · באי צ\'אי והון גאי',2]],
 hagiang:[['Quán Bà Tú Lan','מטבח ההרים בעיר העתיקה · 125 Tổ 3, דונג ואן',1],['Quán bánh cuốn Bà Hà','באן קואן עם ביצה · 31 phố cổ, דונג ואן',1],['Quán cháo ấu tẩu Ngân Hà','דייסת אאו טאו · 161 Trần Hưng Đạo, העיר הא ג\'יאנג',1],['Quán phở Nga Công','פו · 271 Nguyễn Thái Học, העיר הא ג\'יאנג',1],['Nhà hàng Cá Sông Lô','דגי נהר · Tổ 6, Nguyễn Trãi, העיר הא ג\'יאנג',2],['PIZZA HERE Hà Giang','פיצה ופסטה · 137 Nguyễn Thái Học, העיר הא ג\'יאנג',2]],
 caobang:[['Nhà hàng Ngã Ba Sông (Thục Yến)','המנות של קאו באנג · העיר קאו באנג',2],['Cơm Phượt','מקומי לבוקר ולצהריים · רחוב Vườn Cam',1],['Huong Viet Palace','מנות מקומיות, עם תפריט באנגלית · העיר קאו באנג',2]],
 phongnha:[['Quán gà nướng Chính Hà','עוף על האש בין שדות האורז',1],['The Rice House Phong Nha','מנות אזוריות לערב שקט',2],['Phong Nha Family Restaurant','בישול ביתי במרכז העיירה',1],['Xin Chào Restaurant','על גדת נהר סון',1],['Phong Nha Vegan','טבעוני, ליד הנהר',1]],
 quynhon:[['Bánh xèo tôm nhảy Ông Hùng','באן שאו עם שרימפס קופצים · 24 Diên Hồng',1],['Bánh xèo Gia Vỹ','באן שאו · 19 Diên Hồng',1],['Cơm Mậu','אוכל של שנות הקיצוב · 177-179A Phan Bội Châu',1],['Bò tơ Tây Sơn','בקר צעיר על האש · 112 Nguyễn Tất Thành',2],['Thuan\'s Tuna','מסעדה שכולה טונה · 15 Bùi Hữu Nghĩa',2],['Bún cá Hồ Thị','מרק אטריות עם דג',1],['Bánh hỏi cháo lòng Hồng Thanh','באן הוי לארוחת בוקר · 22 Phan Bội Châu',1],['Bánh canh cua O Huệ','באן קאן עם סרטנים · 30 Trường Chinh',1]],
 nhatrang:[['Bánh canh Cô Hà','מרק אטריות עבות עם דג · 14 Phan Chu Trinh',1],['Bún cá Cô Ba','מרק אטריות עם דג · 105 Hoàng Hoa Thám',1],['Phở Hạnh Phúc','פו לארוחת בוקר · 19 Ngô Gia Tự',1],['Cơm gà Trâm Anh','אורז עוף על האש · 100 Bà Triệu',1],['Nem nướng Vũ Thành An','נם נואנג · 15 Lê Lợi',1],['Hải Sản Thanh Sương','פירות ים · 15 Trần Phú',2]],
 dalat:[['Lẩu gà lá é Tao Ngộ','סיר חם של עוף ועלי "אה" · Ba Tháng Tư',2],['Cơm lam gà nướng Cô Sinh','עוף על האש ואורז בבמבוק · Hùng Vương',2],['Lẩu bò Quán Gỗ','סיר חם של בקר · סוף סמטת Hoàng Diệu',2],['Cơm gà Hoàng Diệu','אורז עוף · Hoàng Diệu',1],['Bánh mì chảo 27','באן מי במחבת לארוחת בוקר · Nguyễn Lương Bằng',1],['Nem nướng Bà Hùng','נם נואנג · Phan Đình Phùng',1]],
 muine:[['Cay Bang Restaurant','מסעדת חוף גדולה · 2 Nguyễn Đình Chiểu',2],['Lam Tong','וייטנאמי פשוט על החוף · 92D Nguyễn Đình Chiểu',1],['Thanh Oanh Quan','בישול ביתי · 118B Nguyễn Đình Chiểu',1],['ברביקיו פירות הים על החוף (Bờ kè)','דוכנים לאורך Nguyễn Đình Chiểu',1]],
 mekong:[['Cơm Niêu Quê Ngoại','אורז בסיר חרס · 22 D3 Trần Quang Khải, קאן טו',1],['Lẩu vịt nấu chao Thành Giao','סיר חם של ברווז · סמטה 1 Lý Tự Trọng, קאן טו',2],['Quán Hồi Đó','אוכל של פעם · 54 Trần Bình Trọng, קאן טו',2],['Lẩu mắm Quê Mi','לאו מאם ליד האגם · 77 Huỳnh Cương, קאן טו',2]],
 phuquoc:[['Bún kèn Út Lượm','אטריות עם דג וחלב קוקוס · 42 רחוב 30/4, דונג דונג',1],['Bánh canh chả cá Phụng','באן קאן עם עוגות דג · 27 Bạch Đằng',1],['Nhà hàng Hương Biển','על הים · 01 Võ Thị Sáu',2],['The Home Pizza','פיצה עם טוויסט מקומי · 129 Trần Hưng Đạo',2],['Hủ tiếu mực Tư Hường','אטריות עם דיונון · 42A1 רחוב 30/4',1]],
 condao:[['Thu Ba Restaurant','וייטנאמי פשוט · 78 Nguyễn Huệ',1],['Gia Minh Bistro','דגים ומתכוני האי · 123 Trần Hưng Đạo',2],['Bếp Chay Madame Hà','צמחוני וטבעוני · 45 Lê Lợi',1],['Infiniti Cafe And Resto','בוקר וצהריים · 9 Bạch Đằng',2],['The Secret Restaurant','ארוחת ערב אינטימית · 56 Hai Bà Trưng',3]]
});
Object.assign(window.VP_FOODX,{
 // סאפה
 'Red Dzao House':{d:'סיר חם של סלמון מסאפה',f:'זוגות · משפחות',b:0,np:1,w:'חליל במבוק ומוזיקה מקומית חיה'},
 'O Quy Ho Restaurant':{d:'עוף מאודה בתוך דלעת, וסיר חם של סלמון',f:'כולם',b:0,np:1,w:'נחשב מהטובים בסאפה'},
 'A Phu Restaurant':{d:'דג חדקן, סלמון ועוף שחור בעשבי תיבול',f:'משפחות · קבוצות',b:0,np:1,w:'דגים מהגידולים בהרים'},
 'Little Vietnam Restaurant':{d:'סיר חם של סלמון, ומנות צמחוניות',f:'כולם',b:0,np:1,w:'גם לצמחונים'},
 'Little Sapa Restaurant':{d:'פו בקר, באן מי, אורז מוקפץ ונמים',f:'תקציב · משפחות',b:0,np:1,w:'מחירים נוחים במרכז'},
 'Bollywood Spice':{d:'קארי עוף וצ\'פאטי בחמאה',f:'מי שרוצה הפסקה מאוכל וייטנאמי',b:0,np:1,w:'נוף לפנסיפן'},
 'Chic Restaurant':{d:'טרטר חדקן, צלע טלה על גחלים ופירות יער מההרים',f:'זוגות · ערב חגיגי',b:1,np:1,w:'עיצוב של ביל בנסלי ומרתף יין'},
 // נין בין
 'Nhà hàng Ninh Bình Thăng Long':{d:'עז נא בלימון עם עלי תאנה, ואורז שרוף פריך',p:[150000,500000],f:'משפחות · קבוצות',b:0,np:1,w:'פועל יותר מ-12 שנה, בדרך לטראנג אן ובאי דין'},
 'Nhà hàng dê núi Ba Cửa':{d:'עז שנאפית 4-6 שעות בקליפות אורז',f:'הרפתקנים',b:0,np:1,w:'למרגלות הצוקים, ליד מזח הסירות'},
 'Nhà hàng dê Chính Thư':{d:'עז על מחבת ברזל לוהטת, ועז בשום',f:'זוגות · קבוצות',b:0,np:1,w:'בקתת במבוק עם נוף לשדות האורז'},
 'Cơm niêu Việt Xưa':{d:'אורז בסיר חרס עם קרום זהוב, ודג מבושל בסיר',p:[100000,250000],f:'משפחות',b:0,np:1,w:'אווירה ביתית, ליד טאם קוק'},
 'Nhà hàng Tam Gia Trang':{d:'טופו שמוגש על פלטה רותחת בתוך עשן, ודג מטוגן',p:[100000,300000],f:'משפחות · ילדים',b:0,np:1,w:'עיצוב של סרטי קונג פו, והמלצרים בתלבושות'},
 'Miến lươn bà Phấn':{d:'אטריות זכוכית עם צלופח, במרק מעצמות צלופח וחזיר',p:[40000,80000],f:'סקרנים',b:0,w:'שלושה דורות, יותר מ-60 שנה'},
 // האלונג
 'Bánh cuốn chả mực Gốc Bàng':{d:'יריעות אורז דקות עם עוגת דיונון כתושה ביד',p:[40000,50000],f:'ארוחת בוקר',b:0,w:'פועל יותר מ-60 שנה'},
 'Nhà hàng Ngọc Phương Nam':{d:'דג סונג מאודה ברוטב סויה',p:[250000,500000],f:'זוגות · ערב מיוחד',b:1,np:1,w:'נוף למפרץ בשקיעה'},
 'Nhà hàng Cua Vàng':{d:'סרטן מאודה בבירה, ודג סונג',p:[300000,600000],f:'משפחות · קבוצות',b:1,np:1,w:'נוף לים, במרכז באי צ\'אי'},
 'Nhà hàng Hồng Hạnh':{d:'עוגת דיונון ופירות ים שמגיעים טריים כל יום',p:[150000,400000],f:'משפחות',b:0,w:'פירות ים טריים מהיום'},
 // הא ג'יאנג
 'Quán Bà Tú Lan':{d:'דייסת אאו טאו, טאנג דן, עוף כפרי ודג נחלים',f:'כולם',b:0,np:1,w:'בלב העיר העתיקה של דונג ואן'},
 'Quán bánh cuốn Bà Hà':{nf:1,d:'יריעות אורז עם ביצה, מוגשות עם מרק',f:'ארוחת בוקר',b:0,w:'ארוחת הבוקר של דונג ואן'},
 'Quán cháo ấu tẩu Ngân Hà':{d:'דייסת אורז עם שורש אאו טאו ובשר חזיר',f:'סקרנים',b:0,w:'המנה הכי מזוהה עם הא ג\'יאנג'},
 'Quán phở Nga Công':{d:'פו בקר או עוף',f:'כולם',b:0,np:1,w:'פו טוב לפני היציאה ללולאה'},
 'Nhà hàng Cá Sông Lô':{d:'דגים מנהר לו',f:'משפחות · קבוצות',b:0,np:1,w:'דגים טריים מהנהר'},
 'PIZZA HERE Hà Giang':{d:'פיצות, סלט קפרזה ופסטה',f:'מי שרוצה הפסקה מאוכל וייטנאמי',b:0,np:1,w:'הארוחה המערבית האחרונה לפני הלולאה'},
 // קאו באנג
 'Nhà hàng Ngã Ba Sông (Thục Yến)':{d:'ברווז צלוי בשבעה טעמים, ופו חמוץ',p:[80000,120000],f:'כולם',b:0,np:1,w:'המנה הכי מזוהה עם קאו באנג'},
 'Cơm Phượt':{d:'פו, ברווז צלוי ומנות אורז',f:'בוקר וצהריים',b:0,np:1,w:'פשוט ומקומי'},
 'Huong Viet Palace':{d:'מנות מקומיות של קאו באנג',f:'משפחות',b:0,np:1,w:'תפריט באנגלית'},
 // פונג נה
 'Quán gà nướng Chính Hà':{d:'עוף על גחלים עם מלח צ\'או וצ\'ילי, ואורז דביק',f:'כולם',b:0,np:1,w:'מקום שמתמחה בעוף, בין שדות האורז'},
 'The Rice House Phong Nha':{d:'בקר בעלי בטל וחציל מבושל',f:'זוגות',b:0,np:1,w:'אווירה שקטה לערב'},
 'Phong Nha Family Restaurant':{d:'מנות בסיר חרס ובאן שאו',f:'משפחות',b:0,w:'מנות גדולות ועקביות'},
 'Xin Chào Restaurant':{d:'תפריט מקומי רחב',f:'כולם',b:0,np:1,w:'נוף לנהר ולצוקים בשקיעה'},
 'Phong Nha Vegan':{d:'פטריות מטוגנות, טופו ומנות וייטנאמיות טבעוניות',f:'צמחונים',b:0,np:1,w:'בופה טבעוני'},
 // קווי נון (מקור: VnExpress, 2020. כדאי לאמת שהמקום פתוח)
 'Bánh xèo tôm nhảy Ông Hùng':{d:'באן שאו קטן עם שרימפס קופצים',p:[25000,50000],f:'כולם',b:0,w:'המנה של קווי נון'},
 'Bánh xèo Gia Vỹ':{d:'באן שאו עם בקר, שרימפס, דיונון או ביצה',p:[100000,100000],f:'כולם',b:0,np:1,w:'VnExpress ממליץ, יש גם עם בקר או ביצה'},
 'Cơm Mậu':{d:'אורז עם תפוחי אדמה, דג גובי מבושל וחרדל כבוש, כמו בשנות ה-80',p:[80000,150000],f:'סקרנים · משפחות',b:0,np:1,w:'ארוחה נוסטלגית מתקופת הקיצוב'},
 'Bò tơ Tây Sơn':{d:'בקר צעיר על האש, וסיר חם של בקר',p:[150000,150000],f:'קבוצות · משפחות',b:0,np:1,w:'הבקר של מחוז בין דין'},
 'Thuan\'s Tuna':{d:'יותר מ-100 מנות מטונה של הים של קווי נון',f:'אוהבי דגים',b:0,np:1,w:'הטונה היא הגאווה של קווי נון'},
 'Bún cá Hồ Thị':{d:'מרק אטריות עם עוגות דג',f:'כולם',b:0,np:1,w:'בון קה מוכר בעיר'},
 'Bánh hỏi cháo lòng Hồng Thanh':{nf:1,d:'באן הוי ודייסה עם קרביים',p:[15000,35000],f:'סקרנים',b:0,w:'ארוחת בוקר של המקומיים'},
 'Bánh canh cua O Huệ':{d:'מרק אטריות עבות עם סרטנים',f:'כולם',b:0,w:'בחירה של מקומיים'},
 // נה טראנג
 'Bánh canh Cô Hà':{d:'באן קאן עם דג מפורק ועוגות דג',f:'כולם',b:0,np:1,w:'מוכר בכל העיר, ותמיד מלא'},
 'Bún cá Cô Ba':{d:'מרק אטריות עם עוגות דג ועשבים',f:'כולם',b:0,np:1,w:'הבעלים מגדלת לבד את הנבטים'},
 'Phở Hạnh Phúc':{d:'פו בקר בכמה סגנונות',f:'ארוחת בוקר',b:0,np:1,w:'ארוחת הבוקר של המקומיים'},
 'Cơm gà Trâm Anh':{d:'עוף צלוי עם בצל מטוגן ומרק עוף צלול',f:'משפחות',b:0,np:1,w:'עוף עסיסי על האש'},
 'Nem nướng Vũ Thành An':{d:'קציצות חזיר על האש, ונם צ\'ואה',f:'סקרנים',b:0,w:'"השם הולך לפניו", לפי המקומיים'},
 'Hải Sản Thanh Sương':{d:'סרטנים, לובסטר וצדפות',f:'משפחות',b:1,w:'מחירים מוצגים בתפריט'},
 // דה לאט (מקור: VnExpress)
 'Lẩu gà lá é Tao Ngộ':{d:'מרק עוף מתקתק עם עלי "אה", הבזיליקום הפרוותי של דה לאט',p:[100000,100000],f:'זוגות · משפחות',b:0,np:1,w:'המנה הכי מזוהה עם דה לאט'},
 'Cơm lam gà nướng Cô Sinh':{d:'עוף על האש עם עלי פלפל בר, ואורז שמבשלים בתוך במבוק',p:[125000,250000],f:'כולם',b:0,np:1,w:'מתכון מהרמה של מאנג דן'},
 'Lẩu bò Quán Gỗ':{d:'סיר חם של בקר',p:[100000,100000],f:'קבוצות · ערב קריר',b:0,np:1,w:'מלא בערבים הקרירים'},
 'Cơm gà Hoàng Diệu':{d:'אורז עוף, עם מרק חם',p:[50000,50000],f:'תקציב',b:0,np:1,w:'זול ומקומי'},
 'Bánh mì chảo 27':{d:'מחבת עם פטה, ביצה, סטייק ונקניק, ובאגט פריך',p:[65000,65000],f:'ארוחת בוקר',b:0,w:'ארוחת בוקר אהובה על מקומיים'},
 'Nem nướng Bà Hùng':{d:'קציצות חזיר על הגריל עם עשבים ונייר אורז פריך',p:[50000,50000],f:'כולם',b:0,w:'מהמפורסמים בעיר'},
 // מוי נה (מקור: Rusty Compass)
 'Cay Bang Restaurant':{d:'דגים ופירות ים טריים על האש',f:'משפחות · קבוצות',b:0,np:1,w:'התחיל כדוכן חוף והפך למוסד'},
 'Lam Tong':{d:'מנות וייטנאמיות פשוטות',f:'תקציב',b:0,np:1,w:'זול ופופולרי, על החול'},
 'Thanh Oanh Quan':{d:'בישול ביתי וייטנאמי',f:'כולם',b:0,np:1,w:'בעלת הבית מקבלת כל אחד בחום'},
 'ברביקיו פירות הים על החוף (Bờ kè)':{d:'בוחרים פירות ים חיים, וצולים לכם על גחלים',f:'הרפתקנים',b:0,w:'החוויה של מוי נה'},
 // דלתת המקונג (קאן טו)
 'Cơm Niêu Quê Ngoại':{d:'תבשילים בסיר חרס, מרק סרטנים ומרק חמוץ',p:[50000,60000],f:'משפחות',b:0,np:1,w:'עיצוב כפרי מעץ ולבנים'},
 'Lẩu vịt nấu chao Thành Giao':{d:'ברווז בסיר חם עם טופו מותסס',p:[100000,150000],f:'קבוצות',b:0,np:1,w:'הסיר החם של ברווז שקאן טו מכירה'},
 'Quán Hồi Đó':{d:'סיר חם עם רוטב דגים מותסס, ומרק דג עם פרחי דין דין',f:'סקרנים',b:0,np:1,w:'אווירה נוסטלגית של פעם'},
 'Lẩu mắm Quê Mi':{nf:1,d:'סיר חם עם רוטב דגים מותסס ופרחי דין דין',p:[70000,90000],f:'קבוצות',b:0,w:'נוף לאגם'},
 // פו קוק
 'Bún kèn Út Lượm':{d:'אטריות עם דג מטוגן וחלב קוקוס, מנה של פו קוק',f:'כולם',b:0,np:1,w:'מנה שיש רק כאן'},
 'Bánh canh chả cá Phụng':{d:'באן קאן עם עוגות דג ודג מקרל',f:'כולם',b:0,np:1,w:'מקום ותיק'},
 'Nhà hàng Hương Biển':{d:'סלט דג טריך, המנה של פו קוק',f:'זוגות · משפחות',b:0,np:1,w:'צמוד לים, טוב לשקיעה'},
 'The Home Pizza':{d:'פיצה עם סלט דג טריך',f:'משפחות',b:0,np:1,w:'פיצה איטלקית עם מנה של פו קוק'},
 'Hủ tiếu mực Tư Hường':{d:'אטריות במרק עם דיונון',f:'כולם',b:0,w:'מרק עדין ונקי'},
 // קון דאו
 'Thu Ba Restaurant':{d:'פו, בון ודגים על האש',f:'משפחות · תקציב',b:0,np:1,w:'מנות גדולות במחיר נמוך'},
 'Gia Minh Bistro':{d:'דגים טריים ומתכונים של האי',f:'משפחות',b:0,np:1,w:'מתכונים של קון דאו'},
 'Bếp Chay Madame Hà':{d:'מנות צמחוניות וטבעוניות מחומרים טריים',f:'צמחונים',b:0,np:1,w:'צמחוני ואורגני'},
 'Infiniti Cafe And Resto':{d:'סלטים, כריכים ושתייה',f:'עבודה מרחוק · בוקר',b:0,np:1,w:'מרווח ונוח לעבודה'},
 'The Secret Restaurant':{d:'וייטנאמי ובינלאומי',f:'זוגות',b:1,np:1,w:'לערב רומנטי'},
});
Object.assign(window.VP_FOODV,{'Phong Nha Vegan':2,'Bếp Chay Madame Hà':2,'Little Vietnam Restaurant':1,'Bollywood Spice':1,'PIZZA HERE Hà Giang':1,'The Home Pizza':1,'Infiniti Cafe And Resto':1});
// "למה שווה" למקומות קיימים בלי כרטיס פרטים
window.VP_FOODW={'Bún chả Hương Liên':'אובמה ובורדיין אכלו כאן','Phở Thìn Lò Đúc':'מוסד מ-1979','Phở Hòa Pasteur':'מוסד מ-1968','Bánh Mì Huỳnh Hoa':'הבאן מי הכי מפורסם בסייגון','Café Giảng':'כאן נולד קפה הביצה, ב-1946','Bánh Mì Phượng':'אנתוני בורדיין המליץ'};
window.VP_FOOD_LOC_SRC_D={
 sapa:[['VinWonders','https://vinwonders.com/en/wonderpedia/news/sapa-restaurants-suggested-places-to-savor-the-best-dishes/'],['Sun World','https://sunparadiseland.com/en/SunParadiseLandSaPa/tin-tuc/top-10-must-try-restaurants-in-sa-pa-18187']],
 ninhbinh:[['Mia.vn','https://mia.vn/cam-nang-du-lich/top-nha-hang-ninh-binh-19978']],
 halong:[['Sun World Quảng Ninh','https://sunparadiseland.com/SunParadiseLandQuangNinh/tin-tuc/top-quan-an-ngon-ha-long-duoc-dan-dia-phuong-yeu-thich-12863']],
 hagiang:[['Mia.vn','https://mia.vn/cam-nang-du-lich/khuay-dao-top-quan-ngon-ha-giang-nhat-dinh-phai-thu-3634'],['VnExpress','https://vnexpress.net/cam-nang-du-lich-dong-van-4641450.html']],
 caobang:[['Asia Tour Advisor','https://www.asiatouradvisor.com/get-inspired/vietnam/eat-cao-bang/']],
 phongnha:[['Jungle Boss','https://junglebosstours.com/explorer/tourism-blog/phong-nha-restaurants']],
 quynhon:[['VnExpress','https://e.vnexpress.net/photo/food/quy-nhons-must-try-restaurants-4618002.html'],['VnExpress','https://vnexpress.net/nhung-mon-nen-thu-o-quy-nhon-4067229.html']],
 nhatrang:[['VinWonders','https://vinwonders.com/vi/wonderpedia/news/24-quan-an-nha-trang/']],
 dalat:[['VnExpress','https://vnexpress.net/quan-an-cho-ba-ngay-o-da-lat-4415080.html']],
 muine:[['Rusty Compass','https://www.rustycompass.com/vietnam-travel-guide-233/mui-ne-35/eating-16/local-38']],
 mekong:[['Mia.vn','https://mia.vn/cam-nang-du-lich/top-quan-ngon-can-tho-18378']],
 phuquoc:[['VinWonders','https://vinwonders.com/vi/wonderpedia/news/quan-an-ngon-phu-quoc/']],
 condao:[['HNV Journeys','https://hnvjourneys.com/blog/restaurant/restaurants-in-con-dao']]};
