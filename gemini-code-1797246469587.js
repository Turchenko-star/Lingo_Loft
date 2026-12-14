const LANGUAGES_DATA = [
  { id: 'en', uk: 'Англійська (Міжнародна)', en: 'English (International)', native: 'English', code: 'EN', group: 'germanic', popular: true },
  { id: 'uk_en', uk: 'Британська англійська', en: 'British English', native: 'British English (RP)', code: 'UK', group: 'germanic', popular: true },
  { id: 'ua', uk: 'Українська', en: 'Ukrainian', native: 'Українська', code: 'UA', group: 'slavic', popular: true },
  { id: 'pl', uk: 'Польська', en: 'Polish', native: 'Polski', code: 'PL', group: 'slavic', popular: true },
  { id: 'sk', uk: 'Словацька', en: 'Slovak', native: 'Slovenčina', code: 'SK', group: 'slavic', popular: false },
  { id: 'sl', uk: 'Словенська', en: 'Slovenian', native: 'Slovenščina', code: 'SL', group: 'slavic', popular: false },
  { id: 'cs', uk: 'Чеська', en: 'Czech', native: 'Čeština', code: 'CS', group: 'slavic', popular: true },
  { id: 'bg', uk: 'Болгарська', en: 'Bulgarian', native: 'Български', code: 'BG', group: 'slavic', popular: false },
  { id: 'fr', uk: 'Французька', en: 'French', native: 'Français', code: 'FR', group: 'romance', popular: true },
  { id: 'es', uk: 'Іспанська', en: 'Spanish', native: 'Español', code: 'ES', group: 'romance', popular: true },
  { id: 'it', uk: 'Італійська', en: 'Italian', native: 'Italiano', code: 'IT', group: 'romance', popular: true },
  { id: 'pt', uk: 'Португальська', en: 'Portuguese', native: 'Português', code: 'PT', group: 'romance', popular: false },
  { id: 'ro', uk: 'Румунська', en: 'Romanian', native: 'Română', code: 'RO', group: 'romance', popular: false },
  { id: 'de', uk: 'Німецька', en: 'German', native: 'Deutsch', code: 'DE', group: 'germanic', popular: true },
  { id: 'nl', uk: 'Нідерландська', en: 'Dutch', native: 'Nederlands', code: 'NL', group: 'germanic', popular: false },
  { id: 'sv', uk: 'Шведська', en: 'Swedish', native: 'Svenska', code: 'SV', group: 'germanic', popular: false },
  { id: 'da', uk: 'Данська', en: 'Danish', native: 'Dansk', code: 'DA', group: 'germanic', popular: false },
  { id: 'no', uk: 'Норвезька', en: 'Norwegian', native: 'Norsk', code: 'NO', group: 'germanic', popular: false }
];

