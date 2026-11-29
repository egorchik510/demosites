
// Защита (насколько это возможно)
document.addEventListener('keydown', function (e) {
    // Блокируем F12
    if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        return false;
    }
    // Блокируем Ctrl+Shift+I / J / C
    if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C' || e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67)) {
        e.preventDefault();
        return false;
    }
    // Блокируем Ctrl+U (попытка)
    if (e.ctrlKey && (e.key === 'U' || e.keyCode === 85)) {
        e.preventDefault();
        return false;
    }
});

// Блокируем правую кнопку мыши
document.addEventListener('contextmenu', event => event.preventDefault());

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

// --- Защита от копирования и открытия кода ---

// 1. Блокировка правой кнопки мыши (контекстного меню)
document.addEventListener('contextmenu', event => event.preventDefault());

// 2. Блокировка горячих клавиш (F12, Ctrl+Shift+I, Ctrl+U, Ctrl+S)
document.addEventListener('keydown', function (e) {
    // F12
    if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        return false;
    }

    // Ctrl+Shift+I (Инспектор), Ctrl+Shift+J (Консоль), Ctrl+Shift+C (Выбор элемента)
    if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) {
        e.preventDefault();
        return false;
    }

    // Ctrl+U (Посмотреть код страницы), Ctrl+S (Сохранить страницу)
    if (e.ctrlKey && (e.key === 'U' || e.key === 'u' || e.key === 'S' || e.key === 's')) {
        e.preventDefault();
        return false;
    }
});

// Очистка консоли при открытии (создает иллюзию защиты)
setInterval(function () {
    console.clear();
}, 1000); // Очищает консоль каждую секунду