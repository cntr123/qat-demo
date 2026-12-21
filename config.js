/* ==========================================================================
   SHOP CONFIGURATION
   This is the only file you normally edit for a new client.

   Lines marked  ◆ REPLACE  hold fictional demo data and must be changed
   before the site goes live for a real shop.

   How text works: every visible text has three versions, side by side:
       { az: "…", ru: "…", en: "…" }
   If one is missing, the site shows the default language instead.
   {name} inside a text is replaced with the business name automatically.

   Editing tips: keep the quotes and the commas. If the page goes blank after
   an edit, press F12 in the browser and open "Console": it names the line.
   ========================================================================== */

window.SITE = {

  /* ------------------------------------------------------------------------
     1. BUSINESS
     ------------------------------------------------------------------------ */
  business: {
    name: "QAT Detailing",                  // ◆ REPLACE  full name
    wordmark: "QAT",                        // ◆ REPLACE  short name, used as the logo
    logo: "",                               // Optional: "assets/logo.svg" replaces the text logo
    tagline: { az: "Avtomobil detailing mərkəzi, Bakı", ru: "Детейлинг-центр, Баку", en: "Car detailing, Baku" },
    description: { az: "PPF, keramika, polirovka, tonirovka və salon təmizliyi. Qiyməti WhatsApp-da soruşun.", ru: "PPF, керамика, полировка, тонировка и химчистка салона. Узнайте цену в WhatsApp.", en: "PPF, ceramic coating, polishing, window tint and interior cleaning. Get a price on WhatsApp." }
  },

  // true  = demo notes are shown, and the message preview lets you type a number to test with.
  // false = a real client's site. Set to false only after replacing everything marked ◆.
  demoMode: true,

  /* ------------------------------------------------------------------------
     2. CONTACT
     ------------------------------------------------------------------------ */
  contact: {
    // ◆ REPLACE  Digits only, country code first. Example: "994501234567"
    // While it contains X, the page shows a preview of the message instead.
    whatsapp: "994XXXXXXXXX",
    phone: "+994 XX XXX XX XX",             // ◆ REPLACE  shown on the page
    email: "",                              // Optional
    address: { az: "Nümunə küçəsi 12, Bakı", ru: "ул. Нумуне (пример), 12, Баку", en: "12 Numune (Example) Street, Baku" },
    addressNote: { az: "", ru: "", en: "" },   // Optional landmark
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Baku",   // ◆ REPLACE
    social: [                               // ◆ REPLACE  full links
      { label: "Instagram", url: "" },
      { label: "TikTok", url: "" }
    ]
  },

  /* ------------------------------------------------------------------------
     3. OPENING HOURS   24-hour format. null = day off.
     ------------------------------------------------------------------------ */
  hours: {                                  // ◆ REPLACE
    monday:    { open: "10:00", close: "20:00" },
    tuesday:   { open: "10:00", close: "20:00" },
    wednesday: { open: "10:00", close: "20:00" },
    thursday:  { open: "10:00", close: "20:00" },
    friday:    { open: "10:00", close: "20:00" },
    saturday:  { open: "10:00", close: "20:00" },
    sunday:    null
  },
  timeZone: "Asia/Baku",

  /* ------------------------------------------------------------------------
     4. LANGUAGES AND COLOURS
     ------------------------------------------------------------------------ */
  languages: ["az", "ru", "en"],
  defaultLanguage: "az",

  theme: {
    ivory:  "#E4E8E8",                      // Main background, light text on dark
    paper:  "#F4F6F6",                      // Price list background
    cream:  "#C9D1D4",                      // Request form background
    ink:    "#14181A",                      // Main text
    muted:  "#4C565A",                      // Secondary text
    umber:  "#050606",                      // Dark sections
    accent: "#17599B"                       // Buttons and links
  },

  /* ------------------------------------------------------------------------
     5. SERVICES AND PRICES      ◆ REPLACE: all prices and times are SAMPLES
     The five ids ppf, ceramic, polish, tint, interior also decide which part
     of the car lights up at the top of the page, so keep them as they are.
     ------------------------------------------------------------------------ */
  currency: "AZN",

  services: [
    {
      id: "ppf",
      name: { az: "PPF film", ru: "Плёнка PPF", en: "PPF film" },
      image: { files: {
          600: "https://images.unsplash.com/photo-1508974239320-0a029497e820?w=600&h=400&fit=crop&q=75&auto=format", 
          1200: "https://images.unsplash.com/photo-1508974239320-0a029497e820?w=1200&h=800&fit=crop&q=75&auto=format" },
        ratio: [900, 600], position: "50% 50%",
        alt: { az: "Yağış damcıları olan qırmızı avtomobil", ru: "Красный автомобиль в каплях дождя", en: "Red car covered in raindrops" } },
      items: [
        { id: "ppf-front", price: 900, from: true,
          name: { az: "Ön hissə", ru: "Передняя часть", en: "Front end" },
          time: { az: "2-3 gün", ru: "2–3 дня", en: "2–3 days" },
          text: { az: "Kapot, ön bamper, qanadlar və faralar.", ru: "Капот, передний бампер, крылья и фары.", en: "Bonnet, front bumper, wings and headlights." } },
        { id: "ppf-full", price: 3500, from: true,
          name: { az: "Bütün kuzov", ru: "Весь кузов", en: "Full body" },
          time: { az: "5-7 gün", ru: "5–7 дней", en: "5–7 days" },
          text: { az: "Boyalı hissələrin hamısı şəffaf filmlə örtülür.", ru: "Все окрашенные детали под прозрачной плёнкой.", en: "Every painted panel under clear film." } }
      ]
    },
    {
      id: "ceramic",
      name: { az: "Keramika", ru: "Керамика", en: "Ceramic coating" },
      image: { files: {
          600: "https://images.unsplash.com/photo-1550565076-b2371ea1a324?w=600&h=400&fit=crop&q=75&auto=format", 
          1200: "https://images.unsplash.com/photo-1550565076-b2371ea1a324?w=1200&h=800&fit=crop&q=75&auto=format" },
        ratio: [900, 600], position: "50% 50%",
        alt: { az: "Qapının üzərində su damcıları", ru: "Капли воды на двери автомобиля", en: "Water beading on a car door" } },
      items: [
        { id: "ceramic-1", price: 250, from: true,
          name: { az: "Bir qat", ru: "Один слой", en: "One layer" },
          time: { az: "1 gün", ru: "1 день", en: "1 day" },
          text: { az: "Parlaqlıq verir, yumaq asanlaşır.", ru: "Блеск и более лёгкая мойка.", en: "Adds gloss and makes washing easier." } },
        { id: "ceramic-3", price: 500, from: true,
          name: { az: "Üç qat", ru: "Три слоя", en: "Three layers" },
          time: { az: "2 gün", ru: "2 дня", en: "2 days" },
          text: { az: "Əvvəlcə boya təmizlənir və hazırlanır.", ru: "Сначала очищаем и готовим краску.", en: "Paint is cleaned and prepared first." } }
      ]
    },
    {
      id: "polish",
      name: { az: "Polirovka", ru: "Полировка", en: "Polishing" },
      image: { files: {
          600: "https://images.unsplash.com/photo-1780558852670-3f49298ecc1f?w=600&h=400&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.75&fp-z=1.15&q=75&auto=format", 
          1200: "https://images.unsplash.com/photo-1780558852670-3f49298ecc1f?w=1200&h=800&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.75&fp-z=1.15&q=75&auto=format" },
        ratio: [900, 600], position: "50% 50%",
        alt: { az: "Usta kapotu maşınla cilalayır", ru: "Мастер полирует капот машинкой", en: "Technician machine-polishing a bonnet" } },
      items: [
        { id: "polish-light", price: 150, from: true,
          name: { az: "Yüngül polirovka", ru: "Лёгкая полировка", en: "Light polish" },
          time: { az: "1 gün", ru: "1 день", en: "1 day" },
          text: { az: "Solğun boyanın rəngini və parlaqlığını qaytarır.", ru: "Возвращает цвет и блеск потускневшей краске.", en: "Brings colour and shine back to dull paint." } },
        { id: "polish-deep", price: 350, from: true,
          name: { az: "Dərin polirovka", ru: "Глубокая полировка", en: "Deep correction" },
          time: { az: "2-3 gün", ru: "2–3 дня", en: "2–3 days" },
          text: { az: "Xırda cızıqlar və yuma izləri üçün.", ru: "Для мелких царапин и следов от моек.", en: "For fine scratches and wash marks." } }
      ]
    },
    {
      id: "tint",
      name: { az: "Tonirovka", ru: "Тонировка", en: "Window tint" },
      image: { files: {
          600: "https://images.unsplash.com/photo-1768853143263-72d7e744bbc2?w=600&h=400&fit=crop&q=75&auto=format", 
          1200: "https://images.unsplash.com/photo-1768853143263-72d7e744bbc2?w=1200&h=800&fit=crop&q=75&auto=format" },
        ratio: [900, 600], position: "50% 50%",
        alt: { az: "Avtomobilin yan şüşəsi və salonu", ru: "Боковое стекло и салон автомобиля", en: "Side window and cabin of a car" } },
      items: [
        { id: "tint-rear", price: 120, from: true,
          name: { az: "Arxa şüşələr", ru: "Задние стёкла", en: "Rear windows" },
          time: { az: "3-4 saat", ru: "3–4 часа", en: "3–4 hours" },
          text: { az: "Filmin tündlüyünü əvvəlcə nümunədə görürsünüz.", ru: "Затемнение сначала показываем на образце.", en: "See the shade on a sample first." } },
        { id: "tint-heat", price: 250, from: true,
          name: { az: "İstiliyə qarşı film", ru: "Термоплёнка", en: "Heat-control film" },
          time: { az: "4-5 saat", ru: "4–5 часов", en: "4–5 hours" },
          text: { az: "Yayda salon daha az qızır.", ru: "Летом салон меньше нагревается.", en: "Keeps the cabin cooler in summer." } }
      ]
    },
    {
      id: "interior",
      name: { az: "Salon təmizliyi", ru: "Химчистка салона", en: "Interior cleaning" },
      image: { files: {
          600: "https://images.unsplash.com/photo-1732357624591-f2137085659b?w=600&h=400&fit=crop&crop=focalpoint&fp-y=0.6&q=75&auto=format", 
          1200: "https://images.unsplash.com/photo-1732357624591-f2137085659b?w=1200&h=800&fit=crop&crop=focalpoint&fp-y=0.6&q=75&auto=format" },
        ratio: [900, 600], position: "50% 50%",
        alt: { az: "Sükanın parça ilə təmizlənməsi", ru: "Протирка руля салфеткой", en: "Steering wheel being wiped with a cloth" } },
      items: [
        { id: "int-full", price: 120, from: true,
          name: { az: "Tam kimyəvi təmizləmə", ru: "Полная химчистка", en: "Full deep clean" },
          time: { az: "1 gün", ru: "1 день", en: "1 day" },
          text: { az: "Oturacaqlar, tavan, döşəmə və baqaj.", ru: "Сиденья, потолок, пол и багажник.", en: "Seats, headliner, floor and boot." } },
        { id: "int-leather", price: 80, from: true,
          name: { az: "Dəri qulluğu", ru: "Уход за кожей", en: "Leather care" },
          time: { az: "3-4 saat", ru: "3–4 часа", en: "3–4 hours" },
          text: { az: "Dəri təmizlənir və qidalandırılır.", ru: "Очищаем и питаем кожу.", en: "Leather is cleaned and conditioned." } }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     6. PHOTOS   A client's own photos: put them in assets/ and write
     files: { 1200: "assets/photo.jpg" }
     ------------------------------------------------------------------------ */
  images: {
    // The lit areas are drawn for this exact photo. For another car, see js/quoter.js.
    hero: { files: {
          800: "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=800&h=352&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.6&fp-z=1.12&q=75&auto=format", 
          1600: "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=1600&h=704&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.6&fp-z=1.12&q=75&auto=format", 
          2400: "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=2400&h=1056&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.6&fp-z=1.12&q=75&auto=format" },
        ratio: [7500, 3300], position: "50% 50%",
        alt: { az: "Qara sedanın yandan görünüşü", ru: "Чёрный седан, вид сбоку", en: "Black sedan, side view" } }
  },

  gallery: [                                // ◆ REPLACE with the shop's own work
    { files: {
          600: "https://images.unsplash.com/photo-1633014041037-f5446fb4ce99?w=600&h=400&fit=crop&crop=focalpoint&fp-x=0.35&fp-y=0.66&fp-z=1.35&q=75&auto=format", 
          1200: "https://images.unsplash.com/photo-1633014041037-f5446fb4ce99?w=1200&h=800&fit=crop&crop=focalpoint&fp-x=0.35&fp-y=0.66&fp-z=1.35&q=75&auto=format" },
        ratio: [900, 600], position: "50% 50%",
        alt: { az: "Köpüklü yuma zamanı avtomobilin ön hissəsi", ru: "Передняя часть автомобиля в пене", en: "Front of a car covered in wash foam" } },
    { files: {
          600: "https://images.unsplash.com/photo-1780558852670-3f49298ecc1f?w=600&h=400&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.75&fp-z=1.15&q=75&auto=format", 
          1200: "https://images.unsplash.com/photo-1780558852670-3f49298ecc1f?w=1200&h=800&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.75&fp-z=1.15&q=75&auto=format" },
        ratio: [900, 600], position: "50% 50%",
        alt: { az: "Usta kapotu maşınla cilalayır", ru: "Мастер полирует капот машинкой", en: "Technician machine-polishing a bonnet" } },
    { files: {
          600: "https://images.unsplash.com/photo-1550565076-b2371ea1a324?w=600&h=400&fit=crop&q=75&auto=format", 
          1200: "https://images.unsplash.com/photo-1550565076-b2371ea1a324?w=1200&h=800&fit=crop&q=75&auto=format" },
        ratio: [900, 600], position: "50% 50%",
        alt: { az: "Qapının üzərində su damcıları", ru: "Капли воды на двери автомобиля", en: "Water beading on a car door" } },
    { files: {
          600: "https://images.unsplash.com/photo-1732357624591-f2137085659b?w=600&h=400&fit=crop&crop=focalpoint&fp-y=0.6&q=75&auto=format", 
          1200: "https://images.unsplash.com/photo-1732357624591-f2137085659b?w=1200&h=800&fit=crop&crop=focalpoint&fp-y=0.6&q=75&auto=format" },
        ratio: [900, 600], position: "50% 50%",
        alt: { az: "Sükanın parça ilə təmizlənməsi", ru: "Протирка руля салфеткой", en: "Steering wheel being wiped with a cloth" } }
  ],

  /* ------------------------------------------------------------------------
     7. TEXTS
     ------------------------------------------------------------------------ */
  text: {
    languageNames: { az: "Azərbaycanca", ru: "Русский", en: "English" },

    nav: {
      skip:     { az: "Əsas məzmuna keç", ru: "Перейти к содержанию", en: "Skip to content" },
      label:    { az: "Əsas menyu", ru: "Главное меню", en: "Main menu" },
      language: { az: "Dil seçimi", ru: "Выбор языка", en: "Choose language" },
      open:     { az: "Menyunu aç", ru: "Открыть меню", en: "Open menu" },
      close:    { az: "Menyunu bağla", ru: "Закрыть меню", en: "Close menu" },
      home:     { az: "Səhifənin əvvəlinə", ru: "К началу страницы", en: "Back to top" },
      services: { az: "Xidmətlər", ru: "Услуги", en: "Services" },
      approach: { az: "Necə işləyirik", ru: "Как мы работаем", en: "How it works" },
      contact:  { az: "Əlaqə", ru: "Контакты", en: "Contact" },
      book:     { az: "Qiymət alın", ru: "Узнать цену", en: "Get a price" }
    },

    hero: {
      title: { az: "Maşınınıza nə lazımdır?", ru: "Что нужно вашей машине?", en: "What does your car need?" },
      text: { az: "Xidməti seçin, qiyməti görün, sorğunu WhatsApp-da göndərin.", ru: "Выберите услугу, посмотрите цену, отправьте заявку в WhatsApp.", en: "Pick a service, see the price, send your request on WhatsApp." },
      pick: { az: "Xidmət seçin", ru: "Выберите услугу", en: "Choose a service" }
    },

    services: {
      title: { az: "Xidmətlər və qiymətlər", ru: "Услуги и цены", en: "Services and prices" },
      note: { az: "Yekun qiymət maşının ölçüsündən və vəziyyətindən asılıdır. Onu baxışdan sonra, işə başlamazdan əvvəl deyirik.", ru: "Итоговая цена зависит от размера и состояния машины. Мы называем её после осмотра, до начала работы.", en: "The final price depends on the car's size and condition. We confirm it after an inspection, before we start." },
      categories: { az: "Xidmət növləri", ru: "Виды услуг", en: "Service types" },
      priceFrom: { az: "{price}-dən", ru: "от {price}", en: "from {price}" },
      choose: { az: "Qiymət alın", ru: "Узнать цену", en: "Get a price" },
      chosen: { az: "Seçildi: {service}", ru: "Выбрано: {service}", en: "Selected: {service}" }
    },

    approach: {
      title: { az: "Sorğudan təhvilə qədər", ru: "От заявки до выдачи", en: "From request to handover" },
      steps: [
        { when: { az: "Sorğu", ru: "Заявка", en: "Request" },
          title: { az: "Siz yazırsınız", ru: "Вы пишете", en: "You write" },
          text: { az: "Maşının modelini və xidməti göndərirsiniz. Şəkil əlavə etsəniz, qiymət daha dəqiq olur.", ru: "Отправляете модель и услугу. С фото цена будет точнее.", en: "Send the model and service. A photo makes the price more accurate." } },
        { when: { az: "Baxış", ru: "Осмотр", en: "Inspection" },
          title: { az: "Biz baxırıq", ru: "Мы смотрим", en: "We look" },
          text: { az: "Boyanı işıq altında yoxlayırıq, yekun qiyməti və müddəti deyirik.", ru: "Проверяем краску под светом, называем итоговую цену и срок.", en: "We check the paint under light, then confirm the final price and time." } },
        { when: { az: "İş", ru: "Работа", en: "Work" },
          title: { az: "Razılaşandan sonra başlayırıq", ru: "Начинаем после согласия", en: "We start once you agree" },
          text: { az: "Siz təsdiq etməmiş əlavə iş görmürük.", ru: "Без вашего согласия лишнего не делаем.", en: "No extra work without your approval." } },
        { when: { az: "Təhvil", ru: "Выдача", en: "Handover" },
          title: { az: "Birlikdə yoxlayırıq", ru: "Проверяем вместе", en: "We check it together" },
          text: { az: "Nəticəyə birlikdə baxırıq və qulluq qaydasını izah edirik.", ru: "Вместе смотрим результат и объясняем уход.", en: "We go over the result with you and explain the aftercare." } }
      ]
    },

    gallery: {
      title: { az: "İşlərimiz", ru: "Наши работы", en: "Our work" },
      demoNote: { az: "Bunlar nümunə üçün stok fotolardır. Burada mərkəzin öz işləri olacaq.", ru: "В демо использованы стоковые фото. Здесь будут работы вашего центра.", en: "Stock photos are used in this demo. The shop's own work goes here." },
      open:     { az: "Şəkli böyüt: {alt}", ru: "Увеличить фото: {alt}", en: "Enlarge photo: {alt}" },
      dialog:   { az: "Foto baxışı", ru: "Просмотр фото", en: "Photo viewer" },
      previous: { az: "Əvvəlki foto", ru: "Предыдущее фото", en: "Previous photo" },
      next:     { az: "Növbəti foto", ru: "Следующее фото", en: "Next photo" },
      close:    { az: "Bağla", ru: "Закрыть", en: "Close" }
    },

    visit: {
      title:     { az: "Ünvan və iş saatları", ru: "Адрес и часы работы", en: "Address and opening hours" },
      map:       { az: "Xəritədə aç", ru: "Открыть на карте", en: "Open in maps" },
      phone:     { az: "Telefon", ru: "Телефон", en: "Phone" },
      email:     { az: "E-poçt", ru: "Эл. почта", en: "Email" },
      social:    { az: "Sosial şəbəkələr", ru: "Мы в соцсетях", en: "Social media" },
      write:     { az: "WhatsApp-da yazın", ru: "Написать в WhatsApp", en: "Message us on WhatsApp" },
      hours:     { az: "İş saatları", ru: "Часы работы", en: "Opening hours" },
      dayOff:    { az: "İstirahət günü", ru: "Выходной", en: "Closed" },
      today:     { az: "bu gün", ru: "сегодня", en: "today" },
      openNow:   { az: "İndi açıqdır, saat {time}-dək", ru: "Сейчас открыто до {time}", en: "Open now until {time}" },
      opensToday:{ az: "Bu gün saat {time}-də açılır", ru: "Сегодня откроемся в {time}", en: "Opens today at {time}" },
      closedNow: { az: "Hazırda bağlıdır", ru: "Сейчас закрыто", en: "Closed now" }
    },

    days: {
      monday:    { az: "Bazar ertəsi", ru: "Понедельник", en: "Monday" },
      tuesday:   { az: "Çərşənbə axşamı", ru: "Вторник", en: "Tuesday" },
      wednesday: { az: "Çərşənbə", ru: "Среда", en: "Wednesday" },
      thursday:  { az: "Cümə axşamı", ru: "Четверг", en: "Thursday" },
      friday:    { az: "Cümə", ru: "Пятница", en: "Friday" },
      saturday:  { az: "Şənbə", ru: "Суббота", en: "Saturday" },
      sunday:    { az: "Bazar", ru: "Воскресенье", en: "Sunday" }
    },

    booking: {
      title: { az: "Bir mesajla qiymət alın", ru: "Узнайте цену одним сообщением", en: "Get a price in one message" },
      lead: { az: "İki xananı doldurun, WhatsApp-da hazır mesaj açılacaq.", ru: "Заполните два поля, и в WhatsApp откроется готовое сообщение.", en: "Fill in two fields and WhatsApp opens with your message ready." },
      notice: { az: "Maşının şəklini də çatda göndərin, qiymət daha dəqiq olar.", ru: "Пришлите в чат и фото машины, так цена будет точнее.", en: "Add a photo of the car in the chat for a more accurate price." },
      direct: { az: "Formasız yazın", ru: "Написать без формы", en: "Skip the form and message us" },
      required: { az: "* işarəli xanalar vacibdir", ru: "Поля со звёздочкой * обязательны", en: "Fields marked * are required" },
      car: { az: "Maşının markası və modeli", ru: "Марка и модель", en: "Make and model" },
      carPh: { az: "Məsələn, Toyota Camry 2021", ru: "Например, Toyota Camry 2021", en: "For example, Toyota Camry 2021" },
      service: { az: "Xidmət", ru: "Услуга", en: "Service" },
      servicePh: { az: "Xidmət seçin", ru: "Выберите услугу", en: "Choose a service" },
      message: { az: "Qeyd (istəyə görə)", ru: "Комментарий (по желанию)", en: "Note (optional)" },
      messagePh: { az: "Cızıq, rəng, sizə uyğun gün", ru: "Царапины, цвет, удобный день", en: "Scratches, colour, a day that suits you" },
      submit: { az: "WhatsApp mesajını hazırla", ru: "Подготовить сообщение в WhatsApp", en: "Prepare WhatsApp message" },
      ready: { az: "Mesajınız WhatsApp-da hazırdır. Onu göndərməyi unutmayın.", ru: "Сообщение готово в WhatsApp. Не забудьте его отправить.", en: "Your message is ready in WhatsApp. Remember to send it." },
      reopen: { az: "WhatsApp açılmadısa, bura toxunun", ru: "Если WhatsApp не открылся, нажмите здесь", en: "If WhatsApp did not open, tap here" }
    },

    errors: {
      summary: { az: "Zəhmət olmasa, qeyd olunan xanaları yoxlayın.", ru: "Пожалуйста, проверьте отмеченные поля.", en: "Please check the highlighted fields." },
      car: { az: "Maşının markasını və modelini yazın.", ru: "Укажите марку и модель.", en: "Enter the make and model." },
      service: { az: "Xidməti seçin.", ru: "Выберите услугу.", en: "Choose a service." },
      number: { az: "Nömrəni tam yazın, məsələn 050 000 00 00.", ru: "Введите номер полностью, например 050 000 00 00.", en: "Enter the full number, for example 050 000 00 00." }
    },

    whatsapp: {
      float: { az: "WhatsApp-da yazın", ru: "Написать в WhatsApp", en: "Message us on WhatsApp" },
      general: { az: "Salam! {name} haqqında məlumat almaq istəyirəm.", ru: "Здравствуйте! Хочу узнать подробнее о {name}.", en: "Hello! I would like to know more about {name}." },
      greeting: { az: "Salam! Qiyməti bilmək istəyirəm.", ru: "Здравствуйте! Хочу узнать цену.", en: "Hello! I would like to get a price." },
      car: { az: "Maşın", ru: "Машина", en: "Car" },
      service: { az: "Xidmət", ru: "Услуга", en: "Service" },
      note: { az: "Qeyd", ru: "Комментарий", en: "Note" },
      listed: { az: "Saytdakı qiymət", ru: "Цена на сайте", en: "Price on the site" }
    },

    demo: {
      title: { az: "Mərkəzə belə mesaj gələcək", ru: "Такое сообщение получит центр", en: "The shop receives this message" },
      text: { az: "Bu, nümunə saytdır. Öz telefonunuzda yoxlamaq üçün nömrəni yazın.", ru: "Это демо-сайт. Чтобы проверить на своём телефоне, введите номер.", en: "This is a demo site. To try it on a real phone, enter a number." },
      number: { az: "WhatsApp nömrəsi", ru: "Номер WhatsApp", en: "WhatsApp number" },
      send: { az: "WhatsApp-da aç", ru: "Открыть в WhatsApp", en: "Open in WhatsApp" },
      close: { az: "Bağla", ru: "Закрыть", en: "Close" },
      social: { az: "Demo: burada mərkəzin {label} səhifəsi açılacaq.", ru: "Демо: здесь откроется страница центра в {label}.", en: "Demo: this will open the shop's {label} page." }
    },

    footer: {
      pages: { az: "Səhifə", ru: "Разделы", en: "Explore" },
      rights: { az: "Bütün hüquqlar qorunur.", ru: "Все права защищены.", en: "All rights reserved." },
      demoNote: { az: "Bu, nümunə saytdır. Mərkəz, ünvan və qiymətlər real deyil.", ru: "Демонстрационный сайт. Центр, адрес и цены вымышлены.", en: "Demo site. The shop, address and prices are fictional." }
    },
    demoBar: { az: "Nümunə sayt: mərkəz və qiymətlər real deyil", ru: "Демо-сайт: центр и цены вымышлены", en: "Demo site: the shop and prices are fictional" },

    languageChanged: { az: "Dil: Azərbaycanca", ru: "Язык: русский", en: "Language: English" }
  }
};