const TRANSLATIONS = {
  uk: {
    nav_home: 'Головна',
    nav_courses: 'Мови та послуги',
    nav_contacts: 'Контакти',
    hero_badge: '18 європейських мов • Гнучкий графік',
    hero_title: 'Вивчайте мови у затишному ритмі сучасного світу',
    hero_subtitle: 'Індивідуальні заняття, групові курси, розмовні клуби та персональні відео-уроки, підібрані менеджером після діагностичного тестування.',
    hero_cta_courses: 'Обрати мову та курс',
    hero_cta_test: 'Пройти вступний тест',
    stat_langs: 'Іноземних мов',
    stat_formats: 'Форматі навчання',
    stat_offices: 'Країн підтримки',
    float_tag: 'Персональний підбір',
    float_text: 'Пройдіть тест — менеджер сформує добірку відео-уроків саме під ваш рівень.',
    why_kicker: 'Чому LingoLoft',
    why_title: 'Естетика навчання без стресу та шаблонних підручників',
    feat1_title: 'Розумний відео-трек',
    feat1_desc: 'Ви проходите діагностичний тест, а наші менеджери вручну аналізують результати та формують індивідуальний плейлист відео-уроків під ваші цілі.',
    feat2_title: '18 мов Європи',
    feat2_desc: 'Від класичної англійської (UK/US) та німецької до норвезької, словенської, румунської та української для іноземців.',
    feat3_title: 'Жива практика та іспити',
    feat3_desc: 'Тематичні розмовні клуби щотижня та системна підготовка до міжнародних сертифікатів IELTS, TOEFL, TestDaF, DELF, DELE.',
    banner_kicker: 'Як це працює',
    banner_title: 'Три кроки до впевненого володіння мовою',
    step1_t: '1. Вибір мови та формату',
    step1_d: 'Обирайте серед 18 мов у зручному каталозі з фільтрами за популярністю, регіоном або алфавітом.',
    step2_t: '2. Діагностичний тест',
    step2_d: 'Визначаємо поточний рівень, прогалини у граматиці та бажаний темп навчання.',
    step3_t: '3. Старт навчання',
    step3_d: 'Отримуєте розклад занять або персональну добірку відео-уроків від менеджера.',
    banner_btn: 'Переглянути тарифи та мови',
    courses_badge: 'Каталог програм 2026',
    courses_title: 'Іноземні мови та формати навчання',
    courses_subtitle: 'Обирайте серед 18 мов та комбінуйте живі заняття з персональними відео-уроками.',
    filter_all: 'Усі мови (18)',
    filter_popular: 'Популярні',
    filter_slavic: "Слов'янські",
    filter_romance: 'Романські',
    filter_germanic: 'Германські та скандинавські',
    search_placeholder: 'Пошук мови...',
    sort_default: 'За замовчуванням',
    sort_az: 'За алфавітом (А–Я)',
    sort_za: 'У зворотному порядку (Я–А)',
    sort_popular: 'Спочатку популярні',
    formats_kicker: 'Тарифи та формати',
    formats_title: 'Формати навчання з орієнтовною вартістю',
    formats_note: 'Ціни вказані орієнтовно для будь-якої з 18 мов. Можлива оплата в гривнях або євро.',
    fmt1_tag: 'Персональний темп',
    fmt1_title: 'Індивідуальні заняття',
    fmt1_desc: 'Програма будується виключно під ваш запит: робота, переїзд, подорожі чи вільне спілкування.',
    fmt1_li1: 'Гнучкий графік перенесення уроків',
    fmt1_li2: 'Персональний викладач-наставник',
    fmt1_li3: 'Інтерактивна платформа з матеріалами',
    fmt_popular_badge: 'Хіт вибору',
    fmt2_tag: 'Підбір за тестом',
    fmt2_title: 'Персональні відео-уроки',
    fmt2_desc: 'Ви проходите діагностичний тест, а наші менеджери аналізують його та індивідуально підбирають відео-уроки саме під ваші прогалини та цілі.',
    fmt2_li1: 'Детальна перевірка тесту менеджером',
    fmt2_li2: 'Персональна добірка відео + конспекти',
    fmt2_li3: 'Доступ до матеріалів 24/7 та перевірка ДЗ',
    fmt3_tag: 'Міні-групи 4–6 осіб',
    fmt3_title: 'Групові курси',
    fmt3_desc: 'Системне проходження рівня (A1–C1) у команді однодумців з постійною комунікацією в парах.',
    fmt3_li1: 'Фіксований розклад двічі на тиждень',
    fmt3_li2: 'Групи за рівнем та віком',
    fmt3_li3: 'Сертифікат школи після завершення рівня',
    fmt4_tag: 'Практика мовлення',
    fmt4_title: 'Розмовні клуби',
    fmt4_desc: "Тематичні дискусії, дебати, розбір фільмів та подолання мовного бар'єру з модератором або носієм мови.",
    fmt4_li1: 'Актуальні теми та словничок до зустрічі',
    fmt4_li2: 'Абонемент на 4 зустрічі — 980 грн',
    fmt4_li3: 'Затишна атмосфера без оцінок',
    fmt5_tag: 'Сертифікація',
    fmt5_title: 'Підготовка до іспитів',
    fmt5_desc: 'Цільова підготовка до міжнародних іспитів (IELTS, Cambridge, TestDaF, DELF/DALF, DELE, державний сертифікат).',
    fmt5_li1: 'Пробні симуляції іспиту на час',
    fmt5_li2: 'Стратегії складання Writing та Speaking',
    fmt5_li3: 'Чіткий дедлайн-план до дати іспиту',
    btn_enroll: 'Записатися',
    btn_get_test: 'Пройти тест для підбору',
    contacts_badge: "Завжди на зв'язку",
    contacts_title: 'Контакти та запис на діагностичний тест',
    contacts_subtitle: 'Оберіть представництво вашої країни або залиште заявку, щоб менеджер надіслав тест для підбору відео-уроків.',
    disclaimer_title: 'Примітка:',
    disclaimer_text: 'Наведені нижче номери телефонів та електронні адреси представництв школи є вигаданими та використовуються виключно як демонстраційний приклад.',
    country_ua: 'Україна',
    country_uk: 'Велика Британія',
    country_it: 'Італія',
    country_de: 'Німеччина',
    country_pl: 'Польща',
    country_es: 'Іспанія',
    country_fr: 'Франція',
    schedule_title: 'Графік роботи координаторів',
    schedule_time: 'Пн – Сб: 09:00 – 21:00 (CET / EET)',
    schedule_note: 'Неділя — вихідний, але платформа відео-уроків працює цілодобово.',
    form_title: 'Отримати тест або консультацію',
    form_desc: 'Заповніть форму — менеджер надішле вступний тест та підбере програму навчання.',
    form_name: "Ваше ім'я",
    form_name_ph: 'Олена',
    form_contact: 'Email або месенджер (Telegram / WhatsApp)',
    form_lang: 'Бажана мова навчання',
    form_format: 'Формат навчання',
    form_submit: 'Надіслати запит',
    form_success: 'Дякуємо! Вашу заявку прийнято. Менеджер надішле діагностичний тест найближчим часом.',
    card_popular: '★ Популярна',
    card_levels: 'Рівні A1–C1',
    card_select: 'Обрати →',
    footer_about: 'Сучасна онлайн-школа європейських мов. Навчайтесь з будь-якої точки світу.',
    footer_nav_title: 'Навігація',
    footer_dev_title: 'Розробка сайту'
  },
  en: {
    nav_home: 'Home',
    nav_courses: 'Languages & Services',
    nav_contacts: 'Contacts',
    hero_badge: '18 European Languages • Flexible Schedule',
    hero_title: 'Learn languages in the cozy rhythm of the modern world',
    hero_subtitle: 'One-on-one lessons, group courses, speaking clubs, and personalized video lessons curated by our managers after a placement test.',
    hero_cta_courses: 'Choose Language & Course',
    hero_cta_test: 'Take Placement Test',
    stat_langs: 'Foreign Languages',
    stat_formats: 'Study Formats',
    stat_offices: 'Support Countries',
    float_tag: 'Tailored Selection',
    float_text: 'Take a quick test — a manager curates a video-lesson track built for your level.',
    why_kicker: 'Why LingoLoft',
    why_title: 'Stress-free learning aesthetics without rigid textbooks',
    feat1_title: 'Smart Video Track',
    feat1_desc: 'You complete a diagnostic test, and our managers review your results to assemble a custom video-lesson playlist tailored to your goals.',
    feat2_title: '18 European Languages',
    feat2_desc: 'From British & International English and German to Norwegian, Slovenian, Romanian, and Ukrainian.',
    feat3_title: 'Live Practice & Exams',
    feat3_desc: 'Weekly themed speaking clubs and structured preparation for IELTS, TOEFL, TestDaF, DELF, and DELE.',
    banner_kicker: 'How It Works',
    banner_title: 'Three steps to confident fluency',
    step1_t: '1. Choose Language & Format',
    step1_d: 'Browse 18 languages using filters by popularity, language family, or alphabetical order.',
    step2_t: '2. Diagnostic Test',
    step2_d: 'We assess your current level, grammar gaps, and preferred learning pace.',
    step3_t: '3. Start Learning',
    step3_d: 'Receive your live class schedule or a personal video-lesson bundle from your manager.',
    banner_btn: 'View Pricing & Languages',
    courses_badge: '2026 Program Catalog',
    courses_title: 'Foreign Languages & Learning Formats',
    courses_subtitle: 'Choose from 18 languages and combine live classes with curated video lessons.',
    filter_all: 'All Languages (18)',
    filter_popular: 'Popular',
    filter_slavic: 'Slavic',
    filter_romance: 'Romance',
    filter_germanic: 'Germanic & Nordic',
    search_placeholder: 'Search language...',
    sort_default: 'Default order',
    sort_az: 'Alphabetical (A–Z)',
    sort_za: 'Reverse (Z–A)',
    sort_popular: 'Most popular first',
    formats_kicker: 'Pricing & Formats',
    formats_title: 'Study Formats with Estimated Pricing',
    formats_note: 'Approximate prices apply to all 18 languages. Payment available in UAH or EUR.',
    fmt1_tag: 'Personal Pace',
    fmt1_title: 'Individual Lessons',
    fmt1_desc: 'A curriculum built exclusively around your goals: career, relocation, travel, or everyday fluency.',
    fmt1_li1: 'Flexible rescheduling policy',
    fmt1_li2: 'Dedicated personal tutor',
    fmt1_li3: 'Interactive digital workbook',
    fmt_popular_badge: 'Most Chosen',
    fmt2_tag: 'Curated via Test',
    fmt2_title: 'Personalized Video Lessons',
    fmt2_desc: 'Take our diagnostic test and our managers will hand-pick video lessons tailored specifically to your skill gaps and objectives.',
    fmt2_li1: 'Manual test review by a manager',
    fmt2_li2: 'Custom video playlist + study notes',
    fmt2_li3: '24/7 platform access & homework feedback',
    fmt3_tag: 'Mini-groups 4–6 students',
    fmt3_title: 'Group Courses',
    fmt3_desc: 'Structured CEFR level progression (A1–C1) in a supportive small group with pair practice.',
    fmt3_li1: 'Fixed schedule twice a week',
    fmt3_li2: 'Matched by level and age',
    fmt3_li3: 'Completion certificate after each level',
    fmt4_tag: 'Speaking Practice',
    fmt4_title: 'Speaking Clubs',
    fmt4_desc: 'Themed discussions, debates, movie breakdowns, and overcoming the language barrier with a native or fluent host.',
    fmt4_li1: 'Vocabulary sheet sent before each session',
    fmt4_li2: '4-session pass — 980 UAH (~23 €)',
    fmt4_li3: 'Cozy judgment-free atmosphere',
    fmt5_tag: 'Certification',
    fmt5_title: 'Exam Preparation',
    fmt5_desc: 'Targeted preparation for international exams (IELTS, Cambridge, TestDaF, DELF/DALF, DELE).',
    fmt5_li1: 'Timed mock exam simulations',
    fmt5_li2: 'High-score Writing & Speaking strategies',
    fmt5_li3: 'Clear roadmap up to your exam date',
    btn_enroll: 'Enroll Now',
    btn_get_test: 'Take Test for Selection',
    contacts_badge: 'Always Connected',
    contacts_title: 'Contacts & Diagnostic Test Request',
    contacts_subtitle: 'Select your local branch or submit a request so a manager can send your placement test.',
    disclaimer_title: 'Note:',
    disclaimer_text: 'The phone numbers and school email addresses listed below are fictional and provided solely as demonstration examples.',
    country_ua: 'Ukraine',
    country_uk: 'United Kingdom',
    country_it: 'Italy',
    country_de: 'Germany',
    country_pl: 'Poland',
    country_es: 'Spain',
    country_fr: 'France',
    schedule_title: 'Coordinator Working Hours',
    schedule_time: 'Mon – Sat: 09:00 – 21:00 (CET / EET)',
    schedule_note: 'Closed on Sundays, while the video-lesson platform is available 24/7.',
    form_title: 'Request a Test or Consultation',
    form_desc: 'Fill out the form — a manager will send your placement test and recommend a track.',
    form_name: 'Your Name',
    form_name_ph: 'Helen',
    form_contact: 'Email or Messenger (Telegram / WhatsApp)',
    form_lang: 'Preferred Language',
    form_format: 'Learning Format',
    form_submit: 'Send Request',
    form_success: 'Thank you! Your request has been received. A manager will send your placement test shortly.',
    card_popular: '★ Popular',
    card_levels: 'Levels A1–C1',
    card_select: 'Select →',
    footer_about: 'A modern online school of European languages. Study from anywhere in the world.',
    footer_nav_title: 'Navigation',
    footer_dev_title: 'Website Development'
  }
};

