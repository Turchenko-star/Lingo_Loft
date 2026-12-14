// База даних усіх 18 мов
const LANGUAGES_DATA = [
  { id: 'en', code: 'EN', name_uk: 'Англійська', name_en: 'English', category: 'germanic', popular: true, desc_uk: 'Міжнародна англійська для кар’єри, подорожей та повсякденного спілкування.', desc_en: 'International English for career, travel, and everyday communication.' },
  { id: 'uk_en', code: 'UK', name_uk: 'Британська англійська', name_en: 'British English', category: 'germanic', popular: true, desc_uk: 'Класична британська вимова (RP), лексика та підготовка до кембриджських іспитів.', desc_en: 'Classic British pronunciation (RP), vocabulary, and Cambridge exam preparation.' },
  { id: 'ua', code: 'UA', name_uk: 'Українська', name_en: 'Ukrainian', category: 'slavic', popular: true, desc_uk: 'Культура мовлення, ділова українська та курси української як іноземної.', desc_en: 'Speech culture, business Ukrainian, and Ukrainian as a foreign language.' },
  { id: 'pl', code: 'PL', name_uk: 'Польська', name_en: 'Polish', category: 'slavic', popular: true, desc_uk: 'Для навчання, роботи, Карти Поляка та вільного життя у Польщі.', desc_en: 'For study, work, Karta Polaka, and comfortable living in Poland.' },
  { id: 'sk', code: 'SK', name_uk: 'Словацька', name_en: 'Slovak', category: 'slavic', popular: false, desc_uk: 'Підготовка до вступу в університети Словаччини та розмовна практика.', desc_en: 'Preparation for Slovak universities and everyday conversational practice.' },
  { id: 'sl', code: 'SL', name_uk: 'Словенська', name_en: 'Slovenian', category: 'slavic', popular: false, desc_uk: 'Базовий та просунутий курси для адаптації, навчання та бізнесу в Словенії.', desc_en: 'Basic and advanced courses for relocation, study, and business in Slovenia.' },
  { id: 'cs', code: 'CZ', name_uk: 'Чеська', name_en: 'Czech', category: 'slavic', popular: true, desc_uk: 'Курси для нострифікації, вступу до державних ВНЗ Чехії та життя в Празі.', desc_en: 'Courses for nostrification, Czech public universities, and life in Prague.' },
  { id: 'bg', code: 'BG', name_uk: 'Болгарська', name_en: 'Bulgarian', category: 'slavic', popular: false, desc_uk: 'Практична болгарська мова для комфортного переїзду та спілкування.', desc_en: 'Practical Bulgarian language for smooth relocation and communication.' },
  { id: 'fr', code: 'FR', name_uk: 'Французька', name_en: 'French', category: 'romance', popular: true, desc_uk: 'Елегантна вимова, підготовка до DELF/DALF та жива розмовна практика.', desc_en: 'Elegant pronunciation, DELF/DALF preparation, and live speaking practice.' },
  { id: 'es', code: 'ES', name_uk: 'Іспанська', name_en: 'Spanish', category: 'romance', popular: true, desc_uk: 'Емоційна та мелодійна іспанська для подорожей, роботи та іспиту DELE.', desc_en: 'Expressive and melodic Spanish for travel, work, and the DELE exam.' },
  { id: 'it', code: 'IT', name_uk: 'Італійська', name_en: 'Italian', category: 'romance', popular: true, desc_uk: 'Мова мистецтва, дизайну, гастрономії та навчання в Італії.', desc_en: 'The language of art, design, gastronomy, and studying in Italy.' },
  { id: 'pt', code: 'PT', name_uk: 'Португальська', name_en: 'Portuguese', category: 'romance', popular: false, desc_uk: 'Європейський та бразильський варіанти для роботи, релокації й подорожей.', desc_en: 'European and Brazilian variants for work, relocation, and travel.' },
  { id: 'ro', code: 'RO', name_uk: 'Румунська', name_en: 'Romanian', category: 'romance', popular: false, desc_uk: 'Граматика, розмовна лексика та підготовка до мовної співбесіди.', desc_en: 'Grammar, conversational vocabulary, and language interview preparation.' },
  { id: 'de', code: 'DE', name_uk: 'Німецька', name_en: 'German', category: 'germanic', popular: true, desc_uk: 'Чітка структура мови, інтеграційні курси та іспити Goethe / TestDaF.', desc_en: 'Clear language structure, integration courses, and Goethe / TestDaF exams.' },
  { id: 'nl', code: 'NL', name_uk: 'Нідерландська', name_en: 'Dutch', category: 'germanic', popular: false, desc_uk: 'Сучасна нідерландська для роботи, навчання та інтеграції в Нідерландах.', desc_en: 'Modern Dutch for work, study, and integration in the Netherlands.' },
  { id: 'sv', code: 'SV', name_uk: 'Шведська', name_en: 'Swedish', category: 'germanic', popular: false, desc_uk: 'Скандинавський підхід до навчання: від базової фонетики до рівня SFI.', desc_en: 'Scandinavian learning approach: from basic phonetics to SFI level.' },
  { id: 'da', code: 'DA', name_uk: 'Данська', name_en: 'Danish', category: 'germanic', popular: false, desc_uk: 'Постановка данської вимови, аудіювання та практика живих діалогів.', desc_en: 'Danish pronunciation coaching, listening skills, and live dialogue practice.' },
  { id: 'no', code: 'NO', name_uk: 'Норвезька', name_en: 'Norwegian', category: 'germanic', popular: false, desc_uk: 'Вивчення Bokmål для кар’єри, навчання та життя у Норвегії.', desc_en: 'Learning Bokmål for career, education, and life in Norway.' }
];

