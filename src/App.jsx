import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';

const QUESTION_BANK = [
  {"q": "To‘g‘ri soliqning tarifi qaysi javobda keltirilgan?", "c": "Haqiqiy va huquqiy to‘lovchisi bir shaxs bo‘lgan soliq", "w": ["Haqiqiy va huquqiy to‘lovchisi boshqa-boshqa shaxslar bo‘lgan soliq", "Haqiqiy va huquqiy to‘lovchisi yuridik shaxs bo‘lgan soliq", "Haqiqiy to‘lovchisi yuridik shaxs va huquqiy to‘lovchisi iste’molchi bo‘lgan soliq"]},
  {"q": "Soliqlar iqtisodiy mohiyatiga ko‘ra-…..", "c": "bilvosita va bevosita", "w": ["yuridik va jismoniy shaxslar soliqlari", "umumdavlat va mahalliy", "shaxsiy va real"]},
  {"q": "Aylanmadan olinadigan soliq to'lovi qanday soliq turiga kiradi?", "c": "Bevosita", "w": ["Resurs", "Egri", "Bilvosita"]},
  {"q": "Ijtimoiy soliq qanday soliq turiga kiradi?", "c": "Bevosita", "w": ["Resurs", "To’g’ri", "Bilvosita"]},
  {"q": "Yuridik shaxslardan olinadigan foyda solig'i qanday soliq turiga kiradi?", "c": "Bevosita", "w": ["Bilvosita", "Egri", "Resurs"]},
  {"q": "Soliq qo'mitasining Internetdagi rasmiy veb-saytini ko'rsating.", "c": "www.soliq.uz", "w": ["www.dsq.uz", "www.tax.uz", "www.nalog.ru"]},
  {"q": "O'zbekiston Respublikasi Soliq kodeksi nechta bo'lim, bob va moddadan iborat?", "c": "21 bo'lim, 72 bob, 483 modda", "w": ["11 bo'lim, 52 bob, 135 modda", "6 bo'lim, 21 bob, 128 modda", "21 bo'lim, 44 bob 150 modda"]},
  {"q": "Elektron raqamli imzoni amal kilish muddati qancha belgilangan?", "c": "24 oy", "w": ["12 oy", "10 oy", "6 oy"]},
  {"q": "Soliq tekshiruvlarining qanday turlari mavjud?", "c": "Kameral, sayyor soliq tekshiruvi va soliq auditi", "w": ["Rejali soliq tekshiruvi, rejadan tashqari soliq tekshiruvi, qisqa muddatli tekshiruv", "Rejali soliq tekshiruvi va jinoyat ishi yuzasidan tekshiruv", "Rejadan tashqari soliq tekshiruvi"]},
  {"q": "Soliq xizmati organlarining quyi bo‘g‘inini ko‘rsating?", "c": "Soliq inspeksiyasi", "w": ["Soliq boshqarmasi", "Soliq inspektori", "Soliq qo‘mitasi"]},
  {"q": "Davlat soliq xizmati organlari ketma ketligini aniqlang?", "c": "Soliq qo‘mitasi, Qoraqalpog‘iston Respublikasi, viloyatlar va Toshkent shahar soliq boshqarmasi, tuman va shahar soliq inspeksiyalari", "w": ["Tuman soliq inspeksiyalari, Qoraqalpog‘iston Respublikasi va Toshkent shahar Davlat soliq boshqarmasi", "Tuman, viloyat, shahar inspeksiyalari", "“Davlat soliq xizmati to‘g‘risida”gi qonun"]},
  {"q": "Soliq hisobotidagi ma’lumotlarning to‘g‘riligiga javobgar kim?", "c": "soliq to‘lovchi", "w": ["jismoniy shaxslar", "soliq to‘lovchi yuridik shaxsning rahbari", "soliq to‘lovchi yuridik shaxs"]},
  {"q": "Soliq to‘g‘risidagi qonun hujjatlaridagi bartaraf etib bo‘lmaydigan barcha qarama-qarshiliklar va noaniqliklar qaysi tomon foydasiga talqin qilinadi?", "c": "Soliq to‘lovchining", "w": ["Davlatning", "Jismoniy shaxslarning", "Yuridik shaxslarning"]},
  {"q": "Aksiz solig'ining hisob-kitobi qanday muddatda taqdim etiladi.", "c": "Har oyda, soliq davridan keyingi oyning 10-kunidan kechiktirmay taqdim etiladi", "w": ["Har oyda, soliq davridan keyingi oyning 15-kunidan kechiktirmay taqdim etiladi", "Har oyda, soliq davridan keyingi oyning 20-kunidan kechiktirmay taqdim etiladi", "Har chorakda hisobot choragidan keyingi ikkinchi oydan kechiktirmay"]},
  {"q": "Aksiz solig'ini to'lash muddatlarini ko'rsating.", "c": "Har oyda, soliq davridan keyingi oyning 10-kunidan kechiktirmay taqdim etiladi", "w": ["Har oyda, soliq davridan keyingi oyning 15-kunidan kechiktirmay taqdim etiladi", "Har oyda, soliq davridan keyingi oyning 20-kunidan kechiktirmay taqdim etiladi", "Har chorakda hisobot choragidan keyingi ikkinchi oydan kechiktirmay"]},
  {"q": "Mol-mulk soligʻi boʻyicha imtiyozlarni qoʻllash maqsadida soliq solinmaydigan maydon necha kvadrat metr qilib belgilandi?", "c": "60", "w": ["55", "65", "50"]},
  {"q": "Jismoniy shaxslarning mol-mulk soligʻini soliq davri uchun toʻlash muddati qachon?", "c": "soliqni toʻlash teng ulushlarda 15-aprelga va 15-oktabrga qadar amalga oshiriladi", "w": ["soliqni toʻlash teng ulushlarda 10-aprelga va 10-oktabrga qadar amalga oshiriladi", "soliqni toʻlash ixtiyoriy ulushlarda 15-aprelga va 15-oktabrga qadar amalga oshiriladi", "soliqni toʻlash ixtiyoriy ulushlarda 10-aprelga va 10-oktabrga qadar amalga oshiriladi"]},
  {"q": "Rezident jismoniy shaxslarning dividendlar va foizlar tarzidagi daromadlariga necha foizlik stavkada soliq solinadi?", "c": "5 foiz", "w": ["12 foiz", "10 foiz", "6 foiz"]},
  {"q": "Norezident jismoniy shaxsning dividendlar va foizlar tarizidagi daromadlariga necha foizlik stavkada soliq solinadi?", "c": "10 foiz", "w": ["6 foiz", "20 foiz", "5 foiz"]},
  {"q": "Norezident jismoniy shaxsning fraxtdan olinadigan daromadlariga necha foizlik stavkada soliq solinadi?", "c": "6 foiz", "w": ["20 foiz", "5 foiz", "12 foiz"]},
  {"q": "Ijtimoiy soliq bo'yicha hisobot davrini aniqlang?", "c": "Bir oy", "w": ["O'n kun", "Bir chorak", "Bir yil"]},
  {"q": "Ijtimoiy soliqning hisob-kitobi davlat soliq xizmati organlariga qanday muddatda taqdim etiladi?", "c": "Har oyda hisobot davridan keyingi oyning 15-kunidan kechiktirmay", "w": ["Har oyda hisobot davridan keyingi oydan kechiktirmay", "Har chorakda hisobot choragidan keyingi birinchi oydan kechiktirmay", "Har chorakda hisobot choragidan keyingi ikkinchi oyning 10 kunidan kechiktirmay"]},
  {"q": "Ijtimoiy soliq hisoblash va ushlab qolish majburiyati, shuningdek ularning to'g'ri hisoblab chiqarilishi uchun javobgarlik qaysi shaxs zimmasiga yuklatiladi?", "c": "Ish beruvchi zimmasiga", "w": ["Tijorat banklari zimmasiga", "Soliq organlari zimmasiga", "Ishlovchi xodim zimmasiga"]},
  {"q": "Ijtimoiy soliq to'lash qaysi muddatlarda amalga oshiriladi?", "c": "Har oyda hisobot davridan keyingi oyning 15-kunidan kechiktirmay", "w": ["Har oyda hisobot davridan keyingi oyning 20-kunidan kechiktirmay", "Har chorakda hisobot choragidan keyingi birinchi oydan kechiktirmay", "Har chorakda hisobot choragidan keyingi ikkinchi oydan kechiktirmay"]},
  {"q": "Jismoniy shaxslardan olinadigan daromad solig’ining amaldagi stavkasi qaysi stavka turiga mos keladi?", "c": "Proportsional", "w": ["Progressiv", "Foizli", "Regressiv"]},
  {"q": "O’zbekiston Respublikasining rezidenti bo’lgan jismoniy shaxslardan olinadigan daromad solig’i stavkasi 2026-yil uchun necha foiz qilib belgilangan?", "c": "12 foiz", "w": ["10 foiz", "20 foiz", "5 foiz"]},
  {"q": "Qo’shilgan qiymat soligʻi qaysi guruhga kiradi?", "c": "Bilvosita soliqlar", "w": ["Bevosita soliqlar", "Resurs soliqlari", "Oʻzgaruvchan soliqlar"]},
  {"q": "Soliq to‘lash uchun daromadning miqdori, manbai, mulk hajmi va boshqalar xususida yozilgan ariza nima deyiladi?", "c": "Deklaratsiya", "w": ["Hisobot", "Xabarnoma", "Blanka"]},
  {"q": "2026-yilda jismoniy shaxslarning deklaratsiya topshirish muddati qaysi sanaga belgilangan?", "c": "1-aprelgacha", "w": ["1-iyungacha", "1-avgustgacha", "Deklaratsiya topshirish bekor boʼlgan"]},
  {"q": "Jismoniy shaxslar tomonidan ijaraga berilgan mol-mulki uchun daromad soligʼi necha foiz qilib belgilangan?", "c": "12", "w": ["7", "10", "20"]},
  {"q": "Aksiz soligʻi qaysi guruhga kiradi?", "c": "Bilvosita soliqlar", "w": ["Bevosita soliqlar", "Resurs soliqlari", "Oʻzgaruvchan soliqlar"]},
  {"q": "Oʼzbekistonda 2020-yilda soliq turlari 13 tadan nechtaga kamaytirildi?", "c": "9", "w": ["10", "8", "7"]},
  {"q": "Jismoniy shaxslarning ish haqidan hisoblangan daromad soligʼining summasini davlat byudjetiga oʼtkazib beruvchi shaxs bo'lib kim hisoblanadi?", "c": "Soliq agenti", "w": ["Jismoniy shaxs", "Davlat soliq inspektsiyasi", "Moliya boʼlimlari"]},
  {"q": "Jismoniy shaxslardan olinadigan daromad soligʻi qaysi guruhga kiradi?", "c": "Bevosita soliqlar", "w": ["Bilvosita soliqlar", "Resurs soliqlari", "Oʻzgaruvchan soliqlar"]},
  {"q": "Jismoniy shaxslarning jami yillik daromadi tarkibi nimadan iborat?", "c": "Mehnatga haq to’lash tarzidagi daromadlar, mulkiy daromadlar, moddiy naf tarzidagi daromadlar va boshqa daromadlar", "w": ["Mehnat haqi, nomulkiy daromadlar, moddiy naf tarzidagi daromadlar va boshqa daromadlar", "Tadbirkorlik faoliyatidan olingan daromadlar, mehnat haqi, mulkiy daromadlar, moddiy naf tarzidagi daromadlar", "Mehnatga haq to’lash tarzidagi daromadlar, mulkiy daromadlar, moddiy naf tarzidagi daromadlar"]},
  {"q": "2025-yil 1-avgustdan boshlab byudjet muassasalari va tashkilotlari xodimlarining mehnatga haq toʻlashning eng kam miqdori oyiga necha soʻm etib belgilandi?", "c": "1 271 000 soʻm", "w": ["1 155 000 soʻm", "1 050 000 soʻm", "920 000 soʻm"]},
  {"q": "Ijtimoiy soliqni toʻlovchilari bo'lib kimlar hisoblanadi?", "c": "Yuridik shaxslar va jismoniy shaxslarning ayrim toifalari", "w": ["Yuridik shaxslar va budjet muassasalari xodimlari", "Fermer xoʻjaliklari ishchilari va jismoniy shaxslarning ayrim toifalari", "Xususiy korxona rahbari va budjet muassasalari xodimlari"]},
  {"q": "Toshkent shahrida joylashgan yuridik shaxslar uchun yer soligʻini hisoblashda nechta hudud mavjud?", "c": "1,2,3,4,5-hududlar", "w": ["0,1,2,3,4-hududlar", "1,4,5-hududlar", "1,2,3,4-hududlar va baholanmagan yerlar uchun berilgan zona"]},
  {"q": "Suv resurslaridan foydalanganlik uchun soliqning soliq solish ob'yekti ko'rsatilgan to'g'ri javobni belgilang.", "c": "Yer usti va yer osti manbalaridan olib foydalaniladigan suv resurslari", "w": ["Notijorat tashkilotlar tomonidan notijorat faoliyatni amalga oshirish doirasida foydalaniladigan suv resurslari", "Sogʻliqni saqlash muassasalari tomonidan davolash maqsadida foydalaniladigan yer osti mineral suvlari", "Gidroelektrostansiyalar gidravlik turbinalarining harakati uchun foydalaniladigan suv resurslari"]},
  {"q": "Suv resurslaridan foydalanganlik uchun soliqning soliq bazasi ko'rsatilgan to'g'ri javobni belgilang.", "c": "Foydalanilgan suvning hajmi", "w": ["Soliq davri uchun belgilangan suv miqdori", "Yillik suv miqdori", "Hisobot davriga belgilangan belgilangan suv miqdori"]},
  {"q": "Jami daromadi bir milliard so’mdan oshmagan tadbirkorlar qo‘shilgan qiymat solig‘i va foyda solig’ini to’lash o’rniga qaysi soliqni to’lovchisi bo’ladi?", "c": "Aylanmadan olinadigan soliq", "w": ["Aktsiz solig’i", "Yer qa’ridan foydalanganlik uchun soliq", "Deklaratsiya asosida soliqqa tortish"]},
  {"q": "Aylanmadan olinadigan soliqni toʻlovchilar koʻrsatilgan toʻgri javobni belgilang?", "c": "Soliq davrida tovarlarni (xizmatlarni) realizatsiya qilishdan olingan jami daromadi bir milliard soʻmdan oshmagan yuridik shaxslar", "w": ["Aksiz soligʻi toʻlanadigan tovarlarni (xizmatlarni) ishlab chiqaruvchi jami daromadi bir milliard soʻmdan oshmagan yuridik shaxslar", "Lotoreyalarni tashkil etish boʻyicha faoliyatni amalga oshiruvchi jami daromadi bir milliard soʻmdan oshmagan yuridik shaxslar", "Jami daromadi bir milliard soʻmdan oshgan yuridik shaxslar"]},
  {"q": "Keltirilgan bandlardan qaysi biri aksiz soligʻining soliqqa tortish obyekti hisoblanadi?", "c": "Aksiz toʻlanadigan tovarlardan oʻz ehtiyojlari uchun foydalanish", "w": ["Oʻzbekiston Respublikasi Vazirlar Mahkamasi tomonidan belgilanadigan tartibda insonparvarlik yordami sifatida olib kirish", "Ixtisoslashtirilgan gaz ta’minoti korxonalari orqali aholiga suyultirilgan gazni maishiy ehtiyojlar uchun realizatsiya qilish", "Aksiz toʻlanadigan tovarlarni eksportga (eksportning bojxona tartib-taomillarida) realizatsiya qilish, bundan aksiz toʻlanadigan tovarlarning ayrim turlari mustasno"]},
  {"q": "Quyidagilarning qaysi biri aksiz solig’ining soliqqa tortish ob'ekti bo'lib hisoblanmaydi?", "c": "Aksiz to’lanadigan tovarlarning eksportiga", "w": ["Aksiz to’lanadigan tovarlarning importiga", "Berilgan xom ashyodan tayyorlangan mahsulotga", "Zargarlik buyumlariga"]},
  {"q": "Aksiz soligʻining qanday stavkalari mavjud?", "c": "Foiz (advalor), mutlaq (qat’iy) va aralash", "w": ["Mutlaq (qat’iy) va regressive, noverbal", "Foiz (advalor), regressiv va progressiv", "Aralash va progressiv"]},
  {"q": "Qo‘shilgan qiymat solig‘ining soliqqa tortish ob’ekti bo'lib nima hisoblanadi?", "c": "soliq solinadigan oborot, soliq solinadigan import", "w": ["soliq solinadigan eksport va import tovarlar", "soliq solinadigan oborot", "soliq solinadigan oborot, soliq solinadigan eksport"]},
  {"q": "2026-yil uchun qo’shilgan qiymat soligining stavkasi necha foiz qilib belgilandi?", "c": "12 va 0 foiz", "w": ["15 va 0 foiz", "20 va 15 foiz", "10 va 0 foiz"]},
  {"q": "Foyda soligʻining bazaviy (asosiy) stavkasi 2026-yilda necha foiz qilib belgilangan?", "c": "15 foiz", "w": ["7,5 foiz", "12 foiz", "20 foiz"]},
  {"q": "Tijorat banklari uchun foyda soligʻining stavkasi 2026-yilda necha foiz qilib belgilangan?", "c": "20 foiz", "w": ["15 foiz", "7,5 foiz", "10 foiz"]},
  {"q": "Soliq stavkalarini qanday turlarga ajratish mumkin?", "c": "progressiv, regressiv, proportsional, qat'iy", "w": ["ratsional, progressiv va regressiv", "progressiv, regressiv va nollik", "qat'iy, progressiv va regressiv"]},
  {"q": "Foyda solig’ini to’lovchilari bo'lib kimlar hisoblanadi?", "c": "O’zbekiston Respublikasining rezident va norezident yuridik shaxslari, YaTTlar", "w": ["O’zbekiston Respublikasining rezidentlari va soddalashgan soliq tizimi to’lovchilari", "O’zbekiston Respublikasining rezidentlari va notijorat tashkilotlari", "O’zbekiston Respublikasi norezidentlari va notijorat tashkilotlari"]},
  {"q": "Quyidagilarning qaysi biri foyda soligʻi toʻlovchisi hisoblanadi?", "c": "soliq davrida tovarlarni (xizmatlarni) realizatsiya qilishdan olgan daromadlari bir milliard soʻmdan ortiq boʻlgan yoki oʻz ixtiyori bilan foyda soligʻini toʻlashga oʻtgan yakka tartibdagi tadbirkorlar", "w": ["soliq davrida tovarlarni (xizmatlarni) realizatsiya qilishdan olgan daromadlari ikki milliard soʻmdan ortiq boʻlgan yoki oʻz ixtiyori bilan foyda soligʻini toʻlashga oʻtgan yakka tartibdagi tadbirkorlar", "soliq davrida tovarlarni (xizmatlarni) realizatsiya qilishdan olgan daromadlari bir milliard soʻmdan ortiq boʻlgan yoki oʻz ixtiyori bilan foyda soligʻini toʻlashga oʻtgan aksiyadorlik jamiyatlari", "soliq davrida ijtimoiy sohada faoliyatni amalga oshiruvchi soliq toʻlovchilar"]},
  {"q": "O’zbekiston Respublikasi yangi tahrirdagi Konstitutsiyasida soliq tizimiga tegishli bo'lgan moddalarni ko’rsating.", "c": "63, 149", "w": ["10, 51, 78", "4, 14, 111", "51, 123"]},
  {"q": "“Soliqlar” tushunchasiga toʻliq berilgan ta’rifni aniqlang.", "c": "Soliqlar deganda, Soliq kodeksida belgilangan, Oʻzbekiston Respublikasining Davlat byudjetiga yoki davlat maqsadli jamgʻarmasiga toʻlanadigan majburiy begʻaraz toʻlov tushuniladi", "w": ["Soliqlar deganda, faqat rezidentlardan undiriladigan majburiy pul toʻlovlari tushuniladi", "Soliqlar deganda, muntazam, qaytarib berilmaydigan majburiy pul toʻlovlari tushuniladi", "Soliqlar deganda, muayyan miqdorlarda undiriladigan, budjetga yoʻnaltiriladigan ixtiyoriy va begʻaraz pul toʻlovlari tushuniladi"]},
  {"q": "Yangi soliq turlarini joriy etish yoki avvalgisini bekor qilish huquqi qaysi vakolatli organga berilgan?", "c": "Oʻzbekiston Respublikasi Oliy Majlisi", "w": ["Oʻzbekiston Respublikasi Soliq qoʻmitasi", "Oʻzbekiston Respublikasi Adliya vazirligi", "Oʻzbekiston Respublikasi Iqtisodiyot va moliya vazirligi"]},
  {"q": "O’zbekiston Respublikasi Soliq kodeksida soliqqa tortishning qanday printsiplari keltirilgan?", "c": "Soliq solishning majburiyligi, aniqligi va soliq organlarining soliq toʼlovchilar bilan hamkorligi, adolatliligi, soliq tizimining yagonaligi, oshkoralik va soliq to’lovchining haqligi prezumptsiyasi printsiplari", "w": ["Majburiylik, qonun oldida tenglik, pul mablag’larining erkin harakatini cheklamasligi, hamma daromadlarni soliqqa tortish, ijtimoiy adolat tamoyili va soliq to’lovchining haqligi prezumptsiyasi printsiplari", "Oddiylik va xolislik, soliq to’lovchining haqligi prezumptsiyasi printsiplari, hamma daromadlarni soliqqa tortish, ijtimoiy adolat tamoyili va soliq to’lovchining haqligi prezumptsiyasi printsiplari", "Tadbirkorlik va investitsiyalarni rag’batlantirish, jami daromadlarni soliqqa tortish, soliq to’lovchining haqligi prezumptsiyasi printsiplari, hamma daromadlarni soliqqa tortish, ijtimoiy adolat tamoyili va soliq to’lovchining haqligi prezumptsiyasi printsiplari"]},
  {"q": "Soliq solishning majburiyligi printsipi keltirilgan qatorni toping.", "c": "Har bir shaxs belgilangan soliqlar va unda nazarda tutilgan yigʻimlarni toʻlashi shart", "w": ["Har bir shaxs belgilangan soliqlar va boshqa majburiy to’lovlarni to’lashi ixtiyoriy", "Har bir shaxs belgilangan soliqlar va boshqa majburiy to’lovlarni to’lashi shart emas", "Har bir shaxs belgilangan soliqlar va unda nazarda tutilgan majburiy to’lovlarni toʻlashi shart"]},
  {"q": "Soliq solishning adolatliligi printsipi keltirilgan qatorni toping.", "c": "Soliqlar va yigʻimlar kamsitish xususiyatiga ega boʻlishi hamda ijtimoiy, irqiy, milliy, diniy va boshqa shu kabi mezonlardan kelib chiqqan holda qoʻllanilishi mumkin emas", "w": ["Soliqlar va yigʻimlar kamsitish xususiyatiga ega boʻlishi hamda ijtimoiy, irqiy, milliy, diniy va boshqa shu kabi mezonlardan kelib chiqqan holda qoʻllanilishi mumkin", "Soliqlar va majburiy to’lovlarni kamsitish xususiyatiga ega boʻlishi hamda ijtimoiy, irqiy, milliy, diniy va boshqa shu kabi mezonlardan kelib chiqqan holda qoʻllanilishi mumkin emas", "soliq solish mulkning shakliga, jismoniy shaxslarning fuqaroligiga qarab belgilanadi"]},
  {"q": "Soliq tizimining yagonaligi printsipi keltirilgan qatorni toping", "c": "soliq tizimi O’zbekiston Respublikasining butun hududida yagonadir", "w": ["soliq solish mulkning shakliga, jismoniy shaxslarning fuqaroligiga qarab belgilanadi", "soliqlar va boshqa majburiy to’lovlarning barcha elementlari, shu jumladan ularni toʼlash muddatlari va tartibi aniq bo’lishi kerak", "soliq solish masalalarini tartibga soluvchi normativ-huquqiy hujjatlar rasmiy nashrlarda e’lon qilinishi shart"]},
  {"q": "Soliq to’g’risidagi qonun hujjatlarining oshkoraligi printsipi keltirilgan qatorni toping", "c": "Soliq toʼgʼrisidagi qonunchilik hujjatlari rasman eʼlon qilinishi shart", "w": ["Soliq tizimi O’zbekiston Respublikasining butun hududida barcha soliq to’lovchilarga nisbatan yagonadir", "Soliqlar va boshqa majburiy to’lovlarning barcha elementlari, shu jumladan ularni toʼlash muddatlari va tartibi aniq bo’lishi kerak", "Soliq solish mulkning shakliga, jismoniy shaxslarning fuqaroligiga qarab belgilanadi"]},
  {"q": "Oʻzbekiston Respublikasi Prezidentining qarori bilan ayrim soliq turlari boʻyicha soliq stavkasini kamaytirish qancha muddatga berilishi mumkin?", "c": "koʻpi bilan uch yil muddatga", "w": ["dastlabki besh yilga", "koʻpi bilan ikki yil muddatga", "koʻpi bilan oʻn yil muddatga"]},
  {"q": "Yangi tahrirdagi (483 moddali) Soliq kodeksi qachondan amalga kiritilgan?", "c": "2020-yil 1-yanvardan", "w": ["2019-yil 1-apreldan", "2019-yil 1-yanvardan", "2021-yil 1-yanvardan"]},
  {"q": "Amaldagi Soliq Kodeksi necha moddadan iborat?", "c": "483 moddadan", "w": ["480 moddadan", "392 moddadan", "135 moddadan"]},
  {"q": "O’zbekiston Respublikasi Soliq kodeksi quyidagilarning qaysi birining huquqlarini, majburiyatlarini, vazifalarini belgilaydi?", "c": "Soliq to’lovchilarning", "w": ["Jismoniy shaxslarning", "Bojxono organlarining", "Faqat yuridik shaxslarning"]},
  {"q": "O’zbekiston Respublikasi Soliq kodeksining Maxsus qismida qaysi masalalar yoritilgan?", "c": "Soliqlar va yig‘imlar hamda ularning elementlari", "w": ["Soliqlar bo'yicha tekshirish turlari", "Soliqqa tortish obyektlari va tamoyillari", "Soliq obyekti va nazoratining shakllari"]},
  {"q": "O’zbekiston Respublikasi Soliq kodeksining nechanchi moddasida soliqlar va yig`imlarning turlari keltirilgan?", "c": "17-modda", "w": ["23-modda", "31-modda", "6-modda"]},
  {"q": "Soliq elementlari to’liq aks etgan qatorni ko'rsating.", "c": "Soliq solish ob’ekti, soliq bazasi, soliq stavkasi, soliq davri, soliqni hisoblab chiqarish tartibi, soliq hisobotini taqdim etish tartibi, soliqni to’lash tartibi", "w": ["Soliq solinadigan baza, stavka, hisoblab chiqarish tartibi, soliq davri, soliq hisobotini taqdim etish tartibi, to’lash tartibi", "Soliq stavka, hisoblab chiqarish tartibi, soliq davri, soliq hisobotini taqdim etish tartibi", "Soliq stavkasi, soliq davri, soliq hisobotini taqdim etish va to'lash tartibi"]},
  {"q": "Soliq to’lovchi deganda kimlarni tushunamiz?", "c": "Soliq kodeksiga muvofiq zimmasiga belgilangan soliqlar hamda yig’imlarni to’lash majburiyati yuklatilgan yuridik va jismoniy shaxslar", "w": ["Soliq kodeksiga muvofiq zimmasiga soliqlar, davlat bojlari hamda yig’imlarni to’lash majburiyati yuklatilgan faqat rezident yuridik va jismoniy shaxslar", "Soliq kodeksiga muvofiq zimmasiga soliqlar, davlat va bojxona bojlari hamda yig’imlarni to’lash majburiyati yuklatilgan norezidentlar, yuridik va jismoniy shaxslar", "Soliq kodeksiga muvofiq zimmasiga faqatgina majburiy to’lovlar va yig’imlarni to’lash majburiyati yuklatilgan yuridik va jismoniy shaxslar"]},
  {"q": "Soliqlar to`lovchilar sub'yektiga ko’ra qanday guruhlanadi?", "c": "Jismoniy va yuridik shaxslardan olinadigan soliqlar", "w": ["Oborotdan, mol-mulkdan va daromaddan olinadigan soliqlar", "Egri va to’g’ri soliqlar", "Mahalliy va umumdavlat soliqlar"]},
  {"q": "Soliq majburiyati deganda nimani tushunasiz?", "c": "Soliq to’lovchining soliq to’g’risidagi qonunchilik hujjatlariga muvofiq yuzaga keladigan majburiyati", "w": ["Jismoniy shaxslarning soliq to’lovlari bo’yicha majburiyati", "Yuridik shaxslarning soliq to’g’risidagi qonun hujjatlariga muvofiq yuzaga keladigan majburiyati", "Soliq xizmati organlarining soliq to’g’risidagi qonun hujjatlariga muvofiq yuzaga keladigan majburiyati"]},
  {"q": "Soliq imtiyozining turlarini ko’rsating?", "c": "To’liq, qisman, vaqtinchalik", "w": ["Butunlay ozod etish, oz muddatga ozod etish", "Vaqtincha, uzoq muddatga, to’liq", "Qisqa muddatga, uzoq muddatli, butunlay"]},
  {"q": "Soliq agenti deganda kimlarni tushunasiz?", "c": "yuridik va jismoniy shaxslardan soliqni ushlab qolish va davlat budjetiga o’tkazib beruvchi yuridik va jismoniy shaxslar", "w": ["jismoniy shaxslardan soliqni ushlab qolish va davlat budjetiga o’tkazib beruvchi yuridik va jismoniy shaxslar", "yuridik va jismoniy shaxslardan soliqni ushlab qolish va davlat budjetiga o’tkazib beruvchi yakka tartibdagi tadbirkorlar", "yuridik va jismoniy shaxslardan soliqni ushlab qolish va davlat budjetiga o’tkazib beruvchi jismoniy shaxslar"]},
  {"q": "Soliq solish ob’ekti deb ataladigan elementga to'g'ri ta'rif berilgan javobni ko'rsating.", "c": "soliq to’lovchining soliq hisoblanadigan va soliqqa tortish uchun asos bo’lib xizmat qiladigan mol-mulk, harakat, harakat natijasi yoki qiymat, miqdoriy yoki fizik xususiyatga ega boʼlgan boshqa holat tushuniladi", "w": ["soliq to’lovchi rezident va norezident yuridik shaxslarning soliq hisoblanadigan va soliqqa tortish uchun asos bo’lib xizmat qiladigan oboroti va mol-mulki tushuniladi", "soliq to’lovchining soliq hisoblanadigan va soliqqa tortish uchun asos bo’lib xizmat qiladigan mol-mulk, harakat, harakat natijasi yoki qiymat, miqdoriy yoki kimyoviy xususiyatga ega boʼlgan boshqa holat tushuniladi", "soliq to’lovchining soliq hisoblanadigan va soliqqa tortish uchun asos bo’lib xizmat qiladigan mol-mulk, harakat, harakat natijasi yoki qiymat, miqdoriy yoki fizik xususiyatga ega boʼlmagan boshqa holat tushuniladi"]},
  {"q": "Soliq bazasi deb ataladigan elementga to'g'ri ta'rif berilgan javobni ko'rsating.", "c": "soliq solish ob’ektining qiymat, fizik yoki boshqa xususiyatini ifodalaydigan va soliq stavkasi qo’llaniladigan miqdori", "w": ["soliq to’lovchining soliq hisoblanadigan va soliqqa tortish uchun asos bo’lib xizmat qiladigan mol-mulk, harakat, harakat natijasi yoki qiymat, miqdoriy yoki fizik xususiyatga ega boʼlgan boshqa holat tushuniladi", "yuridik shaxslarning soliq hisoblanadigan va soliqqa tortish uchun asos bo’lib xizmat qiladigan daromadi tushuniladi", "rezident va norezident jismoniy shaxslarning soliq hisoblanadigan va soliqqa tortish uchun asos bo’lib xizmat qiladigan daromadi, oboroti va mol-mulki tushuniladi"]},
  {"q": "Soliq stavkasi deb ataladigan elementga to'g'ri ta'rif berilgan javobni ko'rsating.", "c": "soliq bazasining oʼlchov birligiga nisbatan hisoblanadigan soliqning foizlardagi yoki mutlaq summadagi miqdori", "w": ["soliq solish ob’ektining qiymat, fizik yoki boshqa xususiyatini ifodalaydigan miqdori", "soliq to’g’risidagi qonunchilikda nazarda tutilgan afzalliklar, shu jumladan soliqni toʼlamaslik yoki ularni kamroq miqdorda toʼlash imkoniyati", "bu ob’ektning o’lchov birligi"]},
  {"q": "Jismoniy shaxslar qanday holatda foyda soligʻini toʻlashi mumkin?", "c": "Yakka tartibdagi tadbirkor sifatida yillik aylanmasi bir milliard soʻmdan oshgandan soʻng", "w": ["Yakka tartibdagi tadbirkor sifatida yillik aylanmasi 100 million soʻmdan oshgandan soʻng", "Har qanday jismoniy shaxs ixtiyoriga koʻra foyda soligʻini toʻlashi mumkin", "Yakka tartibdagi tadbirkor sifatida yillik aylanmasi 5 million soʻmdan oshgandan soʻng"]},
  {"q": "Foyda solig'ining soliq solish ob’ekti bo'lib nima hisoblanadi?", "c": "Soliq kodeksining 295-moddasiga asosan, Soliq to’lovchi tomonidan olingan foyda", "w": ["Soliq kodeksining 295-moddasiga asosan, Soliq to’lovchi tomonidan olingan sof tushum", "Soliq kodeksining 295-moddasiga asosan, Soliq to’lovchi tomonidan olingan sof foydasi", "Soliq kodeksining 295-moddasiga asosan, Soliq to’lovchi tomonidan olingan yalpi foydasi"]},
  {"q": "O’zbekiston Respublikasida qo‘shilgan qiymat solig‘i joriy etilgan sanani ko'rsating.", "c": "1992-yil 1-yanvardan", "w": ["1991-yil 1-sentabrdan", "1993-yil 1-yanvardan", "1994-yil 1-martdan"]},
  {"q": "Qaysi soliq davlat budjeti daromadlarida eng yuqori salmoqni tashkil etadi?", "c": "Qoʼshilgan qiymat soligʼi", "w": ["Аktsiz soligʼi", "Mol-mulk soligʼi", "Yer soligʼi"]},
  {"q": "Qo’shilgan qiymat solig’ini hisoblashda nollik stavka qachon qo’llaniladi?", "c": "Tovarlarni chet el valyutasida eksportga realizatsiya qilishga", "w": ["Ma’lumotlarni ishlash va axborot ta’limotiga doir xizmatlarga", "Tovarlarni chet el valyutasida importga realizatsiya qilishga", "Stenografiya xizmatlarga"]},
  {"q": "Qo’shilgan qiymat solig’i to‘lovchilari deb kimlar e’tirof etiladi?", "c": "Barchasi to’g’ri", "w": ["O’zbekiston Respublikasi yuridik shaxslari", "Tovar aylanmasi bir milliard so‘mdan oshgan yoxud ixtiyoriy ravishda QQS to‘lashga o‘tgan YaTTlar", "O’zbekiston Respublikasi hududida tovarlarni (xizmatlarni) realizatsiya qiluvchi chet el yuridik shaxslari"]},
  {"q": "O’zbekiston Respublikasida aksiz solig’i qachon joriy etilgan?", "c": "1992-yil 1-yanvardan", "w": ["1991-yil 1-yanvardan", "1995-yil 1-yanvardan", "1994-yil 1-martdan"]},
  {"q": "“Aksiz” soʻzi qanday ma’noni anglatadi?", "c": "fransuz tilidan kelib chiqqan boʻlib, “qirqib olmoq, chopib tashlash” ma’nosini bildiradi", "w": ["ingliz tilidan kelib chiqqan boʻlib, “ikkilamchi tovar” ma’nosini bildiradi", "nemis tilidan kelib chiqqan boʻlib, “yarimta, ikkilamchi, chopib tashlash” ma’nosini bildiradi", "fransuz tilidan kelib chiqqan boʻlib, “ikkilamchi tovar” ma’nosini bildiradi"]},
  {"q": "Aksiz solig’ining to’lovchilari bo’lib kimlar hisoblanadi?", "c": "O’zbekiston Respublikasi hududida aktsiz solig’iga tortiladigan tovarlar ishlab chiqaruvchilar va import qiluvchi yuridik va jismoniy shaxslar, tabiiy gazni isteʼmolchilarga realizatsiya qilishni amalga oshiruvchilar", "w": ["O’zbekiston Respublikasi hududida aktsiz solig’iga tortiladigan tovarlar ishlab chiqaruvchi jismoniy shaxslar, telekommunikatsiya mobil aloqa xizmatlarini (aktsiz toʼlanadigan xizmatlarni) koʼrsatadigan Oʼzbekiston Respublikasi yuridik shaxslari", "O’zbekiston Respublikasi hududidan tashqarida aktsiz solig’iga tortiladigan tovarlar ishlab chiqaruvchilar va import qiluvchi yuridik va jismoniy shaxslar, tabiiy gazni isteʼmolchilarga realizatsiya qilishni amalga oshiruvchilar", "O’zbekiston Respublikasi hududidan aktsiz solig’iga tortiladigan tovarlarni eksport qiluvchi yuridik shaxslar"]},
  {"q": "Aksiz soligʻi stavkalari qaysi me’yoriy hujjat bilan belgilanadi?", "c": "Oʻzbekiston Respublikasining Davlat byudjeti toʻgʻrisidagi Qonuni bilan", "w": ["Oʻzbekiston Respublikasi Prezidenti qarori bilan", "Oʻzbekiston Respublikasi Vazirlar Mahkamasi qarori bilan", "Oʻzbekiston Respublikasi Iqtisodiyot va moliya vazirligi buyrug'i bilan"]},
  {"q": "Aksizosti tovarlarni ishlab chiqaruvchi yuridik shaxslarga qaysi soliq turi tatbiq etilmaydi?", "c": "Aylanmadan olinadigan soliq", "w": ["Foyda soligʻi", "Ijtimoiy soliq", "Qo‘shilgan qiymat solig‘i"]},
  {"q": "2026-yilda tabiiy gaz belgilangan aksiz soligʻi stavkasi toʻgʻri koʻrsatilgan qatorni belgilang.", "c": "12", "w": ["25", "10", "19"]},
  {"q": "Aylanmadan olinadigan soliq tatbiq etilmaydigan soliq toʻlovchilar toʻgʻri keltirilgan javobni tanlang?", "c": "Aksiz soligʻi toʻlanadigan tovarlarni (xizmatlarni) ishlab chiqaruvchi va foydali qazilmalarni kavlab olishni amalga oshiruvchi yuridik shaxslarga", "w": ["Tovarlarni (xizmatlarni) realizatsiya qilishdan olingan daromadi yuz million soʻmdan oshgan, lekin bir milliard soʻmgacha boʻlgan yakka tartibdagi tadbirkorlar", "Soliq davrida tovarlarni (xizmatlarni) realizatsiya qilishdan olingan jami daromadi bir milliard soʻmdan oshmagan yuridik shaxslar", "Yakka tartibdagi tadbirkorlar"]},
  {"q": "Qishloq xoʻjaligi tovar ishlab chiqaruvchilariga 25 gektar va undan ortiq sugʻoriladigan ekin maydoni mavjud boʻlsa qaysi soliq turi tatbiq etilmaydi?", "c": "Aylanmadan olinadigan soliq", "w": ["Daromad soligʻi", "Qoʻshilgan qiymat soligʻi", "Ijtimoiy soliq"]},
  {"q": "Aholisi soni yuz ming nafar va undan koʻp kishidan iborat shaharlarda chakana savdo sohasidagi soliq toʻlovchilar uchun aylanmadan olinadigan soliq stavkasi necha foiz qilib belgilangan?", "c": "4", "w": ["15", "6", "10"]},
  {"q": "Borish qiyin boʻlgan va togʻli tumanlarda joylashgan chakana savdo korxonalari uchun aylanmadan olinadigan soliq stavkasi necha foiz qilib belgilangan?", "c": "1", "w": ["2", "3", "4"]},
  {"q": "Soliq kodeksiga binoan quyidagilardan qaysilari yuridik shaxslarning mol-mulk soligʻi ob'yekti tarkibiga kiradi?", "c": "Temir yoʻllar, magistral quvurlar, aloqa va elektr uzatish liniyalari, shuningdek ushbu obyektlarning ajralmas texnologik qismi boʻlgan inshootlar", "w": ["Tabiatni muhofaza qilish va sanitariya - tozalash maqsadlari, yongʻin xavfsizligi uchun foydalaniladigan obyektlar", "Soliq toʻlovchining balansida boʻlgan hamda tadbirkorlik faoliyatida foydalanilmayotgan, fuqaro muhofazasi va safarbarlik ahamiyatiga molik obyektlar", "Umumiy foydalanishdagi avtomobil yoʻllari"]},
  {"q": "Yuridik shaxslarning mol-mulkiga solinadigan soliq bazasi qanday aniqlanadi?", "c": "Oʻrtacha yillik qoldiq qiymatiga nisbatan aniqlanadi", "w": ["Oʻrtacha yillik qiymatiga nisbatan aniqlanadi", "Oʻrtacha oylik qoldiq qiymatiga nisbatan aniqlanadi", "Oʻrtacha choraklik qoldiq qiymatiga nisbatan"]},
  {"q": "Normativ (belgilangan) muddatda tugallanmagan qurilish obyektlari uchun yuridik shaxslarning mol-mulkiga solinadigan soliq bazasi qanday aniqlanadi?", "c": "Oʻrtacha yillik qiymatiga nisbatan aniqlanadi", "w": ["Oʻrtacha yillik qoldiq qiymatiga nisbatan aniqlanadi", "Oʻrtacha oylik qoldiq qiymatiga nisbatan aniqlanadi", "Chorak qoldiq qiymatiga nisbatan"]},
  {"q": "2026-yilda yuridik shaxslarning mol-mulkiga solinadigan soliq stavkasi necha foiz qilib belgilangan?", "c": "1,5", "w": ["2,5", "4,5", "3,5"]},
  {"q": "Soliq kodeksiga asosan qayta tiklanuvchi energiya manbalari qurilmalarining nominal quvvati 0.1 MVt va undan koʻp boʻlgan taqdirda bunday manbalardan energiya ishlab chiqaruvchilariga yuridik shaxslarning mol-mulk soligʻidan imtiyoz necha yil qilib belgilangan?", "c": "Ular foydalanishga joriy etilgan paytdan e’tiboran 10 yil muddatga imtiyoz beriladi", "w": ["Ular foydalanishga joriy etilgan paytdan e’tiboran 3 yil muddatga imtiyoz beriladi", "Ular foydalanishga joriy etilgan paytdan e’tiboran 5 yil muddatga imtiyoz beriladi", "Ular foydalanishga joriy etilgan paytdan e’tiboran 7 yil muddatga imtiyoz beriladi"]},
  {"q": "Yangi tahrirdagi Soliq kodeksiga asosan, kimlar yuridik shaxslardan olinadigan yer soligi toʻlovchisi hisoblanadi?", "c": "Mulk huquqi, egalik qilish, foydalanish yoki ijara huquqlari asosida yer uchastkalariga ega boʻlgan yuridik shaxslar, Oʻzbekiston Respublikasi norezidentlari yuridik shaxslardan olinadigan yer soligʻini toʻlovchilari hisoblanadi", "w": ["Mulk huquqi, foydalanish yoki ijara huquqlari asosida yer uchastkalariga ega boʻlgan yuridik shaxslar, Oʻzbekiston Respublikasi norezidentlari yuridik shaxslardan olinadigan yer soligʻini toʻlovchilari hisoblanadi", "Mulk huquqi, egalik qilish, ijara huquqlari asosida yer uchastkalariga ega boʻlgan yuridik shaxslar, Oʻzbekiston Respublikasi norezidentlari yuridik shaxslardan olinadigan yer soligʻini toʻlovchilari hisoblanadi", "Mulk huquqi, egalik qilish, foydalanish huquqlari asosida yer uchastkalariga ega boʻlgan yuridik shaxslar, Oʻzbekiston Respublikasi norezidentlari yuridik shaxslardan olinadigan yer soligʻini toʻlovchilari hisoblanadi"]},
  {"q": "Qanday obyekt yuridik shaxslarning yer soliq solish obyekti hisoblanadi?", "c": "Mulk huquqi, egalik qilish, foydalanish yoki ijara huquqlar asosida yuridik shaxslarda boʻlgan yer uchastkalari", "w": ["Notijorat tashkilotlari tomonidan notijorat faoliyati doirasida foydalaniladigan yerlar", "Aholi punktlarining, bogʻdorchilik, uzumchilik yoki polizchilik shirkatlarining umumiy foydalanishdagi yerlari", "Rekreatsiya ahamiyatiga molik yerlar"]},
  {"q": "Qayta tiklanadigan manbalaridan energiya ishlab chiqaruvchilar qayta tiklanadigan energiya manbalari (nominal quvvati 0.1 MVt va koʻproq) uskunalari bilan band yer uchastkalari boʻyicha ular foydalanishga kiritilgan vaqtdan necha muddatga soliqdan ozod etiladi?", "c": "Oʻn yil muddatga", "w": ["Oʻn besh yil muddatga", "Besh yil muddatga", "Uch yil muddatga"]},
  {"q": "Suv resurslarining soliq bazasi qanday tartibda aniqlanadi?", "c": "Suv hajmi suvdan foydalanishning buxgalteriya hisobi hujjatlarida aks ettirilgan suv oʻlchagich asboblar koʻrsatkichlari asosida aniqlanadi", "w": ["Ishlatilmagan suv hajmidan kelib chiqqan holda aniqlanadi", "Suv hajmi suvdan foydalanishning soliq va moliyaviy hisobi hujjatlarida aks ettirilgan suv oʻlchagich asboblar koʻrsatkichlari asosida aniqlanadi", "Yomgʻir suvlaridan kelib chiqqan holda aniqlanadi"]},
  {"q": "Suv resurslaridan foydalanganlik uchun soliq summasi qanday tartibda aniqlanadi?", "c": "Soliq bazasi va belgilangan soliq stavkalaridan kelib chiqib hisoblanadi", "w": ["Soliq obyektidan va belgilangan soliq stavkalaridan kelib chiqib hisoblanadi", "Sof tushumdan kelib chiqib hisoblanadi", "Yalpi sof foydadan kelib chiqib hisoblanadi"]},
  {"q": "Belgilangan limitlar doirasida yer usti va yer osti manbalaridan olinadigan suv resurslari uchun soliq stavkasi miqdori qaysi hujjatiga asosan belgilanadi?", "c": "Oʻzbekiston Respublikasi Davlat Budjeti toʻgʻrisidagi qonuni", "w": ["“Suvsoz” Davlat Unitar korxonasi qarori", "Oʻzbekiston Respublikasi Soliq kodeksi", "Oʻzbekiston Respublikasi Soliq qoʻmitasining qarori asosida"]},
  {"q": "Yer qa’ridan foydalanganlik uchun soliqni to‘lovchilari quyidagilar e’tirof etiladi:", "c": "O‘zbekiston Respublikasi hududida yer qa’ridan foydali qazilmalarni qazib olishni va texnogen mineral hosilalardan foydali qazilmalarni ajratib olishni amalga oshiruvchi yuridik va jismoniy shaxslar", "w": ["O‘zbekiston Respublikasi hududida yer ustidan foydali qazilmalarni qazib olishni va texnogen mineral hosilalardan foydali qazilmalarni ajratib olishni amalga oshiruvchi yuridik va jismoniy shaxslar", "O‘zbekiston Respublikasi hududida yer qa’ridan foydali qazilmalarni qazib olishni va texnogen nomineral hosilalardan foydali qazilmalarni ajratib olishni amalga oshiruvchi yuridik", "Foydali moliya resurslarini ajratib olishni amalga oshiruvchilar"]},
  {"q": "Yer qa’ridan foydalanuvchilar qanday soliqlarni toʻlaydilar?", "c": "yer qa’ridan foydalanganlik uchun soliq; maxsus renta solig'i", "w": ["yer qa’ridan foydalanganlik uchun soliq; qoʻshimcha foyda soligʻi", "Yer qa’ridan foydalanganlik uchun soliq; foyda soligʻi", "yer ostidan foydalanganlik uchun soliq; qat’iy belgilangan soliq"]},
  {"q": "Yer qa’ridan foydalanganlik uchun soliq stavkasi qaysi hujjatga asosan belgilanadi?", "c": "Oʻzbekiston Respublikasi Soliq kodeksi bilan belgilanadi", "w": ["Oʻzbekiston Respublikasi Vazirlar Mahkamasi qarori bilan belgilanadi", "Oʻzbekiston Respublikasi Soliq qoʻmitasi tomonidan belgilanadi", "Oʻzbekiston Respublikasi Prezidentining qarori bilan belgilanadi"]},
  {"q": "Yer qa’ridan foydalanganlik uchun soliqni yuridik shaxslar tomonidan toʻlash muddatini koʻrsating?", "c": "hisob-kitob taqdim etiladigan muddatdan (har oyda keyingi oyning 20 sanasidan) kechiktirmay toʻlanadi", "w": ["hisob-kitob taqdim etiladigan muddatdan oldin (har oyda keyingi oyning 15 sanasidan) kechiktirmay toʻlanadi", "hisob-kitob taqdim etiladigan muddatdan (har oyda oyning 20 sanasidan) kechiktirmay toʻlanadi", "hisob-kitob taqdim etiladigan muddatdan (har oyda keyingi oyning 15 sanasidan) kechiktirmay toʻlanadi"]},
  {"q": "Ijtimoiy soliq toʻlovchilari hisoblanmaydigan javobni belgilang.", "c": "Paxta yigʻim-terimi boʻyicha mavsumiy qishloq xoʻjaligi ishlariga jalb qilingan jismoniy shaxslar", "w": ["“Mahalla servis” kompaniyalarining mahallalarni obod qilish bilan bogʻliq ishlarni bajarayotgan hamda mahallalar aholisiga qonunchilikda belgilangan ayrim turdagi ijtimoiy ahamiyatli pulsiz xizmatlar koʻrsatayotgan xodimlariga mehnat haqi toʻlashga doir daromadlari", "Paxta yigʻim-terimi boʻyicha mavsumiy qishloq xoʻjaligi ishlariga jalb qilingan yuridik shaxslar", "Dehqon xoʻjaliklari boshqaruvchilari"]},
  {"q": "Quyidagi javoblarning qaysi birida ijtimoiy soliqning soliq solish ob'yekti koʻrsatilgan?", "c": "Ish beruvchining xodimlar mehnatiga haq toʻlashga doir xarajatlari", "w": ["Paxta yigʻim-terimi boʻyicha mavsumiy qishloq xoʻjaligi ishlariga jalb qilingan jismoniy shaxslar daromadlari", "Ish beruvchining xodimga mehnatda mayib boʻlganligi bilan bogʻliq zararning oʻrnini qoplash tarzidagi xarajatlari (koʻrsatilgan miqdorlardan ortiqcha xarajatlari bundan mustasno)", "Innovatsiya markazi rezidentlari daromadlari"]},
  {"q": "Ijtimoiy soliq toʻlovchilarining ayrim toifalari uchun pasaytirilgan soliq stavkalari qaysi me'yoriy hujjatga asosan belgilanishi mumkin?", "c": "Oʻzbekiston Respublikasi Prezidenti qaroriga asosan", "w": ["Oʻzbekiston Respublikasi Vazirlar Mahkamasi qaroriga asosan", "Oʻzbekiston Respublikasi Soliq qo'mitasi raisi qaroriga asosan", "Oʻzbekiston Respublikasi Iqtisodiyot va moliya vaziri qaroriga asosan"]},
  {"q": "Ixtisoslashtirilgan sexlar, uchastkalar va korxonalarda ishlovchi nogironligi boʻlgan shaxslar uchun ijtimoiy soliq stavkasini necha foiz qilib belgilangan?", "c": "4,7 foiz", "w": ["7 foiz", "12 foiz", "25 foiz"]},
  {"q": "Budjet tashkilotlari uchun ijtimoiy soliq stavkasi necha foiz qilib belgilangan?", "c": "25 foiz", "w": ["7 foiz", "4,7 foiz", "12 foiz"]},
  {"q": "“SOS – Oʻzbekiston Bolalar mahallalari” uyushmalari uchun ijtimoiy soliq stavkasi necha foiz qilib belgilangan?", "c": "7 foiz", "w": ["4,7 foiz", "12 foiz", "25 foiz"]},
  {"q": "Yakka tartibdagi tadbirkorlar ijtimoiy soliqni qancha miqdorda toʻlaydilar?", "c": "Oyiga bazaviy hisoblash miqdorining 1 baravaridan kam bo'lmagan miqdorda", "w": ["Oyiga bazaviy hisoblash miqdorining 2 baravaridan kam bo'lmagan miqdorda", "Oyiga eng kam mehnatga haq to’lashning 1 baravaridan kam bo'lmagan miqdorda", "Oyiga eng kam mehnatga haq to’lashning 2 baravaridan kam bo'lmagan miqdorda"]},
  {"q": "Yakka tartibdagi tadbirkorlar tomonidan ijtimoiy soliq qaysi muddatda toʻlanadi?", "c": "har oyda, tadbirkorlik faoliyati amalga oshirilgan oyning oʻn beshinchi kunidan kechiktirmay", "w": ["har chorakda, chorakdan keyingi oyning oʻn beshinchi kunidan kechiktirmay", "har oyda, tadbirkorlik faoliyati amalga oshirilgan oyning oʻninchi kunidan kechiktirmay", "har chorakda, chorakdan keyingi oyning oʻninchi kunidan kechiktirmay"]},
  {"q": "Dehqon xoʻjaliklarining a’zolari tomonidan ijtimoiy soliq qaysi muddatda toʻlanadi?", "c": "hisobot yilining 31 dekabrigacha", "w": ["har oyda, tadbirkorlik faoliyati amalga oshirilgan oyning oʻn beshinchi kunidan kechiktirmay", "har chorakda, chorakdan keyingi oyning oʻn beshinchi kunidan kechiktirmay", "har oyda, tadbirkorlik faoliyati amalga oshirilgan oyning oʻninchi kunidan kechiktirmay"]},
  {"q": "Yakka tartibdagi tadbirkor bilan mehnat munosabatlarida boʻlgan jismoniy shaxslar tomonidan oyiga qancha miqdorda ijtimoiy soliq toʻlanadi?", "c": "bazaviy hisoblash miqdorining 50 foizi miqdorida", "w": ["bazaviy hisoblash miqdorida", "bazaviy hisoblash miqdorining 2,5 baravaridan kam boʻlmagan", "bazaviy hisoblash miqdorining 25 foizi miqdorida"]},
  {"q": "Oʼzbekiston Respublikasi Prezidentining «Oʼzbekiston Respublikasining soliq siyosatini takomillashtirish kontseptsiyasi toʼgʼrisida»gi PF-5468-son farmoni qachon qabul qilingan?", "c": "29.06.2018-yil", "w": ["10.07.2019-yil", "30.12.2018-yil", "18.07.2017-yil"]},
  {"q": "2020-yilda soliqni hisoblash va to’lashning soddalashtirilgan tartibi bo’yicha nima o’zgartirishlar kiritildi?", "c": "2020-yilda hisoblash va to’lashning soddalashtirilgan tartibi bekor qilindi", "w": ["2020-yilda hisoblash va to’lashning soddalashtirilgan tartibi ko’ra, QQSni hisobdan chiqarish mexanizmini qo’llamagan holda turli tabaqalashgan stavkalar (4 foizdan 15 foizgacha) joriy etildi", "2020-yilda hisoblash va to’lashning soddalashtirilgan tartibi ko’ra, turli tabaqalashgan stavkalar (4 foizdan 15 foizgacha) joriy etildi", "2020-yilda hisoblash va to’lashning soddalashtirilgan tartibi ko’ra, QQSni hisobdan chiqarish mexanizmini qo’llamagan yagona stavka (15 foiz) joriy etildi"]},
  {"q": "2020-yilda \"yagona ijtimoiy toʼlov\" oʼrniga joriy etilgan soliqning nomi qanday ataladi?", "c": "Ijtimoiy soliq", "w": ["Аylanmadan olinadigan soliq", "Qatʼiy belgilangan daromad solig'i", "Yagona soliq toʼlovi"]},
  {"q": "2020-yilda \"yagona soliq toʼlovi\" oʼrniga joriy etilgan soliqning nomi qanday ataladi?", "c": "Аylanmadan olinadigan soliq", "w": ["Ijtimoiy soliq", "Qatʼiy belgilangan daromad solig'i", "Yagona ijtimoiy toʼlov"]},
  {"q": "Soliq qo’mitasi tomonidan soliq to’lovchilarning identifikatsiya raqamlarini (STIR) berish va qo’llash tizimi qachon joriy etildi?", "c": "1997-yil 1-aprel", "w": ["1994-yil-1yanvar", "1992-yil 1-mart", "1998-yil 1-yanvar"]},
  {"q": "Jismoniy shaxslardan olinadigan daromad soligʼi stavkalari qaysi meʼyoriy hujjat bilan belgilanadi?", "c": "Oʼzbekiston Respublikasining Soliq kodeksi bilan", "w": ["Oʼzbekiston Respublikasining Davlat budjeti toʼgʼrisidagi Qonuni bilan", "Oʼzbekiston Respublikasi Prezidentining qarori bilan", "Oʼzbekiston Respublikasi Vazirlar Mahkamasining qarori bilan"]},
  {"q": "Kimning taʼlim kontrakti uchun oʼtkazilgan ish haqlaridan daromad soligʼi ushlanmaydi?", "c": "yoshidan qat'iy nazar farzandining kontraktiga oʼtkazsa", "w": ["chet el fuqarosi oʼzining kontraktiga oʼtkazsa", "26 yoshga toʼlmagan farzandining kontraktiga oʼtkazsa", "30 yoshga toʼlmagan erining (xotinining) kontraktiga oʼtkazsa"]},
  {"q": "Yuridik shaxs tashkil etmagan holda tadbirkorlik faoliyatini amalga oshiradigan jismoniy shaxs nima deb ataladi?", "c": "Yakka tartibdagi tadbirkor", "w": ["Ish yurituvchi", "Kichik firma rahbari", "Oilaviy tadbirkor"]},
  {"q": "2022-yil 1-maydan norezident jismoniy shaxsning mehnat shartnomalari va fuqarolik-huquqiy xususiyatdagi shartnomalar boʼyicha olingan daromadlariga necha foizlik stavkada soliq solinishi belgilandi?", "c": "12 foiz", "w": ["20 foiz", "10 foiz", "6 foiz"]},
  {"q": "Toʼlov manbaida hisoblab chiqarilgan jismoniy shaxslardan olinadigan daromad soligʼi soliq agenti tomonidan qachon toʼlanadi?", "c": "soliq toʼlovchiga daromadlarni toʼlash bilan bir vaqtda, lekin soliq hisobotini taqdim etish muddatlaridan kechiktirmay", "w": ["soliq toʼlovchiga daromadlarni toʼlash bilan bir vaqtda, lekin soliq hisobotini taqdim etish muddati o’tgandan keyin 10 kundan kechiktirmay", "soliq toʼlovchiga daromadlarni toʼlash bilan bir vaqtda, lekin soliq hisobotini taqdim etish muddati o’tgandan keyin 20 kundan kechiktirmay", "soliq toʼlovchiga daromadlar hisoblangan oydan keyingi oyning 10-kunigacha"]},
  {"q": "Xodimlar tomonidan ish beruvchidan soliq davri mobaynida qiymati qancha bo‘lgan natura shaklida olingan sovg‘alari soliqqa tortilmaydi?", "c": "mehnatga haq to‘lashning eng kam miqdorining 2,11 baravarigacha bo‘lgan qiymatdagi", "w": ["mehnatga haq to‘lashning eng kam miqdorining 4,22 baravarigacha bo‘lgan qiymatdagi", "mehnatga haq to‘lashning eng kam miqdorining 1,41 baravarigacha bo‘lgan qiymatdagi", "mehnatga haq to‘lashning eng kam miqdorining 2,82 baravarigacha bo‘lgan qiymatdagi"]},
  {"q": "Xodimlar tomonidan ish beruvchidan soliq davri mobaynida qiymati qancha bo‘lgan moddiy yordam soliqqa tortilmaydi?", "c": "mehnatga haq to‘lashning eng kam miqdorining 4,22 baravarigacha bo‘lgan qiymatdagi", "w": ["mehnatga haq to‘lashning eng kam miqdorining 2,11 baravarigacha bo‘lgan qiymatdagi", "mehnatga haq to‘lashning eng kam miqdorining 1,41 baravarigacha bo‘lgan qiymatdagi", "mehnatga haq to‘lashning eng kam miqdorining 7,5 baravarigacha bo‘lgan qiymatdagi"]},
  {"q": "Jismoniy shaxslar tomonidan jami yillik daromad toʼgʼrisidagi deklaratsiya qachongacha taqdim etiladi?", "c": "hisobot yilidan keyingi yilning 1-aprelidan kechiktirmay", "w": ["hisobot yilidan keyingi yilning 1-fevralidan kechiktirmay", "hisobot yilidan keyingi yilning 1-martidan kechiktirmay", "hisobot yilidan keyingi yilning 15-yanvaridan kechiktirmay"]},
  {"q": "Oʼzbekiston Respublikasining rezidenti boʼlgan jismoniy shaxslar deklaratsiya asosida hisoblab chiqarilgan soliqni qaysi sanasidan kechiktirmay toʼlashlari kerak?", "c": "1-iyunidan", "w": ["1-mayidan", "1-iyulidan", "1-aprelidan"]},
  {"q": "Mol-mulkni ijaraga berishdan daromad oladigan jismoniy shaxslar dastlabki tarzdagi deklaratsiyani qaysi muddatda taqdim etadi?", "c": "ijaradan daromadlar paydo boʼlgan kundan eʼtiboran birinchi oy tugaganidan keyin 5 kun muddatda", "w": ["ijaradan daromadlar paydo boʼlgan kundan eʼtiboran birinchi oy tugaganidan keyin 10 kun muddatda", "ijara shartnomasi roʼyxatdan oʼtkazilgan kundan eʼtiboran 5 kun muddatda", "ijaradan daromadlar paydo boʼlgan kundan eʼtiboran birinchi oy tugashidan oldin 30 kun muddatda"]},
  {"q": "Mol-mulkni ijaraga beruvchi jismoniy shaxslar uchun ijara toʼlovining eng kam stavkalari qaysi meʼyoriy hujjat bilan belgilanadi?", "c": "Oʼzbekiston Respublikasining Davlat budjeti toʼgʼrisidagi Qonuni bilan", "w": ["Oʼzbekiston Respublikasining Soliq kodeksi bilan", "Oʼzbekiston Respublikasi Prezidentining qarori bilan", "Oʼzbekiston Respublikasi Vazirlar Mahkamasining qarori bilan"]},
  {"q": "Mol-mulkni ijaraga berishdan daromad oladigan jismoniy shaxslar soliqni taqdim etilgan dastlabki deklaratsiya asosida qachon toʼlaydi?", "c": "daromad olingan oydan keyingi oyning 15-kunigacha har oyda", "w": ["daromad olingan oydan keyingi oyning 5-kunigacha har oyda", "daromad olingan oydan keyingi oyning 25-kunigacha har oyda", "daromad olingan oydan keyingi oyning 10-kunigacha har oyda"]},
  {"q": "Faoliyat koʼrsatayotgan tadbirkorlik subʼektlari daromad soligʼini toʼlash tartibini tanlash toʼgʼrisidagi bildirish xatini belgilangan muddatda taqdim etmasa qanday tartibda soliq toʼlaydi?", "c": "daromad soligʼini qatʼiy belgilangan miqdorlarda toʼlaydi", "w": ["daromad soligʼini deklaratsiya asosida toʼlaydi", "oʼzi xoxlagan tartibda daromad soligʼini toʼlaydi", "daromad soligʼi oʼrniga aylanmadan olinadigan soliq toʼlaydi"]},
  {"q": "Soliq toʻlovchilarning alohida toifalari tomonidan deklaratsiya asosida toʼlanadigan daromad soligʼi stavkasi qaysi meʼyoriy hujjat bilan belgilangan?", "c": "Oʼzbekiston Respublikasining Soliq kodeksi bilan", "w": ["Oʼzbekiston Respublikasining Davlat budjeti toʼgʼrisidagi Qonuni bilan", "Oʼzbekiston Respublikasi Prezidentining qarori bilan", "Oʼzbekiston Respublikasi Vazirlar Mahkamasining qarori bilan"]},
  {"q": "Soliq toʻlovchilarning alohida toifalari deklaratsiya asosida daromad soligʼini necha foizlik stavkada toʼlaydi?", "c": "12 foiz", "w": ["5 foiz", "10 foiz", "6 foiz"]},
  {"q": "Soliq toʻlovchilarning alohida toifalari soliq toʼlash tartibini tanlash boʼyicha bildirishnomani taqdim etmasa qanday soliq toʼlaydi?", "c": "aylanmadan olinadigan soliq toʼlaydi", "w": ["foyda soligʼi va qoʼshilgan qiymat soligʼini toʼlaydi", "jismoniy shaxslardan olinadigan daromad soligʼini deklaratsiya asosida toʼlaydi", "jismoniy shaxslardan olinadigan daromad soligʼini qatʼiy belgilangan miqdorlarda toʼlaydi"]},
  {"q": "Soliq qonunchiligiga asosan shaharlarda joylashgan jismoniy shaxslarning 200 kv.m dan oshiq va 500 kv.m gacha boʻlgan turar joylari va kvartiralari uchun mol-mulkiga solinadigan soliq stavkasi 2026-yilda qancha qilib belgilangan?", "c": "0,48 %", "w": ["0,45 %", "0,34 %", "0,6 %"]},
  {"q": "Soliq qonunchiligiga asosan shaharlarda joylashgan jismoniy shaxslarning 500 kv.m dan ortiq boʻlgan turar joylari va kvartiralari uchun mol-mulkiga solinadigan soliq stavkasi 2026-yilda qancha qilib belgilangan?", "c": "0,64 %", "w": ["0,48 %", "0,45 %", "0,6 %"]},
  {"q": "Jismoniy shaxslarning mol-mulkini baholash boʻyicha organlar belgilangan kadastr qiymati boʻlmasa shartli qiymati qancha miqdorda olinadi?", "c": "Toshkent shahri va viloyat markazlarida 210 000,0 ming.soʻm, boshqa shaharlar va qishloq joylarda 84 000,0 ming.soʻm", "w": ["Toshkent shahri va viloyat markazlarida 210 000,0 ming.soʻm, boshqa shaharlar va qishloq joylarda 90 000,0 ming.soʻm", "Toshkent shahri va viloyat markazlarida 210 090,0 ming.soʻm, boshqa shaharlar va qishloq joylarda 90 010,0 ming.soʻm", "Toshkent shahri va viloyat markazlarida 210 000,0 ming.soʻm, boshqa shaharlar va qishloq joylarda 89 000,0 ming.soʻm"]},
  {"q": "Jismoniy shaxs yoki oilaviy korxona turar joydan unda istiqomat qilish bilan bir vaqtda tovarlar ishlab chiqarish (ishlar bajarish, xizmat koʻrsatish) uchun foydalangan taqdirda mol-mulk soligʻi stavkasi qanday hisoblanadi?", "c": "jismoniy shaxslar uchun belgilangan stavka boʻyicha", "w": ["yuridik shaxslar uchun belgilangan stavka boʻyicha", "jismoniy shaxslar uchun belgilangan stavkaning 2 baravari boʻyicha", "yuridik shaxslar uchun belgilangan stavkaning 2 baravari boʻyicha"]},
  {"q": "Koʻchmas mulkka boʻlgan huquqni davlat roʻyxatidan oʻtkazuvchi organlarda belgilangan tartibda roʻyxatga olinmagan yangi qurilgan turar joylar boʻyicha jismoniy shaxslarning mol-mulkiga solinadigan soliq mol-mulk shartli qiymatining necha barobari miqdoridan kelib chiqib soliq hisoblanadi?", "c": "2 barobari", "w": ["3 barobari", "1 barobari", "2,5 barobari"]},
  {"q": "Yangi imoratlar, binolar va inshootlar boʻyicha jismoniy shaxslarning mol-mulkiga solinadigan soliq qachondan boshlab toʻlanadi?", "c": "mulk huquqi yuzaga kelgan oydan e’tiboran toʻlanadi", "w": ["barpo etilgan yildan keyingi uch yildan soʻng toʻlanadi", "barpo etilgan yildan keyingi yil boshidan e’tiboran toʻlanadi", "barpo etilgan yildan keyingi ikki yildan soʻng toʻlanadi"]},
  {"q": "Jismoniy shaxslar mol-mulkiga solinadigan soliqni hisoblab chiqarishda kadastr hujjatlarida belgilangan kadastr qiyimatiga nisbatan belgilanadigan eng kam me’yor qancha miqdorni tashkil qiladi?", "c": "42 000,0 ming soʻm", "w": ["3 000,0 ming soʻm", "420 000,0 ming soʻm", "4 200,0 ming soʻm"]},
  {"q": "Soliq kodeksining 421-moddasida belgilangan imtiyozlar jismoniy shaxslar tomonidan tadbirkorlik faoliyati uchun foydalaniladigan yoxud yuridik shaxsga yoki yakka tartibdagi tadbirkorga ijaraga berilgan soliq solish obyektlariga nisbatan qoʻllaniladimi?", "c": "yakka tartibdagi tadbirkorlarga imtiyoz koʻzda tutilmagan", "w": ["qisman qoʻllaniladi", "60 metr kv.metrgacha imtiyoz qoʻllaniladi", "50 foiziga imtiyoz qoʻllaniladi"]},
  {"q": "Meros boʻyicha oʻtgan mol-mulk uchun jismoniy shaxslarning mol-mulkiga solinadigan soliq merosxoʻrlar tomonidan qachondan boshlab toʻlanadi?", "c": "Mulk huquqi vujudga kelgan oydan e’tiboran toʻlanadi", "w": ["Mulk huquqi vujudga kelgan yilning keyingi yilidan boshlab", "Mulk huquqi vujudga kelgan yildan e’tiboran toʻlanadi", "Mulk huquqi vujudga kelgan kundan e’tiboran toʻlanadi"]},
  {"q": "Soliq toʻlovchi mol-mulk soligʻidan imtiyoz olish huquqiga ega boʻlgani holda Toshkent shahrida hamda Toshkent viloyatida turar joy obyekti boʻlganda soliq imtiyozi qaysi biriga tadbiq etiladi?", "c": "Soliq toʻlovchining tanlashi boʻyicha faqat bitta ob'yektiga", "w": ["Fargʻona viloyati joylashgan ob'yektiga", "Toshkent shahrida hamda Fargʻona viloyatida joylashgan turar joy ob'yektlariga", "Toshkent shahrida joylashgan ob'yektiga"]},
  {"q": "Yer uchastkalariga boʻlgan mulk huquqi, egalik qilish, foydalanish yoki ijara huquqi yil mobaynida soliq toʻlovchiga oʻtgan boʻlsa, oʻsha yer uchastkalari qachondan soliq bazasi sifatida qaraladi?", "c": "Yer uchastkalariga tegishli huquq vujudga kelganidan keyingi oydan e’tiboran hisoblab chiqariladi", "w": ["Yer uchastkalariga tegishli huquq vujudga kelgan oydan e’tiboran hisoblab chiqariladi", "Yer uchastkalariga tegishli huquq vujudga kelganidan keyingi ikki oydan e’tiboran hisoblab chiqariladi", "Yer uchastkalariga tegishli huquq vujudga kelganidan keyingi 6 oydan e’tiboran hisoblab chiqariladi"]},
  {"q": "Yer uchastkasining maydoni kamaytirilgan taqdirda, soliq bazasi yer uchastkasi maydoni qaysi oydan e’tiboran kamaytiriladi?", "c": "Yer uchastkasining maydoni kamaytirilgan taqdirda, soliq bazasi yer uchastkasi maydoni kamaytirilgan oydan e’tiboran kamaytiriladi", "w": ["Yer uchastkasining maydoni kamaytirilgan taqdirda, soliq bazasi yer uchastkasi maydoni kamaytirilgan oyning keyingi oydan e’tiboran kamaytiriladi", "Yer uchastkasining maydoni kamaytirilgan taqdirda, soliq bazasi yer uchastkasi maydoni kamaytirilgan oyning keyingi 6 oydan e’tiboran kamaytiriladi", "Yer uchastkasining maydoni kamaytirilgan taqdirda, soliq bazasi yer uchastkasi maydoni kamaytirilgan oyning keyingi 12 oydan e’tiboran kamaytiriladi"]},
  {"q": "Toshkent shahrida joylashgan jismoniy shaxslar uchun yer soligʻini hisoblashda nechta hudud mavjud?", "c": "1,2,3,4,5-hududlar", "w": ["0,1,2,3,4-hududlar", "1,4,5-hududlar", "1,2,3-hududlar va baholanmagan yerlar uchun berilgan zona"]},
  {"q": "Jismoniy shaxsga yer ajratilgan holda u ushbu yerdan foydalanmasa yer soligʻi toʻlaydimi?", "c": "Belgilangan tartibda berilgan yer uchastkalari uchun yer soligʻi yer uchastkasidan foydalanish faktidan qat’iy nazar, jismoniy shaxslar tomonidan toʻlanadi", "w": ["Hisoblangan soliqning yarmini toʻlaydi", "Belgilangan tartibda berilgan yer uchastkalari uchun mulk soligʻi mulk uchastkasidan foydalanish faktidan qat’iy nazar, jismoniy shaxslar tomonidan toʻlanadi", "Belgilangan tartibda berilgan yer uchastkalari uchun yer soligʻi yer uchastkasidan foydalanish faktidan qat’iy nazar, yuridik shaxslar tomonidan toʻlanadi"]},
  {"q": "Qanday fuqarolarga yer soligʻidan imtiyoz beriladi?", "c": "I va II guruh nogironlari, yolgʻiz pensionerlar", "w": ["Pensionerlarga, Davlat organlari xodimlariga", "Oilada nogironi bor fuqarolarga", "Shaxsiy pensiya tayinlangan shaxslarga"]},
  {"q": "Jismoniy shaxslarga tegishli boʻlgan noturar joy obyektlari uchun yer soligʻidan imtiyoz mavjudmi?", "c": "Imtiyoz nazarda tutilmagan", "w": ["Tuman hokimi qarori chiqqandan soʻng ikki yilga ozod etiladi", "Madaniyat, ta’lim va sogʻliqni saqlash obyektlari egallagan yerlar uchun", "Sogʻlomlashtirish ahamiyatiga molik yerlar uchun"]},
  {"q": "Yer uchastkasi maydoni kamaytirilgan taqdirda, yer soligʻini toʻlash qanday tartibda amalga oshiriladi?", "c": "Yer uchastkasi kamaytirilgan oydan e’tiboran toʻxtatiladi", "w": ["Yer uchastkasi kamaytirilgan oydan keyingi oydan e’tiboran toʻxtatiladi", "Yer uchastkasi kamaytirilgan yildan e’tiboran toʻxtatiladi", "Keyingi chorakdan e’tiboran toʻxtatiladi"]},
  {"q": "Jismoniy shaxslarning yer soligʻini soliq davri uchun toʻlash muddati qachon?", "c": "15-aprel va 15-oktabrga qadar teng ulushlarda amalga oshiriladi", "w": ["10-aprel va 10-oktabrga qadar teng ulushlarda amalga oshiriladi", "hisobot yilining 15-iyun va 15-dekabriga qadar", "15-aprel va 15-oktabrga qadar ixtiyoriy ulushlarda amalga oshiriladi"]},
  {"q": "Soliq organlari har yili qaysi muddatda jismoniy shaxslar tomonidan to’lanadigan mol-mulk solig’i summasi va uni toʻlash muddatlari koʻrsatilgan toʻlov xabarnomasini jismoniy shaxslarga topshiradi?", "c": "1-martdan kechiktirmay", "w": ["1-fevraldan kechiktirmay", "1-maydan kechiktirmay", "1-iyundan kechiktirmay"]},
  {"q": "Soliq organlari har yili qaysi muddatda jismoniy shaxslar tomonidan to’lanadigan yer solig’i summasi va uni toʻlash muddatlari koʻrsatilgan toʻlov xabarnomasini jismoniy shaxslarga topshiradi?", "c": "1-martdan kechiktirmay", "w": ["1-fevraldan kechiktirmay", "1-maydan kechiktirmay", "1-iyundan kechiktirmay"]},
  {"q": "Jismoniy shaxslar uchun Yer qa’ridan foydalanganlik uchun soliqni hisobot davri qanday?", "c": "kalendar yil", "w": ["kalendar oy", "kalendar uch oy", "90 kun"]},
  {"q": "Xizmatlar koʼrsatishda mustaqil ravishda shaxsiy mehnati bilan ishtirok etadigan, oʼz faoliyatidan daromad oladigan, YaTT sifatida roʼyxatga olinmaydigan va yollanma xodimlar mehnatidan foydalanmaydigan jismoniy shaxslar nima deb ataladi?", "c": "Oʼzini oʼzi band qilgan fuqarolar", "w": ["Fermer xoʼjaligi rahbari", "Аvtomobil taʼmirlovchilar", "Muassislar"]},
  {"q": "Oʼzini oʼzi band qilgan shaxslar qanday tartibda roʼyxatdan oʼtishlari mumkin?", "c": "“Soliq” mobil ilovasi", "w": ["Soliq inspektsiyasiga borish", "Qoʼngʼiroq qilish yoki xat yuborish", "Yagona darcha orqali"]},
  {"q": "Oʼzini oʼzi band qilgan shaxs sifatida roʼyxatdan oʼtishning afzalliklari nimada?", "c": "Hamma javob toʼgʼri", "w": ["“Soliq” ilovasida mahsulot va xizmatlarni bepul reklama qilish", "“Soliq” ilovasi orqali buyurtmalarni qabul qilish", "Ish staji va pensiyaga ega boʼlish"]},
  {"q": "Qanday hollarda hisobvaraq-faktura taqdim etilishi shart.", "c": "Tovarlarni (ishlarni, xizmatlarni) oluvchi shaxsga", "w": ["Tovarlar (ishlar, xizmatlar) aholiga naqd pulda realizatsiya qilingan hollarda", "Tovarlarning eksport-import tarzida etkazib berilishiga", "Yo'lovchilar tashishni yo'l chiptalari bilan rasmiylashtirish jarayoniga"]},
  {"q": "Qo'shilgan qiymat solig'idan ozod qilingan tovarlarni (xizmatlarni) realizasiya qilishda, shuningdek qo'shilgan qiymat solig'ini to'lovchilar bo'lmagan mahsulot yetkazib beruvchilar tomonidan tovarlarni (xizmatlarni) realizasiya qilishda qo'shilgan qiymat solig'ini hisobvaraq-fakturada aks ettirganlik uchun qanday jarima qo'llaniladi?", "c": "mahsulot etkazib beruvchilarga hisobvaraq-fakturada ko'rsatilgan qo'shilgan qiymat solig'ini summasining yigirma foizi miqdorida jarima solishga sabab bo'ladi", "w": ["mahsulot etkazib beruvchilarga hisobvaraq-fakturada ko'rsatilgan qo'shilgan qiymat solig'ini summasining o'n besh foizi miqdorida jarima solishga sabab bo'ladi", "mahsulot etkazib beruvchilarga hisobvaraq-fakturada ko'rsatilgan qo'shilgan qiymat solig'ini summasining o'n foizi miqdorida jarima solishga sabab bo'ladi", "mahsulot etkazib beruvchilarga hisobvaraq-fakturada ko'rsatilgan qo'shilgan qiymat solig'ini summasining besh foizi miqdorida jarima solishga sabab bo'ladi"]},
  {"q": "Xususiy amaliyot bilan shug'ullanuvchi notariuslar notarial xizmatlar ko'rsatish bo'yicha ….", "c": "qo'shilgan qiymat solig'ini to'lashdan ozod etiladi", "w": ["qo'shilgan qiymat solig'ini 12 foiz miqdorida to'laydi", "qo'shilgan qiymat solig'ini 15 foiz miqdorida to'laydi", "qo'shilgan qiymat solig'ini nol darajali stavka bo'yicha to'laydi"]},
  {"q": "Budjetga to'lanishi lozim bo'lgan qo'shilgan qiymat solig'i summasi qanday aniqlanadi", "c": "Soliq solinadigan oborot bo'yicha hisoblab chiqarilgan soliq summasi bilan hisobga olinadigan soliq summasi o'rtasidagi farq sifatida", "w": ["Soliq solinadigan oborot bo'yicha hisoblab chiqarilgan soliq summasi bilan hisobga olinmagan soliq summasi o'rtasidagi farq sifatida", "Soliq solinadigan xarajat bo'yicha hisoblab chiqarilgan soliq summasi bilan hisobga olinadigan soliq summasi o'rtasidagi farq sifatida", "Realizatsiya qilingan tovarlar, ishlar, xizmatlarning tannarxi asosida"]},
  {"q": "Quyidagilarning qaysilari qo'shilgan qiymat solig'i bo'yicha tovarlarni (ishlarni, xizmatlarni) realizatsiya qilish oboroti deb e'tirof etiladi.", "c": "Mol-mulkni moliyaviy (lizinga) ijaraga berish", "w": ["Qaytariladigan tarani jo'natish", "Soliq to'lovchining xarajatlari sifatida qaraladigan, uning o'z ehtiyojlari uchun tovarlarni berish", "Soliq to'lovchining o'z ehtiyojlari uchun o'z kuchi bilan qurilish-montaj ishlarini bajarishi"]},
  {"q": "Soliq solinadigan importga ta'rif bering?", "c": "O'zbekiston Respublikasining bojxona hududiga olib kirilayotgan tovarlar", "w": ["Vazirlar Mahkamasi tomonidan belgilangan tartibda insonparvarlik yordami tariqasida olib kirilayotgan tovarlar", "Jismoniy shaxslar tomonidan tasdiqlangan normalar doirasida olib kirilayotgan tovarlar", "Investor bilan davlat mulkini boshqarish organi o'rtasidagi shartnomaga muvofiq investitsiya majburiyatlari sifatida olib kiriladigan mol-mulk"]},
  {"q": "Qo'shilgan qiymat solig'i bo'yicha soliq solinadigan oborot to'g'ri keltirilgan javobni aniqlang?", "c": "Soliq to'lovchining tovarlarni (ishlarni, xizmatlarni) realizatsiya qilish oboroti", "w": ["Maktabgacha ta'lim muassasalarida bolalarni tarbiyalashga doir xizmatlar", "Ichki ishlar organlari huzuridagi qo'riqlov bo'linmalari xizmatlari", "Davolash-ishlab chiqarish ustaxonalarining realizatsiya qilinadigan mahsulotlari"]},
  {"q": "Aksiz solig'ining to'lovchilari bo'lib kimlar hisoblanadi.", "c": "Aksiz solig'iga tortiladigan tovarlarni ishlab chiqaruvchi yuridik shaxslar", "w": ["Aksiz solig'iga tortiladigan tovarlarni eksport qiluvchi yuridik shaxslar", "Aksiz solig'iga tortiladigan tovarlarni ishlab chiqaruvchi jismoniy shaxslar", "O'zbekiston Respublikasi hududiga o'z ehtiyojlari uchun bojsiz olib kirish normalari doirasida tovarlar olib kiruvchi jismoniy shaxslar"]},
  {"q": "Aksiz to'lanadigan tovarlarning ayrim turlari bo'yicha aksiz to'lanadigan tovarlar ishlab chiqaruvchi bo'lmagan shaxs kim tomonidan aksiz solig'ini to'lovchi etib belgilanishi mumkin.", "c": "O'zbekiston Respublikasi Prezidenti qarori bilan", "w": ["O'zbekiston Respublikasi Vazirlar Mahkamasi qarori bilan", "Soliq qo'mitasi qarori bilan", "O'zbekiston Respublikasi Iqtisodiyot va moliya vazirligi qarori bilan"]},
  {"q": "Qanday operatsiyalar aksiz solig'i solinadigan ob'ekt hisoblanadi.", "c": "Aksiz to'lanadigan tovarlarni realizatsiya qilish", "w": ["Maxsus organ tomonidan olinadigan tezkor-qidiruv tadbirlari tizimi texnik vositalarini import qilish", "Aksiz to'lanadigan tovarlarni ularning ishlab chiqaruvchilari tomonidan eksportga realizatsiya qilish", "Vazirlar Mahkamasi tomonidan belgilanadigan tartibda insonparvarlik yordami"]},
  {"q": "Aksiz to'lanadigan tovarlar uchun aksiz markalarining joriy etilgan yilini aniqlang.", "c": "1996 yil 1 oktyabr", "w": ["2000 yil 1 yanvar", "2005 yil 1 yanvar", "2010 yil 1 yanvar"]},
  {"q": "Aksiz markalarining nominal qiymati aksiz solig'i to'lovi hisobiga kiritiladimi?", "c": "Kiritilmaydi", "w": ["Kiritiladi", "Faqat tamaki mahsulotlari uchun kiritiladi", "Faqat alkogolli mahsulotlar uchun kiritiladi"]},
  {"q": "Aksiz solig'i quyidagilarning qaysilariga solinmaydi.", "c": "Aksiz to'lanadigan tovarlarning eksportiga", "w": ["Berilgan xom ashyodan tayyorlangan aksiz to'lanadigan tovarga", "Aksiz to'lanadigan tovarlarni bepul topshirish", "Aksiz to'lanadigan tovarlarning importiga"]},
  {"q": "Quyidagi yuridik shaxslardan qaysi biri aksiz solig'ini to'laydi.", "c": "Alkagolli mahsulotlar ishlab chiqaruvchi yuridik shaxslar", "w": ["Ulgurji va chakana savdo korxonalari", "Mebel ishlab chiqaruvchi kichik korxonalar", "O'zbekiston Respublikasi norezidentlari"]},
  {"q": "2021 yil 1 yanvardan boshlab, aksiz solig'i to'lanadigan tovarlar ro'yxati qaysi me'yoriy-huquqiy hujjatda belgilangan.", "c": "O’zbekiston Respublikasi soliq kodeksi asosida belgilangan", "w": ["O’zbekiston Respublikasining 2019 yil 30 dekabrdagi O’RQ-599 sonli Qonuni asosida belgilangan", "O’zbekiston Respublikasi Prezidentining 2019 yil 30 dekabrdagi PQ-4555 -sonli Qarori asosida belgilangan", "O’zbekiston Respublikasi Prezidentining 2020 yil 6 yanvardagi PQ-5557 sonli Qarori asosida belgilangan"]},
  {"q": "Aksiz solig'ining stavkalari foizlarda (advalor) belgilangan import qilinayotgan aksiz to'lanadigan tovarlar bo'yicha soliq solinadigan baza nima asosida belgilanadi.", "c": "Tovarning bojxona qiymati asosida", "w": ["Bojxona boji asosida", "Tannarx asosida", "Shartnomada ko'rsatilgan dastlabki qiymat asosida"]},
  {"q": "Aksiz solig'ining stavkalari mutlaq summada (qat'iy) belgilangan aksiz to'lanadigan tovarlar bo'yicha soliq solinadigan baza qanday aniqlanadi?", "c": "Aksiz to'lanadigan tovarlarning naturada ifodalangan hajmi asosida", "w": ["Aksiz to'lanadigan tovarlarning qiymati asosida", "Realizatsiya qilingan aksiz to'lanadigan tovarlarning tannarxi asosida", "Realizatsiya qilingan aksiz to'lanadigan tovarlarning ulgurji narxi asosida"]},
  {"q": "Ijtimoiy soliq quyidagi ko'rsatilgan qaysi to'lovga hisoblanmaydi.", "c": "Mehnatda mayib bo'lganlik yoki sog'liqqa boshqacha shikast etganlik bilan bog'liq zararning o'rnini qoplash tarzidagi summalarga", "w": ["Predmeti ishlarni bajarish va xizmat ko'rsatish bo'lgan fuqarolik-huquqiy tusda tuzilgan shartnomalarga muvofiq jismoniy shaxslarga to'lanadigan to'lovlarga", "Ilmiy unvon va faxriy unvon uchun qo'shimcha to'lovlarga", "Tabiiy-iqlim sharoitlari noqulay bo'lgan joylardagi ishlar bilan bog'liq qo'shimcha to'lovlarga"]},
  {"q": "Ijtimoiy soliqni to'lovchilari bo'lib kimlar hisoblanadi.", "c": "O'zbekiston Respublikasining yuridik shaxslari, O'zbekiston Respublikasining norezidentlari bo'lgan yuridik shaxslari hamda jismoniy shaxslarning ayrim toifalari", "w": ["O'zbekiston Respublikasining jismoniy shaxslari, O'zbekiston Respublikasining norezidentlari bo'lgan yuridik shaxslari hamda jismoniy shaxslarning ayrim toifalari", "O'zbekiston Respublikasining yuridik shaxslari, O'zbekiston Respublikasining norezidentlari bo'lgan jismoniy shaxslari hamda jismoniy shaxslarning ayrim toifalari", "Faqat yakka tartibdagi tadbirkorlar"]},
  {"q": "Soliq hisobotini taqdim etish tartibi soliq kodeksining qaysi moddasida keltirilgan?", "c": "Amaldagi soliq kodeksining 82-moddasida", "w": ["Amaldagi soliq kodeksining 51-moddasida", "Amaldagi soliq kodeksining 52-moddasida", "Amaldagi soliq kodeksining 53-moddasida"]},
  {"q": "Soliqqa oid huquqbuzarlik tushunchasi soliq kodeksining qaysi moddasida keltirilgan?", "c": "Amaldagi soliq kodeksining 210-moddasida keltirilgan", "w": ["Amaldagi soliq kodeksining 134-moddasida keltirilgan", "Amaldagi soliq kodeksining 135-moddasida keltirilgan", "Amaldagi soliq kodeksining 136-moddasida keltirilgan"]},
  {"q": "Moliyaviy sanktsiyalar soliqqa oid huquqbuzarlik uchun qanday tarzida qo’llaniladi?", "c": "Moliyaviy sanktsiyalar soliqqa oid huquqbuzarlik uchun javobgarlik chorasi bo’lib, pul undirish (jarimalar va penya) tarzida qo’llaniladi", "w": ["Moliyaviy sanktsiyalar soliqqa oid huquqbuzarlik uchun javobgarlik chorasi bo’lib, qamoq tarzida qo’llaniladi", "Moliyaviy sanktsiyalar soliqqa oid huquqbuzarlik uchun javobgarlik chorasi bo’lib faqat intizomiy jazo tarzida qo’llaniladi", "Moliyaviy sanktsiyalar soliqqa oid huquqbuzarlik uchun javobgarlik chorasi bo’lib, rahbarlarni ishdan olish tarzida qo’llaniladi"]},
  {"q": "Soliq organida hisobga qo'yish tartibini buzish soliq kodeksining qaysi moddasida keltirilgan?", "c": "Amaldagi soliq kodeksining 219-moddasida keltirilgan", "w": ["Amaldagi soliq kodeksining 146-moddasida keltirilgan", "Amaldagi soliq kodeksining 147-moddasida keltirilgan", "Amaldagi soliq kodeksining 148-moddasida keltirilgan"]},
  {"q": "Soliq hisobotini taqdim etish tartibini buzish soliq kodeksining qaysi moddasida keltirilgan?", "c": "Amaldagi soliq kodeksining 220-moddasida keltirilgan", "w": ["Amaldagi soliq kodeksining 149-moddasida keltirilgan", "Amaldagi soliq kodeksining 150-moddasida keltirilgan", "Amaldagi soliq kodeksining 151-moddasida keltirilgan"]},
  {"q": "Nazorat-kassa texnikasini va hisob-kitob terminallarini qo'llash qoidalarini buzish soliq kodeksining qaysi moddasida keltirilgan?", "c": "Amaldagi soliq kodeksining 221-moddasida keltirilgan", "w": ["Amaldagi soliq kodeksining 164-moddasida keltirilgan", "Amaldagi soliq kodeksining 165-moddasida keltirilgan", "Amaldagi soliq kodeksining 166-moddasida keltirilgan"]},
  {"q": "Soliq tizimining yagonaligi prinsipi soliq kodeksining …..moddasida ko‘rsatilgan.", "c": "11-modda", "w": ["58-modda", "59-modda", "60-modda"]},
  {"q": "Soliq solishning adolatliligi prinsipi soliq kodeksining ….moddasida keltirilgan.", "c": "10-modda", "w": ["61-modda", "62-modda", "63-modda"]},
  {"q": "Oilaviy korxona qaysi soliq to‘lovchisi bo‘lib hisoblanadi?", "c": "Aylanmadan olinadigan soliq", "w": ["Daromad solig'i", "Yagona yer solig‘i", "F-oyda solig‘i"]},
  {"q": "Qaysi qatorda soliq to‘lash shakllari to‘g‘ri keltirilgan?", "c": "Naqd pul yoki naqd pulsiz", "w": ["Faqat naqd pulsiz", "Bo‘nak va to‘liq", "Naqd pulda"]},
  {"q": "Soliqlarning soliqqa tortish ob’ektiga ko‘ra guruhlanishi qaysi bandda to‘g‘ri ko‘rsatilgan?", "c": "Oborotdan, daromaddan, mol-mulk qiymatlaridan olinadigan soliqlar", "w": ["Umumdavlat va mahalliy soliqlar", "Egri va to‘g‘ri soliqlar", "Yuridik va jismoniy shaxslardan olingan soliqlar"]},
  {"q": "Soliqqa oid huquqbuzarlik uchun javobgarlikdan ozod qilish soliq kodeksining qaysi moddasida keltirilgan?", "c": "Amaldagi soliq kodeksining 213-moddasida keltirilgan", "w": ["Amaldagi soliq kodeksining 140-moddasida keltirilgan", "Amaldagi soliq kodeksining141-moddasida keltirilgan", "Amaldagi soliq kodeksining 142-moddasida keltirilgan"]},
  {"q": "Amaldagi soliq kodeksining qaysi moddasida hisobvaraq-fakturalarni rasmiylashtirish tartibini buzish holatlari keltirilgan?", "c": "Amaldagi soliq kodeksining 225-moddasida keltirilgan", "w": ["Amaldagi soliq kodeksining 155-moddasida keltirilgan", "Amaldagi soliq kodeksining 156-moddasida keltirilgan", "Amaldagi soliq kodeksining 157-moddasida keltirilgan"]},
  {"q": "Kimlar yuridik shaxslardan olinadigan foyda solig'ini to'lovchilari bo'lmaydi?", "c": "Aylanmadan soliq to'lovchi shaxslar.", "w": ["Fermer xo'jaliklari, ishlab chiqarish korxonalari", "Umumbelgilangan soliqlarni to'lovchi yuridik shaxslar, notijorat tashkilotlari", "Soliq solishning soddalashtirilgan tartibiga o'tgan yuridik shaxslar, umumbelgilangan soliqlarni to'lovchi yuridik shaxslar"]},
  {"q": "Foyda solig'i to'lovchilari uchun zarar deb nimaga aytiladi?", "c": "chegirilishi lozim bo'lgan xarajatlarning jami daromaddan oshib ketishi", "w": ["qo'shilishi lozim bo'lgan xarajatlarning jami daromaddan oshib ketishi", "qayta taqsimlanishi lozim bo'lgan xarajatlarning jami daromaddan oshib ketishi", "qayta qo'shilishi lozim bo'lgan xarajatlarning jami daromaddan oshib ketishi"]},
  {"q": "Foyda solig'ini hisoblashda korxonaning chegirib tashlanadigan xarajatlarni to'g'ri ko'rsating?", "c": "Moddiy xarajatlar; mehnatga haq to'lash xarajatlari; amortizatsiya xarajatlari; boshqa xarajatlar; kelgusida soliq solinadigan foydadan chegirib tashlanadigan hisobot davridagi xarajatlar", "w": ["Moddiy xarajatlar; mehnatga haq to'lash xarajatlari; aktsiyalarning qiymati; boshqa xarajatlar; kelgusida soliq solinadigan foydadan chegirib tashlanadigan hisobot davridagi xarajatlar.", "Moddiy xarajatlar, mehnatga haq to'lash xarajatlari, aktsiyalarning qiymati.", "Moddiy xarajatlar; mehnatga haq to'lash xarajatlari; aktsiyalarning qiymati; boshqa xarajatlar; kelgusida soliq solinadigan foydadan chegirib tashlanadigan hisobot davridagi xarajatlar; ustav fondiga berilgan mol-mulk."]},
  {"q": "Foyda solig'ini hisoblashda korxonaning chegirilmaydigan xarajatlarni to'g'ri ko'rsating?", "c": "Boshqa shaxslar uchun toʻlangan soliqlar", "w": ["Ish haqi xarajatlari", "Moddiy xarajatlar", "Reklama va bank xizmatlari uchun xarajatlar"]},
  {"q": "Qaysi asosiy vositalar amortizatsiya qilinmaydi?", "c": "Kutubxona fondi, muzey qimmatliklari", "w": ["Binolar, imoratlar", "Transport vositalari, qo’shimcha inshoatlar", "Traktorlar"]},
  {"q": "Unumli foydalanish muddatini aniqlab bo'lmaydigan nomoddiy aktivlar bo'yicha amortizatsiya normalari qanday muddatga belgilanadi?", "c": "Amortizatsiya normalari besh yilga, lekin soliq to'lovchining faoliyat muddatidan ortiq bo'lmagan muddatga mo'ljallab belgilanadi", "w": ["Amortizatsiya normalari o'n yilga, lekin soliq to'lovchining faoliyat muddatidan ortiq bo'lmagan muddatga mo'ljallab belgilanadi", "Amortizatsiya normalari bir yilga, lekin soliq to'lovchining faoliyat muddatidan ortiq bo'lmagan muddatga mo'ljallab belgilanadi", "Amortizatsiya normalari ikki yilga, lekin soliq to'lovchining faoliyat muddatidan ortiq"]},
  {"q": "Xalqaro tashishlar bilan bevosita bog’liq bo’lgan xizmatlarga qanday stavkada qo'shilgan qiymat solig'i solinadi.", "c": "0%", "w": ["15%", "10%", "5%"]},
  {"q": "Soliq solishdan ozod etiladigan moliyaviy xizmatlar to’g’ri ko’rsatilgan javobni belgilang ?", "c": "yuridik va jismoniy shaxslarning pul mablagʻlarini omonatlarga jalb etish", "w": ["metsenatlik koʻmagi tarzida beriladigan (koʻrsatiladigan) tovarlarni (xizmatlarni)", "sugʻurta qilish, birgalikda sugʻurta qilish va qayta sugʻurta qilish shartnomalari boʻyicha sugʻurta mukofotlari", "sugʻurta qilish shartnomasi zararsiz amal qilishi uchun sugʻurtalovchi toʻlaydigan mablagʻlar"]},
  {"q": "Soliq toʻlovchida soliq bazasiga tuzatish kiritish quyidagi qaysi hollarda amalga oshiradi?", "c": "tovarlar toʻliq yoki qisman qaytarilganda", "w": ["koʻrsatilmagan xizmatlardan voz kechilganda", "koʻrsatilgan xizmatlarning muddati oʻzgarganda", "tovarlarni (xizmatlarni) sotuvchi tomonidan chegirmalar berilmaganda"]},
  {"q": "Qo’shilgan qiymat solig’ining soliqning jami summasi oʻrnini tezlashtirilgan tarzda qoplash tartibi soliq hisobotini taqdim etishda soliq organlarini xabardor qilgan taqdirda, qaysi toifadagi soliq toʻlovchilarga nisbatan qoʻllaniladi?", "c": "Oʻzbekiston Respublikasining yirik soliq toʻlovchilar toifasiga belgilangan tartibda kiritilgan yuridik shaxslariga", "w": ["Oʻzbekiston Respublikasining yirik soliq toʻlovchilar toifasiga belgilangan tartibda kiritilgan yuridik shaxslariga", "mahsulot taqsimotiga oid bitim ishtirokchilariga, agar bunday bitimda nol darajali stavka qoʻllanilishi nazarda tutilmagan boʻlsa", "qishloq xoʻjaligi tovarlarini ishlab chiqaruvchilarga faqat paxta va gʻalla"]},
  {"q": "Elektron shaklda xizmatlar koʻrsatuvchi chet el yuridik shaxslarining qo’shilgan qiymat solig’ida soliq davri?", "c": "Bir chorak soliq davridir", "w": ["Bir oy soliq davridir", "Bir yil soliq davridir", "Kalendar yil soliq davridir"]},
  {"q": "Elektron shaklda xizmatlar koʻrsatishda chet el yuridik shaxslari tomonidan qo’shilgan qiymat solig’i soliq hisobotlarini taqdim etish muddati to’g’ri ko’rsatilgan javobni belgilang?", "c": "Soliq hisobotlari, hujjatlar (axborot) va boshqa maʼlumotlar oʻtgan chorakdan keyingi oyning yigirmanchi kunidan kechiktirmay taqdim etiladi", "w": ["Soliq hisobotlari, hujjatlar (axborot) va boshqa maʼlumotlar oʻtgan oydan keyingi oyning yigirmanchi kunidan kechiktirmay taqdim etiladi", "Soliq hisobotlari, hujjatlar (axborot) va boshqa maʼlumotlar oʻtgan chorakdan keyingi oyning o’ninchi kunidan kechiktirmay taqdim etiladi", "Soliq hisobotlari, hujjatlar (axborot) va boshqa maʼlumotlar oʻtgan oydan keyingi oyning o’ninchi kunidan kechiktirmay taqdim etiladi"]},
  {"q": "Quyidagilardan qaysi biri aksiz solig’ning soliq solish obyekti hisoblanmaydi?", "c": "ixtisoslashtirilgan gaz taʼminoti korxonalari orqali aholiga suyultirilgan gazni maishiy ehtiyojlar uchun realizatsiya qilish", "w": ["aksiz toʻlanadigan tovarlarni realizatsiya qilish, shu jumladan aksiz toʻlanadigan tovarlarni boshqa tovarlarga (xizmatlarga) ayirboshlash uchun berish", "aksiz toʻlanadigan tovarlarni yuridik shaxsning ustav fondiga (ustav kapitaliga) hissa sifatida yoxud oddiy shirkat shartnomasi (birgalikdagi faoliyat toʻgʻrisidagi shartnoma) boʻyicha sherikning (ishtirokchining) hissasi sifatida berish", "benzinni, dizel yoqilgʻisini va gazni yakuniy isteʼmolchilarga realizatsiya qilish yoki ulardan oʻz ehtiyojlari uchun foydalanish"]},
  {"q": "Keltirilganlarning qaysi biri aksiz toʻlanadigan tovarlar eksportini tasdiqlovchi hujjatlar tarkibiga kirmaydi?", "c": "Import qilinadigan aksiz toʻlanadigan tovarlarni yetkazib berishga doir kontrakt (kontraktning belgilangan tartibda tasdiqlangan koʻchirma nusxasi)", "w": ["Tovarlarni eksport rejimida chiqarishni amalga oshiruvchi bojxona organining belgisi qoʻyilgan bojxona yuk deklaratsiyasi", "Oʻzbekiston Respublikasining bojxona chegarasidagi oʻtkazish punktida joylashgan bojxona organining tovarlar tayinlangan mamlakatga joʻnatilganligini tasdiqlovchi belgisi qoʻyilgan, tovarga ilova qilinadigan hujjatlar", "Chet ellik sotib oluvchi (toʻlovchi) tomonidan eksport qilinayotgan tovarlar uchun haq toʻlanganligini tasdiqlovchi bank hujjatidan koʻchirma"]},
  {"q": "Quyidagilarning qaysi biri foyda soligʻining soliq toʻlovchilari deb eʼtirof etilmaydi?", "c": "Soliq davrida tovarlarni realizatsiya qilishdan olgan daromadlari ikki milliard soʻmdan ortiq boʻlgan yakka tartibdagi tadbirkorlar", "w": ["Oddiy shirkat shartnomasi (birgalikdagi faoliyat toʻgʻrisidagi shartnoma) doirasida amalga oshiriladigan faoliyat boʻyicha oddiy shirkatning ishonchli shaxsi", "Soliq toʻlovchilar konsolidatsiyalashgan guruhining masʼul ishtirokchilari boʻlgan yuridik shaxslar", "Oʻzbekiston Respublikasidagi manbalardan daromadlar oluvchi Oʻzbekiston Respublikasi norezidentlari boʻlgan yuridik shaxslar"]},
  {"q": "Foyda solig’ida talab qilish huquqini oluvchi soliq toʻlovchi uchun daromadi qanday aniqlanadi?", "c": "qarzdordan talab boʻyicha asosiy qarzdan olinishi lozim boʻlgan summa, shu jumladan talab qilish huquqidan oʻzganing foydasiga voz kechish sanasidagi asosiy qarzdan ortiq summa bilan talab qilish huquqini olish qiymati oʻrtasidagi ijobiy farq", "w": ["talab qilish huquqidan oʻzganing foydasiga voz kechish qaysi qiymat boʻyicha amalga oshirilgan boʻlsa, oʻsha qiymat bilan soliq toʻlovchining dastlabki hisobga olish hujjatlariga binoan talab qilish huquqidan oʻzganing foydasiga voz kechish sanasida qarzdordan olinishi lozim boʻlgan talabning qiymati oʻrtasidagi ijobiy farq", "talab qilish huquqidan oʻzganing foydasiga voz kechish qiymati bilan mazkur talabni sotib olish xarajatlarining summasi oʻrtasidagi ijobiy farq", "talab qilish huquqidan oʻzganing foydasiga voz kechish qiymati bilan mazkur talabni sotib olish daromadlarining summasi oʻrtasidagi ijobiy farq"]},
  {"q": "Qarzni talab qilish huquqini keyinchalik amalga oshiruvchi shaxs daromadi nima?", "c": "Sotish qiymati va xarajat farqi", "w": ["Faqat sotish qiymati", "Faqat xarajatlar yig‘indisi", "Daromad hisoblanmaydi"]},
  {"q": "Asoslangan xarajatlar deganda qanday chiqimlar tushuniladi?", "c": "iqtisodiy jihatdan oʻzini oqlagan", "w": ["soliq jihatdan oʻzini oqlagan", "bahosi natura shaklida ifodalangan", "bahosi moddiy aktiv shaklida ifodalangan"]},
  {"q": "Quyidagilarning qaysi biri hujjatlar bilan tasdiqlangan xarajatlar hisoblanadi?", "c": "Oʻzbekiston Respublikasining qonunchiligiga muvofiq rasmiylashtirilgan hujjatlar", "w": ["Tegishli daromadlar amalga oshirilgan chet davlat hududida qoʻllaniladigan tartibga muvofiq rasmiylashtirilgan hujjatlar", "Faqat soliq hisobotiga muvofiq rasmiylashtirilgan hujjatlar", "Og‘zaki kelishuv tartibga muvofiq rasmiylashtirilgan hujjatlar"]},
  {"q": "Foyda solg’ida amortizatsiya hisoblash qaysi usulda amalga oshiriladi?", "c": "To‘g‘ri chiziqli usulda", "w": ["Qoldiq qiymat usulida", "Ishlab chiqarish hajmi usulida", "Tezlashtirilgan usulda"]},
  {"q": "Amortizatsiya hisoblashda qanday norma qo‘llaniladi?", "c": "Eng yuqori normalari qoʻllanilgan holda", "w": ["Eng past normalari qoʻllanilgan holda", "O‘rtacha normalari qoʻllanilgan holda", "Qoldiq normalari qoʻllanilgan holda"]},
  {"q": "Investitsiyaviy chegirma qaysi xarajat turiga kiradi?", "c": "Amortizatsiya xarajatiga", "w": ["Operatsion daromadga", "Soliq majburiyatiga", "Reklama xarajatiga"]},
  {"q": "Quyidagi yuridik shaxslarning qaysi biri mol-mulk solig'ini to'lovchilar bo'lib hisoblanmaydi.", "c": "Notijorat tashkilotlar", "w": ["Tijorat banklari", "Qurilish tashkilotlari", "Sug'urta tashkilotlari"]},
  {"q": "Notijorat tashkilotlar tadbirkorlik faoliyatini amalga oshirgan taqdirda mol-mulk solig'ini to'lovchilari bo'lib hisoblanadimi?", "c": "Mol-mulk solig'ini to'lovchilar bo'lib hisoblanadi", "w": ["Mol-mulk solig'ini to'lamaydilar", "Mol-mulk solig'ini belgilangan stavkadan 50 foiz kam to'laydilar", "Mol-mulk solig'ini belgilangan stavkadan ikki barobar ko'p to'laydilar"]},
  {"q": "Yuridik shaxslardan olinadigan mol-mulk solig'ining soliqqa tortiladigan bazasini aniqlang?", "c": "Ko'chmas mulk bo'yicha — o'rtacha yillik qoldiq qiymati", "w": ["Asosiy vositalarning qiymati", "Mol-mulklarning boshlang'ich qiymati", "Mol-mulklarning amortizatsiya miqdori"]},
  {"q": "Yuridik shaxslarning mol-mulklaridan olinadigan soliq bo'yicha joriy to'lovlar budjetga qachon to'lanadi?", "c": "Har oyning 10 kunidan kechiktirmay", "w": ["Har oyda hisobot davridan keyingi oydan kechiktirmay", "Har chorakda hisobot choragidan keyingi birinchi oydan kechiktirmay", "Har chorakda hisobot choragidan keyingi ikkinchi oydan kechiktirmay"]},
  {"q": "Norezident yuridik shaxslar tomonidan mol-mulk solig'i qaysi muddatda to'lanadi.", "c": "Hisobot davridan keyingi yilning 15 fevralidan kechiktirmasdan", "w": ["Har oyda hisobot davridan keyingi oydan kechiktirmay", "Har chorakda hisobot choragidan keyingi birinchi oydan kechiktirmay", "Har chorakda hisobot choragidan keyingi ikkinchi oydan kechiktirmay"]},
  {"q": "Quyidagi yer uchastkalarining qaysi biri soliq solish ob’ekti sifatida hisoblanmaydi.", "c": "Notijorat tashkilotlari tomonidan notijorat faoliyati doirasida foydalaniladigan yerlar", "w": ["Tadbirkorlik faoliyatida foydalanilayotgan yerlar", "Ijara huquqi asosida yer uchastkalariga ega bo'lgan O'zbekiston Respublikasining norezidentlari yerlari", "Foydalanish huquqi asosida yer uchastkalariga ega bo'lgan yuridik shaxslar yerlari"]},
  {"q": "O'zbekiston Respublikasida zaxira yerlarga yer solig'i hisoblanadimi?", "c": "Soliq solish ob'ekti sifatida qaralmaydi", "w": ["Soliqqa tortiladi", "Soliq solishdan qisman ozod qilinadi", "Soliq solinmaydigan yer uchastkalari jumlasiga kiradi"]},
  {"q": "Yuridik shaxslar yer uchastkalaridan hujjatlarsiz yoxud yer uchastkasiga bo'lgan huquqni tasdiqlovchi hujjatlarda ko'rsatilganidan kattaroq hajmda foydalanilganda yer solig'i qanday miqdorda undiriladi?", "c": "To'rt baravari miqdorida jarima solishga sabab bo'ladi", "w": ["O'n baravari miqdorida jarima solishga sabab bo'ladi", "O'n besh baravari miqdorida jarima solishga sabab bo'ladi", "Yigirma baravari miqdorida jarima solishga sabab bo'ladi"]},
  {"q": "Qishloq xo'jaligiga mo'ljallangan yerlar uchun yer solig'ini to'lash muddati qaysi javobda to'g'ri ko'rsatilgan?", "c": "hisobot yilining 1-sentyabriga qadar – yillik soliq summasining 30 foizi; hisobot yilining 1-dekabriga qadar – soliqning qolgan summasi.", "w": ["hisobot yilining 1-oktyabriga qadar – yillik soliq summasining 30 foizi; hisobot yilining 1-dekabriga qadar – soliqning qolgan summasi.", "hisobot yilining 1-oktyabriga qadar – yillik soliq summasining 50 foizi; hisobot yilining 1-dekabriga qadar – soliqning qolgan summasi.", "hisobot yilining 1-sentyabriga qadar – yillik soliq summasining 40 foizi; hisobot yilining 1-dekabriga qadar – soliqning qolgan summasi."]},
  {"q": "Suv resurslarining yer osti manbalariga quyidagilarning qaysi biri kiradi?", "c": "Skvajinalar", "w": ["Kanallar va hovuzlar", "Daryolar, ko'llar", "Suv omborlari"]},
  {"q": "Suv resurslarining yer usti manbalariga quyidagilarning qaysi birlari kiradi?", "c": "Daryolar, ko'llar", "w": ["Vertikal va gorizontal drenaj tarmoqlari", "Artezian quduqlari", "Skvajinalar"]},
  {"q": "Toshkent shahrida yuridik shaxslarning mol-mulkiga solinadigan soliq bazasi 1 kv. metr uchun mutlaq miqdorda belgilangan eng kam qiymatdan past bo'lishi mumkin emas.", "c": "uch million besh yuz ming so'm", "w": ["ikki million uch yuz ming so'm", "to'rt million uch yuz ming so'm", "besh million uch yuz ming so'm"]},
  {"q": "Nukus shahrida yuridik shaxslarning mol-mulkiga solinadigan soliq bazasi 1 kv. metr uchun mutlaq miqdorda belgilangan eng kam qiymatdan past bo'lishi mumkin emas.", "c": "ikki million uch yuz ellik ming so'm", "w": ["uch million ikki yuz ellik ming so'm", "to'rt million ikki yuz ming so'm", "bir million ikki yuz ellik ming so'm"]},
  {"q": "Boshqa shaharlar va qishloq joylarda yuridik shaxslarning mol-mulkiga solinadigan soliq bazasi 1 kv. metr uchun mutlaq miqdorda belgilangan eng kam qiymatdan past bo'lishi mumkin emas.", "c": "bir million uch yuz to’qson ming so'm", "w": ["uch million ikki yuz to’qson ming so'm", "to'rt million ikki yuz to’qson ming so'm", "ikki million ikki yuz to’qson ming so'm"]},
  {"q": "Aylanmadan soliq to'lovchilar tomonidan mol-mulk solig'i bo'yicha bo'nak to'lovlarni budjetga o'tkazish muddatini ko'rsating?", "c": "yillik soliq summasining to'rtdan bir qismi miqdorida yilning har choragi uchinchi oyining 20-kunidan kechiktirmay", "w": ["yillik soliq summasining to'rtdan bir qismi miqdorida yilning har choragi uchinchi oyining 15-kunidan kechiktirmay", "yillik soliq summasining to'rtdan bir qismi miqdorida yilning har choragi uchinchi oyining 25-kunidan kechiktirmay", "yilning har choragida, yil choragi ikkinchi oyining 10-kuniga qadar"]},
  {"q": "Aylanmadan soliq to'lovchilar hisoblanmaydigan soliq to'lovchilar tomonidan mol-mulk solig'i bo'yicha bo'nak to'lovlarni budjetga o'tkazish muddatini ko'rsating?", "c": "yillik soliq summasining o'n ikkidan bir qismi miqdorida har oyning 10-kunidan kechiktirmay", "w": ["yillik soliq summasining o'ndan bir qismi miqdorida har oyning 10-kunidan kechiktirmay", "yillik soliq summasining o'n ikkidan bir qismi miqdorida har oyning 15-kunidan kechiktirmay", "yillik soliq summasining o'ndan bir qismi miqdorida har oyning 15-kunidan kechiktirmay"]},
  {"q": "Yuridik shaxslar yer solig'i necha turga bo'linadi?", "c": "noqishloq va qishloq xo'jalik korxonalari yer solig'i", "w": ["noqishloq xo'jalik korxonalari va sanoat korxonalari yer solig'i va yagona yer solig'i", "noqishloq xo'jalik korxonalari yer solig'i va fermer xo'jaliklari yagona yer solig'i", "dehqon xo'jalik korxonalari yer solig'i va fermer xo'jaliklari yagona yer solig'i"]},
  {"q": "Yuridik shaxslardan olinadigan yer solig'i bazasi qishloq xo'jaligiga mo'ljallangan yerlar bo'yicha qaysi javobda to'g'ri ko'rsatilgan?", "c": "soliq solinmaydigan yer uchastkalari chegirib tashlangan holda, yer uchastkalarining qonunchilikka muvofiq aniqlangan normativ qiymati", "w": ["mulk huquqi, egalik qilish huquqi, foydalanish huquqi yoki ijara huquqi asosida yuridik shaxslarda bo'lgan yer uchastkalari", "foydalanishdagi umumiy yer maydoni", "zaxiradagi yerning normativ qiymati"]},
  {"q": "Yuridik shaxslardan olinadigan yer solig'ining hisob-kitobi qishloq xo'jaligiga mo'ljallanmagan yerlar bo'yicha qaysi muddatlarda taqdim etiladi?", "c": "joriy soliq davrining 20-yanvaridan kechiktirmay", "w": ["har chorakda keyingi oyning 5-sanasidan kechiktirmay", "joriy soliq davrining 25-martgacha", "joriy soliq davrining 10-dekabrigacha"]},
  {"q": "Yuridik shaxslardan olinadigan yer solig'ining hisob-kitobi qishloq xo'jaligiga mo'ljallangan yerlar bo'yicha qaysi muddatlarda taqdim etiladi?", "c": "joriy soliq davrining 1-mayidan kechiktirmay", "w": ["har chorakda keyingi oyning 5-sanasidan kechiktirmay", "joriy soliq davrining 25-martgacha", "joriy soliq davrining 10-dekabrigacha"]},
  {"q": "Aylanmadan soliq to'lovchilar uchun yuridik shaxslardan olinadigan yer solig'ini to'lov muddatini ko'rsating?", "c": "yillik soliq summasining to'rtdan bir qismi miqdorida, har chorak uchinchi oyining 20-sanasidan kechiktirmay", "w": ["hisobot yilining 1-iyuligacha 50 % va 1-dekabrigacha qolgani", "hisobot yilining 1-iyuligacha 20%, 1-senyabrgacha 30% va 1-dekabrgacha qolgani", "yilning har choragida, yil choragi ikkinchi oyining 25-kuniga qadar"]},
  {"q": "Aylanmadan soliq to'lovchi bo'lmagan soliq to'lovchilar uchun yuridik shaxslardan olinadigan yer solig'ini to'lov muddatini ko'rsating?", "c": "yillik soliq summasining o'n ikkidan bir qismi miqdorida, har oyning 10-sanasidan kechiktirmay", "w": ["yillik soliq summasining hisobot yilining 1-iyuligacha 50 % va 1-dekabrigacha qolgani", "yillik soliq summasining hisobot yilining 1-iyuligacha 20%, 1-senyabrgacha 30% va 1-dekabrgacha qolgani", "yillik soliq summasining yilning har choragida, yil choragi ikkinchi oyining 25-kuniga qadar"]},
  {"q": "Qishloq xo'jaligiga mo'ljallangan yerlar uchun yer solig'ini to'lash muddatini ko'rsating?", "c": "1-sentyabrgacha – 30 % va 1-dekabrgacha qolgan soliq summasi", "w": ["1-maygacha – 20 %, 1-avgustgacha – 30 % va 1-dekabrgacha qolgan soliq summasi", "1-avgustgacha – 30 % va 1-dekabrgacha – 70 %", "1-iyulgacha – 20 %, 1-sentyabrgacha – 30 % va 1-dekabrgacha qolgan soliq summasi"]},
  {"q": "Yer qa'ridan foydalanganlik uchun soliqning soliq solinadigan bazasini belgilang?", "c": "Qazib olingan (ajratib olingan) foydali qazilma hajmining qiymati", "w": ["Yuridik shaxslar sanoat yo'sinida dastlabki qayta ishlovdan o'tkazilgan kavlab olingan uglevodorodlar qiymati", "Yuridik shaxslar sanoat yo'sinida dastlabki qayta ishlovdan o'tkazilgan kavlab olingan uglevodorodlar qiymati", "Foydali qazilmalar qazib oluvchi yuridik va jismoniy shaxslarning mahsulotni sotishdan tushgan tushumi"]},
  {"q": "Yer qa'ridan foydalanganlik uchun soliqning hisob-kitobi jismoniy shaxslar tomonidan qanday muddatda taqdim etiladi?", "c": "yiliga bir marta, soliq davridan keyingi yilning 1-fevralidan kechiktirmay.", "w": ["yilning har choragida, hisobot davridan keyingi oyning 25-kunidan kechiktirmay", "har oyda, hisobot davridan keyingi oyning 15-kunidan kechiktirmay", "yilda bir marta, joriy soliq davrining 1-dekabrgacha"]},
  {"q": "Yer qa'ridan foydalanganlik uchun soliqni jismoniy shaxslar tomonidan to'lash muddatini ko'rsating?", "c": "yilda bir marta, soliq davridan keyingi yilning 1-fevralidan kechiktirmay", "w": ["har oyda, hisobot davridan keyingi oyning 15-kunidan kechiktirmay", "yilda bir marta, joriy soliq davrining 1-dekabrgacha", "yilning har choragida, hisobot davridan keyingi oyning 25-kunidan kechiktirmay"]},
  {"q": "Dehqon xo'jaliklari tomonidan suv resurslaridan foydalanganlik uchun soliq to'lash muddatini ko'rsating?", "c": "yiliga bir marta, soliq davridan keyingi yilning 1-mayigacha amalga oshiriladi", "w": ["yiliga bir marta, soliq davridan keyingi yilning 1-fevraligacha amalga oshiriladi", "yiliga bir marta, soliq davridan keyingi yilning 1-yanvarigacha amalga oshiriladi", "yiliga bir marta, soliq davridan keyingi yilning 1-apreligacha amalga oshiriladi"]},
  {"q": "Yuridik shaxslar, yer uchastkasining qaysi qismida tomchilatib sug'orishdan foydalanayotgan bo'lsa, o'sha qismida tomchilatib sug'orish tizimi joriy qilingan oydan boshlab", "c": "5 yil muddatga ozod qilingan", "w": ["3 yil muddatga ozod qilingan", "2 yil muddatga ozod qilingan", "1 yil muddatga ozod qilingan"]},
  {"q": "Qishloq xo'jaligi maqsadlari uchun yangi o'zlashtirilayotgan yerlar yer solig'i to'lashdan qancha muddatga ozod qilingan?", "c": "5 yil muddatga ozod qilingan", "w": ["3 yil muddatga ozod qilingan", "2 yil muddatga ozod qilingan", "1 yil muddatga ozod qilingan"]},
  {"q": "Yangi barpo etilayotgan bog'lar, tokzorlar va tutzorlar egallagan yerlar yer solig'i to'lashdan qancha muddatga ozod qilingan?", "c": "5 yil muddatga ozod qilingan", "w": ["3 yil muddatga ozod qilingan", "2 yil muddatga ozod qilingan", "1 yil muddatga ozod qilingan"]},
  {"q": "Mehnat stajini hisoblab chiqarish uchun yiliga bazaviy hisoblash miqdorining kamida bir baravari miqdorida ijtimoiy soliq to’lamaydigan to’lovchi ko’rsatilgan javobni belgilang?", "c": "yakka tartibdagi tadbirkorlar", "w": ["oʻzini oʻzi band qilgan shaxslar", "dehqon xoʻjaligining aʼzolari (bundan dehqon xoʻjaligi boshligʻi mustasno) va dehqon xoʻjaligida band boʻlgan jismoniy shaxslar", "mehnat shartnomasi asosida chet elda yollanib ishlayotgan Oʻzbekiston Respublikasi fuqarolari"]},
  {"q": "Mehnat stajini hisoblash uchun yiliga kamida qancha miqdorda ijtimoiy soliq to’lanadi?", "c": "Bazaviy hisoblash miqdorining bir baravari", "w": ["Bazaviy hisoblash miqdorining ikki baravari", "Bazaviy hisoblash miqdorining uch baravari", "Bazaviy hisoblash miqdorining yarim baravari"]},
  {"q": "Ijtimoiy soliqni “Hunarmand” uyushmasi a’zolari soliqni qanday tartibda to‘laydi?", "c": "Majburiy tartibda", "w": ["Ixtiyoriy tartibda", "Faqat sud orqali", "To‘lamaydi"]},
  {"q": "Yakka tartibdagi tadbirkor bilan mehnat munosabatidagi shaxslar ijtimoiy soliqni qanday to‘laydi?", "c": "Majburiy tartibda", "w": ["Ixtiyoriy tartibda", "Faqat sud orqali", "To‘lamaydi"]},
  {"q": "“Usta-shogird” maktablari o‘quvchilari qaysi yoshgacha ijtimoiy soliqni majburiyu tartibda to‘laydi?", "c": "Yigirma besh yoshgacha", "w": ["Yigirma yoshgacha", "Yigirma ikki yoshgacha", "O‘ttiz yoshgacha"]},
  {"q": "Qaysi shaxslar ijtimoiy soliq to‘lashdan to‘liq ozod etiladi?", "c": "Yoshga doir pensiya oluvchi hunarmandlar", "w": ["Barcha hunarmandlar", "Barcha pensionerlar", "Yoshga doir pensiya oluvchi hodimlar"]},
  {"q": "I va II guruh nogironligi bo‘lgan shaxslar uchun ijtimoiy soliq miqdori qanday belgilanadi?", "c": "Eng kam miqdorning kamida ellik foizi", "w": ["Eng kam miqdorning kamida oltmush foizi", "Eng kam miqdorning kamida yigirma besh foizi", "Eng kam miqdorning kamida yuz foizi"]},
  {"q": "Yangi ro‘yxatdan o‘tgan yakka tartibdagi tadbirkor ijtimoiy soliqni qachondan to‘laydi?", "c": "Ro‘yxatdan o‘tgan oydan keyingi oydan", "w": ["Ro‘yxatdan o‘tgan oydan", "Ro‘yxatdan o‘tgan kunning o‘zidan", "Hisobot yilining oxiridan"]},
  {"q": "Oilaviy tadbirkorlik shaklida faoliyat yurituvchi oila a’zolari qachondan ijtimoiy soliq to‘laydi?", "c": "Ro‘yxatdan o‘tgan oydan keyingi oydan", "w": ["Ro‘yxatdan o‘tgan oydan", "Ro‘yxatdan o‘tgan kunning o‘zidan", "Hisobot yilining oxiridan"]},
  {"q": "Quyosh panellarining quvvatiga nisbatan 25 foizdan kam boʻlmagan quvvatga ega elektr energiyasini toʻplash tizimi bilan quyosh panellari oʻrnatilganda mol-mulk solig’idan yuridik shaxslar imtiyoz muddati qancha?", "c": "O‘n yil muddatga", "w": ["Uch yil muddatga", "Besh yil muddatga", "Yetti yil muddatga"]},
  {"q": "100 kVtgacha boʻlgan — qayta tiklanuvchi energiya manbalari qurilmalari foydalanishga topshirilgan oydan eʼtiboran mol-mulk solig’idan yuridik shaxslar imtiyoz muddati qancha?", "c": "Uch yil muddatga", "w": ["O’n yil muddatga", "Besh yil muddatga", "Yetti yil muddatga"]},
  {"q": "100 kVt va undan ortiq boʻlgan — ular foydalanishga topshirilgan oydan eʼtiboran yuridik shaxslar mol-mulk solig’idan imtiyoz muddati qancha?", "c": "O‘n yil muddatga", "w": ["Uch yil muddatga", "Besh yil muddatga", "Yetti yil muddatga"]},
  {"q": "Uy-joy fondining koʻchmas mulk obyektlarida umumiy quvvati 100 kVtgacha boʻlgan qayta tiklanuvchi energiya manbalaridan foydalanuvchi shaxslar uchun soliq summasi qayta tiklanuvchi energiya manbalari qurilmalari oʻrnatilgan oydan eʼtiboran jismoniy shaxslar mol-mulk solig’idan imtiyoz muddati qancha?", "c": "Uch yil muddatga", "w": ["O’n yil muddatga", "Besh yil muddatga", "Yetti yil muddatga"]},
  {"q": "Quyosh panellari quvvatidan 25 foizdan kam boʻlmagan quvvatga ega elektr energiyasini toʻplash tizimi mavjud boʻlgan quyosh panellari oʻrnatilganda esa mazkur panellar foydalanishga topshirilgan oydan eʼtiboran jismoniy shaxslar mol-mulk solig’idan imtiyoz muddati qancha?", "c": "O‘n yil muddatga", "w": ["Uch yil muddatga", "Besh yil muddatga", "Yetti yil muddatga"]},
  {"q": "Uy-joy fondining koʻchmas mulk obyektlarida umumiy quvvati 100 kVtgacha boʻlgan qayta tiklanuvchi energiya manbalaridan foydalanuvchi shaxslar uchun soliq summasi qayta tiklanuvchi energiya manbalari qurilmalari oʻrnatilgan oydan eʼtiboran jismoniy shaxslar mol-mulk solig’idan imtiyoz miqdori qancha?", "c": "Bazaviy hisoblash miqdorining ikki baravarigacha", "w": ["Bazaviy hisoblash miqdorining bir baravarigacha", "Bazaviy hisoblash miqdorining uch baravarigacha", "To‘liq bekor qilinadi"]},
  {"q": "Quyosh panellari quvvatidan 25 foizdan kam boʻlmagan quvvatga ega elektr energiyasini toʻplash tizimi mavjud boʻlgan quyosh panellari oʻrnatilganda esa mazkur panellar foydalanishga topshirilgan oydan eʼtiboran jismoniy shaxslar mol-mulk solig’idan imtiyoz miqdori qancha?", "c": "Bazaviy hisoblash miqdorining ikki baravarigacha", "w": ["Bazaviy hisoblash miqdorining bir baravarigacha", "Bazaviy hisoblash miqdorining uch baravarigacha", "To‘liq bekor qilinadi"]},
  {"q": "Bir necha mulkdorlarining umumiy ulushli mulki boʻlgan imoratlar, binolar va inshootlar uchun jismoniy shaxs mol-mulk solig’i kim tomonidan to‘lanadi?", "c": "Har bir mulkdor tomonidan", "w": ["Faqat bitta mulkdor tomonidan", "Eng katta ulush egasiga yuklanadi", "To’lanmaydi"]},
  {"q": "Mol-mulkka mulk huquqi yil davomida o‘tganda, avvalgi mulkdor mol-mulk solig’ini qachongacha to‘laydi?", "c": "1-yanvardan huquq yo‘qotgan oy boshigacha", "w": ["1-yanvardan huquq yo‘qotgan oy oxirigacha", "Keyingi yil boshigacha", "1-yanvardan huquq yo‘qotgan oydan keyingi oyning oxirigacha"]},
  {"q": "Quyosh panellarining quvvatiga nisbatan 25 foizdan kam boʻlmagan quvvatga ega elektr energiyasini toʻplash tizimi bilan quyosh panellari oʻrnatilganda yer solig’idan yuridik shaxslar imtiyoz muddati qancha?", "c": "O‘n yil muddatga", "w": ["Uch yil muddatga", "Besh yil muddatga", "Yetti yil muddatga"]},
  {"q": "100 kVtgacha boʻlgan — qayta tiklanuvchi energiya manbalari qurilmalari foydalanishga topshirilgan oydan eʼtiboran yer solig’idan yuridik shaxslar imtiyoz muddati qancha?", "c": "Uch yil muddatga", "w": ["O’n yil muddatga", "Besh yil muddatga", "Yetti yil muddatga"]},
  {"q": "100 kVt va undan ortiq boʻlgan — ular foydalanishga topshirilgan oydan eʼtiboran yuridik shaxslar yer solig’idan imtiyoz muddati qancha?", "c": "O‘n yil muddatga", "w": ["Uch yil muddatga", "Besh yil muddatga", "Yetti yil muddatga"]},
  {"q": "Uy-joy fondining koʻchmas mulk obyektlarida umumiy quvvati 100 kVtgacha boʻlgan qayta tiklanuvchi energiya manbalaridan foydalanuvchi shaxslar uchun soliq summasi qayta tiklanuvchi energiya manbalari qurilmalari oʻrnatilgan oydan eʼtiboran jismoniy shaxslar yer solig’idan imtiyoz muddati qancha?", "c": "Uch yil muddatga", "w": ["O’n yil muddatga", "Besh yil muddatga", "Yetti yil muddatga"]},
  {"q": "Quyosh panellari quvvatidan 25 foizdan kam boʻlmagan quvvatga ega elektr energiyasini toʻplash tizimi mavjud boʻlgan quyosh panellari oʻrnatilganda esa mazkur panellar foydalanishga topshirilgan oydan eʼtiboran jismoniy shaxslar yer solig’idan imtiyoz muddati qancha?", "c": "O‘n yil muddatga", "w": ["Uch yil muddatga", "Besh yil muddatga", "Yetti yil muddatga"]},
  {"q": "Uy-joy fondining koʻchmas mulk obyektlarida umumiy quvvati 100 kVtgacha boʻlgan qayta tiklanuvchi energiya manbalaridan foydalanuvchi shaxslar uchun soliq summasi qayta tiklanuvchi energiya manbalari qurilmalari oʻrnatilgan oydan eʼtiboran jismoniy shaxslar yer solig’idan imtiyoz miqdori qancha?", "c": "Bazaviy hisoblash miqdorining bir baravarigacha", "w": ["Bazaviy hisoblash miqdorining ikki baravarigacha", "Bazaviy hisoblash miqdorining uch baravarigacha", "To‘liq bekor qilinadi"]},
  {"q": "Quyosh panellari quvvatidan 25 foizdan kam boʻlmagan quvvatga ega elektr energiyasini toʻplash tizimi mavjud boʻlgan quyosh panellari oʻrnatilganda esa mazkur panellar foydalanishga topshirilgan oydan eʼtiboran jismoniy shaxslar yer solig’idan imtiyoz miqdori qancha?", "c": "Bazaviy hisoblash miqdorining bir baravarigacha", "w": ["Bazaviy hisoblash miqdorining ikki baravarigacha", "Bazaviy hisoblash miqdorining uch baravarigacha", "To‘liq bekor qilinadi"]},
  {"q": "Qoraqalpogʻiston Respublikasi Joʻqorgʻi Kengesi, xalq deputatlari viloyatlar va Toshkent shahar Kengashlari jismoniy shaxslarning qishloq xoʻjaligiga moʻljallangan yerlar uchun belgilangan stavkaga nisbatan qanday miqdorda kamaytiruvchi va oshiruvchi koeffitsiyentlar qoʻllashga haqli?", "c": "0,5 dan 1,2 gacha boʻlgan", "w": ["0,7 dan 1,2 gacha boʻlgan", "0,5 dan 1,5 gacha boʻlgan", "0,7 dan 1,5 gacha boʻlgan"]},
  {"q": "Tumanlar va shaharlar xalq deputatlari Kengashlari tomonidan joriy soliq davri uchun jismoniy shaxslar yer soliq stavkalari qishloq xoʻjaligiga moʻljallanmagan yer uchastkalari joylashgan joydagi soliq organlariga qaysi muddatga qadar taqdim etiladi?", "c": "har yili 10-yanvarga", "w": ["har yili 15-yanvarga", "har yili 20-yanvarga", "har yili 5-yanvarga"]},
  {"q": "Jismoniy shaxslarga berilgan, shuningdek dehqon xoʻjaligini yuritish uchun berilgan qishloq xoʻjaligiga moʻljallangan yerlarga soliq stavkasi qishloq xoʻjaligi ekinzorlarining normativ qiymatiga nisbatan necha foiz miqdorda belgilanadi?", "c": "0,95 foiz", "w": ["0,55 foiz", "0,65 foiz", "0,75 foiz"]},
  {"q": "suvni tejaydigan sugʻorish texnologiyalari joriy qilinganda hamda sugʻorish uchun olingan suv hajmi suv oʻlchash uskunalari asosida aniqlanganda qancha miqdorda kamaytiruvchi koeffitsiyent qoʻllaniladi?", "c": "0,5 kamaytiruvchi koeffitsiyent", "w": ["0,6 kamaytiruvchi koeffitsiyent", "0,7 kamaytiruvchi koeffitsiyent", "0,8 kamaytiruvchi koeffitsiyent"]},
  {"q": "Suvni tejaydigan sugʻorish texnologiyalari joriy qilinganda yoki sugʻorish uchun olingan suv hajmi suv oʻlchash uskunalari asosida aniqlanganda qancha miqdorda kamaytiruvchi koeffitsiyent qoʻllaniladi?", "c": "0,7 kamaytiruvchi koeffitsiyent", "w": ["0,6 kamaytiruvchi koeffitsiyent", "0,5 kamaytiruvchi koeffitsiyent", "0,8 kamaytiruvchi koeffitsiyent"]},
  {"q": "baliqchilik uchun olingan suv hajmi suv oʻlchash uskunalari asosida aniqlanganda qancha miqdorda kamaytiruvchi koeffitsiyent qoʻllaniladi?", "c": "0,7 kamaytiruvchi koeffitsiyent", "w": ["0,6 kamaytiruvchi koeffitsiyent", "0,5 kamaytiruvchi koeffitsiyent", "0,8 kamaytiruvchi koeffitsiyent"]},
  {"q": "Suvni tejaydigan sugʻorish texnologiyalari joriy qilinmaganda hamda sugʻorish uchun olingan suv hajmi suv oʻlchash uskunalari asosida aniqlanmaganda qancha miqdorda oshiruvchi koeffitsiyent qoʻllaniladi?", "c": "1,1 oshiruvchi koeffitsiyent", "w": ["1,0 oshiruvchi koeffitsiyent", "1,2 oshiruvchi koeffitsiyent", "1,3 oshiruvchi koeffitsiyent"]},
  {"q": "yuridik shaxslarning qishloq xoʻjaligiga moʻljallangan, lazerli tekislash lozim boʻlgan sugʻoriladigan yerlari lazerli tekislanmagan taqdirda, ushbu yerlar uchun foydalaniladigan suv hajmi boʻyicha soliq stavkalariga nisbatan qancha miqdorda oshiruvchi koeffitsiyent qoʻllashga haqli?", "c": "1,2 oshiruvchi koeffitsiyent", "w": ["1,0 oshiruvchi koeffitsiyent", "1,1 oshiruvchi koeffitsiyent", "1,3 oshiruvchi koeffitsiyent"]},
  {"q": "Suv resurslaridan ruxsat beruvchi hujjatlarsiz foydalanilganda, shuningdek avtotransport vositalarini yuvishni amalga oshiruvchi korxonalar tomonidan yer usti manbalaridan olingan suvdan foydalanilganda soliq stavkasi belgilangan soliq stavkalarining necha baravari miqdorida belgilanadi?", "c": "besh baravari", "w": ["ikki baravari", "uch baravari", "olti baravari"]},
  {"q": "Yer osti suv manbalaridan suv oʻlchash uskunalarisiz suv olinganda soliq stavkasi belgilangan soliq stavkalarining baravari miqdorida belgilanadi?", "c": "besh baravari", "w": ["ikki baravari", "Uch baravari", "olti baravari"]},
  {"q": "Yer qaʼridan foydalanganlik uchun soliqni yuridik shaxslar uchun soliq davri?", "c": "chorak", "w": ["kalendar yil", "bir oy", "ikki oy"]},
  {"q": "Yer qaʼridan foydalanganlik uchun soliqni jismoniy shaxslar uchun soliq davri?", "c": "kalendar yil", "w": ["chorak", "bir oy", "ikki oy"]},
  {"q": "Oʻzbekiston Respublikasining rezidentlari boʻlgan jismoniy shaxslar uchun daromad solig’i bazasi?", "c": "soliq imtiyozlarini hisobga olgan holdagi jami daromadlari", "w": ["soliq imtiyozlari qoʻllanmagan holdagi jami daromadlari", "soliq imtiyozlari qoʻllanmagan holdagi mehnatga haq to’lash tarzidagi daromadlari", "soliq imtiyozlari qoʻllanmagan holdagi boshqa daromadlari"]},
  {"q": "Oʻzbekiston Respublikasining norezidentlari boʻlgan jismoniy shaxslar uchun daromad solig’i bazasi?", "c": "soliq imtiyozlari qoʻllanmagan holdagi jami daromadlari", "w": ["soliq imtiyozlarini hisobga olgan holdagi jami daromadlari", "soliq imtiyozlari qoʻllanmagan holdagi mehnatga haq to’lash tarzidagi daromadlari", "soliq imtiyozlari qoʻllanmagan holdagi boshqa daromadlari"]},
  {"q": "Quyidagilar keltirilgan javoblarning qaysi biri jismoniy shaxslarning daromad solig’i jami daromad tarkibiga kiritilmaydi?", "c": "donorlik uchun pul mukofotlari, shuningdek tibbiyot muassasalarining xodimlari tomonidan qon olganlik uchun olinadigan summalar", "w": ["predmeti ishlarni bajarish va xizmatlar koʻrsatishdan iborat boʻlgan, tuzilgan fuqarolik-huquqiy tusdagi shartnomalarga muvofiq jismoniy shaxslarga toʻlovlar", "Yuridik shaxsning mukofotlash toʻgʻrisidagi nizomida nazarda tutilgan ragʻbatlantirish xususiyatiga ega toʻlovlar", "qonunchilikka muvofiq xodimlarga temir yoʻl, aviatsiya, daryo, avtomobil transporti va shahar elektr transportida yurish boʻyicha beriladigan imtiyozlar summasi"]},
  {"q": "Quyidagilar keltirilgan javoblarning qaysi biri jismoniy shaxslarning daromad solig’i boshqa daromad tarkibiga kiritilmaydi?", "c": "soliq toʻlovchining manfaatlarini koʻzlab tekin, shu jumladan hadya shartnomasi boʻyicha berilgan mol-mulkning va koʻrsatilgan xizmatlarning qiymati", "w": ["jismoniy shaxslardan tekin (shu jumladan hadya shartnomalari boʻyicha) olingan mol-mulkning, mulkiy huquqlarning qiymati", "xalqaro sport musobaqalaridagi sovrinli oʻrinlarni egallaganligi uchun sportchilar olgan bir yoʻla beriladigan pul mukofoti", "fuqarolarning oʻzini oʻzi boshqarish organlari, xayriya va ekologiya jamgʻarmalari tomonidan soliq toʻlovchilarga beriladigan nafaqalar hamda boshqa turlardagi yordam"]},
  {"q": "Oʻzi bilan mehnatga oid munosabatlarda boʻlmagan Oʻzbekiston Respublikasining rezidenti boʻlgan jismoniy shaxsga qaysi daromadini toʻlovchi soliq agenti jismoniy shaxsning yozma arizasi asosida soliqni ushlab qolmaslikka haqli?", "c": "moddiy naf tarzidagi daromad", "w": ["mulkiy daromad", "boshqa daromad", "mehnatga haq toʻlash tarzidagi daromad"]},
  {"q": "Jismoniy shaxslarning Daromadlari natura shaklida amalga oshirilganda soliq natura tarzidagi toʻlov amalga oshirilgan oy tugaganidan keyin qancha muddat ichida toʻlanadi?", "c": "besh kun", "w": ["uch kun", "o’n kun", "o’n besh kun"]},
  {"q": "Quyidagi yigʻimlardan qaysi biri soliq kodeksi bilan tartibga solinmaydigan yig’im jumlasiga kiradi?", "c": "avtotransportlar saqlanadigan joydan foydalanganlik uchun yigʻim", "w": ["chet davlatlar avtotransport vositalarining Oʻzbekiston Respublikasi hududiga kirganligi va uning hududi orqali tranziti uchun yigʻim", "alkogol mahsulotlarini realizatsiya qilish huquqi uchun yigʻimlar", "pivo va pivo ichimliklari bilan chakana savdo qilish huquqi uchun yigʻim"]},
  {"q": "Alkogol mahsulotlarini realizatsiya qilish, pivo va pivo ichimliklari bilan chakana savdo qilish yoki tamaki mahsulotlari bilan chakana savdo qilish huquqi uchun yigʻim har oyda oldindan toʻlov tarzida, joriy oyning qaysi sanasiga qadar toʻlanadi?", "c": "oʻninchi sanasiga qadar", "w": ["oʻn beshinchi sanasiga qadar", "yigirmanchi sanasiga qadar", "birinchi sanasiga qadar"]},
  {"q": "Yuk koʻtarish quvvati 10 tonnadan yuqori boʻlgan yuk avtotransporti vositalari va tirkamalarining avtomobil yoʻllari boʻylab harakatlanishi huquqi uchun yigʻim qonunchilikda belgilangan tartibda kimlar tomonidan undiriladi?", "c": "Qoraqalpogʻiston Respublikasi Transport vazirligi va hududiy transport boshqarmalari", "w": ["O’zbekiston Respublikasi Transport vazirligi va hududiy transport boshqarmalari", "O’zbekiston Respublikasi Bojxona qo’mitasi va hududiy bojxona punktlari va boshqarmalari", "Qoraqalpogʻiston Respublikasi Bojxona qo’mitasi va hududiy transport boshqarmalari"]},
  {"q": "Aylanmadan olinadigan soliqni to‘lashga o‘tish uchun soliq organi qachon xabardor qilinadi?", "c": "Navbatdagi soliq davri boshlanishidan 10 kundan kechiktirmay", "w": ["Navbatdagi soliq davri boshlanishidan 15 kundan kechiktirmay", "Navbatdagi hisobot davri boshlanishidan 10 kundan kechiktirmay", "Navbatdagi hisobot davri boshlanishidan 15 kundan kechiktirmay"]},
  {"q": "Qoʻshilgan qiymat soligʻini va foyda soligʻini toʻlashga ixtiyoriy ravishda oʻtgan soliq toʻlovchilar, basharti joriy soliq davri yakunlari boʻyicha tovarlarni (xizmatlarni) realizatsiya qilishdan olgan jami daromadlari bir milliard soʻmdan oshmagan boʻlsa, aylanmadan olinadigan soliqni toʻlashga kamida necha oydan keyin qayta oʻtishga haqli?", "c": "oʻn ikki oydan", "w": ["ikki oydan", "uch oydan", "olti oydan"]},
  {"q": "Aylanma soliq to’lovchisi mol-mulkni moliyaviy ijaraga (lizingga) beruvchi yuridik shaxslar uchun soliq obyekti bu -?", "c": "moliyaviy ijara (lizing) boʻyicha foizli daromad summasi", "w": ["moliyaviy ijara (lizing) boʻyicha foizsiz daromad summasi", "moliyaviy ijara (lizing) boʻyicha foizli xarajat summasi", "moliyaviy ijara (lizing) boʻyicha foizsiz xarajat summasi"]},
  {"q": "Aylanma soliq to’lovchisi vositachilik va topshiriq shartnomalari hamda vositachilik xizmatlari koʻrsatishga oid boshqa shartnomalar boʻyicha vositachilik xizmatlari koʻrsatadigan yuridik shaxslar uchun soliq obyekti bu -?", "c": "koʻrsatilgan xizmatlar uchun haq summasi", "w": ["koʻrsatilgan xizmatlar uchun haq va xarajat summasi", "koʻrsatilgan xizmatlar uchun haq va xarajat summasi saldosi", "koʻrsatilmagan xizmatlar uchun haq summasi"]},
  {"q": "Oʻzini oʻzi band qilgan shaxslarning soliq davrida tovarlarni (xizmatlarni) realizatsiya qilish boʻyicha yuridik shaxslardan olgan bir milliard soʻmgacha boʻlgan daromadlari boʻyicha kim soliq agenti deb eʼtirof etiladi?", "c": "ushbu yuridik shaxslar", "w": ["toʻlov tashkilotlari", "oʻzini oʻzi band qilgan shaxs", "buxgalter"]},
  {"q": "2022-yil 1-sentabrdan keyin jami daromadi joriy soliq davri mobaynida ilk marta oʻn milliard soʻmdan oshgan soliq toʻlovchilar soliq stavkasini necha foizga pasaytirishga haqli?", "c": "50 foizga", "w": ["25 foizga", "100 foizga", "70 foizga"]},
  {"q": "2026-yil 1-yanvardan boshlab foyda solig’ini ilk marotaba toʻlashga oʻtgan aylanmadan olinadigan soliq toʻlovchilar — soliqni toʻlashga qancha muddatga ozod qilinadi?", "c": "Bir soliq davri", "w": ["Bir hisobot davri", "Ikki soliq davri", "Ikki hisobot davri"]},
  {"q": "Foyda solig’i to’lovchilari soliq hisobotlarini soliq davri yakunlari boʻyicha qaysi muddatgacha taqdim etadi?", "c": "soliq davri oʻtgandan keyingi yilning 1-martidan kechiktirmay", "w": ["soliq davri oʻtgandan keyingi yilning 15-fevraldan kechiktirmay", "soliq davri oʻtgandan keyingi yilning 15-martidan kechiktirmay", "soliq davri oʻtgandan keyingi yilning 1-yanvaridan kechiktirmay"]},
  {"q": "Doimiy muassasaning faoliyati soliq davri tugaguniga qadar tugatilgan taqdirda, soliq boʻyicha soliq hisoboti va Oʻzbekiston Respublikasidagi faoliyati toʻgʻrisidagi hisobot qaysi muddatlardan kechiktirmay taqdim etilishi kerak?", "c": "faoliyat tugatilganidan keyin bir oydan kechiktirmay", "w": ["faoliyat tugatilganidan keyin ikki oydan kechiktirmay", "faoliyat tugatilganidan keyin olti oydan kechiktirmay", "faoliyat tugatilganidan keyin bir yildan kechiktirmay"]}
];

