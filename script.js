const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

if (menuButton && navigation) {
  const setMenu = (open) => menuButton.setAttribute('aria-expanded', String(open));
  const isOpen = () => menuButton.getAttribute('aria-expanded') === 'true';

  menuButton.addEventListener('click', () => setMenu(!isOpen()));
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen() && menuButton.getClientRects().length) {
      setMenu(false);
      menuButton.focus();
    }
  });
  document.documentElement.classList.add('js');
}

// Uzbek is the default and lives in index.html. These dictionaries override it.
const translations = {
  ru: {
    description: "ULUGBEK — фронтенд-разработчик. Личное портфолио: обо мне, проекты и контакты.",
    title: "ULUGBEK — Личное портфолио",
    skip: 'Перейти к основному содержимому', portfolio: 'Портфолио',
    menu: 'Меню', nav: 'Основная навигация',
    about: 'Обо мне', projects: 'Проекты', contact: 'Контакты',
    heroLabel: 'Знакомство', role: 'Фронтенд-разработчик',
    intro: 'Создаю сайты для телефонов и компьютеров на HTML, CSS и JavaScript.',
    seeProjects: 'Посмотреть проекты', aboutLabel: 'Опыт и навыки',
    bio: 'Превращаю дизайн в понятные веб-страницы. Слежу, чтобы их было удобно читать на маленьком экране и использовать с клавиатуры.',
    skills: 'Навыки', responsive: 'Адаптивный дизайн', workLabel: 'Примеры работ',
    work1: 'Личное портфолио',
    work1Text: 'Знакомство, примеры работ и контакты на одной странице. Мой вклад: структура страницы, стили и мобильное меню.',
    back: 'К началу страницы',
    work3: 'Фотогалерея',
    work3Text: 'Идея проекта: фильтровать фотографии по темам и открывать их в увеличенном виде.',
    contactLabel: 'Связь', invite: 'Напишите, если у вас есть вопрос или предложение по проекту.',
    sampleAddress: 'Пример адреса', top: 'Наверх', languageLabel: 'Выбрать язык',
    formName: 'Имя', formEmail: 'Электронная почта', formMessage: 'Сообщение',
    formNote: 'Это демонстрационная форма. Сообщение не отправляется.', formSend: 'Отправить',
    formThanks: 'Спасибо!',
  },
  en: {
    description: "ULUGBEK — front-end developer. Personal portfolio: about me, projects, and contact details.",
    title: "ULUGBEK — Personal portfolio",
    skip: 'Skip to main content', portfolio: 'Portfolio',
    menu: 'Menu', nav: 'Main navigation',
    about: 'About me', projects: 'Projects', contact: 'Contact',
    heroLabel: 'Introduction', role: 'Front-end Developer',
    intro: 'I build websites for phones and desktops with HTML, CSS, and JavaScript.',
    seeProjects: 'View projects', aboutLabel: 'Experience and skills',
    bio: 'I turn designs into clear, usable web pages. I make sure they’re easy to read on small screens and easy to navigate with a keyboard.',
    skills: 'Skills', responsive: 'Responsive design', workLabel: 'Sample work',
    work1: 'Personal portfolio',
    work1Text: 'An introduction, work samples, and contact details on one page. My contribution: page structure, styling, and the mobile menu.',
    back: 'Back to the top',
    work3: 'Photo gallery',
    work3Text: 'Project idea: filter photos by topic and open them in a larger view.',
    contactLabel: 'Get in touch', invite: 'Get in touch if you have a question or a project in mind.',
    sampleAddress: 'Example address', top: 'Back to top', languageLabel: 'Choose a language',
    formName: 'Name', formEmail: 'Email', formMessage: 'Message',
    formNote: 'This is a demo form. Your message is not sent.', formSend: 'Submit',
    formThanks: 'Thank you!',
  },
};

const contactForm = document.querySelector('#contact-form');
const formStatus = contactForm?.querySelector('[role="status"]');
const thankYou = (code) => translations[code]?.formThanks ?? 'Rahmat!';

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    contactForm.reset();
    formStatus.textContent = thankYou(document.documentElement.lang);
  });
  contactForm.addEventListener('input', () => { formStatus.textContent = ''; });
  contactForm.hidden = false;
}

const languagePicker = document.querySelector('.language-picker');
if (languagePicker) {
  const languageButtons = [...languagePicker.querySelectorAll('button[data-lang]')];
  const languages = languageButtons.map((button) => button.dataset.lang);
  const storageKey = 'portfolio.language';
  const entries = [...document.querySelectorAll('[data-i18n]')].map((element) => {
    const { i18n: key, i18nAttr: attr } = element.dataset;
    return { element, key, attr, original: attr ? element.getAttribute(attr) : element.textContent };
  });
  function applyLanguage(code) {
    const dictionary = translations[code];
    for (const { element, key, attr, original } of entries) {
      const text = dictionary?.[key] ?? original;
      if (attr) element.setAttribute(attr, text);
      else element.textContent = text;
    }
    document.documentElement.lang = code;
    if (formStatus?.textContent) formStatus.textContent = thankYou(code);
    for (const button of languageButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.lang === code));
    }
  }

  let saved;
  try { saved = localStorage.getItem(storageKey); } catch { /* Storage can be unavailable. */ }
  applyLanguage(languages.includes(saved) ? saved : 'uz');
  for (const button of languageButtons) {
    button.addEventListener('click', () => {
      const code = button.dataset.lang;
      applyLanguage(code);
      try { localStorage.setItem(storageKey, code); } catch { /* Switching still works. */ }
    });
  }
  languagePicker.hidden = false;
}