// Словник перекладів інтерфейсу (UA / EN)
const I18N = {
  uk: {
    nav_home: 'Головна',
    nav_languages: 'Мови (18)',
    nav_formats: 'Формати та ціни',
    nav_contacts: 'Контакти',
    btn_trial: 'Пробний урок',
    hero_badge: 'Сучасний простір для вивчення мов',
    hero_title: 'Говори вільно з <span>LingoLoft</span> — у твоєму ритмі та стилі',
    hero_subtitle: '18 європейських мов, індивідуальна траєкторія навчання, розмовні клуби та персональні відеокурси, підібрані після діагностичного тесту.',
    hero_btn_langs: 'Обрати мову',
    hero_btn_formats: 'Формати навчання',
    stat_langs: 'мов світу',
    stat_formats: 'форматів навчання',
    stat_students: 'задоволених студентів',
    float_title: 'Діагностичний тест',
    float_desc: 'Персональний підбір відеоуроків під твій рівень',
    why_tag: 'Чому обирають нас',
    why_title: 'Естетика навчання без стресу',
    adv1_title: 'Гнучкий графік',
    adv1_desc: 'Навчайся вранці за кавою або ввечері після роботи. Усі матеріали доступні 24/7 у твоєму особистому кабінеті.',
    adv2_title: 'Персональний підбір',
    adv2_desc: 'Пройди вступний тест від наших менеджерів — і ми сформуємо індивідуальний плейлист відеоуроків саме під твої прогалини.',
    adv3_title: 'Жива практика',
    adv3_desc: 'Щотижневі розмовні клуби з носіями мови та викладачами для подолання мовного бар’єру з першого місяця.',
    pop_tag: 'Популярні напрямки',
    pop_title: 'Обери свою наступну мову',
    pop_all: 'Усі 18 мов →',
    lang_en_uk: 'Англійська та Британська',
    lang_en_desc: 'Від базового рівня до ділової англійської та класичної британської вимови.',
    lang_de: 'Німецька',
    lang_de_desc: 'Структурована граматика, підготовка до Goethe-Zertifikat та вільне спілкування.',
    lang_rom: 'Романські мови',
    lang_rom_desc: 'Французька, іспанська, італійська, португальська та румунська для подорожей і кар’єри.',
    lang_slav: 'Слов’янські та скандинавські',
    lang_slav_desc: 'Польська, чеська, словацька, словенська, болгарська, шведська, норвезька, данська.',
    cta_title: 'Не знаєш, з якого рівня почати?',
    cta_desc: 'Залиш заявку — менеджер надішле діагностичний тест і підбере оптимальний формат або пакет відеоуроків.',
    cta_btn: 'Отримати тест',
    footer_about: 'Сучасна онлайн-школа іноземних мов. Навчання з комфортом, естетикою та фокусом на результат.',
    footer_nav: 'Навігація',
    footer_contact: 'Зв’язок',
    demo_short: '(демо)',
    courses_badge: 'Каталог напрямків',
    courses_title: '18 іноземних мов у LingoLoft',
    courses_sub: 'Використовуйте фільтри та сортування за алфавітом чи популярністю, щоб швидко знайти потрібну мову.',
    flt_all: 'Усі (18)',
    flt_popular: '★ Популярні',
    flt_slavic: 'Слов’янські',
    flt_romance: 'Романські',
    flt_germanic: 'Германські',
    sort_default: 'За популярністю',
    sort_az: 'За алфавітом (А → Я)',
    sort_za: 'За алфавітом (Я → А)',
    fmt_badge: 'Послуги та тарифи',
    fmt_page_title: 'Формати навчання під твій стиль життя',
    fmt_page_sub: 'Обирай класичні уроки з викладачем, практику в розмовних клубах або персональну відеопрограму після тестування.',
    price_1: 'від 450 грн / 60 хв',
    fmt_1_title: 'Індивідуальні заняття',
    fmt_1_desc: '100% уваги викладача, персональна програма та гнучкий розклад. Ідеально для швидкого старту, переїзду або робочих завдань.',
    price_2: 'від 2 600 грн / міс',
    fmt_2_title: 'Групові курси',
    fmt_2_desc: 'Навчання в мінігрупах одного рівня (8 занять на місяць). Динамічні діалоги, командні вправи та підтримка однодумців.',
    price_3: 'від 250 грн / зустріч',
    fmt_3_title: 'Розмовні клуби',
    fmt_3_desc: 'Тематичні онлайн-зустрічі щосуботи з модератором або носієм мови. Обговорення фільмів, подорожей, бізнесу та сучасної культури.',
    price_4: 'від 550 грн / 60 хв',
    fmt_4_title: 'Підготовка до іспитів',
    fmt_4_desc: 'Системна підготовка до міжнародних мовних сертифікатів, вступу до закордонних ВНЗ та складання НМТ з іноземної мови.',
    fmt_5_badge: 'Хіт LingoLoft • Індивідуально',
    price_5: 'від 1 800 грн / курс',
    fmt_5_title: 'Відео-уроки за результатами тесту',
    fmt_5_desc: 'Наші менеджери надсилають спеціальний діагностичний тест. Після перевірки результатів методист формує індивідуальний пакет відеоуроків, конспектів і тренажерів саме під твої цілі та прогалини в знаннях.',
    btn_choose: 'Обрати формат',
    btn_get_test: 'Пройти тест і отримати курс',
    cnt_badge: 'Зв’язок зі школою',
    cnt_title: 'Контакти LingoLoft у Європі',
    cnt_sub: 'Обирайте зручний регіональний відділ підтримки студентів або напишіть нам онлайн.',
    cnt_disclaimer: '<strong>Примітка:</strong> Наведені нижче номери телефонів та електронні адреси є вигаданими і використовуються виключно як демонстраційний приклад для портфоліо-сайту.',
    c_ua: 'Україна (Головний офіс)',
    c_uk: 'Велика Британія',
    c_it: 'Італія',
    c_de: 'Німеччина',
    c_pl: 'Польща',
    c_es: 'Іспанія',
    c_fr: 'Франція',
    cnt_form_title: 'Напишіть менеджеру LingoLoft',
    cnt_form_desc: 'Маєте запитання щодо розкладу, підбору викладача чи тестування для відеоуроків? Залиште повідомлення — ми відповідаємо протягом 15 хвилин у робочий час (09:00 – 21:00 CET).',
    lbl_name: 'Ім’я',
    lbl_msg: 'Повідомлення',
    btn_send: 'Надіслати повідомлення',
    cnt_sent: 'Повідомлення надіслано! Дякуємо за звернення до LingoLoft.',
    modal_title: 'Запис на пробний урок або тест',
    modal_sub: 'Заповніть форму, і менеджер LingoLoft зв’яжеться з вами для підбору програми.',
    modal_submit: 'Надіслати заявку',
    modal_success: 'Дякуємо! Ваша заявка прийнята. Менеджер надішле тест на вказану пошту.',
    card_popular: '★ Популярна',
    card_enroll: 'Записатися'
  },
  en: {
    nav_home: 'Home',
    nav_languages: 'Languages (18)',
    nav_formats: 'Formats & Pricing',
    nav_contacts: 'Contacts',
    btn_trial: 'Trial Lesson',
    hero_badge: 'Modern Space for Language Learning',
    hero_title: 'Speak Fluently with <span>LingoLoft</span> — at Your Own Pace',
    hero_subtitle: '18 European languages, personalized study paths, speaking clubs, and custom video courses curated after a diagnostic placement test.',
    hero_btn_langs: 'Choose a Language',
    hero_btn_formats: 'Study Formats',
    stat_langs: 'world languages',
    stat_formats: 'study formats',
    stat_students: 'satisfied students',
    float_title: 'Diagnostic Test',
    float_desc: 'Custom video lesson selection tailored to your level',
    why_tag: 'Why Choose Us',
    why_title: 'Stress-Free Aesthetic Learning',
    adv1_title: 'Flexible Schedule',
    adv1_desc: 'Study over morning coffee or in the evening after work. All materials are accessible 24/7 in your student dashboard.',
    adv2_title: 'Tailored Video Path',
    adv2_desc: 'Take an entry test sent by our managers — and we will curate a personal playlist of video lessons targeting your exact gaps.',
    adv3_title: 'Live Speaking Practice',
    adv3_desc: 'Weekly speaking clubs with native speakers and tutors to overcome the language barrier from month one.',
    pop_tag: 'Popular Directions',
    pop_title: 'Choose Your Next Language',
    pop_all: 'All 18 Languages →',
    lang_en_uk: 'English & British English',
    lang_en_desc: 'From beginner level to business English and classic British pronunciation.',
    lang_de: 'German',
    lang_de_desc: 'Structured grammar, Goethe-Zertifikat preparation, and confident conversation.',
    lang_rom: 'Romance Languages',
    lang_rom_desc: 'French, Spanish, Italian, Portuguese, and Romanian for travel and career.',
    lang_slav: 'Slavic & Nordic Languages',
    lang_slav_desc: 'Polish, Czech, Slovak, Slovenian, Bulgarian, Swedish, Norwegian, and Danish.',
    cta_title: 'Not sure which level to start from?',
    cta_desc: 'Leave a request — our manager will send a diagnostic test and recommend the ideal format or video lesson bundle.',
    cta_btn: 'Get Placement Test',
    footer_about: 'Modern online foreign language school. Learning with comfort, aesthetics, and a focus on real results.',
    footer_nav: 'Navigation',
    footer_contact: 'Contact',
    demo_short: '(demo)',
    courses_badge: 'Language Catalog',
    courses_title: '18 Foreign Languages at LingoLoft',
    courses_sub: 'Use category filters and alphabetical or popularity sorting to quickly find your target language.',
    flt_all: 'All (18)',
    flt_popular: '★ Popular',
    flt_slavic: 'Slavic',
    flt_romance: 'Romance',
    flt_germanic: 'Germanic',
    sort_default: 'By Popularity',
    sort_az: 'Alphabetical (A → Z)',
    sort_za: 'Alphabetical (Z → A)',
    fmt_badge: 'Services & Pricing',
    fmt_page_title: 'Learning Formats Tailored to Your Lifestyle',
    fmt_page_sub: 'Choose 1-on-1 tutoring, speaking club practice, or a personalized video course curated after testing.',
    price_1: 'from €11 / 60 min',
    fmt_1_title: 'Individual Lessons',
    fmt_1_desc: '100% tutor attention, custom syllabus, and flexible scheduling. Ideal for a fast start, relocation, or work goals.',
    price_2: 'from €65 / month',
    fmt_2_title: 'Group Courses',
    fmt_2_desc: 'Study in mini-groups of the same level (8 lessons/month). Dynamic dialogues, team exercises, and peer motivation.',
    price_3: 'from €7 / session',
    fmt_3_title: 'Speaking Clubs',
    fmt_3_desc: 'Themed online meetups every Saturday with a moderator or native speaker. Discussing cinema, travel, business, and culture.',
    price_4: 'from €14 / 60 min',
    fmt_4_title: 'Exam Preparation',
    fmt_4_desc: 'Systematic preparation for international language certificates (IELTS, Goethe, DELF, DELE) and university admissions.',
    fmt_5_badge: 'LingoLoft Bestseller • Personalized',
    price_5: 'from €45 / course',
    fmt_5_title: 'Test-Based Video Lessons',
    fmt_5_desc: 'Our managers send you a diagnostic placement test. Based on your results, a methodologist curates an individual bundle of video lessons, notes, and exercises tailored specifically to your goals.',
    btn_choose: 'Select Format',
    btn_get_test: 'Take Test & Get Course',
    cnt_badge: 'Get in Touch',
    cnt_title: 'LingoLoft Contacts in Europe',
    cnt_sub: 'Choose a convenient regional student support office or message us online.',
    cnt_disclaimer: '<strong>Note:</strong> The phone numbers and email addresses listed below are fictional and serve solely as demonstration examples for this portfolio website.',
    c_ua: 'Ukraine (Headquarters)',
    c_uk: 'United Kingdom',
    c_it: 'Italy',
    c_de: 'Germany',
    c_pl: 'Poland',
    c_es: 'Spain',
    c_fr: 'France',
    cnt_form_title: 'Message a LingoLoft Manager',
    cnt_form_desc: 'Have questions about schedules, tutor matching, or placement testing for video lessons? Leave a message — we reply within 15 minutes (09:00 – 21:00 CET).',
    lbl_name: 'Name',
    lbl_msg: 'Message',
    btn_send: 'Send Message',
    cnt_sent: 'Message sent! Thank you for contacting LingoLoft.',
    modal_title: 'Book a Trial Lesson or Test',
    modal_sub: 'Fill out the form and a LingoLoft manager will contact you to tailor your study plan.',
    modal_submit: 'Submit Request',
    modal_success: 'Thank you! Your request has been received. A manager will send the placement test to your email.',
    card_popular: '★ Popular',
    card_enroll: 'Enroll'
  }
};

