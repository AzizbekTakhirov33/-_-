

//Array of Objects

const quiz = [
    {
    q: "1. ‘Find and Replace’ funksiyasi (Word) odatda qayerdan chaqiriladi?",
    options: [
      "Home menyusidagi Editing guruhi orqali yoki Ctrl + H klavish kombinatsiyasi bilan",
      "Insert menyusidagi Text guruhi orqali yoki Ctrl + F bilan",
      "Layout (Page Layout) menyusidagi Page Setup guruhi orqali yoki Ctrl + L bilan",
      "Review menyusidagi Proofing guruhi orqali yoki Ctrl + R bilan"
    ],
    answer: 0
  },
  {
    q: "2. Word’dagi ‘Mail Merge’ funksiyasining asosiy vazifasi nimadan iborat?",
    options: [
      "Shablon hujjatga (masalan, xat) ma'lumotlar bazasidagi shaxsiy ma'lumotlarni joylab, ommaviy yuborish uchun",
      "Bir nechta .docx fayllarni bitta hujjatga avtomatik birlashtirish uchun",
      "Matn ichidagi grammatik va imlo xatolarini avtomatik tuzatish uchun",
      "Hujjatni parol bilan shifrlab, uning nusxalanishini cheklash uchun"
    ],
    answer: 0
  },
  {
    q: "3. ‘Page Layout’ (yoki yangi versiyalarda ‘Layout’) menyusi Word’da odatda nima uchun ishlatiladi?",
    options: [
      "Sahifa chekkalari (Margins), yo‘nalishi (Orientation), o‘lchami (Size) va ustunlarini (Columns) boshqarish uchun",
      "Matn shriftini (Font), qalinligini (Bold) va rangini o‘zgartirish uchun",
      "Hujjatga rasm, jadval, shakl yoki diagramma kiritish uchun",
      "Hujjatdagi tahrirlarni kuzatish (‘Track Changes’) va izoh qo‘shish uchun"
    ],
    answer: 0
  },
  {
    q: "4. PowerPoint’dagi ‘Animation’ paneli aslida nimani boshqaradi?",
    options: [
      "Bitta slayd ichidagi alohida obyektlarga (matn bloklari, rasmlar va h.k.) kirish/chiqish/diqqat effektlarini berishni",
      "Slaydlar orasidagi o‘tish uslublarini (Transition effektlarini)",
      "Umumiy dizayn shablonlarini (Theme) butun taqdimot bo‘ylab qo‘llashni",
      "Slayd tarkibiga ovozli izoh (Narration) yozib ulashni"
    ],
    answer: 0
  },
  {
    q: "5. Excel’dagi ‘Autosum’ (Σ) tugmasi odatda qanday amalni bajaradi?",
    options: [
      "Tanlangan ustun yoki qatordagi qiymatlarni avtomatik ravishda SUM() funksiyasi bilan yig‘ib beradi",
      "Tanlangan kataklar oralig‘ida eng katta qiymatni topish uchun MAX() funksiyasini qo‘yadi",
      "Tanlangan oraliq bo‘yicha o‘rtacha qiymatni hisoblash uchun AVERAGE() funksiyasini avtomatik qo‘yadi",
      "Tanlangan ustunni avtomatik ravishda raqam bo‘yicha sort qiladi va natijani chiqaradi"
    ],
    answer: 0
  },
  {
    q: "6. ‘BIOS’ atamasining to‘liq ochilishi va uning roli qaysi javobda to‘g‘ri berilgan?",
    options: [
      "Basic Input/Output System — kompyuter yoqilganda apparat qismlarni boshlang‘ich tekshirish va ishga tushirish ketma-ketligini boshqaradi",
      "Basic Integrated Operating Shell — Windows’ning yadro rejimini grafika bilan ishga tushiradi",
      "Binary I/O Service — ilovalarga tarmoq drayverlarini avtomatik yuklab beradi",
      "Boot Instruction Optimized System — operatsion tizimni ko‘p foydalanuvchili rejimga tayyorlaydi"
    ],
    answer: 0
  },
  {
    q: "7. BIOS (yoki UEFI) tizimi qaysi qatlamga tegishli deb qaraladi?",
    options: [
      "Past darajali firmware (anakartga yozilgan boshqaruv kodi) sifatida, ya’ni apparatni ishga tayyorlaydigan dastur sifatida",
      "Oddiy foydalanuvchi dasturi sifatida, masalan Word yoki Excel singari ilova sifatida",
      "Operatsion tizimning grafik interfeysi (GUI) moduli sifatida",
      "Tashqi qurilmaning (masalan printer) drayverlar to‘plami sifatida"
    ],
    answer: 0
  },
  {
    q: "8. ‘Bulutli texnologiya’ (Cloud service) foydalanuvchiga odatda nimani beradi?",
    options: [
      "Ma'lumotlarni masofadagi serverlarda saqlash, ularga internet orqali istalgan joydan kirish va ilovalarni masofadan ishlatish imkoniyatini",
      "Kompyuterni elektr tarmog‘idan uzilgan holatda ham ishlatish (offline elektr ta’minoti) imkoniyatini",
      "Xonadagi Wi-Fi signalini kuchaytirish uchun apparat darajadagi kuchaytirgich funksiyasini",
      "Kompyuterning ichki SSD diskini avtomatik ravishda defragmentatsiya qilish imkoniyatini"
    ],
    answer: 0
  },
  {
    q: "9. Quyidagi xizmatlardan qaysi biri eng an'anaviy bulutli fayl saqlash servislariga kiradi?",
    options: [
      "Google Drive, Dropbox va Microsoft OneDrive kabi xizmatlar",
      "Task Manager va Device Manager kabi Windows diagnostika vositalari",
      "Disk Management va Local Group Policy Editor",
      "DirectX Runtime va Visual C++ Redistributable paketlari"
    ],
    answer: 0
  },
  {
    q: "10. Kompyuter arxitekturasida chipset qanday rol o‘ynaydi?",
    options: [
      "Markaziy protsessor (CPU), operativ xotira (RAM), grafik adapter (GPU) va boshqa komponentlar o‘rtasida ma’lumot oqimini boshqaradi",
      "Monitorning yorqinligi va rang balansi kalibrovkasini avtomatik sozlaydi",
      "Wi-Fi modulining xavfsizlik protokollarini shifrlab, autentifikatsiya jarayonini yuritadi",
      "Qattiq diskdagi fayl tizimini optimallashtiradi va bo‘limlarni defragmentatsiya qiladi"
    ],
    answer: 0
  },

  // ----- 11-20 -----

  {
    q: "11. Cloud backup tizimi qanday ishlaydi?",
    options: [
      "Fayllarning avtomatik nusxalarini masofaviy serverga yuklab boradi va kerak bo‘lsa tiklash imkonini beradi",
      "Fayllarni faqat lokal USB fleshkaga yozadi va hech qayerga uzatmaydi",
      "Fayllarni vaqtinchalik RAM’da saqlab, kompyuter o‘chganda ularni o‘chiradi",
      "Fayllarni faqat mahalliy tarmoq (LAN) ichida boshqa kompyuterga ko‘chiradi, lekin internetdan foydalanmaydi"
    ],
    answer: 0
  },
  {
    q: "12. Cloud Computing xizmatining asosiy afzalliklari nimadan iborat?",
    options: [
      "Resurslarni (hisoblash quvvati, saqlash hajmi) tez kengaytirish, xarajatni kamaytirish va talab bo‘yicha ishlatish imkoniyati",
      "Mahalliy kompyuterning protsessorini doimiy ravishda maksimal chastotada ushlab turish",
      "Har qanday kompyuterni avtomatik ravishda offline rejimga o‘tkazish",
      "Kompyuterning barcha drayverlarini avtomatik yangilash va sertifikatlash"
    ],
    answer: 0
  },
  {
    q: "13. Cloud sohasida 'scalability' atamasi nimani bildiradi?",
    options: [
      "CPU, RAM yoki xotira resurslarini talab oshishi bilan avtomatik ravishda ko‘paytirish yoki kamaytirish imkoniyati",
      "Faylni shifrlash darajasini avtomatik oshirish orqali xavfsizlikni ko‘paytirish",
      "Foydalanuvchining lokal kompyuteridagi SSD hajmini fizika jihatdan kattalashtirish",
      "Internet tezligini oshirish uchun alohida modem o‘rnatish"
    ],
    answer: 0
  },
  {
    q: "14. CMOS batareyasi odatda nima uchun kerak?",
    options: [
      "BIOS/UEFI sozlamalarini va tizim vaqtini (soatini) saqlab turish uchun elektr quvvatini uzluksiz berib turadi",
      "Operativ xotirani (RAM) doimiy ravishda quvvat bilan ta’minlab, uni SSD sifatida ishlatish uchun",
      "Displey yorqinligini barqaror tutish uchun",
      "Tizimdagi barcha USB portlarga kuchlanishni taqsimlash uchun"
    ],
    answer: 0
  },
  {
    q: "15. Excel’dagi ‘Conditional Formatting’ nima uchun ishlatiladi?",
    options: [
      "Ma'lumotga qo‘yilgan shartlarga ko‘ra kataklarning rangini, shriftini yoki fonini avtomatik o‘zgartirish uchun",
      "Butun jadvalni parol bilan himoyalash uchun",
      "Jadvalni boshqa fayl formatiga (masalan .pdf) eksport qilish uchun",
      "Foydalanuvchining kirish huquqlarini (permission) boshqarish uchun"
    ],
    answer: 0
  },
  {
    q: "16. Ctrl + B klavish kombinatsiyasi aksariyat matn muharrirlarida nima qiladi?",
    options: [
      "Tanlangan matnni qalin (Bold) uslubida formatlaydi",
      "Tanlangan matnni ostidan chizadi (Underline)",
      "Tanlangan matnni kursiv (Italic) holatiga o‘tkazadi",
      "Tanlangan matnni kesib tashlaydi (Cut)"
    ],
    answer: 0
  },
  {
    q: "17. Ctrl + C va Ctrl + V qanday tutash funksiyalarni bajaradi?",
    options: [
      "Mos ravishda nusxalash (Copy) va joylashtirish (Paste) amallarini bajaradi",
      "Mos ravishda kesish (Cut) va orqaga qaytarish (Undo) amallarini bajaradi",
      "Mos ravishda saqlash (Save) va chop etish (Print) amallarini bajaradi",
      "Mos ravishda qalin qilish (Bold) va ostini chizish (Underline) amallarini bajaradi"
    ],
    answer: 0
  },
  {
    q: "18. Ctrl + S kombinatsiyasi odatda qanday amalni bajaradi?",
    options: [
      "Joriy hujjat yoki faylni saqlaydi",
      "Hujjatni chop etadi va Print dialog oynasini ochadi",
      "Joriy hujjatni yangi oyna (New Window)da ochadi",
      "Matnni joriy kursor joyidan boshlab o‘chiradi"
    ],
    answer: 0
  },
  {
    q: "19. 'Ctrl + Z' odatda nima qiladi?",
    options: [
      "Oxirgi bajarilgan amalni bekor qiladi (Undo)",
      "Oxirgi amalni takrorlaydi (Redo)",
      "Butun hujjatni hammasini orqaga qaytaradi va yopadi",
      "Hujjatni avtomatik ravishda zahiraga (backup) nusxalaydi"
    ],
    answer: 0
  },
  {
    q: "20. Excel’dagi ‘Data Validation’ nima uchun ishlatiladi?",
    options: [
      "Katakka kiritilishi mumkin bo‘lgan ma’lumot turini va oraliq chegaralarini cheklash uchun (masalan faqat raqam, faqat ro‘yxatdagi qiymatlar)",
      "Katakning fon rangini avtomatik ravishda jadval mavzusiga moslashtirish uchun",
      "Ish varag‘ini (sheet) parol bilan yashirish uchun",
      "Diagramma (chart) turini avtomatik tanlash uchun"
    ],
    answer: 0
  },

  // ----- 21-30 -----

  {
    q: "21. DMA (Direct Memory Access) kontrolleri nima qiladi?",
    options: [
      "Periferik qurilmalar (masalan, disk kontrolleri) bilan RAM o‘rtasida ma’lumot almashinuvini CPUni band qilmasdan tashkil qiladi",
      "Protsessor chastotasini dinamik oshirib-tushirib turadi",
      "Monitorning tasvir yangilanish chastotasini (refresh rate) boshqaradi",
      "Wi-Fi signalini shifrlaydi va marshrutlashni ta’minlaydi"
    ],
    answer: 0
  },
  {
    q: "22. Dropbox qanday xizmat sifatida tasniflanadi?",
    options: [
      "Bulutli saqlash va fayl sinxronizatsiyasi (bir nechta qurilmalar o‘rtasida fayllarni avtomatik moslashtirish) xizmati",
      "Brauzerga qo‘shimcha (extension) bo‘lib, reklama bloklaydi",
      "Operatsion tizimning yadro (kernel) modulini yangilovchi vosita",
      "Lokal tarmoqlarda printerlarni boshqarish serveri"
    ],
    answer: 0
  },
  {
    q: "23. ECC (Error-Correcting Code) xotira nimasi bilan oddiy RAM'dan farq qiladi?",
    options: [
      "Operativ xotira ichida yuzaga keladigan ba'zi xatolarni aniqlab va ayrim hollarda ularni tuzatib, tizim ishonchliligini oshiradi",
      "Ma'lumotni shifrlab, uni faqat bitta foydalanuvchi o‘qishi mumkin bo‘lishini ta'minlaydi",
      "Doimiy xotira (ROM) sifatida ishlaydi va o‘chirib bo‘lmaydi",
      "Grafik protsessor (GPU) bilan to‘g‘ridan-to‘g‘ri bog‘lanib, tasvir sifatini oshiradi"
    ],
    answer: 0
  },
  {
    q: "24. Elektron pochta (email)ning asosiy maqsadi nima?",
    options: [
      "Internet orqali yozma xabarlar, hujjatlar va boshqa fayllarni yuborish va qabul qilish imkonini berish",
      "Kompyuterning ichki temperaturasini kuzatish",
      "Operatsion tizimni tiklash (recovery) jarayonini boshlash",
      "Ichki tarmoqdagi printerlarni avtomatik aniqlash"
    ],
    answer: 0
  },
  {
    q: "25. Microsoft Excel dasturi odatda nima uchun ishlatiladi?",
    options: [
      "Jadvallar ko‘rinishida ma’lumotlarni kiritish, tahlil qilish, hisob-kitoblar qilish va diagrammalar qurish uchun",
      "Rasm fayllarini qatlamlarga (layers) bo‘lib tahrirlash uchun",
      "Audio va video fayllarni nolinchi kechikish bilan uzatish uchun",
      "Operatsion tizim yadro modulini kompilyatsiya qilish uchun"
    ],
    answer: 0
  },
  {
    q: "26. Excel dasturining eng asosiy roli qanday tasvirlanadi?",
    options: [
      "Elektron jadvallar asosida hisob-kitoblar, statistik tahlillar va hisobotlar tayyorlash",
      "Fayllarni shifrlash va VPN ulanishini ta'minlash",
      "Mahalliy tarmaning IP marshrutlash jadvalini boshqarish",
      "Qattiq disk sektorlarini past darajada skanerlash"
    ],
    answer: 0
  },
  {
    q: "27. Excel ish faylining zamonaviy standart kengaytmasi qanday?",
    options: [
      ".xlsx (Open XML asosidagi jadval fayli)",
      ".xlsm — har qanday Excel fayl, farqi yo‘q",
      ".docx — jadval shaklidagi ma’lumotlar uchun asosiy format",
      ".pptx — hisob-kitob jadvallari uchun standart format"
    ],
    answer: 0
  },
  {
    q: "28. Excel katagiga formula kiritishni qanday boshlash kerak?",
    options: [
      "Odatda '=' belgisi bilan",
      "Odatda '+' belgisi bilan",
      "Odatda ':' belgisi bilan",
      "Odatda '#' belgisi bilan"
    ],
    answer: 0
  },
  {
    q: "29. Excel’da hisoblash ifodasi (formula) qanday belgidan boshlanishi qabul qilingan?",
    options: [
      "'=' belgisi bilan boshlanadi",
      "'-’ belgisi bilan boshlanadi",
      "'@' belgisi bilan boshlanadi",
      "'/' belgisi bilan boshlanadi"
    ],
    answer: 0
  },
  {
    q: "30. Excel’dagi ishchi faylni qanday qilib to‘g‘ri saqlash mumkin?",
    options: [
      "Ctrl + S yordamida yoki File (Fayl) → Save (Saqlash) orqali",
      "Ctrl + P yordamida printer menyusini chaqirib",
      "Ctrl + F yordamida qidiruv oynasini ochib",
      "Ctrl + X yordamida uni kesib tashlab"
    ],
    answer: 0
  },

  // ----- 31-40 -----

  {
    q: "31. Excel’dagi 'katak' (cell) deganda nimani tushunamiz?",
    options: [
      "Ustun (harf) va qator (raqam) kesishgan bitta maydon (masalan, B3)",
      "Butun ish varag‘ining nomi (Sheet1, Sheet2...)",
      "Butun ustun uzunligi (masalan, butun ustun B)",
      "Diagrammaning (Chart) ichki ma'lumot manbai"
    ],
    answer: 0
  },
  {
    q: "32. Excel’da ma’lumotni nusxalash va joylashtirish uchun qaysi kombinatsiyalar ishlatiladi?",
    options: [
      "Ctrl + C (Copy) va Ctrl + V (Paste)",
      "Ctrl + X (Undo) va Ctrl + Y (Redo)",
      "Ctrl + S (Save) va Ctrl + P (Print)",
      "Ctrl + F (Find) va Ctrl + H (Replace)"
    ],
    answer: 0
  },
  {
    q: "33. Excel’da filtr (Filter) funksiyasi qayerdan yoqiladi?",
    options: [
      "Data menyusidagi 'Filter' vositasi orqali",
      "Home menyusidagi 'Font' bo‘limi orqali",
      "Insert menyusidagi 'Object' bo‘limi orqali",
      "Review menyusidagi 'Track Changes' bo‘limi orqali"
    ],
    answer: 0
  },
  {
    q: "34. Excel’dagi 'Macro' nima qiladi?",
    options: [
      "Takrorlanuvchi amallar ketma-ketligini yozib olib, keyin bitta buyruq bilan avtomatlashtirib bajaradi",
      "Elektron jadvalni avtomatik ravishda shifrlaydi va parol qo‘yadi",
      "Formula kiritishni butunlay bloklab qo‘yadi",
      "Grafiklarning dizaynini korporativ shablonlarga moslashtiradi va ranglarini sozlaydi"
    ],
    answer: 0
  },
  {
    q: "35. Excel’dagi 'Sheet' (ish varag‘i) nimani anglatadi?",
    options: [
      "Excel ish faylidagi alohida varaqlar (Sheet1, Sheet2 va hokazo), ya'ni ma’lumotlar saqlanadigan mantiqiy bo‘lim",
      "Excel ichidagi vaqtinchalik kesh xotira segmenti",
      "Kompyuterning BIOS konfiguratsiyasi nusxasi",
      "Printerga yuboriladigan oldindan ko‘rish oynasi"
    ],
    answer: 0
  },
  {
    q: "36. Excel’da ustun yoki qatorni yashirishning eng to‘g‘ri usuli qaysi?",
    options: [
      "Ustun harfiga yoki qator raqamiga sichqoncha bilan o‘ng tugma → 'Hide'",
      "Faylni yopib qayta ochish",
      "Ctrl + Alt + Del bosib, 'Task Manager' orqali Excel’ni to‘xtatish",
      "Yashirmasdan turib, rangini oq qilib qo‘yish — bu to‘liq yashirish hisoblanadi"
    ],
    answer: 0
  },
  {
    q: "37. Excel ustunlari qanday belgilanadi?",
    options: [
      "Ustunlar A, B, C, ... harflari bilan belgilanadi; qatorlar 1, 2, 3, ... raqamlar bilan",
      "Ustunlar 1, 2, 3 bilan; qatorlar A, B, C bilan belgilanadi",
      "Har ikkisi ham raqamlar bilan belgilanadi (1,2,3...)",
      "Har ikkisi ham harflar bilan belgilanadi (A,B,C...)"
    ],
    answer: 0
  },
  {
    q: "38. Fayl tizimi (File System) ning vazifasi eng to‘g‘ri qanday ta'riflanadi?",
    options: [
      "Ma'lumotlarni diskda qanday kataloglar (papkalar) va bloklarga joylashtirish, o‘qish va yozishni boshqarish",
      "Kompyuterning operativ xotirasini tezlashtirish uchun protsessor cachesini sozlash",
      "Monitorning rang profilini kalibrlash",
      "Tarmoq adapterining IP-manzillarini dinamik taqsimlash"
    ],
    answer: 0
  },
  {
    q: "39. Google Docs xizmati asosan nima uchun ishlatiladi?",
    options: [
      "Brauzer orqali matnli hujjatlarni yaratish, tahrirlash va bir nechta foydalanuvchilar bilan bir vaqtda ishlash uchun",
      "Faqat oflayn (internetsiz) hujjatlarni ko‘rish uchun, tahrirlashsiz",
      "Mahalliy printer drayverlarini avtomatik o‘rnatish uchun",
      "Operatsion tizimni nuqsonlardan tiklash (system recovery) uchun"
    ],
    answer: 0
  },
  {
    q: "40. Google Docs odatda qaysi turdagi fayllarni import/qabul qila oladi?",
    options: [
      ".doc, .docx, .odt, .rtf, .txt, .pdf, .xls kabi keng tarqalgan ofis formatlarini",
      ".exe va .dll kabi bajariladigan (executables) fayllarni asosiy matn sifatida",
      ".iso disk tasvirlarini to‘g‘ridan-to‘g‘ri ishga tushiriladigan hujjat sifatida",
      ".mp4 va .avi fayllarni matnli hujjat sifatida"
    ],
    answer: 0
  },

  // ----- 41-50 -----

  {
    q: "41. Google Docs dasturi qaysi ish rejimida ishlaydi?",
    options: [
      "Asosan brauzer orqali, ya'ni cloud (onlayn) rejimida; kerak bo‘lsa cheklangan offline rejimi ham bor",
      "Faqat Windows o‘rnatilgan mahalliy .exe dastur sifatida ishlaydi, internet talab qilmaydi",
      "Faqat Linux yadrosiga modul sifatida ulanadi",
      "Faqat mobil telefonda SIM-kartaga yozilgan holda ishlaydi, brauzer talab qilmaydi"
    ],
    answer: 0
  },
  {
    q: "42. Google Drive nima sifatida qaraladi?",
    options: [
      "Bulutli saqlash xizmati: fayllarni internet orqali saqlash, ulashish va sinxronlash imkonini beradi",
      "Mahalliy apparat qurilma drayverlarini o‘rnatish uchun utilita",
      "Kompyuterning ichki fizik qattiq diski (HDD) ning marketing nomi",
      "Router’ning tarmoq xavfsizlik moduli"
    ],
    answer: 0
  },
  {
    q: "43. Google Drive qaysi turdagi xizmatlarga yaqin tasniflanadi?",
    options: [
      "SaaS (Software as a Service) xizmati elementlariga ega bo‘lgan bulutli saqlash va sinxronizatsiya yechimi",
      "Faoliyati faqat LAN (lokal tarmoq) ichida ishlaydigan oflayn fayl serveri",
      "Operatsion tizim yadrosi (kernel) uchun modul",
      "Kompyuterning fiziki quvvat bloki (PSU)"
    ],
    answer: 0
  },
  {
    q: "44. Google Drive’da faylni kim bilandir ulashishning klassik yo‘li qaysi?",
    options: [
      "Fayl ustiga o‘ng tugma → Share → kirish darajalarini (View/Edit) belgilovchi link yaratish",
      "Fayl ustiga o‘ng tugma → Format Disk → Low-level format",
      "Faylni Windows Registry’ga qo‘lda import qilish",
      "Faylni faqat USB fleshkaga yozib berish va qo‘l bilan topshirish; boshqa varianti yo‘q"
    ],
    answer: 0
  },
  {
    q: "45. Google Drive’dan faylni o‘chirish uchun tipik amal qanday?",
    options: [
      "Faylni belgilab 'Remove' / 'Delete' tanlash; u Trash (Chiqindi savati) ga ko‘chadi",
      "Faylni BIOS menyusidan o‘chirish",
      "Router sozlamalaridan 'Block file' tugmasini bosish",
      "Windows Device Manager’dan qurilmani 'Disable' qilish"
    ],
    answer: 0
  },
  {
    q: "46. Google hisobiga ega bo‘lish uchun odatda nima qilinadi?",
    options: [
      "Gmail yoki boshqa amaldagi email manzili bilan Google Account (Hisob) yaratish orqali ro‘yxatdan o‘tiladi",
      "Faqat mobil operator ofisiga borib SIM-karta olish talab qilinadi",
      "Kompyuterni ishlab chiqaruvchi zavodda apparat chip o‘rnatib beradi",
      "Uy routeriga maxsus drayver yozish talab qilinadi"
    ],
    answer: 0
  },
  {
    q: "47. GPU (Graphics Processing Unit) ning asosiy vazifasiga eng mos ta’rif qaysi?",
    options: [
      "Grafik ma’lumotlarni (tasvir, video, 3D sahnalar) parallellashtirilgan ko‘p yadroli hisoblash orqali qayta ishlash",
      "Qattiq diskdagi fayl tizimini parchalash va defragmentatsiya qilish",
      "Operatsion tizimdagi fon jarayonlarini rejalashtirish (task scheduling)",
      "Simsiz tarmoq (Wi-Fi)ga ulanishda autentifikatsiyani amalga oshirish"
    ],
    answer: 0
  },
  {
    q: "48. Office hujjatini saqlashning standart tezkor usuli qanday?",
    options: [
      "Ctrl + S bosish yoki File (Fayl) menyusidan Save / Save As funksiyasidan foydalanish",
      "Ctrl + P bosib Printer menyusini chaqirish",
      "Ctrl + Alt + Del bosib Task Manager orqali saqlash",
      "Shift + Esc bosib brauzer jarayonini o‘ldirish"
    ],
    answer: 0
  },
  {
    q: "49. Hyper-Threading (Intel SMT) texnologiyasi qanday tushuntiriladi?",
    options: [
      "Bitta jismoniy protsessor yadrosi o‘zini ikki mantiqiy oqim (thread) sifatida ko‘rsatib, bir vaqtning o‘zida ko‘proq ishni bajarishga urinadi",
      "Operativ xotirani ikkita fizik modulga bo‘lib, ularni mustaqil tizim sifatida ko‘rsatadi",
      "Video kartani ikkita monitor o‘rtasida avtomatik almashtiradi",
      "Protsessor soat chastotasini ikki baravar oshirib, haroratni pasaytiradi"
    ],
    answer: 0
  },
  {
    q: "50. IaaS va PaaS farqini eng to‘g‘ri ifodalovchi tavsif qaysi?",
    options: [
      "IaaS (Infrastructure as a Service) serverlar, saqlash va tarmoq infratuzilmasini beradi; PaaS (Platform as a Service) esa ilova ishlab chiqish va joylashtirish uchun muhit (platforma) beradi",
      "IaaS — foydalanuvchi interfeysi dizayni; PaaS — printer drayverlari to‘plami",
      "IaaS — antivirussiz ishlash rejimi; PaaS — mustahkam xavfsizlik devori (firewall)",
      "IaaS — Wi-Fi ulanish protokoli; PaaS — USB orqali bog‘lanish usuli"
    ],
    answer: 0
  },

  // ----- 51-60 -----

  {
    q: "51. Excel’dagi IF funksiyasi qanday ishlaydi?",
    options: [
      "Berilgan shartni tekshiradi va shart TRUE bo‘lsa bitta qiymatni, FALSE bo‘lsa boshqa qiymatni qaytaradi (masalan: IF(A1>0,\"Musbat\",\"Manfiy\"))",
      "Matnni qalin formatga o‘tkazadi va shriftini o‘zgartiradi",
      "Diagramma turini avtomatik tanlab beradi",
      "Jadvalni alohida fayl sifatida PDFga eksport qiladi"
    ],
    answer: 0
  },
  {
    q: "52. Excel’dagi INDEX va MATCH funksiyalari birgalikda qanday qo‘llanadi?",
    options: [
      "Jadval ichidan ma’lum bir shartga mos keladigan qiymatni topib, o‘sha qiymatni yoki unga bog‘liq ma’lumotni chiqaradi (VLOOKUP ga moslashuvchan alternativ sifatida)",
      "Internetdan avtomatik ravishda real vaqt (real-time) ma’lumot yuklaydi va yangilab turadi",
      "Katakning fon rangini boshqa katakdagi qiymatga qarab o‘zgartiradi",
      "Hujjatga parol qo‘yadi va uni yashirin rejimga o‘tkazadi"
    ],
    answer: 0
  },
  {
    q: "53. 'Internet' tushunchasini to‘g‘ri ta'riflaydigan variant qaysi?",
    options: [
      "Global miqyosdagi bir-biriga ulangan kompyuter va server tarmoqlari majmuasi bo‘lib, ular o‘rtasida standart protokollar asosida ma’lumot almashiladi",
      "Faqat bitta uy tarmog‘i ichidagi lokal router va kompyuterlar to‘plami",
      "Faqat uyali aloqa operatorining mobil tarmog‘i",
      "Faqat bitta davlat ichidagi yopiq tarmoq bo‘lib, tashqi ulanishi yo‘q"
    ],
    answer: 0
  },
  {
    q: "54. Nega faylni internet orqali (masalan, bulutda) saqlash qulay sanaladi?",
    options: [
      "Istalgan joydan va istalgan qurilmadan (telefon, noutbuk, planshet) shu faylga kirish mumkin bo‘lgani uchun",
      "Fayl faqat bitta kompyuterda qoladi va boshqa hech kim kira olmaydi",
      "Barcha fayllar avtomatik shifrsiz ochiq bo‘lib qoladi, bu esa qulaylik yaratadi",
      "Faylga kirish faqat elektr o‘chirilganda mumkin bo‘ladi"
    ],
    answer: 0
  },
  {
    q: "55. Kompyuter arxitekturasida ‘Interrupt’ (uzilish) nima vazifani bajaradi?",
    options: [
      "Protsessorga ma’lum bir voqea sodir bo‘lganini bildiradi va protsessorni hozirgi ishni to‘xtatib, shu voqeani ko‘rib chiqishga majbur qiladi",
      "Monitorning piksel zichligini dinamik ravishda oshiradi",
      "Operatsion tizim yadro modulini (kernel) doimiy ravishda qayta yuklaydi",
      "Qattiq diskdagi keraksiz fayllarni avtomatik o‘chiradi"
    ],
    answer: 0
  },
  {
    q: "56. 'Kernel' nima sifatida qaraladi?",
    options: [
      "Operatsion tizimning yadrosi: apparat resurslari (CPU, xotira, I/O) bilan dasturlar o‘rtasida vositachilik qiladi",
      "Grafik interfeys (GUI) uchun bezak mavzulari to‘plami",
      "Wi-Fi xavfsizlik protokollarining ro‘yxati",
      "Fayl tizimining papka strukturasi (directory tree)"
    ],
    answer: 0
  },
  {
    q: "57. Zamonaviy shaxsiy kompyuterning asosiy tarkibiy qismlariga qaysilar kiradi?",
    options: [
      "Markaziy protsessor (CPU), operativ xotira (RAM), doimiy xotira (HDD/SSD), ona plata (motherboard), grafik adapter (GPU), quvvat bloki (PSU)",
      "Faqat printer, skaner va kuler ventilyatorlari",
      "Faqat tizim blok qutisi va elektr kabeli",
      "Faqat monitor va klaviatura"
    ],
    answer: 0
  },
  {
    q: "58. Kursorni ekranda boshqarish uchun odatda qaysi qurilmalar ishlatiladi?",
    options: [
      "Sichqoncha (mouse) yoki klaviaturadagi yo‘nalish tugmalari (arrow keys)",
      "Printerning panelidagi menyu tugmalari",
      "Protsessorning o‘rnatish joyi (socket)",
      "Tarmoq kabelining ulagichi (RJ-45)"
    ],
    answer: 0
  },
  {
    q: "59. 'L1 cache' odatda qayerda joylashadi?",
    options: [
      "Bevosita protsessor yadrolarida (eng tez, eng kichik hajmli keshlardan biri sifatida)",
      "Qattiq diskning alohida bo‘limida (HDD partition sifatida)",
      "Operativ xotira modulining (DIMM) ustida alohida chip sifatida tashqi joylashgan",
      "Videokartaning HDMI chiqishi yonida alohida modul sifatida"
    ],
    answer: 0
  },
  {
    q: "60. 'Macro' (masalan, Office dasturlarida) qanday tavsiflanadi?",
    options: [
      "Foydalanuvchining ko‘p marta takrorlaydigan amallar ketma-ketligini yozib olib, keyin avtomatik bajaradigan skriptga o‘xshash imkoniyat",
      "Kompyuterning barcha drayverlarini majburiy ravishda qayta o‘rnatadigan tizim utilitasi",
      "Hujjatni avtomatik shifrlab, parolsiz ochib bo‘lmas darajaga keltiradigan kriptografik modul",
      "Wi-Fi signalini qayta yo‘naltirib, tarmoqni kuchaytiradigan maxsus apparat rejimi"
    ],
    answer: 0
  },

  // ----- 61-70 -----

  {
    q: "61. Microsoft Word dasturining eng asosiy maqsadi nima?",
    options: [
      "Matnli hujjatlarni yaratish, tahrirlash va ularni formatlash (stil, shrift, sahifalash) imkonini berish",
      "Kompyuter drayverlarini avtomatik topib o‘rnatish",
      "Operatsion tizim yadro kodini kompilyatsiya qilish",
      "Router konfiguratsiyasini sozlash va NAT jadvalini ko‘rish"
    ],
    answer: 0
  },
  {
    q: "62. Modem qurilmasi nimani amalga oshiradi?",
    options: [
      "Raqamli signalni analog (va aksincha) shaklga aylantirib, tarmoq liniyasi orqali internetga ulanishni ta'minlaydi",
      "Elektr kuchlanishini kompyuter ichki komponentlariga taqsimlaydi",
      "Monitorning rang profilini kalibrlaydi",
      "HDDni SSDga avtomatik aylantirib beradi"
    ],
    answer: 0
  },
  {
    q: "63. Monitorning roli qanday izohlanadi?",
    options: [
      "Kompyuter tomonidan yaratilgan grafik va matnli ma’lumotlarni foydalanuvchiga vizual ko‘rinishda aks ettiradi",
      "Ma’lumotlarni doimiy saqlash uchun magnit plastinkaga yozadi",
      "Internet signalini Wi-Fi orqali boshqa qurilmalarga tarqatadi",
      "Kompyuterga elektr berib, kuchlanmani moslaydi"
    ],
    answer: 0
  },
  {
    q: "64. Motherboard (ona plata) qanday vazifani bajaradi?",
    options: [
      "Barcha asosiy komponentlarni (CPU, RAM, GPU, saqlash qurilmalari va boshqalar) ulanadigan va ular o‘rtasida ma’lumot almashuvini ta'minlaydigan markaziy plata",
      "Batareyadan kelayotgan kuchlanmani ko‘paytirib, monitorni to‘g‘ridan-to‘g‘ri quvvatlaydigan modul",
      "Internet tezligini nazorat qiladigan ichki modem",
      "Printer mexanizmini boshqaradigan asosiy chip"
    ],
    answer: 0
  },
  {
    q: "65. Word dasturida foydalanuvchi eng ko‘p nima bilan ishlaydi?",
    options: [
      "Matn bilan: uni yozish, tahrirlash, formatlash, sahifalash va chop etishga tayyorlash bilan",
      "Uskunani overclock qilish bilan",
      "Operatsion tizimning boot sektorini tahlil qilish bilan",
      "3D vizualizatsiya va GPU profiling bilan"
    ],
    answer: 0
  },
  {
    q: "66. Word’da sahifa raqamini kiritishning odatiy yo‘li qaysi?",
    options: [
      "Insert → Page Number orqali kerakli joylashuvni tanlash",
      "Home → Clipboard orqali joriy sahifani ko‘rsatish",
      "Layout → Orientation orqali raqam berish",
      "Review → Word Count orqali raqam yozish"
    ],
    answer: 0
  },
  {
    q: "67. 'Multidasturlash' (multitasking) tizimi nimani anglatadi?",
    options: [
      "Tizim bir vaqtning o‘zida bir nechta dastur jarayonlarini yurita oladi va ular o‘rtasida resurslarni taqsimlaydi",
      "Tizim faqat bitta dasturga ruxsat beradi va qolganlarini bloklaydi",
      "Foydalanuvchining parolini avtomatik tiklaydi",
      "Tizimni faqat BIOS rejimida ushlab turadi"
    ],
    answer: 0
  },
  {
    q: "68. Excel’da 'Named Range' nima beradi?",
    options: [
      "Ma’lum katak(lar) oralig‘iga nom (masalan, Sales_Q1) berib, keyinchalik formulalarda shu nom orqali murojaat qilish imkonini",
      "Ushbu kataklarni doim yashirin (Hidden) qilish va hech qachon ko‘rsatmaslik imkonini",
      "Har qanday katakka avtomatik ravishda parol qo‘yishni",
      "Katakni avtomatik ravishda grafik (chart) ko‘rinishga aylantirishni"
    ],
    answer: 0
  },
  {
    q: "69. PowerPoint’dagi 'Narration' funksiyasi nimaga xizmat qiladi?",
    options: [
      "Slaydlar uchun ovozli sharhlar (audio izohlar) yozib, taqdimotga qo‘shib chiqish imkonini beradi",
      "Slayd fonidagi dizayn shablonlarini avtomatik almashtiradi",
      "Slayd ichidagi matnni grammatik tekshiradi va tuzatadi",
      "Slayddagi barcha animatsiyalarni bitta tugma bilan o‘chiradi"
    ],
    answer: 0
  },
  {
    q: "70. Operatsion tizimlarga misol bo‘la oladigan to‘g‘ri ro‘yxat qaysi?",
    options: [
      "Windows, macOS, Linux kabi tizimlar",
      "Chrome, Firefox, Edge kabi brauzerlar",
      "Word, Excel, PowerPoint kabi ofis ilovalari",
      "YouTube, Telegram, Instagram kabi xizmatlar"
    ],
    answer: 0
  },

  // ----- 71-80 -----

  {
    q: "71. Operatsion tizimning eng muhim rollaridan biri nima?",
    options: [
      "Foydalanuvchi dasturlari va apparat resurslari (CPU, RAM, disk) o‘rtasida vositachi bo‘lib ishlash",
      "Monitor yorqinligini har sekundda avtomatik o‘zgartirish",
      "Internet trafikini to‘liq shifrlashsiz uzatish",
      "Kompyuter ichidagi changni avtomatik tozalash"
    ],
    answer: 0
  },
  {
    q: "72. 'Operatsion tizim' (OS) deganda nimani tushunamiz?",
    options: [
      "Kompyuter resurslarini boshqaruvchi, ilovalarga xizmat ko‘rsatuvchi bazaviy dasturiy ta’minot",
      "Faqat grafik bezaklar to‘plami (temalar, ikonlar, shriftlar)",
      "Foydalanuvchi yozgan matn fayllarining yig‘indisi",
      "Elektr ta'minot blokining (PSU) sxemasi"
    ],
    answer: 0
  },
  {
    q: "73. Operatsion tizimlar toifalariga misollar berilganda quyidagi qaysi birikma to‘g‘ri bo‘ladi?",
    options: [
      "Desktop (Windows), Server (Windows Server), Mobil (Android/iOS), Real-Time (RTOS)",
      "Word, Excel, PowerPoint, Access",
      "PDF, TXT, DOCX, XLSX",
      "BIOS, CMOS, PSU, UPS"
    ],
    answer: 0
  },
  {
    q: "74. Operatsion tizimning asosiy funktsiyalaridan birini aniqlang.",
    options: [
      "CPU vaqtini, xotirani, kirish-chiqish (I/O) qurilmalarini va fayl tizimini boshqarish",
      "Elektr tarmog‘idagi kuchlanishning pasayishini kompensatsiya qilish",
      "Termal pastani protsessorga surtish",
      "Monitorni jismonan kalibrlash"
    ],
    answer: 0
  },
  {
    q: "75. PCI Express x16 sloti odatda nechta mantiqiy ma’lumot yo‘lagi (lane) bilan ishlaydi?",
    options: [
      "16 ta lane bilan",
      "8 ta lane bilan, standart bo‘yicha ortig‘i bo‘lmaydi",
      "4 ta lane bilan, x16 faqat nomi shunchaki",
      "1 ta lane bilan, lekin chastotasi juda yuqori"
    ],
    answer: 0
  },
  {
    q: "76. Excel’dagi 'Pivot Table' nima uchun qo‘llanadi?",
    options: [
      "Katta hajmdagi jadval ma’lumotlarini guruhlash, tahlil qilish va dinamik hisobot ko‘rinishida ko‘rsatish uchun",
      "Hujjatni parol bilan himoyalash uchun",
      "Operatsion tizimni tiklash (system restore) punktlarini yaratish uchun",
      "Kompyuterdagi drayverlarni avtomatik yangilash uchun"
    ],
    answer: 0
  },
  {
    q: "77. Microsoft PowerPoint dasturi qanday asosiy vazifani bajaradi?",
    options: [
      "Vizual taqdimot slaydlarini yaratish va namoyish qilish imkonini beradi",
      "Qattiq diskdagi zararli sektorlarni tiklaydi",
      "Internet trafigini marshrutlaydi va NAT jadvalini boshqaradi",
      "Protsessorni sovutish profilini avtomatik sozlaydi"
    ],
    answer: 0
  },
  {
    q: "78. PowerPoint dasturining asosiy maqsadini eng yaxshi ifoda etuvchi variant qaysi?",
    options: [
      "Slaydlar orqali matn, rasm, diagramma va multimedia kontentini tartibli va vizual shaklda taqdim etish",
      "Ichki tarmoqdagi barcha foydalanuvchilar uchun xavfsizlik siyosatini belgilash",
      "Tizim registrini (registry) tozalash va optimallashtirish",
      "Kompyuterga drayverlarni avtomatik o‘rnatish"
    ],
    answer: 0
  },
  {
    q: "79. PowerPoint faylining odatiy kengaytmasi (format) qanday bo‘ladi?",
    options: [
      ".pptx — XML asosidagi zamonaviy taqdimot formati",
      ".xlsx — bu taqdimotlarning eng keng tarqalgan kengaytmasi",
      ".docx — slayd ko‘rinishidagi matn hujjatlari uchun asosiy format",
      ".pub — PowerPoint-ning standart formati"
    ],
    answer: 0
  },
  {
    q: "80. PowerPoint’dagi 'Animation' va 'Transition' o‘rtasidagi asosiy farq nimada?",
    options: [
      "Animation — bitta slayd ichidagi obyektlarga harakat/ta’kidlov effektlari; Transition — slayddan slaydga o‘tish effektlari",
      "Animation — dizayn shablonlarini tanlash; Transition — shrift o‘lchamini sozlash",
      "Animation — matnni grammatik tekshirish; Transition — noto‘g‘ri imloni tuzatish",
      "Animation — yozilgan audio izohlarni boshqarish; Transition — tarmoq sozlamalarini tiklash"
    ],
    answer: 0
  },

  // ----- 81-90 -----

  {
    q: "81. PowerPoint slaydiga gipermurojaat (hyperlink) qo‘shishning an’anaviy yo‘li qaysi?",
    options: [
      "Insert menyusidan 'Link' (yoki Hyperlink) funksiyasini tanlash orqali",
      "Design menyusidan 'Slide Size' funksiyasini tanlash orqali",
      "View menyusidan 'Notes Page' rejimini yoqish orqali",
      "Transitions menyusidan 'Advanced Slide' funksiyasini o‘zgartirish orqali"
    ],
    answer: 0
  },
  {
    q: "82. PowerPoint slaydiga rasm qo‘shishning oddiy usuli qanday?",
    options: [
      "Insert menyusidagi 'Pictures' (yoki 'Image') funksiyasidan foydalanish",
      "Review menyusidagi 'Track Changes' tugmasidan foydalanish",
      "Animations menyusidagi 'Add Animation' tugmasidan foydalanish",
      "Slide Show menyusidagi 'Set Up Slide Show' tugmasidan foydalanish"
    ],
    answer: 0
  },
  {
    q: "83. Slaydlar orasidagi avtomatik o‘tish (masalan, vaqt bo‘yicha o‘zgarish) qayerdan sozlanadi?",
    options: [
      "Transitions menyusida, 'Advance Slide' yoki taymer (After ...) parametrlarini sozlash orqali",
      "Insert menyusidagi 'Header & Footer' bo‘limida",
      "Review menyusidagi 'Spelling & Grammar' bo‘limida",
      "File menyusidagi 'Info → Protect Presentation' bo‘limida"
    ],
    answer: 0
  },
  {
    q: "84. PowerPoint’dagi har bir alohida sahifa qanday nomlanadi?",
    options: [
      "Slayd (Slide)",
      "Jadval (Table)",
      "Varaq (Sheet)",
      "Bo‘lim (Section) — har bir sahifaning rasmiy nomi shu"
    ],
    answer: 0
  },
  {
    q: "85. Printer kompyuter atamasida odatda qanday toifaga kiradi?",
    options: [
      "Chiqish (output) qurilmasi, chunki u ma'lumotni qog‘ozga chiqaradi",
      "Kirish (input) qurilmasi, chunki foydalanuvchi unga ma’lumot kiritadi",
      "Markaziy protsessorning kesh (cache) qismi",
      "Doimiy xotira (ROM) moduli"
    ],
    answer: 0
  },
  {
    q: "86. PSU (Power Supply Unit) ning vazifasi qanday eng to‘g‘ri ifodalanadi?",
    options: [
      "Elektr tarmog‘idan kelayotgan kuchlanmani kompyuter komponentlari talab qiladigan darajaga moslab, ularni quvvat bilan ta’minlaydi",
      "Operativ xotirani parol bilan himoyalaydi",
      "Internet trafigini shifrlab, VPN tunel hosil qiladi",
      "BIOS sozlamalarini doimiy saqlab turadi"
    ],
    answer: 0
  },
  {
    q: "87. Asosiy arifmetik va statistik hisob-kitoblar uchun odatda qaysi funksiyalar ishlatiladi?",
    options: [
      "SUM, AVERAGE, MIN, MAX kabi funksiyalar hamda +, -, ×, ÷ amallari",
      "PING, TRACERT, IPCONFIG kabi tarmoq diagnostika buyruqlari",
      "FIND, REPLACE, SPELLCHECK kabi matn analizatorlari",
      "CHMOD, CHOWN, LS kabi fayl ruxsat buyruqlari"
    ],
    answer: 0
  },
  {
    q: "88. Word hujjatini parol bilan himoyalashning standart yo‘li qaysi?",
    options: [
      "File → Info (yoki File → Protect Document) → Encrypt with Password orqali shifrlash",
      "Ctrl + P bosib, Printer menyusini ochish",
      "Review → Word Count tanlash",
      "Home → Styles orqali yangi stil qo‘llash"
    ],
    answer: 0
  },
  {
    q: "89. PowerPoint taqdimotini to‘liq ekran rejimida (Slide Show) darhol boshlash uchun odatda nima qilinadi?",
    options: [
      "F5 tugmasi bosiladi (yoki Slide Show → From Beginning)",
      "Ctrl + S bosiladi",
      "Ctrl + Z bosiladi",
      "Alt + Tab bosiladi"
    ],
    answer: 0
  },
  {
    q: "90. Qattiq disk (HDD) yoki SSD qanday asosiy rolga ega?",
    options: [
      "Uzoq muddatli (doimiy) ma'lumotlarni saqlash va o‘qish/yozish imkonini beradi",
      "Monitorning rang sozlamalarini o‘zgartiradi",
      "Elektr manbaini boshqaradi",
      "Sichqoncha harakatini ekranda ko‘rsatadi"
    ],
    answer: 0
  },

  // ----- 91-100 -----

  {
    q: "91. Word interfeysida Bold/Italic/Underline kabi matn formatlash tugmalari qayerda odatda joylashadi?",
    options: [
      "Home menyusidagi Font guruhi ichida joylashadi",
      "Layout menyusidagi Page Setup guruhi ichida joylashadi",
      "References menyusidagi Citations & Bibliography guruhi ichida joylashadi",
      "Review menyusidagi Tracking guruhi ichida joylashadi"
    ],
    answer: 0
  },
  {
    q: "92. PowerPoint’da slayd dizayni (fon, rang sxemasi, shablon) qaysi menyu orqali o‘rnatiladi?",
    options: [
      "Design menyusi orqali",
      "Insert menyusi orqali",
      "Review menyusi orqali",
      "Slide Show menyusi orqali"
    ],
    answer: 0
  },
  {
    q: "93. PowerPoint yoki Excel’da diagramma (Chart) qo‘shish uchun odatdagi yo‘l qaysi?",
    options: [
      "Insert menyusidan Chart (Diagram) tanlash",
      "Page Layout menyusidan Orientation tanlash",
      "Review menyusidan Language tanlash",
      "View menyusidan Notes Page tanlash"
    ],
    answer: 0
  },
  {
    q: "94. Veb-sahifalarni yuklashda brauzer odatda qaysi protokollarni ishlatadi?",
    options: [
      "HTTP yoki HTTPS protokollari",
      "SMTP yoki POP3 protokollari",
      "FTP yoki TFTP protokollari — ular faqat veb-sahifalarni ko‘rsatish uchun ishlatiladi",
      "DHCP yoki DNS protokollari — ular aynan brauzer tarkib protokoli hisoblanadi"
    ],
    answer: 0
  },
  {
    q: "95. Quyidagi qurilmalardan qaysilari kiritish (input) qurilmalariga kiradi?",
    options: [
      "Klaviatura, sichqoncha, skaner",
      "Monitor, printer, proyektor",
      "Qattiq disk, SSD, flesh-xotira",
      "Dinamik (speaker), naushnik"
    ],
    answer: 0
  },
  {
    q: "96. Quyidagi ro‘yxatdan faqat operatsion tizimlarni tanlang.",
    options: [
      "Windows, Linux, macOS",
      "Chrome, Firefox, Edge",
      "Word, Excel, PowerPoint",
      "PDF, TXT, RTF"
    ],
    answer: 0
  },
  {
    q: "97. Quyidagi qurilmalardan qaysilari internetga ulanishni ta’minlashda qatnashishi mumkin?",
    options: [
      "Router, modem, mobil modem (USB modem), Wi-Fi adapter",
      "Printer, skaner, projektor",
      "SSD, HDD, NVMe",
      "HDMI kabeli, VGA kabeli"
    ],
    answer: 0
  },
  {
    q: "98. 'Real-time OS' (RTOS) qanday tizim sifatida ta’riflanadi?",
    options: [
      "Vaqt bo‘yicha juda sezgir bo‘lib, tashqi hodisalarga aniq va kafolatlangan kechikish bilan javob berishi kerak bo‘lgan ixtisoslashgan tizim",
      "Ko‘p yadroli protsessorlar uchun grafik drayver to‘plami",
      "Internet brauzerining kesh mexanizmi",
      "Oddiy uy kompyuteridagi multimedia pleyeri"
    ],
    answer: 0
  },
  {
    q: "99. Word hujjatida sahifa raqamini qo‘shishning oddiy yo‘li qanday?",
    options: [
      "Insert → Page Number orqali kerakli pozitsiyani tanlash",
      "Home → Paragraph orqali raqam kiritish",
      "Review → Comments orqali raqam qo‘yish",
      "Mailings → Labels orqali raqam yaratish"
    ],
    answer: 0
  },
  {
    q: "100. Sichqoncha (mouse) odatda qaysi turdagi qurilma sifatida tasniflanadi?",
    options: [
      "Kiritish (input) qurilmasi sifatida",
      "Chiqish (output) qurilmasi sifatida",
      "Doimiy saqlash qurilmasi sifatida",
      "Quvvat manbai sifatida"
    ],
    answer: 0
  },

  // ----- 101-110 -----

  {
    q: "101. Skaner qanday qurilma sifatida ta’riflanadi?",
    options: [
      "Qog‘ozdagi matn yoki tasvirni o‘qib, uni raqamli (digital) ko‘rinishga aylantiruvchi qurilma",
      "Qog‘ozdagi matnni bosib chiqaradigan qurilma",
      "Monitorning rang balansi va gamma profilini sozlovchi qurilma",
      "Internet signalini kuchaytiruvchi qurilma"
    ],
    answer: 0
  },
  {
    q: "102. PowerPoint slaydigа matn blokini (text box) qo‘shish odatda qanday bajariladi?",
    options: [
      "Insert menyusidan Text Box tanlash orqali",
      "Design menyusidan Slide Size tanlash orqali",
      "Transitions menyusidan Duration (davomiylik) sozlash orqali",
      "Review menyusidan Spelling & Grammar ishlatish orqali"
    ],
    answer: 0
  },
  {
    q: "103. PowerPoint’dagi 'Slide Master' nima uchun kerak?",
    options: [
      "Butun taqdimot bo‘yicha yagona dizayn, shrift, joylashuv (layout) va elementlarni shablon sifatida boshqarish uchun",
      "Slaydga audio yozuv qo‘shib, uni avtomatik tarjima qilish uchun",
      "Excel faylini ichida tahrir qilish uchun",
      "Kompyuterning ekran kartasi drayverini yangilash uchun"
    ],
    answer: 0
  },
  {
    q: "104. SSD (Solid State Drive) ning HDD ga nisbatan asosiy ustunligi nimada?",
    options: [
      "Harakatlanuvchi mexanik qismlarga ega emas, odatda tezroq kirish va o‘qish/yozish tezligiga ega hamda kam shovqinli",
      "U faqat vaqtinchalik xotira bo‘lib, elektr uzilganda hamma ma’lumot o‘chadi",
      "U faqat serverlarda ishlaydi, shaxsiy kompyuterda ishlamaydi",
      "U faqat Wi-Fi signalini kuchaytirish uchun mo‘ljallangan modul sifatida ishlatiladi"
    ],
    answer: 0
  },
  {
    q: "105. PowerPoint’dagi 'Transition' nima qiladi?",
    options: [
      "Slaydlar orasidagi o‘tish effektini (masalan, Fade, Wipe) va uning davomiyligini boshqaradi",
      "Bitta slayd ichidagi alohida obyektga animatsiya beradi",
      "Slayd matnini grammatik tekshiradi va tuzatadi",
      "Hamma slaydlarni avtomatik ravishda ovozli o‘qib beradi"
    ],
    answer: 0
  },
  {
    q: "106. URL nima sifatida ta’riflanadi?",
    options: [
      "Internetdagi resursning aniq manzili (Uniform Resource Locator)",
      "Kompyuterning mahalliy apparat drayver identifikatori",
      "Operatsion tizimning yadro (kernel) moduli",
      "Qattiq diskda bo‘limlash (partition) formati"
    ],
    answer: 0
  },
  {
    q: "107. USB 3.0 standarti nazariy maksimal uzatish tezligini odatda qanday ko‘rsatadi?",
    options: [
      "Taxminan 5 Gbps atrofida",
      "Taxminan 100 Kbps atrofida",
      "Taxminan 100 Gbps atrofida",
      "Taxminan 56 Kbps modem tezligi bilan bir xil"
    ],
    answer: 0
  },
  {
    q: "108. Veb-brauzer (masalan, Chrome, Firefox) ning asosiy vazifasi nima?",
    options: [
      "Veb-sahifalarni standart protokollar (HTTP/HTTPS) orqali yuklab, ulardagi HTML/CSS/JS kontentni foydalanuvchiga ko‘rsatish",
      "Kompyuterning ichki xotirasini defragmentatsiya qilish",
      "Protsessorning haroratini tushirish uchun ventilyator tezligini oshirish",
      "Operatsion tizim drayverlarini yangilash va o‘rnatish"
    ],
    answer: 0
  },
  {
    q: "109. 'Virtual xotira' (virtual memory) deganda nimani tushunamiz?",
    options: [
      "Operatsion tizim RAM yetishmagan paytda saqlash qurilmasining (masalan, disk) bir qismini qo‘shimcha xotira sifatida ishlatishi",
      "Kompyuterning faqat GPU xotirasidan foydalanishi",
      "Faqat BIOS da mavjud bo‘lgan maxsus bo‘lim",
      "USB fleshka orqali to‘g‘ridan-to‘g‘ri protsessorga murojaat qilish usuli"
    ],
    answer: 0
  },
  {
    q: "110. Excel’dagi 'VLOOKUP' funksiyasi odatda nima uchun ishlatiladi?",
    options: [
      "Jadvalning birinchi ustunida so‘rov qiymatini topib, xuddi shu satrdan boshqa ustundagi mos qiymatni chiqarish (vertikal qidiruv)",
      "Jadvalni avtomatik ravishda chiroyli dizaynga keltirish va rang palitrasini moslashtirish",
      "Internetdagi jadvallarni yuklab olish va real vaqt rejimida sinxronlash",
      "Hujjatni avtomatik tarzda parol bilan shifrlash"
    ],
    answer: 0
  },

  // ----- 111-120 -----

  {
    q: "111. VPN texnologiyasining asosiy maqsadi nima?",
    options: [
      "Tarmoq orqali uzatilayotgan ma’lumotni shifrlash va masofadagi tarmoqga xavfsiz ulanishni ta'minlash",
      "Wi-Fi signalini jismonan kuchaytirish va tezligini ikki baravar oshirish",
      "Brauzer keshini avtomatik tozalash va cookie fayllarini yo‘q qilish",
      "Kompyuterning ichki sovutish tizimini boshqarish"
    ],
    answer: 0
  },
  {
    q: "112. Wi-Fi tushunchasini eng to‘g‘ri ifodalaydigan javob qaysi?",
    options: [
      "Qisqa masofada simsiz (radio) signallar orqali ma'lumot uzatishga mo‘ljallangan lokal tarmoq texnologiyasi",
      "Faqat mobil operator tomonidan beriladigan SIM-kartali internet xizmati",
      "Optik tolali (fiber) kabel orqali 100% simli ulanish standarti",
      "Elektr tarmoqlarida kuchlanish barqarorligini nazorat qiluvchi modul"
    ],
    answer: 0
  },
  {
    q: "113. Word’da yangi hujjat yaratishning tipik usuli qaysi?",
    options: [
      "File → New orqali bo‘sh (Blank Document) yoki shablon asosida yangi fayl ochish",
      "Review → Track Changes orqali yangi fayl yaratish",
      "Layout → Orientation orqali yangi hujjat hosil qilish",
      "Home → Clipboard orqali yangi fayl yaratish"
    ],
    answer: 0
  },
  {
    q: "114. Microsoft Word hujjati uchun keng tarqalgan standart kengaytma (format) qaysi?",
    options: [
      ".docx (Open XML asosidagi Word hujjati)",
      ".xlsx (Excel elektron jadvali fayli)",
      ".pptx (PowerPoint taqdimoti fayli)",
      ".pdf — Word’ning original tahrirlanadigan formati bo‘lib hisoblanadi"
    ],
    answer: 0
  },
  {
    q: "115. Word hujjatini chop etish (print) jarayonini qayerdan boshlasak bo‘ladi?",
    options: [
      "File → Print menyusidan (yoki Ctrl + P)",
      "Insert → Picture menyusidan",
      "Review → Word Count menyusidan",
      "Layout → Breaks menyusidan"
    ],
    answer: 0
  },
  {
    q: "116. Word’dagi 'Header' va 'Footer' nimani bildiradi?",
    options: [
      "Sahifaning yuqori (header) va pastki (footer) hududlaridagi matn/raqam/ma’lumot bloklari (masalan, sahifa raqami yoki muallif nomi)",
      "Faylning to‘liq parolini saqlovchi kodlangan bo‘lim",
      "Hujjatning zahira nusxasini saqlaydigan yashirin xona",
      "Foydalanuvchi interfeysining fon rangini o‘zgartiradigan dizayn qatlami"
    ],
    answer: 0
  },
  {
    q: "117. Word’dagi 'Track Changes' funksiyasi qanday ishlaydi?",
    options: [
      "Hujjatga kiritilgan tahrirlarni (o‘zgartirish, o‘chirish, qo‘shish) belgilab boradi, shunda keyin kim nima o‘zgartirganini ko‘rish mumkin bo‘ladi",
      "Matnni avtomatik tarjima qiladi va tarjimani alohida qatlamda saqlaydi",
      "Hujjatni avtomatik ravishda PDF formatiga aylantiradi",
      "Kompyuterni viruslardan tozalashni ishga tushiradi"
    ],
    answer: 0
  },
  {
    q: "118. Word faylining 'odatiy' tahrirlanadigan formati sifatida qaysi biri eng mos?",
    options: [
      ".docx — zamonaviy tahrirlanadigan Word hujjati",
      ".pdf — Word faylining asosiy tahrir rejimi hisoblanadi",
      ".jpg — bu matnli hujjatning standart formati",
      ".xlsx — bu Word matn fayli uchun ajratilgan kengaytma"
    ],
    answer: 0
  },
  {
    q: "119. Word’da gipermurojaat (Hyperlink) qo‘shishning standard usuli qaysi?",
    options: [
      "Insert menyusidan Link (Hyperlink) funksiyasidan foydalanish",
      "Layout menyusidan Columns funksiyasini tanlash",
      "Review menyusidan Language funksiyasini tanlash",
      "Home menyusidan Clear Formatting ni tanlash"
    ],
    answer: 0
  },
  {
    q: "120. Word hujjatiga rasm qo‘shish uchun eng odatiy amaliy yo‘l qanday?",
    options: [
      "Insert menyusidan Picture (yoki Pictures) bandini tanlab, faylni ko‘rsatish",
      "Home menyusidan Font rangini o‘zgartirish",
      "Layout menyusidan Orientation ni Portret → Landscape qilish",
      "Review menyusidan Spelling & Grammar ni ishga tushirish"
    ],
    answer: 0
  },

  // ----- 121-127 -----

  {
    q: "121. Word hujjatiga jadval (table) qo‘shishning asosiy usuli qanday?",
    options: [
      "Insert menyusidan Table bandini tanlash va kerakli o‘lchamdagi jadvalni chizish",
      "Layout menyusidan Margins ni 0 ga tushirish",
      "View menyusidan Ruler ni yoqish",
      "References menyusidan Table of Authorities ni qo‘llash"
    ],
    answer: 0
  },
  {
    q: "122. Word’da raqamli ro‘yxat (numbered list) yoki punktli ro‘yxat (bulleted list) qayerdan tez beriladi?",
    options: [
      "Home menyusidagi Paragraph guruhida joylashgan Numbering yoki Bullets tugmalari orqali",
      "Insert menyusidagi Header & Footer bo‘limi orqali",
      "Review menyusidagi Track Changes bo‘limi orqali",
      "View menyusidagi Zoom bo‘limi orqali"
    ],
    answer: 0
  },
  {
    q: "123. Word’da matnni ikki ustunli ko‘rinishga ajratish uchun odatiy amaliyot qaysi?",
    options: [
      "Layout (yoki Page Layout) menyusidan Columns → Two tanlash",
      "Home menyusida Bold tugmasini ikki marta bosish",
      "Insert menyusida Page Break tanlash",
      "Review menyusidan Word Count ochish"
    ],
    answer: 0
  },
  {
    q: "124. Word’da matnni qalin (Bold) ko‘rinishga o‘tkazish uchun standart kombinatsiya qaysi?",
    options: [
      "Ctrl + B",
      "Ctrl + U",
      "Ctrl + I",
      "Ctrl + P"
    ],
    answer: 0
  },
  {
    q: "125. Word’da shakllar (Shapes) bilan ishlash qayerdan amalga oshiriladi?",
    options: [
      "Insert menyusidan Shapes bandi orqali turli grafik obyektlarni (strelka, to‘rtburchak, chizma) qo‘shish mumkin",
      "Home menyusidan Clear All Formatting tugmasidan foydalanish kerak",
      "Layout menyusidan Breaks orqali yangi bo‘lim yaratish kerak",
      "Review menyusidan Translate orqali avtomatik figura chiziladi"
    ],
    answer: 0
  },
  {
    q: "126. Word’da shrift o‘lchamini (font size) o‘zgartirishning odatiy usuli qaysi?",
    options: [
      "Home menyusidagi Font guruhida Size (masalan, 11 → 14) qiymatini almashtirish",
      "Insert menyusidagi Page Number bo‘limini ochish",
      "Layout menyusidagi Orientation bo‘limidan foydalanish",
      "References menyusidagi Citations & Bibliography bo‘limida o‘zgartirish"
    ],
    answer: 0
  },
  {
    q: "127. YouTube qanday platforma sifatida eng to‘g‘ri ta’riflanadi?",
    options: [
      "Onlayn video platforma: foydalanuvchilar videoni yuklash, ko‘rish va boshqalar bilan ulashishlari mumkin bo‘lgan xizmat",
      "Operatsion tizim yadrosi bo‘lib, drayverlarni boshqaradi",
      "Lokal ofis tarmog‘ida printer navbatini boshqaradigan server moduli",
      "Brauzerning kesh fayllarini avtomatik tozalash dasturi"
    ],
    answer: 0
  }
]
