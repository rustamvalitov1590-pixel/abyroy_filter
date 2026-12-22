/**
 * ABYROY FILTER COMPANY — INTERACTIVE CLIENT APPLICATION
 * City: Aktau, Mangystau Region, Kazakhstan
 * Features:
 * - Complete Russian & Kazakh Bilingual i18n with LocalStorage persistence
 * - Real-time Aktau (UTC+5) Master Availability Indicator
 * - Live Canvas 2D Water Clarity & Particle Physics Simulator (TDS Lab)
 * - Aktau Microdistrict Quick Presets with Auto-Prefill into Modal
 * - Interactive 6-Stage Water Purification Pipeline Inspector
 * - Sliding-Pill Catalog Filter Tabs & Bilingual Product Specs Modal
 * - Savings + 19L Bottle Weight Visualizer Calculator
 * - Scroll Progress Bar, Circular Back-to-Top Ring, Reveal & Counter Animations
 * - Gentle KZ Phone Formatter & Pre-composed WhatsApp Lead Routing
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. BILINGUAL DICTIONARY (RUSSIAN & KAZAKH)
     ========================================================================== */
  const translations = {
    ru: {
      utilitySlot: "Актау · Сегодня свободны 2 окна на бесплатный выезд и TDS-анализ воды",
      utilitySlotEvening: "Актау · Принимаем заявки на завтра с 09:00 — бесплатный TDS-анализ воды",
      utilityAddr: "15 мкр, ЖК «Оазис» · 09:00–20:00",
      claimDiscount: "Записаться в WhatsApp",
      companyTagline: "Актау · Инженерия чистой воды",
      navTds: "Вода в Актау",
      navCatalog: "Каталог",
      navAbout: "6 ступеней",
      navCalc: "Калькулятор",
      navService: "Сервис",
      navReviews: "Отзывы",
      navContacts: "Контакты",
      onlineNow: "Отвечаем за 2 минуты",
      selectLanguage: "Язык / Тіл:",
      writeWhatsApp: "Написать в WhatsApp",
      heroBadge: "АКТАУ · ТУРЕЦКИЕ КОМПЛЕКТУЮЩИЕ · ГАРАНТИЯ 5 ЛЕТ",
      heroTitle: "Живая чистая вода из вашего крана — <em class=\"serif-em\">без накипи и тяжёлых бутылей</em>",
      heroSubtitle: "Устанавливаем 6-ступенчатые системы обратного осмоса с минерализацией, адаптированные под воду Мангистау. Чайник остаётся зеркально чистым, а вода на вкус как мягкий родник.",
      kaspiZero: "Рассрочка 0-0-12 и Kaspi Red",
      kaspiPerMonth: "От 4 830 ₸ в месяц без первого взноса и переплат",
      btnCalculate: "Рассчитать выгоду",
      btnFreeTest: "Бесплатный TDS-тест дома",
      feat1: "Гарантия 5 лет",
      feat2: "Сервис до 15 лет",
      feat3: "Монтаж за 45 минут",
      feat4: "Бесплатная доставка по Актау",
      heroTapLbl: "Кран Актау",
      heroCleanLbl: "После ABYROY",
      heroTelemetryNote: "Очистка 99.8% · Минерализация Ca, Mg, K",
      statClients: "Довольных семей в Актау и Мангистау",
      statWarranty: "Официальной заводской гарантии с печатью",
      statService: "Непрерывной сервисной поддержки и склада",
      statTest: "Выезд мастера, замер воды и установка",
      tagWaterTest: "01 / ЛАБОРАТОРИЯ ВОДЫ АКТАУ",
      titleTds: "Какую воду вы наливаете <em class=\"serif-em\">в чайник</em> каждый день?",
      descTds: "Из-за опреснения и износа магистральных труб водопроводная вода в Актау содержит избыточные соли жёсткости, хлор и ржавчину. Выберите свой микрорайон или передвиньте ползунок — посмотрите, что меняется в стакане.",
      districtPrompt: "Выберите источник или микрорайон:",
      dist1: "1–15 мкр (кран)",
      dist2: "16–35 мкр (кран)",
      dist3: "Приморский / Акшукур",
      dist4: "Бутыль 19 л",
      dist5: "После ABYROY",
      liveSimTag: "LIVE СИМУЛЯЦИЯ ПРОБЫ",
      kettleLbl: "Накипь в чайнике за 30 дней:",
      sliderLabel: "Передвиньте ползунок жёсткости:",
      btnPurifyDemo: "Очистить через ABYROY →",
      ppmScale1: "10–50 ppm<br>Эталон RO",
      ppmScale2: "120–200 ppm<br>Бутыли",
      ppmScale3: "350–600 ppm<br>Кран Актау",
      tapWaterTitle: "Из крана в Актау",
      tap1: "Белый известковый налёт на чайнике уже через 2 дня",
      tap2: "Хлорный привкус и технический запах старых труб",
      tap3: "Лишняя нагрузка на почки и чувствительную кожу детей",
      filteredWaterTitle: "После ABYROY",
      clean1: "Чайник и кофемашина остаются зеркально чистыми",
      clean2: "Мягкий родниковый вкус после кокосового угля",
      clean3: "Насыщение биодоступными ионами Ca²⁺, Mg²⁺, K⁺",
      calloutTitle: "Узнайте точный TDS именно вашей воды — бесплатно",
      calloutDesc: "Мастер приедет с калиброванным тестером в любой микрорайон Актау, сделает замер при вас и ответит на вопросы без навязывания.",
      btnBookTest: "Заказать бесплатный замер",
      tagCatalog: "02 / МОДЕЛЬНЫЙ РЯД",
      titleCatalog: "Системы с турецкими <em class=\"serif-em\">комплектующими</em>",
      descCatalog: "Каждая установка собрана с учётом актауской воды: усиленные пищевые колбы держат гидроудары, а мембраны задерживают 99.8% примесей.",
      tabAll: "Все модели",
      tabHome: "Для квартир",
      tabCottage: "Для коттеджей",
      tabBusiness: "Для бизнеса",
      badgeReliable: "Надёжный базовый выбор",
      badgeHit: "Хит в Актау",
      badgeSmart: "Smart Корпус",
      badgeHighPower: "Высокая мощность",
      p1Reviews: "142 отзыва",
      p1Desc: "Классическая 5-ступенчатая система обратного осмоса под мойку. Убирает соли, хлор, ржавчину и накипь.",
      p1Spec1: "5 ступеней очистки",
      p1Spec2: "Бак 8–12 л",
      p1Spec3: "Мембрана 75 GPD",
      p1Inst: "от 4 830 ₸/мес",
      p2Reviews: "389 отзывов",
      p2Desc: "6 ступеней с био-минерализатором и встроенной помпой для верхних этажей. Идеальный родниковый вкус.",
      p2Spec1: "6 ступеней + Минерализатор",
      p2Spec2: "Помпа высокого давления",
      p2Spec3: "Мембрана 80 GPD",
      p2Inst: "от 6 500 ₸/мес",
      p3Reviews: "94 отзыва",
      p3Desc: "Закрытый дизайнерский бокс с LED-дисплеем TDS чистоты воды и датчиком защиты от протечек AquaStop.",
      p3Spec1: "7 ступеней + Биокерамика",
      p3Spec2: "LED дисплей TDS",
      p3Spec3: "Защита от протечек",
      p3Inst: "от 9 580 ₸/мес",
      p4Reviews: "61 отзыв",
      p4Desc: "Производительная система для частных домов, кофеен, ресторанов и офисов — от 400 до 800 л чистой воды в сутки.",
      p4Spec1: "400–800 л/сутки",
      p4Spec2: "2–4 мембраны",
      p4Spec3: "Для бизнеса и коттеджей",
      p4Price: "от 165 000 ₸",
      p4Inst: "от 13 750 ₸/мес",
      btnOrderNow: "Заказать с установкой",
      btnDetails: "Подробные характеристики →",
      btnGetConsult: "Получить расчёт",
      giftNoteTitle: "В стоимость уже входит полный комплект под ключ:",
      giftNoteDesc: "хромированный кран на мойку, накопительный бак, оригинальные турецкие картриджи, фитинги John Guest и аккуратная установка мастером по Актау.",
      tagTech: "03 / АНАТОМИЯ ОЧИСТКИ",
      titleTech: "Как 480 ppm превращаются <em class=\"serif-em\">в 18 ppm</em> за 6 ступеней",
      descTech: "Нажимайте на ступени ниже, чтобы проследить путь капли воды: от ржавой магистральной трубы до мягкого родникового вкуса в вашем стакане.",
      stagePrev: "Назад",
      stageNext: "Следующая ступень",
      inspPpmLabel: "Показатель на выходе",
      safeMaterialsEyebrow: "СЕРТИФИКАЦИЯ И МАТЕРИАЛЫ",
      safeMaterialsTitle: "Первичный пищевой пластик без BPA и защита от гидроударов",
      safeMaterialsDesc: "Все колбы Abyroy отливаются из первичного пищевого полипропилена без бисфенола-А. Быстросъёмные фитинги John Guest с двойным уплотнением держат перепады давления в домах Актау без риска протечки.",
      tagCalc: "04 / КАЛЬКУЛЯТОР ВЫГОДЫ",
      titleCalc: "Сколько денег и <em class=\"serif-em\">тонн воды</em> вы сэкономите за год",
      descCalc: "Ответьте на 3 коротких вопроса — мы подберём оптимальную модель и честно покажем окупаемость по сравнению с 19-литровыми бутылями в Актау.",
      q1Title: "Где планируете установить фильтр?",
      q1Opt1Title: "Квартира в Актау",
      q1Opt1Sub: "Компактно под мойку",
      q1Opt2Title: "Частный дом / Коттедж",
      q1Opt2Sub: "Повышенный расход",
      q1Opt3Title: "Офис / Кофейня",
      q1Opt3Sub: "Для гостей и команды",
      q2Title: "Сколько человек пьют воду дома?",
      q2Opt1Title: "1–2 человека",
      q2Opt1Sub: "Базовый расход",
      q2Opt2Title: "3–4 человека",
      q2Opt2Sub: "Семья с детьми",
      q2Opt3Title: "5+ человек",
      q2Opt3Sub: "Большая семья и гости",
      q3Title: "Сколько 19-литровых бутылей заказываете в месяц?",
      bottlesPerMonth: "бутылей в месяц",
      weightSavedPrefix: "Это",
      weightSavedSuffix: "в год на ваших руках",
      tickMin: "2 шт (мин)",
      tickMid: "15 шт",
      tickMax: "30 шт (макс)",
      resBadge: "РЕКОМЕНДОВАННАЯ СИСТЕМА",
      yearlySavingsTitle: "Чистая экономия за первый год",
      savingsFormula: "На привозную воду уходит около <span id=\"currentSpent\">144 000 ₸</span> в год. Фильтр окупается за <span id=\"paybackMonths\">6.5 мес.</span>, а дальше литр чистой воды стоит копейки.",
      cbBottles: "Привозные бутыли (1 год)",
      cbFilter: "Обслуживание ABYROY (1 год)",
      perk1: "Больше не нужно таскать тяжёлые 19 кг бутыли",
      perk2: "Питьевая вода 24/7 для готовки, чая и детей",
      perk3: "Бесплатная доставка и монтаж в Актау за 45 минут",
      perk4: "Скидка 10% при оформлении заявки сегодня",
      btnClaimDiscount: "Зафиксировать скидку 10% и заказать",
      tagService: "05 / ЗАБОТА ПОСЛЕ УСТАНОВКИ",
      titleService: "Мы помним о замене картриджей <em class=\"serif-em\">за вас</em>",
      descService: "Вам не нужно держать даты в голове. Мы ведём личную сервисную карточку каждого дома в Актау и заранее звоним, когда подходит срок профилактики.",
      masterQuote: "«Приезжаем в бахилах, замеряем TDS при вас до и после установки, оставляем кухню чище, чем была.»",
      masterName: "Бахытжан · Старший мастер",
      masterRole: "8 лет монтажа и сервиса в Актау",
      s1Title: "Плановые напоминания раз в 6 месяцев",
      s1Desc: "Оператор связывается заранее и подбирает удобное для вас время визита мастера.",
      s2Title: "Выезд мастера по всему городу за 1 час",
      s2Desc: "Обслуживаем все микрорайоны Актау: 1–35 мкр, Приморский, Акшукур и Баскудук.",
      s3Title: "Бесплатная санитарная промывка колб",
      s3Desc: "При каждой замене картриджей мастер дезинфицирует колбы и проверяет давление в баке.",
      btnOrderService: "Вызвать мастера на сервис / замену картриджей",
      tagWhy: "06 / ПРИНЦИПЫ РАБОТЫ",
      titleWhy: "Почему Актау доверяет <em class=\"serif-em\">Abyroy Filter</em>",
      whyLead: "Без скрытых доплат, дешёвых аналогов и пропавших после продажи номеров. Всё честно и прозрачно.",
      why1Title: "5 лет официальной гарантии",
      why1Desc: "Выдаём гарантийный талон с печатью компании на корпус, помпу, кран и все рабочие узлы.",
      why2Title: "Доставка и монтаж — 0 ₸",
      why2Desc: "Привезём оборудование и аккуратно установим за 45 минут без пыли, шума и протечек.",
      why3Title: "Kaspi Рассрочка 0-0-12",
      why3Desc: "Ставите фильтр сегодня — оплачиваете равными частями до 12 месяцев без комиссий.",
      why4Title: "Турецкие комплектующие",
      why4Desc: "Пищевые колбы повышенной прочности, мембраны премиум-класса и двойные уплотнители.",
      why5Title: "Честный TDS-замер при вас",
      why5Desc: "Замеряем воду из крана до монтажа и сразу после, чтобы вы своими глазами увидели цифры.",
      why6Title: "Живой офис и склад в 15 мкр",
      why6Desc: "Все оригинальные картриджи, мембраны и запчасти всегда в наличии в ЖК «Оазис».",
      tagReviews: "07 / ОТЗЫВЫ ЖИТЕЛЕЙ АКТАУ",
      titleReviews: "Истории семей, которые забыли <em class=\"serif-em\">о накипи</em>",
      descReviews: "Более 4 800 квартир и домов по всему Мангистау уже перешли на собственную чистую воду.",
      rev1Loc: "г. Актау · 14 мкр",
      rev1: "«В Актау вода всегда была больной темой — накипь в чайнике образовывалась буквально за 3 дня. Установили Abyroy Premium 6 с минерализатором. Теперь чайник кристально чистый, а вода на вкус как родниковая. Спасибо мастеру за быстрый и чистый монтаж!»",
      rev1Tag: "Abyroy Premium Mineral 6",
      rev2Loc: "г. Актау · 27 мкр",
      rev2: "«Раньше муж постоянно таскал 19-литровые бутылки на 4 этаж. Решили взять через Kaspi рассрочку на 12 месяцев — платёж небольшой, а вода теперь всегда под рукой. Готовлю детям супы и каши только на ней. Очень довольны сервисом.»",
      rev2Tag: "Abyroy Classic Eco 5",
      rev3Loc: "Актау · ЖК Green Park",
      rev3: "«Заказал smart-систему в закрытом корпусе. Выглядит аккуратно, на дисплее сразу показывает чистоту воды. При установке мастер замерил воду из крана — было 470 ppm, а после фильтра стало 16 ppm. Разница колоссальная.»",
      rev3Tag: "Abyroy Smart Digital 7 Box",
      igFollowSub: "Живые видео реальных установок в Актау, замеры TDS-метром и отзывы наших клиентов без фильтров.",
      tagFaq: "08 / ВОПРОСЫ И ОТВЕТЫ",
      titleFaq: "Частые <em class=\"serif-em\">вопросы</em> перед установкой",
      faqLead: "Если вашего вопроса нет в списке — напишите нам в WhatsApp, инженер ответит за пару минут.",
      faqAskBtn: "Задать вопрос инженеру",
      faq1Q: "Сколько времени занимает установка фильтра?",
      faq1A: "Установка занимает в среднем 40–50 минут. Мастер аккуратно врезается в водопровод, ставит отдельный кран для питьевой воды на мойку и подключает накопительный бак. Никакого мусора и протечек.",
      faq2Q: "Как часто нужно менять картриджи?",
      faq2A: "Первые три картриджа предварительной очистки рекомендуется менять каждые 5–6 месяцев. Мембрана обратного осмоса и минерализатор служат от 1.5 до 2 лет. Наша служба сервиса сама напомнит вам о сроках замены.",
      faq3Q: "Что делать, если в доме слабое давление воды?",
      faq3A: "В наших системах предусмотрены комплектации со встроенной бесшумной помпой (насосом повышения давления). Она гарантирует стабильную фильтрацию даже на верхних этажах старых и новых домов Актау.",
      faq4Q: "Как оформить рассрочку через Kaspi?",
      faq4A: "Очень просто: после установки и проверки воды мастер выставляет счёт в мобильном приложении Kaspi (Kaspi QR или удалённо). Вы выбираете 3, 6 или 12 месяцев без первого взноса и переплат.",
      faq5Q: "Не вымывает ли обратный осмос все полезные минералы?",
      faq5A: "Мембрана действительно очищает воду до молекулярного уровня. Поэтому в системы Abyroy установлен шестой блок — био-минерализатор, который насыщает воду физиологически нужными ионами кальция, магния и калия.",
      tagContacts: "09 / ШОУРУМ И ЗАЯВКА",
      titleContacts: "Приезжайте попробовать воду <em class=\"serif-em\">лично</em>",
      descContacts: "Угостим очищенной водой, покажем системы в разрезе, сравним модели и подберём решение под вашу кухню.",
      addrLabel: "Адрес шоурума",
      addrVal: "г. Актау, 15-й микрорайон, здание 69 (ЖК «Оазис», 1 этаж)",
      workHoursLabel: "Режим работы",
      workHoursVal: "Ежедневно с 09:00 до 20:00 (без выходных)",
      phonesLabel: "Телефоны отделов",
      chipMain: "Основной · WhatsApp",
      chipService: "Сервис и склад",
      chipSales: "Отдел продаж",
      chatWhatsApp: "Написать в WhatsApp",
      btnRoute: "Открыть маршрут в 2GIS",
      fastFormTag: "БЫСТРАЯ СВЯЗЬ",
      fastFormTitle: "Оставьте заявку онлайн",
      fastFormDesc: "Мастер перезвонит в течение 10 минут, ответит на вопросы и закрепит за вами скидку 10%.",
      labelName: "Ваше имя",
      labelPhone: "Телефон / WhatsApp",
      labelMicrodistrict: "Микрорайон или адрес в Актау",
      btnSendInquiry: "Отправить заявку",
      privacyNotice: "Без спама и назойливых звонков — только по вашей заявке.",
      successTitle: "Заявка успешно отправлена",
      successDesc: "Спасибо! Наш специалист уже готовится набрать ваш номер. Можно также сразу открыть чат в WhatsApp.",
      openWhatsApp: "Открыть WhatsApp",
      footerDesc: "Официальная дистрибуция, установка и сервисное обслуживание бытовых и коммерческих систем фильтрации воды в Актау и Мангистауской области.",
      fNavTitle: "Разделы",
      fModelsTitle: "Системы очистки",
      fContactsTitle: "Контакты в Актау",
      fModel5: "Сменные комплекты картриджей",
      footerAddr: "г. Актау, 15 мкр, здание 69 (ЖК «Оазис»)",
      footerHours: "Ежедневно 09:00 — 20:00",
      footerCopy: "© 2026 Abyroy Filter Company (Абырой фильтр Актау). Все права защищены.",
      footerCredit: "Чистая вода в домах Актау и Мангистау",
      mTestTitle: "Бесплатный TDS-анализ воды у вас дома",
      mTestSub: "Мастер приедет с калиброванным тестером, замерит жёсткость воды и ответит на вопросы без обязательств.",
      btnSubmitTest: "Записаться на бесплатный выезд",
      labelPayment: "Способ оплаты",
      btnConfirmOrder: "Подтвердить заказ",
      mServiceTitle: "Вызов мастера на сервис и замену картриджей",
      mServiceSub: "Оригинальные картриджи всегда в наличии на складе в 15 мкр для любых систем осмоса.",
      labelServiceType: "Что необходимо сделать?",
      btnSendService: "Отправить заявку мастеру",
      phName: "Например: Арман",
      phEnterName: "Введите имя",
      phAddress: "Например: 14 мкр, 23 дом",
      optKaspiInst: "Kaspi Рассрочка 0-0-12 (без переплат)",
      optKaspiRed: "Kaspi Red (на 3 месяца)",
      optCashQr: "Kaspi QR / Оплата при получении",
      optSrv1: "Замена 3-х предфильтров (механика + 2 угля)",
      optSrv2: "Полная замена комплекта (все ступени + минерализатор)",
      optSrv3: "Диагностика системы / Устранить протечку или слабый напор",
      optSrv4: "Демонтаж и перенос фильтра на новую квартиру"
    },
    kz: {
      utilitySlot: "Ақтау · Бүгін шебердің тегін келуіне және TDS-талдауға 2 бос уақыт бар",
      utilitySlotEvening: "Ақтау · Ертең 09:00-ден бастап тегін TDS-тексеруге өтінім қабылдаймыз",
      utilityAddr: "15 мкр, «Оазис» ТК · 09:00–20:00",
      claimDiscount: "WhatsApp арқылы жазылу",
      companyTagline: "Ақтау · Таза су инженериясы",
      navTds: "Ақтау суы",
      navCatalog: "Каталог",
      navAbout: "6 саты",
      navCalc: "Есептегіш",
      navService: "Қызмет",
      navReviews: "Пікірлер",
      navContacts: "Байланыс",
      onlineNow: "2 минутта жауап береміз",
      selectLanguage: "Тілді таңдаңыз:",
      writeWhatsApp: "WhatsApp-қа жазу",
      heroBadge: "АҚТАУ · ТҮРКИЯ БӨЛШЕКТЕРІ · 5 ЖЫЛ КЕПІЛДІК",
      heroTitle: "Үйіңіздегі краннан тірі таза су — <em class=\"serif-em\">қақсыз және ауыр бөтелкесіз</em>",
      heroSubtitle: "Маңғыстау суына арнайы бейімделген 6 сатылы минералдандырғышы бар кері осмос жүйелерін орнатамыз. Шәйнегіңіз айнадай таза, ал суыңыз бұлақтай жұмсақ болады.",
      kaspiZero: "Kaspi Бөліп төлеу 0-0-12 және Red",
      kaspiPerMonth: "Алғашқы жарнасыз және артық төлемсіз айына 4 830 ₸ бастап",
      btnCalculate: "Үнемдеуді есептеу",
      btnFreeTest: "Үйде тегін TDS-тексеру",
      feat1: "5 жыл кепілдік",
      feat2: "15 жылға дейін сервис",
      feat3: "45 минутта орнату",
      feat4: "Ақтау бойынша тегін жеткізу",
      heroTapLbl: "Ақтау краны",
      heroCleanLbl: "ABYROY кейін",
      heroTelemetryNote: "99.8% тазарту · Ca, Mg, K минералдары",
      statClients: "Ақтау мен Маңғыстаудағы риза отбасылар",
      statWarranty: "Мөрі бар ресми зауыттық кепілдік",
      statService: "Үздіксіз сервистік қолдау және қойма",
      statTest: "Шебердің келуі, су өлшеу және орнату",
      tagWaterTest: "01 / АҚТАУ СУ ЗЕРТХАНАСЫ",
      titleTds: "Күн сайын <em class=\"serif-em\">шәйнекке</em> қандай су құйып жүрсіз?",
      descTds: "Тұщыту ерекшелігі мен ескі құбырлар салдарынан Ақтау суында тұз, хлор және тот көп. Ықшамауданыңызды таңдаңыз немесе жүгірткіні жылжытып айырмашылықты көріңіз.",
      districtPrompt: "Су көзін немесе ықшамауданды таңдаңыз:",
      dist1: "1–15 мкр (кран)",
      dist2: "16–35 мкр (кран)",
      dist3: "Приморский / Ақшұқыр",
      dist4: "19 л бөтелке",
      dist5: "ABYROY кейін",
      liveSimTag: "LIVE СУ СЫНАМАСЫ",
      kettleLbl: "30 күнде шәйнектегі қақ:",
      sliderLabel: "Су кермектігін жылжытыңыз:",
      btnPurifyDemo: "ABYROY арқылы тазарту →",
      ppmScale1: "10–50 ppm<br>Мінсіз RO",
      ppmScale2: "120–200 ppm<br>Бөтелке",
      ppmScale3: "350–600 ppm<br>Ақтау краны",
      tapWaterTitle: "Ақтаудағы кран суы",
      tap1: "2 күннің ішінде шәйнекте ақ қақ жиналады",
      tap2: "Хлор дәмі мен ескі құбырлардың жағымсыз иісі",
      tap3: "Бүйрекке және балалардың сезімтал терісіне салмақ",
      filteredWaterTitle: "ABYROY сүзгісінен кейін",
      clean1: "Шәйнек пен кофемашина әрдайым айнадай таза",
      clean2: "Кокос көмірінен кейінгі жұмсақ бұлақ дәмі",
      clean3: "Ca²⁺, Mg²⁺, K⁺ пайдалы минералдарымен байытылған",
      calloutTitle: "Үйіңіздегі судың нақты TDS көрсеткішін тегін біліңіз",
      calloutDesc: "Шебер кәсіби құрылғымен Ақтаудың кез келген ықшамауданына келіп, көз алдыңызда өлшеп, барлық сұраққа жауап береді.",
      btnBookTest: "Тегін өлшеуге жазылу",
      tagCatalog: "02 / ҮЛГІЛЕР ҚАТАРЫ",
      titleCatalog: "Түркия <em class=\"serif-em\">бөлшектерімен</em> жасалған жүйелер",
      descCatalog: "Әр жүйе Ақтау суына арнайы жиналған: берік тағамдық колбалар қысымға төзімді, ал мембраналар ластанудың 99.8%-ын ұстайды.",
      tabAll: "Барлық үлгілер",
      tabHome: "Пәтерлерге",
      tabCottage: "Коттедждерге",
      tabBusiness: "Бизнеске",
      badgeReliable: "Сенімді базалық таңдау",
      badgeHit: "Ақтаудағы хит",
      badgeSmart: "Smart Корпус",
      badgeHighPower: "Жоғары қуат",
      p1Reviews: "142 пікір",
      p1Desc: "Раковина астына арналған классикалық 5 сатылы кері осмос жүйесі. Тұз, хлор, тот және қақты жояды.",
      p1Spec1: "5 сатылы тазарту",
      p1Spec2: "Бак 8–12 л",
      p1Spec3: "Мембрана 75 GPD",
      p1Inst: "4 830 ₸/ай бастап",
      p2Reviews: "389 пікір",
      p2Desc: "Био-минерализатор мен жоғарғы қабаттарға арналған помпасы бар 6 сатылы жүйе. Табиғи бұлақ дәмі.",
      p2Spec1: "6 саты + Минерализатор",
      p2Spec2: "Қысым күшейткіш помпа",
      p2Spec3: "Мембрана 80 GPD",
      p2Inst: "6 500 ₸/ай бастап",
      p3Reviews: "94 пікір",
      p3Desc: "TDS тазалығын көрсететін LED-экраны және AquaStop су ағудан қорғанысы бар жабық дизайнерлік корпус.",
      p3Spec1: "7 саты + Биокерамика",
      p3Spec2: "LED экран TDS",
      p3Spec3: "Су ағудан қорғаныс",
      p3Inst: "9 580 ₸/ай бастап",
      p4Reviews: "61 пікір",
      p4Desc: "Жеке үйлер, кофеханалар, мейрамханалар мен кеңселерге арналған тәулігіне 400–800 л қуатты жүйе.",
      p4Spec1: "400–800 л/тәулік",
      p4Spec2: "2–4 мембрана",
      p4Spec3: "Бизнес пен коттеджге",
      p4Price: "165 000 ₸ бастап",
      p4Inst: "13 750 ₸/ай бастап",
      btnOrderNow: "Орнатумен тапсырыс беру",
      btnDetails: "Толық сипаттамасы →",
      btnGetConsult: "Есептеуді алу",
      giftNoteTitle: "Бағаға толық жиынтық пен орнату кіреді:",
      giftNoteDesc: "хромдалған шүмек, жинақтаушы бак, түпнұсқа түркиялық картридждер, John Guest фитингтері және Ақтауда шебердің ұқыпты орнатуы.",
      tagTech: "03 / ТАЗАРТУ АНАТОМИЯСЫ",
      titleTech: "480 ppm су 6 сатыда <em class=\"serif-em\">18 ppm-ге</em> қалай айналады",
      descTech: "Төмендегі сатыларды басып, су тамшысының тот басқан құбырдан мөлдір бұлақ дәміне дейінгі жолын көріңіз.",
      stagePrev: "Артқа",
      stageNext: "Келесі саты",
      inspPpmLabel: "Шығардағы көрсеткіш",
      safeMaterialsEyebrow: "СЕРТИФИКАТТАУ ЖӘНЕ МАТЕРИАЛДАР",
      safeMaterialsTitle: "BPA-сыз бастапқы тағамдық пластик және қысымнан қорғаныс",
      safeMaterialsDesc: "Барлық Abyroy колбалары бисфенол-А қоспасыз тағамдық полипропиленнен құйылады. Қос тығыздағышты John Guest фитингтері Ақтаудағы су қысымының ауытқуына төзімді.",
      tagCalc: "04 / ҮНЕМДЕУ КАЛЬКУЛЯТОРЫ",
      titleCalc: "Бір жылда қанша қаражат пен <em class=\"serif-em\">тонна суды</em> үнемдейсіз",
      descCalc: "3 қарапайым сұраққа жауап беріңіз — біз сізге лайық үлгіні таңдап, 19 литрлік сумен салыстырғандағы нақты үнемді есептеп береміз.",
      q1Title: "Сүзгіні қайда орнатқыңыз келеді?",
      q1Opt1Title: "Ақтаудағы пәтер",
      q1Opt1Sub: "Раковина астына ықшам",
      q1Opt2Title: "Жеке үй / Коттедж",
      q1Opt2Sub: "Жоғары тұтыну",
      q1Opt3Title: "Кеңсе / Кофехана",
      q1Opt3Sub: "Қонақтар мен ұжымға",
      q2Title: "Үйде суды қанша адам ішеді?",
      q2Opt1Title: "1–2 адам",
      q2Opt1Sub: "Базалық шығын",
      q2Opt2Title: "3–4 адам",
      q2Opt2Sub: "Балалы отбасы",
      q2Opt3Title: "5+ адам",
      q2Opt3Sub: "Үлкен отбасы",
      q3Title: "Айына 19 литрлік қанша бөтелке тапсырыс бересіз?",
      bottlesPerMonth: "бөтелке айына",
      weightSavedPrefix: "Бұл жылына",
      weightSavedSuffix: "ауыр жүк көтеру",
      tickMin: "2 дана (мин)",
      tickMid: "15 дана",
      tickMax: "30 дана (макс)",
      resBadge: "ҰСЫНЫЛАТЫН ЖҮЙЕ",
      yearlySavingsTitle: "Алғашқы жылдағы таза үнем",
      savingsFormula: "Тасымалды суға жылына шамамен <span id=\"currentSpent\">144 000 ₸</span> кетеді. Сүзгі <span id=\"paybackMonths\">6.5 айда</span> өзін ақтайды!",
      cbBottles: "Тасымалды бөтелке (1 жыл)",
      cbFilter: "ABYROY сервисі (1 жыл)",
      perk1: "Ауыр 19 кг бөтелкелерді көтерудің қажеті жоқ",
      perk2: "Тамаққа, шайға және балаларға 24/7 таза су",
      perk3: "Ақтауда тегін жеткізу және 45 минутта орнату",
      perk4: "Бүгін өтінім қалдырсаңыз 10% жеңілдік",
      btnClaimDiscount: "10% жеңілдікті бекітіп, тапсырыс беру",
      tagService: "05 / ОРНАТУДАН КЕЙІНГІ ҚАМҚОРЛЫҚ",
      titleService: "Картридж ауыстыру уақытын <em class=\"serif-em\">біз бақылаймыз</em>",
      descService: "Күндерді есте сақтаудың қажеті жоқ. Ақтаудағы әр үйдің жеке сервистік картасын жүргізіп, мерзімі келгенде алдын ала хабарласамыз.",
      masterQuote: "«Бахиламен келеміз, орнатуға дейін және кейін TDS-ті көз алдыңызда өлшейміз, асүйді тап-таза қалдырамыз.»",
      masterName: "Бақытжан · Аға шебер",
      masterRole: "Ақтауда 8 жылдық монтаж тәжірибесі",
      s1Title: "Әр 6 ай сайын жоспарлы еске салу",
      s1Desc: "Оператор алдын ала қоңырау шалып, шебердің келуіне ыңғайлы уақытты келіседі.",
      s2Title: "Қала бойынша 1 сағатта жету",
      s2Desc: "Ақтаудың барлық ықшамаудандарына қызмет көрсетеміз: 1–35 мкр, Приморский, Ақшұқыр, Басқұдық.",
      s3Title: "Колбаларды тегін санитарлық жуу",
      s3Desc: "Әр картридж ауыстырғанда шебер колбаларды зарарсыздандырып, бак қысымын тексереді.",
      btnOrderService: "Шеберді шақыру / Картридж ауыстыру",
      tagWhy: "06 / ЖҰМЫС ҚАҒИДАЛАРЫ",
      titleWhy: "Ақтау неге <em class=\"serif-em\">Abyroy Filter</em> таңдайды",
      whyLead: "Жасырын төлемсіз, арзан көшірмесіз және сатудан кейін жоғалып кетпейтін адал қызмет.",
      why1Title: "5 жыл ресми кепілдік",
      why1Desc: "Корпусқа, помпаға, шүмекке және барлық түйіндерге мөрі бар кепілдік талонын береміз.",
      why2Title: "Жеткізу және орнату — 0 ₸",
      why2Desc: "Құрылғыны әкеліп, 45 минутта шаң-тозаңсыз, ақаусыз ұқыпты орнатамыз.",
      why3Title: "Kaspi Бөліп төлеу 0-0-12",
      why3Desc: "Бүгін орнатып, 12 айға дейін пайызсыз және комиссиясыз тең бөліп төлеңіз.",
      why4Title: "Түркиялық сапалы бөлшектер",
      why4Desc: "Берік тағамдық колбалар, премиум мембраналар және қос тығыздағыш резеңкелер.",
      why5Title: "Көз алдыңызда адал TDS-өлшеу",
      why5Desc: "Орнатуға дейін және бірден кейін суды өлшеп, нақты көрсеткішті көрсетеміз.",
      why6Title: "15 мкр-дағы кеңсе мен қойма",
      why6Desc: "Барлық түпнұсқа картридждер мен бөлшектер «Оазис» ТК қоймасында әрдайым бар.",
      tagReviews: "07 / АҚТАУ ТҰРҒЫНДАРЫНЫҢ ПІКІРІ",
      titleReviews: "Қақты ұмытқан <em class=\"serif-em\">отбасылар</em> оқиғасы",
      descReviews: "Маңғыстау бойынша 4 800-ден астам пәтер мен үй өз таза суына көшті.",
      rev1Loc: "Ақтау қ. · 14 мкр",
      rev1: "«Ақтауда су сапасы үнемі қиын мәселе болатын — шәйнекте 3 күнде қалың қақ тұратын. Abyroy Premium 6 минерализаторы бар сүзгісін қойдық. Шәйнек айнадай, суы бұлақтай тәтті. Шеберге тез әрі таза орнатқаны үшін рақмет!»",
      rev1Tag: "Abyroy Premium Mineral 6",
      rev2Loc: "Ақтау қ. · 27 мкр",
      rev2: "«Бұрын күйеуім 4-қабатқа 19 литрлік су тасып қиналатын. Kaspi-мен 12 айға бөліп төлеуге алдық — ай сайынғы төлемі аз, есесіне су үнемі бар. Балаларға тамақты осы сумен пісіремін.»",
      rev2Tag: "Abyroy Classic Eco 5",
      rev3Loc: "Ақтау · Green Park ТК",
      rev3: "«Жабық корпустағы смарт сүзгіні алдым. Өте жинақы көрінеді, экранында судың тазалығын көрсетіп тұрады. Кранның суы 470 ppm болған, сүзгіден кейін 16 ppm болды. Айырмашылығы жер мен көктей.»",
      rev3Tag: "Abyroy Smart Digital 7 Box",
      igFollowSub: "Ақтаудағы нақты орнату видеолары, TDS-өлшеулер және клиенттеріміздің шынайы пікірлері.",
      tagFaq: "08 / СҰРАҚ-ЖАУАП",
      titleFaq: "Орнату алдындағы <em class=\"serif-em\">жиі сұрақтар</em>",
      faqLead: "Сұрағыңыз тізімде болмаса — WhatsApp-қа жазыңыз, инженер бірнеше минутта жауап береді.",
      faqAskBtn: "Инженерге сұрақ қою",
      faq1Q: "Сүзгіні орнату қанша уақытты алады?",
      faq1A: "Орнату орта есеппен 40–50 минут алады. Шебер ұқыпты жалғап, бөлек ауыз су шүмегін орнатады және бакты қосады. Қоқыс пен су ағу болмайды.",
      faq2Q: "Картридждерді қанша уақытта ауыстыру керек?",
      faq2A: "Алғашқы үш картридж 5–6 ай сайын ауыстырылады. Негізгі мембрана мен минерализатор 1.5–2 жыл қызмет етеді. Біздің сервис мерзімін өзі еске салады.",
      faq3Q: "Үйде судың қысымы төмен болса не істейміз?",
      faq3A: "Біздің жүйелерде дыбыссыз қысым күшейткіш помпасы бар жиынтықтар бар. Ол тіпті Ақтаудың жоғарғы қабаттарында да тұрақты жұмыс істейді.",
      faq4Q: "Kaspi арқылы бөліп төлеуді қалай рәсімдейді?",
      faq4A: "Өте оңай: орнатып, суды тексерген соң шебер Kaspi қосымшасына шот жібереді. 3, 6 немесе 12 айды алғашқы жарнасыз және артық төлемсіз таңдайсыз.",
      faq5Q: "Кері осмос барлық пайдалы минералдарды жойып жібермей ме?",
      faq5A: "Мембрана суды молекулалық деңгейге дейін тазартады. Сондықтан Abyroy жүйелерінде суды кальций, магний және калий иондарымен байытатын 6-блок — био-минерализатор бар.",
      tagContacts: "09 / ШОУРУМ ЖӘНЕ ӨТІНІМ",
      titleContacts: "Судың дәмін <em class=\"serif-em\">өзіңіз</em> көріп кетіңіз",
      descContacts: "Тазартылған судан дәм татқызамыз, жүйелерді көрсетеміз және асүйіңізге сай үлгіні бірге таңдаймыз.",
      addrLabel: "Шоурум мекенжайы",
      addrVal: "Ақтау қаласы, 15-шағынаудан, 69-ғимарат («Оазис» ТК, 1-қабат)",
      workHoursLabel: "Жұмыс уақыты",
      workHoursVal: "Күн сайын 09:00-ден 20:00-ге дейін (демалыссыз)",
      phonesLabel: "Бөлім телефондары",
      chipMain: "Негізгі · WhatsApp",
      chipService: "Сервис және қойма",
      chipSales: "Сату бөлімі",
      chatWhatsApp: "WhatsApp-қа жазу",
      btnRoute: "2GIS-тен бағытты ашу",
      fastFormTag: "ЖЫЛДАМ БАЙЛАНЫС",
      fastFormTitle: "Онлайн өтінім қалдырыңыз",
      fastFormDesc: "Шебер 10 минут ішінде хабарласып, сұрақтарыңызға жауап береді және 10% жеңілдікті бекітеді.",
      labelName: "Атыңыз",
      labelPhone: "Телефон / WhatsApp",
      labelMicrodistrict: "Ақтаудағы ықшамаудан немесе мекенжай",
      btnSendInquiry: "Өтінім жіберу",
      privacyNotice: "Спам мен артық қоңырау жоқ — тек сіздің өтініміңіз бойынша.",
      successTitle: "Өтініміңіз сәтті жіберілді",
      successDesc: "Рақмет! Маманымыз қазір хабарласады. Қаласаңыз тікелей WhatsApp чатын аша аласыз.",
      openWhatsApp: "WhatsApp-ты ашу",
      footerDesc: "Ақтау қаласы мен Маңғыстау облысында тұрмыстық және коммерциялық су сүзгілерін ресми сату, орнату және сервистік қызмет көрсету.",
      fNavTitle: "Бөлімдер",
      fModelsTitle: "Тазарту жүйелері",
      fContactsTitle: "Ақтаудағы байланыс",
      fModel5: "Ауыстырмалы картридж жиынтықтары",
      footerAddr: "Ақтау қ., 15 мкр, 69-ғимарат («Оазис» ТК)",
      footerHours: "Күн сайын 09:00 — 20:00",
      footerCopy: "© 2026 Abyroy Filter Company (Абырой фильтр Актау). Барлық құқықтар қорғалған.",
      footerCredit: "Ақтау мен Маңғыстау үйлеріндегі таза су",
      mTestTitle: "Үйіңізде суды тегін TDS-талдау",
      mTestSub: "Шебер калибрленген тестермен келіп, судың кермектігін өлшейді және міндеттемесіз кеңес береді.",
      btnSubmitTest: "Тегін келуге жазылу",
      labelPayment: "Төлем түрі",
      btnConfirmOrder: "Тапсырысты растау",
      mServiceTitle: "Шеберді шақыру және картридж ауыстыру",
      mServiceSub: "15 мкр қоймасында кез келген кері осмос жүйелеріне арналған түпнұсқа картридждер бар.",
      labelServiceType: "Қандай қызмет қажет?",
      btnSendService: "Шеберге өтінім жіберу",
      phName: "Мысалы: Арман",
      phEnterName: "Атыңызды енгізіңіз",
      phAddress: "Мысалы: 14 мкр, 23 үй",
      optKaspiInst: "Kaspi Бөліп төлеу 0-0-12 (артық төлемсіз)",
      optKaspiRed: "Kaspi Red (3 айға)",
      optCashQr: "Kaspi QR / Алған кезде төлеу",
      optSrv1: "Алғашқы 3 картриджді ауыстыру (механика + 2 көмір)",
      optSrv2: "Толық жиынтықты ауыстыру (барлық саты + минерализатор)",
      optSrv3: "Жүйені диагностикалау / Қысымды немесе ағуды жөндеу",
      optSrv4: "Сүзгіні шешу және жаңа пәтерге көшіру"
    }
  };

  let currentLang = localStorage.getItem('abyroy_lang') || 'ru';
  let selectedDistrictName = '1–15 мкр';

  /* ==========================================================================
     2. REAL-TIME AKTAU MASTER SLOT (UTC+5 HONEST SCHEDULE)
     ========================================================================== */
  function updateLiveAktauSlot() {
    const el = document.getElementById('liveMasterSlot');
    if (!el) return;
    const nowUtc = new Date();
    const aktauHour = (nowUtc.getUTCHours() + 5) % 24;
    const isWorkingHours = aktauHour >= 9 && aktauHour < 19;
    const dict = translations[currentLang] || translations.ru;
    el.textContent = isWorkingHours ? dict.utilitySlot : dict.utilitySlotEvening;
  }

  function updateMarqueeLanguage() {
    const track = document.getElementById('marqueeTrack');
    if (!track) return;
    const items = currentLang === 'kz'
      ? [
          'АҚТАУ · 15 МКР, «ОАЗИС» ТК',
          'МАҢҒЫСТАУДА 4 800+ ОТБАСЫ',
          '5 ЖЫЛ ЗАУЫТТЫҚ КЕПІЛДІК',
          'KASPI БӨЛІП ТӨЛЕУ 0-0-12',
          '45 МИНУТТА ШАҢСЫЗ ОРНАТУ',
          'ҮЙДЕ ТЕГІН TDS-ӨЛШЕУ'
        ]
      : [
          'АКТАУ · 15 МКР, ЖК «ОАЗИС»',
          '4 800+ СЕМЕЙ В МАНГИСТАУ',
          'ЗАВОДСКАЯ ГАРАНТИЯ 5 ЛЕТ',
          'KASPI РАССРОЧКА 0-0-12',
          'МОНТАЖ ЗА 45 МИНУТ БЕЗ ПЫЛИ',
          'БЕСПЛАТНЫЙ TDS-ЗАМЕР НА ДОМУ'
        ];
    const html = items.map(t => `<span>${t}</span><span class="m-dot"></span>`).join('');
    track.innerHTML = html + html;
  }

  /* ==========================================================================
     3. APPLY LANGUAGE (RU / KZ)
     ========================================================================== */
  function applyLanguage(lang) {
    currentLang = (lang === 'kz') ? 'kz' : 'ru';
    localStorage.setItem('abyroy_lang', currentLang);
    document.documentElement.lang = currentLang === 'kz' ? 'kk' : 'ru';

    const dict = translations[currentLang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (dict[key].includes('<')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
    });

    // Update stat suffixes if already counted
    document.querySelectorAll('.stat-num[data-count]').forEach(el => {
      const target = parseInt(el.getAttribute('data-count'), 10);
      const suffix = (currentLang === 'kz' && el.getAttribute('data-suffix-kz'))
        ? el.getAttribute('data-suffix-kz')
        : (el.getAttribute('data-suffix') || '');
      el.textContent = target.toLocaleString('ru-RU') + suffix;
    });

    updateLiveAktauSlot();
    updateMarqueeLanguage();
    updateTdsReadout(targetPpm);
    renderStageInspector(activeStageIdx);
    recalcQuiz();
    requestAnimationFrame(positionTabGlider);

    // Refresh active district note in current language
    const activeChip = document.querySelector('.district-chip.active');
    if (activeChip) updateDistrictDiagnostic(activeChip);
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-lang');
      if (selected) applyLanguage(selected);
    });
  });

  /* ==========================================================================
     4. SCROLL PROGRESS BAR, CIRCULAR TOP RING, HEADER & SCROLLSPY
     ========================================================================== */
  const header = document.getElementById('header');
  const scrollProgress = document.getElementById('scrollProgress');
  const btnScrollTop = document.getElementById('btnScrollTop');
  const scrollRingFg = document.getElementById('scrollRingFg');
  const ringCircumference = 2 * Math.PI * 20; // r = 20

  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  const trackedSections = Array.from(navLinks)
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function handleScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = (progress * 100).toFixed(2) + '%';
    }
    if (scrollRingFg) {
      scrollRingFg.style.strokeDashoffset = (ringCircumference * (1 - progress)).toFixed(2);
    }

    header?.classList.toggle('scrolled', scrollY > 36);
    btnScrollTop?.classList.toggle('visible', scrollY > 420);
    document.body.classList.toggle('past-hero', scrollY > 260);

    let currentSectionId = '';
    const offset = scrollY + 200;
    for (const sec of trackedSections) {
      if (sec.offsetTop <= offset) currentSectionId = '#' + sec.id;
    }
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === currentSectionId);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  btnScrollTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ==========================================================================
     5. EDITORIAL SCROLL REVEALS & ANIMATED COUNTERS
     ========================================================================== */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });

  function revealVisibleOrAbove() {
    const viewBottom = window.innerHeight + 80;
    document.querySelectorAll('.reveal:not(.in-view)').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= viewBottom) {
        el.classList.add('in-view');
        revealObserver.unobserve(el);
      }
    });
  }

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  window.addEventListener('scroll', revealVisibleOrAbove, { passive: true });
  revealVisibleOrAbove();

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10);
      const suffix = (currentLang === 'kz' && el.getAttribute('data-suffix-kz'))
        ? el.getAttribute('data-suffix-kz')
        : (el.getAttribute('data-suffix') || '');

      if (target === 0) {
        el.textContent = '0' + suffix;
        counterObserver.unobserve(el);
        return;
      }

      const duration = 1100;
      const start = performance.now();
      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const currentVal = Math.round(target * eased);
        el.textContent = currentVal.toLocaleString('ru-RU') + suffix;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.25 });

  document.querySelectorAll('.stat-num[data-count]').forEach(el => counterObserver.observe(el));

  /* ==========================================================================
     6. MOBILE DRAWER
     ========================================================================== */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerClose = document.getElementById('mobileDrawerClose');

  function toggleMobileMenu(forceClose) {
    const isOpen = mobileDrawer?.classList.contains('open');
    const shouldClose = forceClose === true || isOpen;
    if (shouldClose) {
      mobileDrawer?.classList.remove('open');
      mobileDrawer?.setAttribute('aria-hidden', 'true');
      mobileMenuBtn?.classList.remove('open');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    } else {
      mobileDrawer?.classList.add('open');
      mobileDrawer?.setAttribute('aria-hidden', 'false');
      mobileMenuBtn?.classList.add('open');
      mobileMenuBtn?.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
  }

  mobileMenuBtn?.addEventListener('click', () => toggleMobileMenu());
  mobileDrawerClose?.addEventListener('click', () => toggleMobileMenu(true));
  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) toggleMobileMenu(true);
  });
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  /* ==========================================================================
     7. SHOWSTOPPER #1: LIVE WATER CLARITY CANVAS 2D & TDS LAB
     ========================================================================== */
  const canvas = document.getElementById('waterLabCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const ppmRange = document.getElementById('ppmRange');
  const liveTdsNumber = document.getElementById('liveTdsNumber');
  const sliderOutputText = document.getElementById('sliderOutputText');
  const tdsDeviceLed = document.getElementById('tdsDeviceLed');
  const labPhReadout = document.getElementById('labPhReadout');
  const kettleScaleVal = document.getElementById('kettleScaleVal');
  const kettleScaleBar = document.getElementById('kettleScaleBar');
  const diagDistrictTitle = document.getElementById('diagDistrictTitle');
  const diagDistrictNote = document.getElementById('diagDistrictNote');

  let targetPpm = parseInt(ppmRange?.value || '480', 10);
  let displayPpm = targetPpm;

  // Deterministic particle pool for sediment + bubbles
  const sedimentParticles = Array.from({ length: 95 }, (_, i) => ({
    x: (Math.sin(i * 12.9898) * 43758.5453) % 1,
    y: (Math.sin(i * 78.233) * 23421.631) % 1,
    r: 1.1 + (i % 4) * 0.65,
    speed: 0.14 + (i % 5) * 0.06,
    phase: i * 0.7,
    warm: i % 3 === 0
  })).map(p => ({ ...p, x: Math.abs(p.x), y: Math.abs(p.y) }));

  const pureBubbles = Array.from({ length: 28 }, (_, i) => ({
    x: Math.abs((Math.sin(i * 45.164) * 19283.2) % 1),
    y: Math.abs((Math.sin(i * 93.719) * 38127.7) % 1),
    r: 1.2 + (i % 3) * 0.9,
    speed: 0.0024 + (i % 4) * 0.001
  }));

  function updateTdsReadout(val) {
    const num = Math.round(Number(val));
    if (liveTdsNumber) liveTdsNumber.textContent = num;

    // Estimate pH & monthly kettle scale (grams per 30 days)
    const ph = (7.45 + Math.min(1, num / 550) * 0.95).toFixed(1);
    if (labPhReadout) labPhReadout.textContent = `pH ${ph}`;

    const scaleGrams = num <= 35 ? 0 : +(num * 0.03).toFixed(1);
    const scalePct = Math.min(100, Math.round((num / 580) * 100));
    if (kettleScaleVal) {
      if (currentLang === 'kz') {
        kettleScaleVal.textContent = scaleGrams === 0 ? '0 г — шәйнек таза' : `~${scaleGrams} г қақ`;
      } else {
        kettleScaleVal.textContent = scaleGrams === 0 ? '0 г — чайник чистый' : `~${scaleGrams} г налёта`;
      }
      kettleScaleVal.style.color = scaleGrams === 0 ? '#7CE3C4' : (num > 300 ? '#F2A089' : '#EBC07A');
    }
    if (kettleScaleBar) {
      kettleScaleBar.style.width = Math.max(4, scalePct) + '%';
      kettleScaleBar.style.background = num <= 50
        ? 'linear-gradient(90deg, #3BC497, #7CE3C4)'
        : (num <= 200 ? 'linear-gradient(90deg, #63B9CE, #E3A74F)' : 'linear-gradient(90deg, #E58C6B, #D64C3E)');
    }

    if (!sliderOutputText) return;
    let label = '';
    let bg = '';
    let color = '';
    let led = '';

    if (currentLang === 'kz') {
      if (num <= 50) {
        label = `${num} ppm — Мінсіз таза ауыз су (ABYROY RO)`;
        bg = 'rgba(60, 198, 138, 0.18)'; color = '#8BF0C6'; led = '#3CC68A';
      } else if (num <= 180) {
        label = `${num} ppm — Бөтелкедегі сатып алынған су`;
        bg = 'rgba(99, 185, 206, 0.18)'; color = '#AEE5F2'; led = '#63B9CE';
      } else if (num <= 320) {
        label = `${num} ppm — Орташа кермек су (қақ жинала бастайды)`;
        bg = 'rgba(227, 167, 79, 0.2)'; color = '#F7D294'; led = '#E3A74F';
      } else if (num <= 480) {
        label = `${num} ppm — Ақтау құбыр суы (жоғары тұз, қақ, хлор)`;
        bg = 'rgba(229, 100, 84, 0.2)'; color = '#F7B1A7'; led = '#E56454';
      } else {
        label = `${num} ppm — Шектен тыс кермектік (қатты шөгінді)`;
        bg = 'rgba(214, 76, 62, 0.28)'; color = '#FFC0B8'; led = '#FF5242';
      }
    } else {
      if (num <= 50) {
        label = `${num} ppm — Эталонная чистота (ABYROY обратный осмос)`;
        bg = 'rgba(60, 198, 138, 0.18)'; color = '#8BF0C6'; led = '#3CC68A';
      } else if (num <= 180) {
        label = `${num} ppm — Привозная бутилированная вода`;
        bg = 'rgba(99, 185, 206, 0.18)'; color = '#AEE5F2'; led = '#63B9CE';
      } else if (num <= 320) {
        label = `${num} ppm — Умеренная жёсткость (появляется накипь)`;
        bg = 'rgba(227, 167, 79, 0.2)'; color = '#F7D294'; led = '#E3A74F';
      } else if (num <= 480) {
        label = `${num} ppm — Водопровод г. Актау (соли, хлор, накипь)`;
        bg = 'rgba(229, 100, 84, 0.2)'; color = '#F7B1A7'; led = '#E56454';
      } else {
        label = `${num} ppm — Критическая жёсткость (сильный осадок)`;
        bg = 'rgba(214, 76, 62, 0.28)'; color = '#FFC0B8'; led = '#FF5242';
      }
    }

    sliderOutputText.textContent = label;
    sliderOutputText.style.background = bg;
    sliderOutputText.style.color = color;
    if (tdsDeviceLed) {
      tdsDeviceLed.style.background = led;
      tdsDeviceLed.style.boxShadow = `0 0 12px ${led}`;
    }
  }

  function updateDistrictDiagnostic(chip) {
    if (!chip) return;
    selectedDistrictName = chip.getAttribute('data-district') || '';
    const note = currentLang === 'kz'
      ? chip.getAttribute('data-note-kz')
      : chip.getAttribute('data-note-ru');
    if (diagDistrictTitle) diagDistrictTitle.textContent = selectedDistrictName;
    if (diagDistrictNote && note) diagDistrictNote.textContent = note;
  }

  // Smoothly animate slider + canvas to a target PPM
  let purifyAnimFrame = null;
  function animatePpmTo(newTarget) {
    if (purifyAnimFrame) cancelAnimationFrame(purifyAnimFrame);
    const startVal = targetPpm;
    const duration = 720;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(startVal + (newTarget - startVal) * eased);
      targetPpm = val;
      if (ppmRange) ppmRange.value = val;
      updateTdsReadout(val);
      if (progress < 1) {
        purifyAnimFrame = requestAnimationFrame(step);
      }
    }
    purifyAnimFrame = requestAnimationFrame(step);
  }

  // Microdistrict preset chip click handlers
  const districtChips = document.querySelectorAll('.district-chip');
  districtChips.forEach(chip => {
    chip.addEventListener('click', () => {
      districtChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const ppm = parseInt(chip.getAttribute('data-ppm') || '480', 10);
      updateDistrictDiagnostic(chip);
      animatePpmTo(ppm);
    });
  });

  // Direct slider interaction
  ppmRange?.addEventListener('input', (e) => {
    if (purifyAnimFrame) cancelAnimationFrame(purifyAnimFrame);
    targetPpm = parseInt(e.target.value, 10);
    updateTdsReadout(targetPpm);
    districtChips.forEach(c => c.classList.remove('active'));
  });

  // Quick "Purify with ABYROY" demo trigger
  document.getElementById('btnPurifyDemo')?.addEventListener('click', () => {
    const pureChip = document.querySelector('.district-chip.chip-pure');
    districtChips.forEach(c => c.classList.remove('active'));
    if (pureChip) {
      pureChip.classList.add('active');
      updateDistrictDiagnostic(pureChip);
    }
    animatePpmTo(18);
  });

  // Prefill selected Aktau microdistrict when opening TDS Modal from Lab
  document.getElementById('btnLabBookTest')?.addEventListener('click', () => {
    const addrInput = document.getElementById('tdsModalAddress');
    if (addrInput && selectedDistrictName && !selectedDistrictName.includes('ABYROY') && !selectedDistrictName.includes('Бутыль')) {
      addrInput.value = selectedDistrictName + ', ';
      setTimeout(() => addrInput.focus(), 180);
    }
  });

  // Render live Canvas 2D water vessel animation
  function renderWaterLab(time) {
    if (!ctx || !canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Smooth inertia for fluid visual feel
    displayPpm += (targetPpm - displayPpm) * 0.1;
    const impurity = Math.min(1, Math.max(0, (displayPpm - 15) / 530));
    const t = time * 0.0014;

    // Glass geometry (minimal architectural tumbler)
    const topLeft = 78;
    const topRight = w - 78;
    const botLeft = 98;
    const botRight = w - 98;
    const glassTop = 44;
    const glassBottom = h - 34;
    const waterTop = 104;

    // Ambient subtle glow behind glass
    const glow = ctx.createRadialGradient(w / 2, h * 0.56, 20, w / 2, h * 0.56, 175);
    if (impurity < 0.18) {
      glow.addColorStop(0, 'rgba(124, 227, 196, 0.22)');
    } else {
      glow.addColorStop(0, `rgba(${Math.round(180 + impurity * 40)}, ${Math.round(145 - impurity * 35)}, 95, 0.16)`);
    }
    glow.addColorStop(1, 'rgba(13, 34, 41, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Clip to inner glass trapezoid
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(topLeft + 6, glassTop);
    ctx.lineTo(topRight - 6, glassTop);
    ctx.lineTo(botRight - 6, glassBottom - 8);
    ctx.quadraticCurveTo(w / 2, glassBottom + 4, botLeft + 6, glassBottom - 8);
    ctx.closePath();
    ctx.clip();

    // Water fill gradient interpolated from crystal mineral aqua -> murky Aktau hard water
    const rTop = Math.round(52 + impurity * 126);
    const gTop = Math.round(196 - impurity * 58);
    const bTop = Math.round(200 - impurity * 102);

    const rBot = Math.round(18 + impurity * 104);
    const gBot = Math.round(126 - impurity * 46);
    const bBot = Math.round(140 - impurity * 80);

    const waterGrad = ctx.createLinearGradient(0, waterTop, 0, glassBottom);
    waterGrad.addColorStop(0, `rgba(${rTop}, ${gTop}, ${bTop}, ${0.52 + impurity * 0.25})`);
    waterGrad.addColorStop(1, `rgba(${rBot}, ${gBot}, ${bBot}, ${0.72 + impurity * 0.2})`);

    // Animated dual-sine surface wave
    ctx.beginPath();
    ctx.moveTo(topLeft, glassBottom + 10);
    ctx.lineTo(topLeft, waterTop);
    for (let x = topLeft; x <= topRight; x += 6) {
      const ratio = (x - topLeft) / (topRight - topLeft);
      const waveY = waterTop
        + Math.sin(ratio * Math.PI * 2.4 + t * 1.6) * 4.2
        + Math.cos(ratio * Math.PI * 4.2 - t * 1.1) * 1.8;
      ctx.lineTo(x, waveY);
    }
    ctx.lineTo(topRight, glassBottom + 10);
    ctx.closePath();
    ctx.fillStyle = waterGrad;
    ctx.fill();

    // Surface meniscus highlight
    ctx.beginPath();
    for (let x = topLeft; x <= topRight; x += 6) {
      const ratio = (x - topLeft) / (topRight - topLeft);
      const waveY = waterTop
        + Math.sin(ratio * Math.PI * 2.4 + t * 1.6) * 4.2
        + Math.cos(ratio * Math.PI * 4.2 - t * 1.1) * 1.8;
      if (x === topLeft) ctx.moveTo(x, waveY);
      else ctx.lineTo(x, waveY);
    }
    ctx.strokeStyle = `rgba(255, 255, 255, ${0.58 - impurity * 0.25})`;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Caustic light shafts when water is pure
    if (impurity < 0.45) {
      const causticAlpha = (1 - impurity / 0.45) * 0.16;
      ctx.fillStyle = `rgba(215, 252, 245, ${causticAlpha.toFixed(3)})`;
      for (let i = 0; i < 3; i++) {
        const cx = topLeft + 46 + i * 62 + Math.sin(t + i * 1.4) * 12;
        ctx.beginPath();
        ctx.moveTo(cx, waterTop + 4);
        ctx.lineTo(cx + 22, waterTop + 4);
        ctx.lineTo(cx - 14, glassBottom);
        ctx.lineTo(cx - 34, glassBottom);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Suspended mineral/rust particles (proportional to PPM)
    const activeCount = Math.floor(impurity * sedimentParticles.length);
    for (let i = 0; i < activeCount; i++) {
      const p = sedimentParticles[i];
      const px = topLeft + 18 + p.x * (topRight - topLeft - 36) + Math.sin(t * p.speed * 4 + p.phase) * 7;
      const py = waterTop + 14 + ((p.y + t * 0.025 * p.speed) % 1) * (glassBottom - waterTop - 24);
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.warm
        ? `rgba(216, 134, 88, ${(0.38 + impurity * 0.42).toFixed(2)})`
        : `rgba(240, 232, 214, ${(0.32 + impurity * 0.42).toFixed(2)})`;
      ctx.fill();
    }

    // Limescale mineral haze along bottom when PPM is high
    if (impurity > 0.35) {
      const haze = ctx.createLinearGradient(0, glassBottom - 44, 0, glassBottom);
      haze.addColorStop(0, 'rgba(235, 224, 200, 0)');
      haze.addColorStop(1, `rgba(235, 224, 200, ${((impurity - 0.35) * 0.42).toFixed(2)})`);
      ctx.fillStyle = haze;
      ctx.fillRect(topLeft, glassBottom - 44, topRight - topLeft, 48);
    }

    // Sparkling pure micro-bubbles when purified
    if (impurity < 0.35) {
      const bubbleStrength = 1 - impurity / 0.35;
      pureBubbles.forEach(b => {
        b.y -= b.speed;
        if (b.y < 0) b.y = 1;
        const bx = botLeft + 14 + b.x * (botRight - botLeft - 28) + Math.sin(t * 2 + b.y * 8) * 3;
        const by = waterTop + 10 + b.y * (glassBottom - waterTop - 22);
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235, 255, 250, ${(0.48 * bubbleStrength).toFixed(2)})`;
        ctx.fill();
      });
    }

    ctx.restore();

    // Glass silhouette & architectural specular reflection
    ctx.beginPath();
    ctx.moveTo(topLeft, glassTop);
    ctx.lineTo(botLeft, glassBottom - 6);
    ctx.quadraticCurveTo(w / 2, glassBottom + 10, botRight, glassBottom - 6);
    ctx.lineTo(topRight, glassTop);
    ctx.strokeStyle = 'rgba(245, 241, 232, 0.42)';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Glass rim ellipse
    ctx.beginPath();
    ctx.ellipse(w / 2, glassTop, (topRight - topLeft) / 2, 7.5, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(245, 241, 232, 0.36)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Subtle vertical glass highlight on left wall
    ctx.beginPath();
    ctx.moveTo(topLeft + 14, glassTop + 18);
    ctx.lineTo(botLeft + 12, glassBottom - 26);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Scale tick marks on right glass edge (lab beaker aesthetic)
    ctx.strokeStyle = 'rgba(245, 241, 232, 0.24)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 5; i++) {
      const ty = waterTop + 16 + i * 36;
      const rx = topRight - 10 - (i * 2.8);
      ctx.beginPath();
      ctx.moveTo(rx - (i % 2 === 0 ? 12 : 7), ty);
      ctx.lineTo(rx, ty);
      ctx.stroke();
    }

    requestAnimationFrame(renderWaterLab);
  }

  if (canvas && ctx) {
    requestAnimationFrame(renderWaterLab);
  }

  /* ==========================================================================
     8. SHOWSTOPPER #2: INTERACTIVE 6-STAGE WATER JOURNEY PIPELINE
     ========================================================================== */
  const stagesData = [
    {
      poreRu: 'Пористость: 5 мкм',
      poreKz: 'Саңылау: 5 мкм',
      titleRu: 'Механический полипропилен (PP 5 мкм)',
      titleKz: 'Механикалық полипропилен (PP 5 мкм)',
      descRu: 'Первый барьер: задерживает песок, ржавчину от старых магистралей Актау, ил и окалину, защищая угольные блоки и мембрану.',
      descKz: 'Алғашқы тосқауыл: құмды, Ақтаудың ескі құбырларындағы тотты, лай мен ірі бөлшектерді ұстап қалады.',
      ppmOut: 440,
      purityPct: 16,
      removedRu: 'Задержано: ржавчина, песок, взвесь',
      removedKz: 'Ұсталды: тот, құм, ірі шөгінді'
    },
    {
      poreRu: 'Сорбция хлора · GAC',
      poreKz: 'Хлорды сіңіру · GAC',
      titleRu: 'Гранулированный активированный уголь (GAC)',
      titleKz: 'Түйіршікті белсендірілген көмір (GAC)',
      descRu: 'Связывает активный хлор, хлорорганические соединения и убирает резкий технический запах водопроводной воды.',
      descKz: 'Белсенді хлорды, хлорорганикалық қосылыстарды байланыстырып, құбыр суының жағымсыз иісін жояды.',
      ppmOut: 390,
      purityPct: 32,
      removedRu: 'Задержано: активный хлор и запахи',
      removedKz: 'Ұсталды: белсенді хлор және иіс'
    },
    {
      poreRu: 'Прессованный уголь · CTO',
      poreKz: 'Тығыздалған көмір · CTO',
      titleRu: 'Прессованный угольный блок (CTO 1 мкм)',
      titleKz: 'Тығыздалған көмір блогы (CTO 1 мкм)',
      descRu: 'Тонкая доочистка перед мембраной: задерживает остаточную химию, пестициды, нефтепродукты и угольную пыль.',
      descKz: 'Мембрана алдындағы терең тазарту: химиялық қалдықтарды, пестицидтер мен мұнай өнімдерін сүзеді.',
      ppmOut: 340,
      purityPct: 48,
      removedRu: 'Задержано: органика и остатки химии',
      removedKz: 'Ұсталды: органика және химия'
    },
    {
      poreRu: 'Пористость: 0.0001 мкм (Сердце системы)',
      poreKz: 'Саңылау: 0.0001 мкм (Жүйе жүрегі)',
      titleRu: 'Мембрана обратного осмоса (75–80 GPD)',
      titleKz: 'Кері осмос мембранасы (75–80 GPD)',
      descRu: 'Пропускает только молекулы чистой воды H₂O. Отсекает 99.8% солей жёсткости (причину накипи), вирусов, бактерий и тяжёлых металлов.',
      descKz: 'Тек таза H₂O молекулаларын өткізеді. Қақ тудыратын тұздардың, вирустар мен бактериялардың 99.8%-ын сүзеді.',
      ppmOut: 12,
      purityPct: 96,
      removedRu: 'Задержано: 99.8% солей, вирусов, бактерий',
      removedKz: 'Ұсталды: тұз, вирус, бактерияның 99.8%-ы'
    },
    {
      poreRu: 'Кокосовая скорлупа · T33',
      poreKz: 'Кокос қабығы · T33',
      titleRu: 'Кокосовый угольный постфильтр (T33)',
      titleKz: 'Кокос көмірлі постсүзгісі (T33)',
      descRu: 'Финишная полировка вкуса непосредственно перед подачей в кран: вода становится кристально свежей, мягкой и без посторонних нот.',
      descKz: 'Шүмекке берер алдындағы соңғы дәм теңестіру: су кристалдай мөлдір әрі жұмсақ болады.',
      ppmOut: 14,
      purityPct: 98,
      removedRu: 'Результат: мягкий родниковый вкус',
      removedKz: 'Нәтиже: табиғи жұмсақ бұлақ дәмі'
    },
    {
      poreRu: 'Баланс pH 7.4–7.8 · Ca, Mg, K',
      poreKz: 'pH 7.4–7.8 теңгерімі · Ca, Mg, K',
      titleRu: 'Био-минерализатор природного баланса',
      titleKz: 'Табиғи теңгерімді био-минерализатор',
      descRu: 'Возвращает воде физиологически полезные ионы кальция, магния и калия — идеально для детей, чая, кофе и ежедневного питья.',
      descKz: 'Суға пайдалы кальций, магний және калий иондарын қайтарады — балаларға, шайға, кофеге өте қолайлы.',
      ppmOut: 18,
      purityPct: 100,
      removedRu: 'Обогащено: Ca²⁺, Mg²⁺, K⁺ · pH 7.5',
      removedKz: 'Байытылды: Ca²⁺, Mg²⁺, K⁺ · pH 7.5'
    }
  ];

  let activeStageIdx = 0;
  const stageNodes = document.querySelectorAll('.stage-node');
  const pipelineFlow = document.getElementById('pipelineFlow');

  function renderStageInspector(idx) {
    activeStageIdx = (idx + stagesData.length) % stagesData.length;
    const st = stagesData[activeStageIdx];
    const isKz = currentLang === 'kz';

    stageNodes.forEach((node, i) => {
      node.classList.toggle('active', i === activeStageIdx);
      node.classList.toggle('passed', i < activeStageIdx);
      node.setAttribute('aria-selected', i === activeStageIdx ? 'true' : 'false');
    });

    if (pipelineFlow) {
      pipelineFlow.style.width = ((activeStageIdx / (stagesData.length - 1)) * 100) + '%';
    }

    const badge = document.getElementById('inspStepBadge');
    const pore = document.getElementById('inspPore');
    const title = document.getElementById('inspTitle');
    const desc = document.getElementById('inspDesc');
    const ppmOut = document.getElementById('inspPpmOut');
    const bar = document.getElementById('inspPurityBar');
    const removed = document.getElementById('inspRemoved');

    if (badge) badge.textContent = isKz ? `САТЫ 0${activeStageIdx + 1} / 06` : `СТУПЕНЬ 0${activeStageIdx + 1} / 06`;
    if (pore) pore.textContent = isKz ? st.poreKz : st.poreRu;
    if (title) title.textContent = isKz ? st.titleKz : st.titleRu;
    if (desc) desc.textContent = isKz ? st.descKz : st.descRu;
    if (ppmOut) ppmOut.innerHTML = `${st.ppmOut} <small>ppm</small>`;
    if (bar) bar.style.width = st.purityPct + '%';
    if (removed) removed.textContent = isKz ? st.removedKz : st.removedRu;
  }

  stageNodes.forEach((node, i) => {
    node.addEventListener('click', () => renderStageInspector(i));
  });

  document.getElementById('btnPrevStage')?.addEventListener('click', () => renderStageInspector(activeStageIdx - 1));
  document.getElementById('btnNextStage')?.addEventListener('click', () => renderStageInspector(activeStageIdx + 1));

  /* ==========================================================================
     9. SLIDING-PILL CATALOG TABS
     ========================================================================== */
  const tabBtns = document.querySelectorAll('.catalog-tab-btn');
  const tabGlider = document.getElementById('tabGlider');
  const productCards = document.querySelectorAll('.product-card');

  function positionTabGlider() {
    const activeTab = document.querySelector('.catalog-tab-btn.active');
    if (!activeTab || !tabGlider) return;
    tabGlider.style.width = activeTab.offsetWidth + 'px';
    tabGlider.style.height = activeTab.offsetHeight + 'px';
    tabGlider.style.transform = `translate3d(${activeTab.offsetLeft}px, ${activeTab.offsetTop}px, 0)`;
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      positionTabGlider();

      const filter = btn.getAttribute('data-filter');
      productCards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'flex';
          card.style.animation = 'cardFadeIn 0.36s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  window.addEventListener('resize', positionTabGlider);

  /* ==========================================================================
     10. SHOWSTOPPER #3: SAVINGS & 19L BOTTLE-WEIGHT CALCULATOR
     ========================================================================== */
  const bottlesRange = document.getElementById('bottlesRange');
  const bottleVisualGrid = document.getElementById('bottleVisualGrid');

  // Create 30 tactile 19L bottle pips once
  if (bottleVisualGrid && bottleVisualGrid.children.length === 0) {
    for (let i = 0; i < 30; i++) {
      const pip = document.createElement('span');
      pip.className = 'bottle-pip';
      bottleVisualGrid.appendChild(pip);
    }
  }

  function recalcQuiz() {
    const bottlesVal = document.getElementById('bottlesVal');
    const yearlyWeightVal = document.getElementById('yearlyWeightVal');
    const recommendedModel = document.getElementById('recommendedModel');
    const savingsAmount = document.getElementById('savingsAmount');
    const currentSpent = document.getElementById('currentSpent');
    const paybackMonths = document.getElementById('paybackMonths');
    const cbBottlesVal = document.getElementById('cbBottlesVal');
    const cbBottlesBar = document.getElementById('cbBottlesBar');
    const cbFilterBar = document.getElementById('cbFilterBar');

    const place = document.querySelector('input[name="place"]:checked')?.value || 'apartment';
    const family = document.querySelector('input[name="family"]:checked')?.value || 'medium';
    const bottles = parseInt(bottlesRange?.value || '8', 10);

    if (bottlesVal) bottlesVal.textContent = bottles;

    // Weight lifted per year (19 kg per bottle * 12 months)
    const yearlyKg = bottles * 19 * 12;
    if (yearlyWeightVal) {
      yearlyWeightVal.textContent = yearlyKg >= 1000
        ? `${yearlyKg.toLocaleString('ru-RU')} кг (${(yearlyKg / 1000).toFixed(1)} т)`
        : `${yearlyKg.toLocaleString('ru-RU')} кг`;
    }

    // Update 30 bottle pips
    if (bottleVisualGrid) {
      Array.from(bottleVisualGrid.children).forEach((pip, idx) => {
        pip.classList.toggle('active', idx < bottles);
      });
    }

    // Model recommendation
    let modelName = 'Abyroy Premium Mineral 6';
    let filterPrice = 78000;
    if (place === 'cottage' || place === 'office') {
      modelName = 'Abyroy Cottage & Commercial RO';
      filterPrice = 165000;
    } else if (family === 'small') {
      modelName = 'Abyroy Classic Eco 5';
      filterPrice = 58000;
    } else if (family === 'large') {
      modelName = 'Abyroy Smart Digital 7 Box';
      filterPrice = 115000;
    }

    if (recommendedModel) recommendedModel.textContent = modelName;

    const bottleCost = 1500;
    const monthlySpend = bottles * bottleCost;
    const yearlySpend = monthlySpend * 12;
    const yearlyServiceCost = 22000;
    const netSavings = Math.max(0, yearlySpend - yearlyServiceCost);
    const payback = Math.max(2, Math.round((filterPrice / Math.max(monthlySpend, 1)) * 10) / 10);

    if (savingsAmount) savingsAmount.textContent = netSavings.toLocaleString('ru-RU') + ' ₸';
    if (currentSpent) currentSpent.textContent = yearlySpend.toLocaleString('ru-RU') + ' ₸';
    if (cbBottlesVal) cbBottlesVal.textContent = yearlySpend.toLocaleString('ru-RU') + ' ₸';
    if (paybackMonths) {
      paybackMonths.textContent = currentLang === 'kz' ? `${payback} айда` : `${payback} мес.`;
    }

    // Update visual cost bars
    const maxRef = Math.max(yearlySpend, yearlyServiceCost, 1);
    if (cbBottlesBar) cbBottlesBar.style.width = Math.round((yearlySpend / maxRef) * 100) + '%';
    if (cbFilterBar) cbFilterBar.style.width = Math.max(8, Math.round((yearlyServiceCost / maxRef) * 100)) + '%';
  }

  document.querySelectorAll('input[name="place"], input[name="family"]').forEach(input => {
    input.addEventListener('change', recalcQuiz);
  });
  bottlesRange?.addEventListener('input', recalcQuiz);

  document.getElementById('btnClaimResult')?.addEventListener('click', () => {
    const model = document.getElementById('recommendedModel')?.textContent || 'Abyroy Premium Mineral 6';
    openOrderModal(model, currentLang === 'kz' ? '10% жеңілдікпен' : 'со скидкой 10%');
  });

  /* ==========================================================================
     11. SUBTLE MAGNETIC BUTTON INTERACTION (DESKTOP POINTERS ONLY)
     ========================================================================== */
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ==========================================================================
     12. PRODUCT DETAILS DATA & MODALS CONTROLLER
     ========================================================================== */
  const productDetailsData = {
    prod1: {
      name: "Abyroy Classic Eco 5",
      price: "58 000 ₸",
      specs: [
        "Ступеней очистки: 5 (PP 5 мкм, GAC, CTO, RO мембрана 75 GPD, угольный постфильтр)",
        "Производительность: до 190 литров в сутки (8 л/час)",
        "Объём накопительного бака: 8–10 литров (чистая вода всегда под рукой)",
        "Материал корпуса: пищевой первичный полипропилен без BPA",
        "Кран в комплекте: дизайнерский хромированный гусак на мойку",
        "Гарантия: 5 лет на корпус и соединения John Guest",
        "Срок службы мембраны: 18–24 месяца"
      ],
      specsKz: [
        "Тазарту сатысы: 5 (PP 5 мкм, GAC, CTO, 75 GPD RO мембранасы, көмір постсүзгісі)",
        "Өнімділігі: тәулігіне 190 литрге дейін (8 л/сағ)",
        "Жинақтаушы бак көлемі: 8–10 литр (таза су әрдайым дайын)",
        "Корпус материалы: BPA қоспасыз бастапқы тағамдық полипропилен",
        "Жиынтықтағы шүмек: раковинаға арналған хромдалған дизайнерлік кран",
        "Кепілдік: корпус пен John Guest фитингтеріне 5 жыл",
        "Мембрананың қызмет ету мерзімі: 18–24 ай"
      ]
    },
    prod2: {
      name: "Abyroy Premium Mineral 6",
      price: "78 000 ₸",
      specs: [
        "Ступеней очистки: 6 (PP 5 мкм, GAC, CTO, RO 80 GPD, постфильтр, Mineralizer)",
        "Обогащение минералами: биодоступные ионы Ca²⁺, Mg²⁺, K⁺, нормализация pH 7.5",
        "Встроенная помпа: повышает напор и стабильно работает даже на верхних этажах Актау",
        "Производительность: до 280 литров в сутки",
        "Объём бака: 12 литров из пищевой эмалированной стали",
        "Гарантия: 5 лет полной гарантии + до 15 лет сервисного сопровождения",
        "В комплекте: стильный кран с двумя ручками (чистая / минерализованная вода)"
      ],
      specsKz: [
        "Тазарту сатысы: 6 (PP 5 мкм, GAC, CTO, RO 80 GPD, постсүзгі, Минерализатор)",
        "Минералдармен байыту: Ca²⁺, Mg²⁺, K⁺ иондары, pH 7.5 теңгерімі",
        "Кіріктірілген помпа: су қысымын көтеріп, Ақтаудың жоғарғы қабаттарында да тұрақты жұмыс істейді",
        "Өнімділігі: тәулігіне 280 литрге дейін",
        "Бак көлемі: 12 литр (тағамдық эмальданған болат)",
        "Кепілдік: 5 жыл толық кепілдік + 15 жылға дейін сервистік қолдау",
        "Жиынтықта: екі тұтқалы стильді кран (таза су / минералды су)"
      ]
    },
    prod3: {
      name: "Abyroy Smart Digital 7 Box",
      price: "115 000 ₸",
      specs: [
        "Ступеней очистки: 7 (включая биокерамический структуризатор и минерализатор)",
        "Интеллектуальный LED-экран: онлайн-мониторинг TDS чистоты воды и ресурса картриджей",
        "AquaStop сенсор: система мгновенной автоматической защиты от протечек",
        "Корпус: закрытый дизайнерский бокс с защитой от пыли и ультрафиолета",
        "Производительность: до 300 литров в сутки с мембраной Vontron/Filmtec",
        "Гарантия: 5 лет расширенной гарантии",
        "Идеально подходит для современных кухонь с каменной столешницей"
      ],
      specsKz: [
        "Тазарту сатысы: 7 (биокерамикалық құрылымдағыш пен минерализаторды қоса)",
        "Ақылды LED экран: судың TDS тазалығын және картридж ресурсын онлайн бақылау",
        "AquaStop сенсоры: су ағудан автоматты лезде қорғау жүйесі",
        "Корпус: шаңнан қорғалған премиум жабық дизайнерлік бокс",
        "Өнімділігі: Vontron/Filmtec мембранасымен тәулігіне 300 литрге дейін",
        "Кепілдік: 5 жыл кеңейтілген кепілдік",
        "Заманауи асүйлерге өте үйлесімді"
      ]
    },
    prod4: {
      name: "Abyroy Cottage & Commercial High Output",
      price: "от 165 000 ₸",
      priceKz: "165 000 ₸ бастап",
      specs: [
        "Назначение: для больших частных домов, ресторанов, кофеен и офисных центров Актау",
        "Производительность: от 400 до 800+ литров очищенной воды в сутки",
        "Мембранный блок: 2–4 параллельные высоконапорные мембраны 100 GPD",
        "Промышленная помпа с датчиком сухого хода и защитой от перегрева",
        "Увеличенные колбы стандарта Big Blue 10 / 20 для высокого расхода",
        "Специальная защита от накипи в бойлерах, ледогенераторах и кофемашинах",
        "Индивидуальный проект и подбор под конкретный анализ воды"
      ],
      specsKz: [
        "Мақсаты: үлкен жеке үйлерге, мейрамханаларға, кофеханаларға және кеңселерге арналған",
        "Өнімділігі: тәулігіне 400-ден 800+ литрге дейін тазартылған су",
        "Мембраналық блок: 2–4 параллельді жоғары қысымды 100 GPD мембранасы",
        "Құрғақ жүріс датчигі мен қызып кетуден қорғанысы бар өнеркәсіптік сорғы",
        "Жоғары шығынға арналған Big Blue 10 / 20 стандартты үлкейтілген колбалар",
        "Кофемашиналарды, мұз генераторларын және бойлерлерді қақтан арнайы қорғау",
        "Су талдауына сәйкес жеке жобалау және таңдау"
      ]
    }
  };

  const detailsModal = document.getElementById('detailsModal');
  const detailsModalContent = document.getElementById('detailsModalContent');

  function openModalById(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('open'));
    document.body.style.overflow = '';
  }

  window.openOrderModal = function(productName, price) {
    closeAllModals();
    const orderModal = document.getElementById('orderModal');
    const orderModalTitle = document.getElementById('orderModalTitle');
    const orderModalPrice = document.getElementById('orderModalPrice');
    const hiddenProductName = document.getElementById('hiddenProductName');

    if (orderModalTitle) {
      orderModalTitle.textContent = currentLang === 'kz' ? `Тапсырыс: ${productName}` : `Заказ: ${productName}`;
    }
    if (orderModalPrice) {
      orderModalPrice.textContent = currentLang === 'kz'
        ? `Бағасы: ${price} (Ақтау бойынша тегін жеткізу және орнату)`
        : `Стоимость: ${price} (Бесплатная доставка и монтаж в Актау)`;
    }
    if (hiddenProductName) hiddenProductName.value = productName;

    orderModal?.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  document.addEventListener('click', (e) => {
    const detailsBtn = e.target.closest('.details-btn');
    if (detailsBtn) {
      const prodId = detailsBtn.getAttribute('data-product-id');
      const data = productDetailsData[prodId];
      if (data && detailsModalContent) {
        const isKz = currentLang === 'kz';
        const specsList = (isKz && data.specsKz) ? data.specsKz : data.specs;
        const displayPrice = (isKz && data.priceKz) ? data.priceKz : data.price;
        const installNote = isKz ? '(Ақтауда тегін орнатумен)' : '(с бесплатной установкой в Актау)';
        const specsHeading = isKz ? 'Техникалық сипаттамалары мен жиынтығы:' : 'Технические характеристики и комплектация:';
        const orderBtnText = isKz ? 'Тегін орнатумен тапсырыс беру' : 'Заказать с бесплатной установкой';

        detailsModalContent.innerHTML = `
          <div class="modal-header">
            <span class="mono-label">${isKz ? 'ТЕХНИКАЛЫҚ ПАСПОРТ' : 'ТЕХНИЧЕСКИЙ ПАСПОРТ'}</span>
            <h3 class="modal-title">${data.name}</h3>
            <p class="modal-subtitle" style="color: var(--aqua-700); font-weight: 700; font-size: 1.05rem;">${displayPrice} ${installNote}</p>
          </div>
          <div style="margin: 18px 0 24px;">
            <h4 style="font-size: 0.9rem; font-weight: 700; color: var(--ink-950); margin-bottom: 12px;">${specsHeading}</h4>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 9px; font-size: 0.9rem; color: var(--ink-700);">
              ${specsList.map(s => `<li style="display:flex; align-items:flex-start; gap:10px;"><span style="color:var(--aqua-600); font-weight:700;">✓</span> <span>${s}</span></li>`).join('')}
            </ul>
          </div>
          <button class="btn btn-copper btn-block btn-lg" type="button" id="modalDetailsOrderBtn">
            ${orderBtnText}
          </button>
        `;

        document.getElementById('modalDetailsOrderBtn')?.addEventListener('click', () => {
          window.openOrderModal(data.name, displayPrice);
        });

        detailsModal?.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
      return;
    }

    const openBtn = e.target.closest('.open-modal-btn');
    if (openBtn) {
      const target = openBtn.getAttribute('data-modal');
      if (target) openModalById(target);
      return;
    }

    const orderBtn = e.target.closest('.open-order-btn');
    if (orderBtn) {
      const prod = orderBtn.getAttribute('data-product') || 'Система фильтрации';
      const price = orderBtn.getAttribute('data-price') || '';
      window.openOrderModal(prod, price);
      return;
    }

    if (e.target.classList.contains('modal-overlay') || e.target.closest('.modal-close')) {
      closeAllModals();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      toggleMobileMenu(true);
    }
  });

  /* ==========================================================================
     13. FAQ ACCORDION
     ========================================================================== */
  const accordionItems = document.querySelectorAll('.accordion-item');
  accordionItems.forEach(item => {
    const headerBtn = item.querySelector('.accordion-header');
    const body = item.querySelector('.accordion-body');

    headerBtn?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      accordionItems.forEach(i => {
        i.classList.remove('active');
        const h = i.querySelector('.accordion-header');
        const b = i.querySelector('.accordion-body');
        if (h) h.setAttribute('aria-expanded', 'false');
        if (b) b.style.maxHeight = null;
      });
      if (!isActive && body) {
        item.classList.add('active');
        headerBtn.setAttribute('aria-expanded', 'true');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ==========================================================================
     14. PHONE FORMATTER, FORMS & WHATSAPP REDIRECT
     ========================================================================== */
  let toastTimeout = null;
  function showToast(message) {
    const toast = document.getElementById('toastNotification');
    const toastText = document.getElementById('toastText');
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add('show');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 4000);
  }

  document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', (e) => {
      let digits = e.target.value.replace(/\D/g, '');
      if (!digits) {
        e.target.value = '';
        return;
      }
      if (digits[0] === '8' || digits[0] === '7') digits = '7' + digits.slice(1);
      else digits = '7' + digits;
      digits = digits.slice(0, 11);

      let formatted = '+7';
      if (digits.length > 1) formatted += ' (' + digits.slice(1, 4);
      if (digits.length >= 5) formatted += ') ' + digits.slice(4, 7);
      if (digits.length >= 8) formatted += '-' + digits.slice(7, 9);
      if (digits.length >= 10) formatted += '-' + digits.slice(9, 11);
      e.target.value = formatted;
    });
  });

  function sendToWhatsApp(message) {
    const phone = '77029797232';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  const contactForm = document.getElementById('contactForm');
  const formSuccessAlert = document.getElementById('formSuccessAlert');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('userName')?.value || '';
    const phone = document.getElementById('userPhone')?.value || '';
    const address = document.getElementById('userAddress')?.value || '';
    const msg = `Здравствуйте! Меня зовут ${name}. Хочу получить консультацию по фильтрам для воды в Актау.\nТелефон: ${phone}\nАдрес/Микрорайон: ${address}`;

    contactForm.style.display = 'none';
    if (formSuccessAlert) formSuccessAlert.style.display = 'flex';
    showToast(currentLang === 'kz' ? 'Өтініміңіз қабылданды! WhatsApp ашылуда...' : 'Заявка отправлена! Открываем WhatsApp...');
    sendToWhatsApp(msg);
  });

  const tdsModalForm = document.getElementById('tdsModalForm');
  tdsModalForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(tdsModalForm);
    const msg = `Здравствуйте! Заявка на БЕСПЛАТНЫЙ TDS-анализ воды в Актау.\nИмя: ${fd.get('name') || ''}\nТелефон: ${fd.get('phone') || ''}\nМикрорайон/Адрес: ${fd.get('address') || ''}`;
    closeAllModals();
    tdsModalForm.reset();
    showToast(currentLang === 'kz' ? 'Өтініміңіз қабылданды! WhatsApp ашылуда...' : 'Заявка принята! Открываем WhatsApp...');
    sendToWhatsApp(msg);
  });

  const orderModalForm = document.getElementById('orderModalForm');
  orderModalForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(orderModalForm);
    const msg = `Здравствуйте! Хочу заказать фильтр: ${fd.get('product') || ''}.\nИмя: ${fd.get('name') || ''}\nТелефон: ${fd.get('phone') || ''}\nОплата: ${fd.get('payment_type') || ''}\nАдрес в Актау: ${fd.get('address') || ''}`;
    closeAllModals();
    orderModalForm.reset();
    showToast(currentLang === 'kz' ? 'Тапсырыс қабылданды! WhatsApp ашылуда...' : 'Заказ принят! Открываем WhatsApp...');
    sendToWhatsApp(msg);
  });

  const serviceModalForm = document.getElementById('serviceModalForm');
  serviceModalForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(serviceModalForm);
    const msg = `Здравствуйте! Заявка на сервис/замену картриджей в Актау.\nЗадача: ${fd.get('service_task') || ''}\nИмя: ${fd.get('name') || ''}\nТелефон: ${fd.get('phone') || ''}\nАдрес: ${fd.get('address') || ''}`;
    closeAllModals();
    serviceModalForm.reset();
    showToast(currentLang === 'kz' ? 'Сервис өтінімі қабылданды! WhatsApp ашылуда...' : 'Заявка на сервис принята! Открываем WhatsApp...');
    sendToWhatsApp(msg);
  });

  /* ==========================================================================
     15. INITIALIZE APP
     ========================================================================== */
  applyLanguage(currentLang);
  setTimeout(positionTabGlider, 120);
});