let currentLang = localStorage.getItem('lingoloft_lang') || 'uk';
let activeFilter = 'all';

function applyTranslations() {
  document.documentElement.lang = currentLang;
  const dict = I18N[currentLang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  const switchBtn = document.getElementById('langSwitch');
  if (switchBtn) {
    switchBtn.textContent = currentLang === 'uk' ? 'EN' : 'UA';
  }

  populateModalLanguages();
  renderLanguagesGrid();
}

function populateModalLanguages() {
  const select = document.getElementById('modalLangSelect');
  if (!select) return;
  select.innerHTML = LANGUAGES_DATA.map(l => {
    const label = currentLang === 'uk' ? l.name_uk : l.name_en;
    return `<option value="${l.id}">${label}</option>`;
  }).join('');
}

function renderLanguagesGrid() {
  const container = document.getElementById('languagesContainer');
  if (!container) return;

  const searchVal = (document.getElementById('langSearch')?.value || '').toLowerCase().trim();
  const sortVal = document.getElementById('langSort')?.value || 'default';
  const dict = I18N[currentLang];

  let filtered = LANGUAGES_DATA.filter(item => {
    const matchesCategory =
      activeFilter === 'all' ||
      (activeFilter === 'popular' && item.popular) ||
      item.category === activeFilter;

    const name = (currentLang === 'uk' ? item.name_uk : item.name_en).toLowerCase();
    const matchesSearch = name.includes(searchVal) || item.code.toLowerCase().includes(searchVal);
    return matchesCategory && matchesSearch;
  });

  if (sortVal === 'az') {
    filtered.sort((a, b) => {
      const nameA = currentLang === 'uk' ? a.name_uk : a.name_en;
      const nameB = currentLang === 'uk' ? b.name_uk : b.name_en;
      return nameA.localeCompare(nameB, currentLang === 'uk' ? 'uk' : 'en');
    });
  } else if (sortVal === 'za') {
    filtered.sort((a, b) => {
      const nameA = currentLang === 'uk' ? a.name_uk : a.name_en;
      const nameB = currentLang === 'uk' ? b.name_uk : b.name_en;
      return nameB.localeCompare(nameA, currentLang === 'uk' ? 'uk' : 'en');
    });
  } else {
    filtered.sort((a, b) => Number(b.popular) - Number(a.popular));
  }

  container.innerHTML = filtered.map(lang => {
    const name = currentLang === 'uk' ? lang.name_uk : lang.name_en;
    const desc = currentLang === 'uk' ? lang.desc_uk : lang.desc_en;
    return `
      <div class="language-card">
        <div>
          <div class="lang-card-top">
            <span class="lang-code-badge">${lang.code}</span>
            ${lang.popular ? `<span class="popular-star">${dict.card_popular}</span>` : ''}
          </div>
          <h3>${name}</h3>
          <p>${desc}</p>
        </div>
        <div class="lang-card-footer">
          <span class="lang-levels">A1 – C2</span>
          <button class="btn btn-outline btn-sm" onclick="openModalWithLang('${lang.id}')">${dict.card_enroll}</button>
        </div>
      </div>
    `;
  }).join('');
}

function openModalWithLang(langId) {
  const modal = document.getElementById('bookingModal');
  const select = document.getElementById('modalLangSelect');
  if (select && langId) select.value = langId;
  if (modal) modal.classList.add('open');
}

document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();

  // Language switcher UA / EN
  const langSwitch = document.getElementById('langSwitch');
  if (langSwitch) {
    langSwitch.addEventListener('click', () => {
      currentLang = currentLang === 'uk' ? 'en' : 'uk';
      localStorage.setItem('lingoloft_lang', currentLang);
      applyTranslations();
    });
  }

  // Mobile Burger Menu
  const burger = document.getElementById('burgerBtn');
  const navMenu = document.getElementById('navMenu');
  if (burger && navMenu) {
    burger.addEventListener('click', () => navMenu.classList.toggle('open'));
  }

  // Filter Buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter');
      renderLanguagesGrid();
    });
  });

  // Search & Sort listeners
  document.getElementById('langSearch')?.addEventListener('input', renderLanguagesGrid);
  document.getElementById('langSort')?.addEventListener('change', renderLanguagesGrid);

  // Modal Controls
  const modal = document.getElementById('bookingModal');
  document.querySelectorAll('.open-modal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (modal) modal.classList.add('open');
    });
  });

  document.getElementById('closeModal')?.addEventListener('click', () => {
    modal?.classList.remove('open');
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  // Forms submission demo
  document.getElementById('bookingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const successEl = document.getElementById('formSuccess');
    if (successEl) successEl.hidden = false;
    e.target.reset();
  });

  document.getElementById('contactPageForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const successEl = document.getElementById('contactSuccess');
    if (successEl) successEl.hidden = false;
    e.target.reset();
  });
});