const TEST_SIZE = 25;
const TIME_LIMIT_SECONDS = 30 * 60;
const PASS_THRESHOLD = 0.6;

// Fisher-Yates shuffle — returns a new array
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Build a new test session: 25 random questions, each with shuffled options
const buildSession = () => {
  const picked = shuffle(QUESTION_BANK).slice(0, TEST_SIZE);
  return picked.map((q) => {
    const options = shuffle([
      { text: q.c, isCorrect: true },
      ...q.w.map((w) => ({ text: w, isCorrect: false })),
    ]);
    return { question: q.q, options };
  });
};

const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const LETTERS = ['A', 'B', 'C', 'D'];

export default function ExamApp() {
  const [view, setView] = useState('landing'); // landing | quiz | results
  const [session, setSession] = useState(null); // array of {question, options}
  const [answers, setAnswers] = useState({}); // { [qIdx]: optIdx }
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT_SECONDS);
  const [showFinishConfirm, setShowFinishConfirm] = useState(false);
  const [reviewFilter, setReviewFilter] = useState('wrong'); // wrong | all

  // ───── Timer ─────
  useEffect(() => {
    if (view !== 'quiz') return;
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(interval);
          setView('results');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [view]);

  // ───── Actions ─────
  const startTest = () => {
    setSession(buildSession());
    setAnswers({});
    setCurrentIdx(0);
    setTimeLeft(TIME_LIMIT_SECONDS);
    setShowFinishConfirm(false);
    setView('quiz');
    window.scrollTo(0, 0);
  };

  const restartTest = () => {
    setView('landing');
    setSession(null);
    setAnswers({});
    setCurrentIdx(0);
    setTimeLeft(TIME_LIMIT_SECONDS);
    window.scrollTo(0, 0);
  };

  const selectAnswer = useCallback(
    (optIdx) => {
      if (view !== 'quiz' || !session) return;
      setAnswers((a) => ({ ...a, [currentIdx]: optIdx }));
    },
    [view, session, currentIdx]
  );

  const goNext = useCallback(() => {
    if (!session) return;
    setCurrentIdx((i) => Math.min(i + 1, session.length - 1));
  }, [session]);

  const goPrev = useCallback(() => {
    setCurrentIdx((i) => Math.max(i - 1, 0));
  }, []);

  const goTo = (idx) => setCurrentIdx(idx);

  const finishTest = () => {
    setView('results');
    setShowFinishConfirm(false);
    window.scrollTo(0, 0);
  };

  // ───── Keyboard shortcuts ─────
  useEffect(() => {
    if (view !== 'quiz') return;
    const handler = (e) => {
      if (showFinishConfirm) return;
      const key = e.key;

      // Number keys 1-4
      if (key >= '1' && key <= '4') {
        e.preventDefault();
        selectAnswer(parseInt(key, 10) - 1);
        return;
      }
      // Letter keys A-D (case-insensitive)
      const upper = key.toUpperCase();
      if (['A', 'B', 'C', 'D'].includes(upper)) {
        e.preventDefault();
        selectAnswer(LETTERS.indexOf(upper));
        return;
      }
      // Arrows
      if (key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (key === 'ArrowRight' || key === 'Enter') {
        e.preventDefault();
        goNext();
      } else if (key === 'f' || key === 'F') {
        e.preventDefault();
        setShowFinishConfirm(true);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [view, showFinishConfirm, selectAnswer, goNext, goPrev]);

  // ───── Results computation ─────
  const results = useMemo(() => {
    if (!session) return null;
    let correct = 0;
    const detail = session.map((q, idx) => {
      const chosenIdx = answers[idx];
      const chosen = chosenIdx !== undefined ? q.options[chosenIdx] : null;
      const isCorrect = chosen?.isCorrect === true;
      if (isCorrect) correct++;
      return { q, chosenIdx, chosen, isCorrect, idx };
    });
    const percentage = (correct / session.length) * 100;
    return {
      correct,
      total: session.length,
      wrong: session.length - correct,
      percentage,
      passed: percentage >= PASS_THRESHOLD * 100,
      detail,
    };
  }, [session, answers]);

  const answeredCount = Object.keys(answers).length;
  const progress = session ? ((currentIdx + 1) / session.length) * 100 : 0;

  return (
    <>
      <style>{STYLES}</style>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
      />
      <div className="ep-root">
        <div className="ep-grain" />
        <div className="ep-container">
          {view === 'landing' && <LandingView onStart={startTest} />}
          {view === 'quiz' && session && (
            <QuizView
              session={session}
              currentIdx={currentIdx}
              answers={answers}
              timeLeft={timeLeft}
              progress={progress}
              answeredCount={answeredCount}
              showFinishConfirm={showFinishConfirm}
              onSelect={selectAnswer}
              onNext={goNext}
              onPrev={goPrev}
              onJump={goTo}
              onRequestFinish={() => setShowFinishConfirm(true)}
              onCancelFinish={() => setShowFinishConfirm(false)}
              onConfirmFinish={finishTest}
            />
          )}
          {view === 'results' && results && (
            <ResultsView
              results={results}
              timeUsed={TIME_LIMIT_SECONDS - timeLeft}
              filter={reviewFilter}
              setFilter={setReviewFilter}
              onRestart={restartTest}
              onRetake={startTest}
            />
          )}
        </div>
      </div>
    </>
  );
}

// ─────────────────────────── LANDING VIEW ───────────────────────────

function LandingView({ onStart }) {
  return (
    <div className="ep-landing">
      <div className="ep-landing-header">
        <div className="ep-eyebrow">Soliq huquqi — amaliy tayyorgarlik</div>
        <h1 className="ep-display">
          Imtihon <em>mashqi</em>
        </h1>
        <div className="ep-lede">
          Savol bankidan tasodifiy tanlangan <strong>25 ta savol</strong>. O'z bilimingizni
          baholang va imtihonga tayyorlaning.
        </div>
      </div>

      <div className="ep-stat-grid">
        <StatCard label="Bazada" value={QUESTION_BANK.length} unit="savol" />
        <StatCard label="Test uchun" value={TEST_SIZE} unit="savol" />
        <StatCard label="Vaqt" value="30" unit="daqiqa" />
        <StatCard label="O'tish" value="60" unit="%" accent />
      </div>

      <div className="ep-rules">
        <div className="ep-rules-title">Qoidalar</div>
        <ul className="ep-rules-list">
          <li>
            <span className="ep-rule-num">01</span>
            <span>Har bir savolda faqat bitta to'g'ri javob bor.</span>
          </li>
          <li>
            <span className="ep-rule-num">02</span>
            <span>Vaqt tugaganda test avtomatik yakunlanadi.</span>
          </li>
          <li>
            <span className="ep-rule-num">03</span>
            <span>
              Natijangiz <strong>60% yoki undan yuqori</strong> bo'lsa — imtihondan o'tasiz.
            </span>
          </li>
          <li>
            <span className="ep-rule-num">04</span>
            <span>
              Variantlar har safar aralashtirib chiqariladi — javoblarni yodlab bo'lmaydi.
            </span>
          </li>
        </ul>
      </div>

      <div className="ep-cta-wrap">
        <button className="ep-cta" onClick={onStart}>
          <span>Testni boshlash</span>
          <ArrowRight />
        </button>
        <div className="ep-cta-hint">
          Klaviatura: <kbd>1</kbd>–<kbd>4</kbd> yoki <kbd>A</kbd>–<kbd>D</kbd> · <kbd>←</kbd>{' '}
          <kbd>→</kbd> · <kbd>F</kbd> yakunlash
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, unit, accent }) {
  return (
    <div className={`ep-stat ${accent ? 'ep-stat-accent' : ''}`}>
      <div className="ep-stat-label">{label}</div>
      <div className="ep-stat-value">
        {value}
        <span className="ep-stat-unit">{unit}</span>
      </div>
    </div>
  );
}

// ─────────────────────────── QUIZ VIEW ───────────────────────────

function QuizView({
  session,
  currentIdx,
  answers,
  timeLeft,
  progress,
  answeredCount,
  showFinishConfirm,
  onSelect,
  onNext,
  onPrev,
  onJump,
  onRequestFinish,
  onCancelFinish,
  onConfirmFinish,
}) {
  const q = session[currentIdx];
  const selectedIdx = answers[currentIdx];
  const lowTime = timeLeft < 300; // last 5 min
  const criticalTime = timeLeft < 60;

  return (
    <div className="ep-quiz">
      {/* Top bar */}
      <div className="ep-topbar">
        <div className="ep-topbar-left">
          <div className="ep-topbar-label">Savol</div>
          <div className="ep-topbar-value">
            <span className="ep-q-current">{String(currentIdx + 1).padStart(2, '0')}</span>
            <span className="ep-q-sep">/</span>
            <span className="ep-q-total">{session.length}</span>
          </div>
        </div>
        <div className="ep-topbar-right">
          <div className="ep-topbar-label">Qolgan vaqt</div>
          <div
            className={`ep-timer ${criticalTime ? 'ep-timer-crit' : lowTime ? 'ep-timer-low' : ''}`}
          >
            {formatTime(timeLeft)}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="ep-progress-wrap">
        <div className="ep-progress-bar" style={{ width: `${progress}%` }} />
      </div>

      {/* Question card */}
      <div className="ep-qcard" key={currentIdx}>
        <div className="ep-qlabel">Savol {currentIdx + 1}</div>
        <h2 className="ep-qtext">{q.question}</h2>

        <div className="ep-options">
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={`ep-option ${selectedIdx === i ? 'ep-option-selected' : ''}`}
              onClick={() => onSelect(i)}
            >
              <span className="ep-option-letter">{LETTERS[i]}</span>
              <span className="ep-option-text">{opt.text}</span>
              {selectedIdx === i && (
                <span className="ep-option-mark">
                  <CheckMark />
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Nav bar */}
      <div className="ep-navbar">
        <button className="ep-nav-btn" onClick={onPrev} disabled={currentIdx === 0}>
          <ArrowLeft />
          <span>Oldingi</span>
        </button>
        <div className="ep-nav-center">
          <div className="ep-nav-stat">
            Javob berilgan: <strong>{answeredCount}</strong> / {session.length}
          </div>
        </div>
        {currentIdx < session.length - 1 ? (
          <button className="ep-nav-btn" onClick={onNext}>
            <span>Keyingi</span>
            <ArrowRight />
          </button>
        ) : (
          <button className="ep-nav-btn ep-nav-btn-primary" onClick={onRequestFinish}>
            <span>Yakunlash</span>
            <FlagIcon />
          </button>
        )}
      </div>

      {/* Question map */}
      <div className="ep-qmap">
        <div className="ep-qmap-title">Savollar xaritasi</div>
        <div className="ep-qmap-grid">
          {session.map((_, i) => {
            const answered = answers[i] !== undefined;
            const isCurrent = i === currentIdx;
            return (
              <button
                key={i}
                className={`ep-qmap-cell ${answered ? 'ep-qmap-answered' : ''} ${
                  isCurrent ? 'ep-qmap-current' : ''
                }`}
                onClick={() => onJump(i)}
                title={`Savol ${i + 1}`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Finish confirm modal */}
      {showFinishConfirm && (
        <div className="ep-modal-backdrop" onClick={onCancelFinish}>
          <div className="ep-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ep-modal-title">Testni yakunlaysizmi?</div>
            <div className="ep-modal-text">
              Javob berilgan: <strong>{answeredCount}</strong> / {session.length}
              {answeredCount < session.length && (
                <div className="ep-modal-warn">
                  Javob berilmagan {session.length - answeredCount} ta savol noto'g'ri hisoblanadi.
                </div>
              )}
            </div>
            <div className="ep-modal-actions">
              <button className="ep-btn-secondary" onClick={onCancelFinish}>
                Davom etish
              </button>
              <button className="ep-btn-primary" onClick={onConfirmFinish}>
                Ha, yakunlash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────── RESULTS VIEW ───────────────────────────

function ResultsView({ results, timeUsed, filter, setFilter, onRestart, onRetake }) {
  const { correct, total, wrong, percentage, passed, detail } = results;
  const filtered = filter === 'wrong' ? detail.filter((d) => !d.isCorrect) : detail;

  return (
    <div className="ep-results">
      {/* Verdict hero */}
      <div className={`ep-verdict ${passed ? 'ep-verdict-pass' : 'ep-verdict-fail'}`}>
        <div className="ep-verdict-eyebrow">Natija</div>
        <h1 className="ep-verdict-headline">
          {passed ? (
            <>
              Imtihondan <em>o'tdingiz</em>
            </>
          ) : (
            <>
              Imtihondan <em>o'tmadingiz</em>
            </>
          )}
        </h1>
        <div className="ep-verdict-score">
          <div className="ep-score-main">
            <span className="ep-score-num">{correct}</span>
            <span className="ep-score-slash">/</span>
            <span className="ep-score-total">{total}</span>
          </div>
          <div className="ep-score-pct">
            <span className="ep-pct-num">{percentage.toFixed(1)}</span>
            <span className="ep-pct-sign">%</span>
          </div>
        </div>
        <div className="ep-verdict-sub">
          O'tish chizig'i: <strong>{PASS_THRESHOLD * 100}%</strong> · Siz ushbu chiziqdan{' '}
          <strong>
            {percentage >= PASS_THRESHOLD * 100
              ? `+${(percentage - PASS_THRESHOLD * 100).toFixed(1)}%`
              : `${(percentage - PASS_THRESHOLD * 100).toFixed(1)}%`}
          </strong>{' '}
          masofada
        </div>
      </div>

      {/* Stats row */}
      <div className="ep-res-stats">
        <div className="ep-res-stat">
          <div className="ep-res-stat-label">To'g'ri</div>
          <div className="ep-res-stat-value">{correct}</div>
        </div>
        <div className="ep-res-stat">
          <div className="ep-res-stat-label">Xato</div>
          <div className="ep-res-stat-value">{wrong}</div>
        </div>
        <div className="ep-res-stat">
          <div className="ep-res-stat-label">Sarflagan vaqt</div>
          <div className="ep-res-stat-value">{formatTime(timeUsed)}</div>
        </div>
        <div className="ep-res-stat">
          <div className="ep-res-stat-label">O'rtacha (savolga)</div>
          <div className="ep-res-stat-value">
            {formatTime(Math.round(timeUsed / total))}
          </div>
        </div>
      </div>

      {/* Review section */}
      <div className="ep-review">
        <div className="ep-review-header">
          <h2 className="ep-review-title">Javoblar tahlili</h2>
          <div className="ep-review-filter">
            <button
              className={`ep-chip ${filter === 'wrong' ? 'ep-chip-active' : ''}`}
              onClick={() => setFilter('wrong')}
            >
              Faqat xatolar ({wrong})
            </button>
            <button
              className={`ep-chip ${filter === 'all' ? 'ep-chip-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              Barchasi ({total})
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="ep-empty">
            {filter === 'wrong'
              ? 'Xato javob yo\'q — ajoyib natija! 🎯'
              : 'Savollar yo\'q.'}
          </div>
        ) : (
          <div className="ep-review-list">
            {filtered.map((d) => (
              <ReviewItem key={d.idx} item={d} />
            ))}
          </div>
        )}
      </div>

      {/* Footer actions */}
      <div className="ep-res-actions">
        <button className="ep-btn-secondary" onClick={onRestart}>
          Bosh sahifaga
        </button>
        <button className="ep-cta" onClick={onRetake}>
          <span>Qaytadan boshlash</span>
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}

function ReviewItem({ item }) {
  const { q, chosenIdx, isCorrect, idx } = item;
  return (
    <div className={`ep-review-item ${isCorrect ? 'ep-review-ok' : 'ep-review-bad'}`}>
      <div className="ep-review-head">
        <div className="ep-review-num">Savol {idx + 1}</div>
        <div className={`ep-review-badge ${isCorrect ? 'ep-badge-ok' : 'ep-badge-bad'}`}>
          {isCorrect ? 'To\'g\'ri' : chosenIdx === undefined ? 'Javob berilmagan' : 'Xato'}
        </div>
      </div>
      <div className="ep-review-q">{q.question}</div>
      <div className="ep-review-opts">
        {q.options.map((opt, i) => {
          const isChosen = chosenIdx === i;
          const isTheCorrect = opt.isCorrect;
          let cls = 'ep-review-opt';
          if (isTheCorrect) cls += ' ep-review-opt-correct';
          if (isChosen && !isTheCorrect) cls += ' ep-review-opt-chosen-wrong';
          return (
            <div key={i} className={cls}>
              <span className="ep-review-opt-letter">{LETTERS[i]}</span>
              <span className="ep-review-opt-text">{opt.text}</span>
              {isTheCorrect && (
                <span className="ep-review-opt-tag">
                  <CheckMark />
                  To'g'ri javob
                </span>
              )}
              {isChosen && !isTheCorrect && (
                <span className="ep-review-opt-tag ep-review-opt-tag-wrong">
                  <XMark />
                  Sizning javobingiz
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────── ICONS ───────────────────────────

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);
const ArrowLeft = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);
const CheckMark = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const XMark = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
const FlagIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
    <line x1="4" y1="22" x2="4" y2="15" />
  </svg>
);

// ─────────────────────────── STYLES ───────────────────────────

const STYLES = `
.ep-root {
  --ep-ivory: #F4EEE2;
  --ep-ivory-2: #EAE1D0;
  --ep-ink: #1A1611;
  --ep-ink-2: #3D332A;
  --ep-muted: #7A6F5F;
  --ep-accent: #B8510E;
  --ep-accent-soft: #D97B3E;
  --ep-good: #5A7F3E;
  --ep-good-soft: #E6EEDC;
  --ep-bad: #A63030;
  --ep-bad-soft: #F2DDDD;
  --ep-line: #D6CCB5;
  --ep-line-soft: #E2D9C6;
  --ep-white: #FBF6ED;
  --ep-serif: 'Instrument Serif', Georgia, serif;
  --ep-sans: 'Geist', -apple-system, BlinkMacSystemFont, sans-serif;
  --ep-mono: 'JetBrains Mono', ui-monospace, monospace;

  min-height: 100vh;
  background-color: var(--ep-ivory);
  color: var(--ep-ink);
  font-family: var(--ep-sans);
  font-size: 16px;
  line-height: 1.55;
  position: relative;
  overflow-x: hidden;
}

.ep-grain {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  opacity: 0.35;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/><feColorMatrix values='0 0 0 0 0.4, 0 0 0 0 0.33, 0 0 0 0 0.25, 0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}

.ep-container {
  position: relative;
  z-index: 2;
  max-width: 860px;
  margin: 0 auto;
  padding: 56px 28px 96px;
}

/* ─── Shared typography ─── */
.ep-display {
  font-family: var(--ep-serif);
  font-size: clamp(48px, 8vw, 96px);
  font-weight: 400;
  line-height: 0.95;
  letter-spacing: -0.02em;
  margin: 0;
  color: var(--ep-ink);
}
.ep-display em {
  font-style: italic;
  color: var(--ep-accent);
}

.ep-eyebrow {
  font-family: var(--ep-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ep-accent);
  margin-bottom: 20px;
}

.ep-lede {
  font-size: 18px;
  line-height: 1.55;
  color: var(--ep-ink-2);
  max-width: 560px;
  margin-top: 24px;
}
.ep-lede strong {
  color: var(--ep-ink);
  font-weight: 600;
}

kbd {
  font-family: var(--ep-mono);
  font-size: 10px;
  background: var(--ep-white);
  border: 1px solid var(--ep-line);
  padding: 2px 6px;
  border-radius: 3px;
  box-shadow: 0 1px 0 var(--ep-line);
  color: var(--ep-ink-2);
}

/* ─── LANDING ─── */
.ep-landing {
  animation: ep-fade-up 0.6s ease both;
}
.ep-landing-header {
  padding: 48px 0 56px;
  border-bottom: 1px solid var(--ep-line);
}

.ep-stat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  margin: 40px 0;
  border-top: 1px solid var(--ep-line);
  border-bottom: 1px solid var(--ep-line);
}
@media (max-width: 640px) {
  .ep-stat-grid { grid-template-columns: repeat(2, 1fr); }
}
.ep-stat {
  padding: 24px 20px;
  border-right: 1px solid var(--ep-line);
}
.ep-stat:last-child { border-right: none; }
@media (max-width: 640px) {
  .ep-stat:nth-child(2n) { border-right: none; }
  .ep-stat:nth-child(1), .ep-stat:nth-child(2) { border-bottom: 1px solid var(--ep-line); }
}
.ep-stat-label {
  font-family: var(--ep-mono);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ep-muted);
  margin-bottom: 10px;
}
.ep-stat-value {
  font-family: var(--ep-serif);
  font-size: 44px;
  line-height: 1;
  font-weight: 400;
  color: var(--ep-ink);
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.ep-stat-accent .ep-stat-value { color: var(--ep-accent); }
.ep-stat-unit {
  font-family: var(--ep-sans);
  font-size: 13px;
  font-weight: 400;
  color: var(--ep-muted);
  letter-spacing: 0;
}

.ep-rules {
  margin: 48px 0;
}
.ep-rules-title {
  font-family: var(--ep-mono);
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ep-muted);
  margin-bottom: 20px;
}
.ep-rules-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 14px;
}
.ep-rules-list li {
  display: flex;
  gap: 18px;
  padding: 14px 0;
  border-bottom: 1px solid var(--ep-line-soft);
  font-size: 16px;
  line-height: 1.55;
  color: var(--ep-ink-2);
}
.ep-rules-list li strong { color: var(--ep-ink); font-weight: 600; }
.ep-rule-num {
  font-family: var(--ep-mono);
  font-size: 11px;
  font-weight: 500;
  color: var(--ep-accent);
  letter-spacing: 0.12em;
  min-width: 24px;
  padding-top: 3px;
}

.ep-cta-wrap {
  margin-top: 48px;
  padding-top: 40px;
  border-top: 1px solid var(--ep-line);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
}

.ep-cta {
  font-family: var(--ep-sans);
  font-size: 16px;
  font-weight: 500;
  background: var(--ep-ink);
  color: var(--ep-ivory);
  border: none;
  padding: 18px 32px;
  border-radius: 2px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  transition: all 0.2s ease;
  letter-spacing: -0.01em;
}
.ep-cta:hover {
  background: var(--ep-accent);
  transform: translateY(-1px);
}
.ep-cta-hint {
  font-family: var(--ep-mono);
  font-size: 11px;
  color: var(--ep-muted);
  letter-spacing: 0.04em;
}

/* ─── QUIZ ─── */
.ep-quiz { animation: ep-fade-up 0.4s ease both; }

.ep-topbar {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding: 20px 0 16px;
}
.ep-topbar-label {
  font-family: var(--ep-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: var(--ep-muted);
  margin-bottom: 4px;
}
.ep-topbar-right { text-align: right; }
.ep-topbar-value {
  font-family: var(--ep-serif);
  font-size: 32px;
  line-height: 1;
}
.ep-q-current { color: var(--ep-accent); }
.ep-q-sep { color: var(--ep-line); margin: 0 4px; }
.ep-q-total { color: var(--ep-muted); font-size: 22px; }

.ep-timer {
  font-family: var(--ep-mono);
  font-size: 26px;
  font-weight: 500;
  color: var(--ep-ink);
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
  transition: color 0.3s;
}
.ep-timer-low { color: var(--ep-accent); }
.ep-timer-crit { color: var(--ep-bad); animation: ep-pulse 1s ease-in-out infinite; }

.ep-progress-wrap {
  height: 2px;
  background: var(--ep-line-soft);
  border-radius: 0;
  overflow: hidden;
  margin-bottom: 40px;
}
.ep-progress-bar {
  height: 100%;
  background: var(--ep-accent);
  transition: width 0.3s ease;
}

.ep-qcard {
  animation: ep-qfade 0.35s ease;
}
.ep-qlabel {
  font-family: var(--ep-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: var(--ep-accent);
  margin-bottom: 14px;
}
.ep-qtext {
  font-family: var(--ep-serif);
  font-size: clamp(26px, 4vw, 36px);
  line-height: 1.2;
  font-weight: 400;
  color: var(--ep-ink);
  letter-spacing: -0.01em;
  margin: 0 0 40px;
}

.ep-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ep-option {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 18px 20px;
  background: var(--ep-white);
  border: 1px solid var(--ep-line);
  border-radius: 2px;
  cursor: pointer;
  text-align: left;
  font-family: var(--ep-sans);
  font-size: 16px;
  line-height: 1.5;
  color: var(--ep-ink-2);
  transition: all 0.15s ease;
  position: relative;
}
.ep-option:hover {
  border-color: var(--ep-ink-2);
  background: var(--ep-ivory);
  transform: translateX(2px);
}
.ep-option-selected {
  border-color: var(--ep-accent);
  background: #F9EBDC;
  color: var(--ep-ink);
}
.ep-option-letter {
  font-family: var(--ep-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--ep-muted);
  background: var(--ep-ivory);
  border: 1px solid var(--ep-line);
  padding: 4px 9px;
  border-radius: 2px;
  min-width: 28px;
  text-align: center;
  flex-shrink: 0;
}
.ep-option-selected .ep-option-letter {
  background: var(--ep-accent);
  color: var(--ep-ivory);
  border-color: var(--ep-accent);
}
.ep-option-text { flex: 1; }
.ep-option-mark {
  color: var(--ep-accent);
  margin-top: 3px;
  flex-shrink: 0;
}

/* Nav bar */
.ep-navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-top: 36px;
  padding-top: 28px;
  border-top: 1px solid var(--ep-line);
}
.ep-nav-btn {
  font-family: var(--ep-sans);
  font-size: 14px;
  font-weight: 500;
  background: transparent;
  color: var(--ep-ink-2);
  border: 1px solid var(--ep-line);
  padding: 11px 18px;
  border-radius: 2px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.15s ease;
}
.ep-nav-btn:hover:not(:disabled) {
  border-color: var(--ep-ink);
  color: var(--ep-ink);
}
.ep-nav-btn:disabled { opacity: 0.35; cursor: not-allowed; }
.ep-nav-btn-primary {
  background: var(--ep-accent);
  color: var(--ep-ivory);
  border-color: var(--ep-accent);
}
.ep-nav-btn-primary:hover:not(:disabled) {
  background: #9F4309;
  color: var(--ep-ivory);
}
.ep-nav-center { font-size: 13px; color: var(--ep-muted); font-family: var(--ep-mono); }
.ep-nav-stat strong { color: var(--ep-ink); font-weight: 600; }
@media (max-width: 560px) {
  .ep-nav-center { display: none; }
}

/* Question map */
.ep-qmap { margin-top: 40px; padding-top: 28px; border-top: 1px solid var(--ep-line-soft); }
.ep-qmap-title {
  font-family: var(--ep-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: var(--ep-muted);
  margin-bottom: 14px;
}
.ep-qmap-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
  gap: 6px;
}
.ep-qmap-cell {
  font-family: var(--ep-mono);
  font-size: 12px;
  font-weight: 500;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid var(--ep-line);
  color: var(--ep-muted);
  cursor: pointer;
  transition: all 0.15s ease;
  border-radius: 2px;
}
.ep-qmap-cell:hover { border-color: var(--ep-ink); color: var(--ep-ink); }
.ep-qmap-answered {
  background: var(--ep-ink);
  color: var(--ep-ivory);
  border-color: var(--ep-ink);
}
.ep-qmap-current {
  outline: 2px solid var(--ep-accent);
  outline-offset: 2px;
}

/* Modal */
.ep-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(26, 22, 17, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  animation: ep-fade 0.2s ease;
  padding: 20px;
}
.ep-modal {
  background: var(--ep-ivory);
  border-radius: 4px;
  padding: 32px;
  max-width: 440px;
  width: 100%;
  box-shadow: 0 20px 60px rgba(0,0,0,0.25);
  animation: ep-fade-up 0.25s ease;
}
.ep-modal-title {
  font-family: var(--ep-serif);
  font-size: 28px;
  line-height: 1.15;
  color: var(--ep-ink);
  margin-bottom: 12px;
}
.ep-modal-text { font-size: 15px; color: var(--ep-ink-2); margin-bottom: 24px; }
.ep-modal-text strong { color: var(--ep-ink); font-weight: 600; }
.ep-modal-warn {
  margin-top: 12px;
  padding: 12px 14px;
  background: var(--ep-bad-soft);
  border-left: 2px solid var(--ep-bad);
  color: var(--ep-bad);
  font-size: 13px;
}
.ep-modal-actions { display: flex; gap: 10px; justify-content: flex-end; }
.ep-btn-primary, .ep-btn-secondary {
  font-family: var(--ep-sans);
  font-size: 14px;
  font-weight: 500;
  padding: 11px 20px;
  border-radius: 2px;
  cursor: pointer;
  border: 1px solid var(--ep-line);
  transition: all 0.15s ease;
}
.ep-btn-primary { background: var(--ep-ink); color: var(--ep-ivory); border-color: var(--ep-ink); }
.ep-btn-primary:hover { background: var(--ep-accent); border-color: var(--ep-accent); }
.ep-btn-secondary { background: transparent; color: var(--ep-ink-2); }
.ep-btn-secondary:hover { border-color: var(--ep-ink); color: var(--ep-ink); }

/* ─── RESULTS ─── */
.ep-results { animation: ep-fade-up 0.5s ease both; }

.ep-verdict {
  padding: 56px 0 48px;
  text-align: center;
  border-bottom: 1px solid var(--ep-line);
  position: relative;
}
.ep-verdict-eyebrow {
  font-family: var(--ep-mono);
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--ep-muted);
  margin-bottom: 20px;
}
.ep-verdict-headline {
  font-family: var(--ep-serif);
  font-size: clamp(42px, 7vw, 76px);
  font-weight: 400;
  line-height: 0.95;
  letter-spacing: -0.02em;
  margin: 0 0 36px;
}
.ep-verdict-pass .ep-verdict-headline em { color: var(--ep-good); font-style: italic; }
.ep-verdict-fail .ep-verdict-headline em { color: var(--ep-bad); font-style: italic; }

.ep-verdict-score {
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 36px;
  margin: 20px 0 24px;
  flex-wrap: wrap;
}
.ep-score-main { font-family: var(--ep-serif); line-height: 1; display: flex; align-items: baseline; }
.ep-score-num { font-size: 96px; color: var(--ep-ink); }
.ep-verdict-pass .ep-score-num { color: var(--ep-good); }
.ep-verdict-fail .ep-score-num { color: var(--ep-bad); }
.ep-score-slash { font-size: 52px; color: var(--ep-line); margin: 0 6px; }
.ep-score-total { font-size: 52px; color: var(--ep-muted); }
.ep-score-pct {
  font-family: var(--ep-serif);
  line-height: 1;
  display: flex;
  align-items: baseline;
  border-left: 1px solid var(--ep-line);
  padding-left: 36px;
}
@media (max-width: 560px) {
  .ep-score-pct { border-left: none; padding-left: 0; }
}
.ep-pct-num { font-size: 72px; color: var(--ep-ink); }
.ep-pct-sign { font-size: 36px; color: var(--ep-muted); margin-left: 4px; }

.ep-verdict-sub { font-size: 14px; color: var(--ep-muted); margin-top: 12px; }
.ep-verdict-sub strong { color: var(--ep-ink); font-weight: 600; }

.ep-res-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  margin: 36px 0;
  border-bottom: 1px solid var(--ep-line);
}
@media (max-width: 640px) {
  .ep-res-stats { grid-template-columns: repeat(2, 1fr); }
}
.ep-res-stat {
  padding: 20px 16px;
  border-right: 1px solid var(--ep-line-soft);
}
.ep-res-stat:last-child { border-right: none; }
@media (max-width: 640px) {
  .ep-res-stat:nth-child(2n) { border-right: none; }
  .ep-res-stat:nth-child(1), .ep-res-stat:nth-child(2) { border-bottom: 1px solid var(--ep-line-soft); }
}
.ep-res-stat-label {
  font-family: var(--ep-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ep-muted);
  margin-bottom: 8px;
}
.ep-res-stat-value {
  font-family: var(--ep-serif);
  font-size: 32px;
  line-height: 1;
  color: var(--ep-ink);
}

.ep-review { margin-top: 48px; }
.ep-review-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  gap: 16px;
  flex-wrap: wrap;
}
.ep-review-title {
  font-family: var(--ep-serif);
  font-size: 36px;
  font-weight: 400;
  line-height: 1;
  margin: 0;
  letter-spacing: -0.01em;
}
.ep-review-filter { display: flex; gap: 6px; }
.ep-chip {
  font-family: var(--ep-mono);
  font-size: 11px;
  letter-spacing: 0.04em;
  padding: 8px 14px;
  background: transparent;
  border: 1px solid var(--ep-line);
  color: var(--ep-muted);
  cursor: pointer;
  border-radius: 2px;
  transition: all 0.15s ease;
}
.ep-chip:hover { color: var(--ep-ink); border-color: var(--ep-ink-2); }
.ep-chip-active { background: var(--ep-ink); color: var(--ep-ivory); border-color: var(--ep-ink); }

.ep-empty {
  padding: 48px 24px;
  text-align: center;
  font-family: var(--ep-serif);
  font-size: 22px;
  color: var(--ep-muted);
}

.ep-review-list { display: flex; flex-direction: column; gap: 20px; }
.ep-review-item {
  padding: 22px;
  border: 1px solid var(--ep-line);
  border-radius: 2px;
  background: var(--ep-white);
}
.ep-review-bad { border-left: 3px solid var(--ep-bad); }
.ep-review-ok { border-left: 3px solid var(--ep-good); }
.ep-review-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.ep-review-num {
  font-family: var(--ep-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ep-muted);
}
.ep-review-badge {
  font-family: var(--ep-mono);
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 2px;
}
.ep-badge-ok { background: var(--ep-good-soft); color: var(--ep-good); }
.ep-badge-bad { background: var(--ep-bad-soft); color: var(--ep-bad); }
.ep-review-q {
  font-family: var(--ep-serif);
  font-size: 20px;
  line-height: 1.35;
  color: var(--ep-ink);
  margin-bottom: 16px;
}
.ep-review-opts { display: flex; flex-direction: column; gap: 6px; }
.ep-review-opt {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 11px 14px;
  font-size: 14px;
  line-height: 1.5;
  color: var(--ep-muted);
  border: 1px solid transparent;
  border-radius: 2px;
  background: var(--ep-ivory);
}
.ep-review-opt-letter {
  font-family: var(--ep-mono);
  font-size: 11px;
  font-weight: 500;
  color: var(--ep-muted);
  flex-shrink: 0;
  min-width: 18px;
}
.ep-review-opt-text { flex: 1; }
.ep-review-opt-correct {
  background: var(--ep-good-soft);
  color: var(--ep-ink);
  border-color: #B8CA9F;
}
.ep-review-opt-correct .ep-review-opt-letter { color: var(--ep-good); }
.ep-review-opt-chosen-wrong {
  background: var(--ep-bad-soft);
  color: var(--ep-ink);
  border-color: #D9A8A8;
}
.ep-review-opt-chosen-wrong .ep-review-opt-letter { color: var(--ep-bad); }
.ep-review-opt-tag {
  font-family: var(--ep-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ep-good);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  align-self: center;
}
.ep-review-opt-tag-wrong { color: var(--ep-bad); }

.ep-res-actions {
  margin-top: 40px;
  padding-top: 32px;
  border-top: 1px solid var(--ep-line);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

/* Animations */
@keyframes ep-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes ep-fade-up {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes ep-qfade {
  from { opacity: 0; transform: translateX(8px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes ep-pulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.6; }
}
`;