let currentLang = localStorage.getItem('lingoloft_lang') || 'uk';
let activeFilter = 'all';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lingoloft_lang', lang);
  document.documentElement.lang = lang === 'uk' ? 'uk' : 'en';

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  const dict = TRANSLATIONS[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });

  renderLanguagesGrid();
  populateFormLanguages();
}

function renderLanguagesGrid() {
  const grid = document.getElementById('languagesGrid');
  if (!grid) return;

  const searchVal = (document.getElementById('langSearch')?.value || '').trim().toLowerCase();
  const sortVal = document.getElementById('langSort')?.value || 'default';
  const dict = TRANSLATIONS[currentLang];

  let filtered = LANGUAGES_DATA.filter(item => {
    const matchesCategory =
      activeFilter === 'all' ||
      (activeFilter === 'popular' && item.popular) ||
      item.group === activeFilter;

    const matchesSearch =
      !searchVal ||
      item.uk.toLowerCase().includes(searchVal) ||
      item.en.toLowerCase().includes(searchVal) ||
      item.native.toLowerCase().includes(searchVal);

    return matchesCategory && matchesSearch;
  });

  if (sortVal === 'az') {
    filtered.sort((a, b) => a[currentLang].localeCompare(b[currentLang], currentLang === 'uk' ? 'uk' : 'en'));
  } else if (sortVal === 'za') {
    filtered.sort((a, b) => b[currentLang].localeCompare(a[currentLang], currentLang === 'uk' ? 'uk' : 'en'));
  } else if (sortVal === 'popular') {
    filtered.sort((a, b) => Number(b.popular) - Number(a.popular));
  }

  grid.innerHTML = filtered.map(item => `
    <article class="lang-card">
      <div>
        <div class="lang-card-top">
          <span class="lang-code">${item.code}</span>
          ${item.popular ? `<span class="popular-dot">${dict.card_popular}</span>` : ''}
        </div>
        <h3>${item[currentLang]}</h3>
        <p class="lang-native">${item.native}</p>
      </div>
      <div class="lang-card-footer">
        <span>${dict.card_levels}</span>
        <a href="contacts.html?lang=${item.id}" class="lang-link">${dict.card_select}</a>
      </div>
    </article>
  `).join('');
}

function populateFormLanguages() {
  const select = document.getElementById('formLanguageSelect');
  if (!select) return;

  const urlParams = new URLSearchParams(window.location.search);
  const preselected = urlParams.get('lang') || select.value || 'en';

  select.innerHTML = LANGUAGES_DATA.map(item =>
    `<option value="${item.id}" ${item.id === preselected ? 'selected' : ''}>${item[currentLang]} (${item.native})</option>`
  ).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  // Language switcher
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Mobile menu
  const burgerBtn = document.getElementById('burgerBtn');
  const mainNav = document.getElementById('mainNav');
  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener('click', () => mainNav.classList.toggle('open'));
  }

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderLanguagesGrid();
    });
  });

  // Search and Sort listeners
  document.getElementById('langSearch')?.addEventListener('input', renderLanguagesGrid);
  document.getElementById('langSort')?.addEventListener('change', renderLanguagesGrid);

  // Contact form demo submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const feedback = document.getElementById('formFeedback');
      feedback.textContent = TRANSLATIONS[currentLang].form_success;
      feedback.hidden = false;
      contactForm.reset();
    });
  }

  applyLanguage(currentLang);
});