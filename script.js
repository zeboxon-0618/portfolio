
const translations = {
    uz: {
        nav_home: "Bosh sahifa",
        nav_about: "Men haqimda",
        nav_skills: "Ko'nikmalar",
        nav_projects: "Loyihalar",
        nav_contact: "Aloqa",
        hero_badge: "Xush kelibsiz! 👋",
        hero_title: "Salom, men <span class='highlight'>Zeboxon</span>man",
        hero_desc: "Dasturlash, ijodkorlik va zamonaviy raqamli loyihalar yaratishga qiziquvchi mutassis.",
        btn_contact: "Bog'lanish",
        btn_projects: "Loyihalarni ko'rish",
        about_title: "Men haqimda",
        about_card1_title: "Maqsad sari intilish",
        about_card1_desc: "Zamonaviy texnologiyalar va sun'iy intellekt vositalaridan foydalanib, mukammal raqamli yechimlar yaratishni yaxshi ko'raman.",
        about_card2_title: "Kreativ Yondashuv",
        about_card2_desc: "Har bir loyihada o'zgacha dizayn va foydalanuvchi uchun qulay interfeys yaratishga harakat qilaman.",
        about_card3_title: "Doimiy O'sish",
        about_card3_desc: "Yangi bilim va texnologiyalarni o'zlashtirish doimiy kundalik odatimdir.",
        skills_title: "Mening Ko'nikmalarim",
        projects_title: "Mening Loyihalarim",
        p1_title: "Kreativ Portfolio Sayti",
        p1_desc: "Zamonaviy va ko'p tilli shaxsiy portfolio sayti.",
        p2_title: "Lending Sahifa",
        p2_desc: "Foydalanuvchilar uchun qulay va jozibador interfeys.",
        p3_title: "Aqlli Tizimlar Yechimi",
        p3_desc: "Sun'iy intellekt texnologiyalariga asoslangan loyihalar.",
        contact_title: "Bog'lanish",
        contact_sub: "Savollaringiz yoki takliflaringiz bo'lsa, xabar qoldiring!",
        btn_send: "Xabarni yuborish",
        footer_text: "Barcha huquqlar himoyalangan."
    },
    en: {
        nav_home: "Home",
        nav_about: "About Me",
        nav_skills: "Skills",
        nav_projects: "Projects",
        nav_contact: "Contact",
        hero_badge: "Welcome! 👋",
        hero_title: "Hello, I'm <span class='highlight'>Zeboxon</span>",
        hero_desc: "A creative professional interested in coding, creativity, and modern digital projects.",
        btn_contact: "Contact Me",
        btn_projects: "View Projects",
        about_title: "About Me",
        about_card1_title: "Goal Oriented",
        about_card1_desc: "I love building modern digital solutions using modern web technology and AI tools.",
        about_card2_title: "Creative Approach",
        about_card2_desc: "I aim for unique visual design and great user experience in every project.",
        about_card3_title: "Continuous Growth",
        about_card3_desc: "Mastering new skills and technologies is my daily habit.",
        skills_title: "My Skills",
        projects_title: "My Projects",
        p1_title: "Creative Portfolio Website",
        p1_desc: "Modern and multi-language personal landing site.",
        p2_title: "Landing Page",
        p2_desc: "User friendly and attractive UI/UX design.",
        p3_title: "Smart AI Solutions",
        p3_desc: "Projects powered by artificial intelligence technology.",
        contact_title: "Get In Touch",
        contact_sub: "Feel free to send a message if you have questions or proposals!",
        btn_send: "Send Message",
        footer_text: "All rights reserved."
    },
    ru: {
        nav_home: "Главная",
        nav_about: "Обо мне",
        nav_skills: "Навыки",
        nav_projects: "Проекты",
        nav_contact: "Контакты",
        hero_badge: "Добро пожаловать! 👋",
        hero_title: "Привет, я <span class='highlight'>Зебохон</span>",
        hero_desc: "Специалист, увлеченный программированием, творчеством и цифровыми проектами.",
        btn_contact: "Связаться",
        btn_projects: "Смотреть проекты",
        about_title: "Обо мне",
        about_card1_title: "Целеустремленность",
        about_card1_desc: "Люблю создавать современные цифровые решения с использованием веб-технологий и ИИ.",
        about_card2_title: "Креативный подход",
        about_card2_desc: "Стремлюсь к уникальному дизайну и удобному интерфейсу в каждом проекте.",
        about_card3_title: "Постоянный рост",
        about_card3_desc: "Освоение новых знаний и технологий — моя ежедневная привычка.",
        skills_title: "Мои навыки",
        projects_title: "Мои проекты",
        p1_title: "Креативный сайт-портфолио",
        p1_desc: "Современный мультиязычный личный лендинг.",
        p2_title: "Лендинг пейдж",
        p2_desc: "Удобный и привлекательный интерфейс для пользователей.",
        p3_title: "Умные ИИ Решения",
        p3_desc: "Проекты на базе технологий искусственного интеллекта.",
        contact_title: "Связаться со мной",
        contact_sub: "Если у вас есть вопросы или предложения, напишите мне!",
        btn_send: "Отправить",
        footer_text: "Все права защищены."
    }
};

let currentLang = 'uz';

function changeLanguage(lang) {
    currentLang = lang;
    document.getElementById('currentLang').innerText = lang.toUpperCase();
    
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });

    if (lang === 'uz') {
        document.getElementById('nameInput').placeholder = "Ismingiz";
        document.getElementById('emailInput').placeholder = "Email manzilingiz";
        document.getElementById('msgInput').placeholder = "Xabaringiz...";
    } else if (lang === 'en') {
        document.getElementById('nameInput').placeholder = "Your Name";
        document.getElementById('emailInput').placeholder = "Your Email";
        document.getElementById('msgInput').placeholder = "Your Message...";
    } else if (lang === 'ru') {
        document.getElementById('nameInput').placeholder = "Ваше имя";
        document.getElementById('emailInput').placeholder = "Ваш Email";
        document.getElementById('msgInput').placeholder = "Ваше сообщение...";
    }
}

const themeToggleBtn = document.getElementById('themeToggle');
let isDark = true;

themeToggleBtn.addEventListener('click', () => {
    isDark = !isDark;
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeToggleBtn.innerHTML = isDark ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
});
