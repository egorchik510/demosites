document.addEventListener('DOMContentLoaded', () => {
    // --- Мобильное меню ---
    const burger = document.getElementById('burger');
    const nav = document.querySelector('.nav');

    if (burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('active');
        });

        // Закрываем меню при клике вне его
        document.addEventListener('click', (e) => {
            if (!burger.contains(e.target) && !nav.contains(e.target)) {
                nav.classList.remove('active');
            }
        });
    }

    // --- Плавная прокрутка по якорям ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                // Принудительно закрываем меню на мобильном после клика
                if (nav) nav.classList.remove('active');
            }
        });
    });
});
// --- Cookie Notice ---
const cookieNotice = document.getElementById('cookie-notice');
const cookieAccept = document.getElementById('cookie-accept');
if (!localStorage.getItem('cookieAccepted')) {
    cookieNotice.style.display = 'block';
}
if (cookieAccept) {
    cookieAccept.addEventListener('click', () => {
        localStorage.setItem('cookieAccepted', 'true');
        cookieNotice.style.display = 'none';
    });
}

// --- Модальные окна (Политика и Соглашение) ---
const privacyModal = document.getElementById('privacy-modal');
const termsModal = document.getElementById('terms-modal');
const btnPrivacy = document.getElementById('open-privacy');
const btnTerms = document.getElementById('open-terms');
const closePrivacy = document.getElementById('close-privacy');
const closeTerms = document.getElementById('close-terms');

if (btnPrivacy && privacyModal) {
    btnPrivacy.addEventListener('click', (e) => {
        e.preventDefault(); // Убираем решетку из адресной строки
        privacyModal.style.display = 'block';
    });
}

if (btnTerms && termsModal) {
    btnTerms.addEventListener('click', (e) => {
        e.preventDefault();
        termsModal.style.display = 'block';
    });
}

if (closePrivacy && privacyModal) {
    closePrivacy.addEventListener('click', () => {
        privacyModal.style.display = 'none';
    });
}

if (closeTerms && termsModal) {
    closeTerms.addEventListener('click', () => {
        termsModal.style.display = 'none';
    });
}

// Закрытие окна при клике на темный фон
window.addEventListener('click', (e) => {
    if (e.target === privacyModal) privacyModal.style.display = 'none';
    if (e.target === termsModal) termsModal.style.display = 'none';
});
