// Бургер-меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// Закрыть меню при клике по ссылке
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// Год в футере
document.getElementById('year').textContent = new Date().getFullYear();

// Обработка формы (без бэкенда — только демонстрация)
const form = document.getElementById('form');
const formNote = document.getElementById('formNote');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  formNote.textContent = 'Спасибо! Заявка отправлена (демо). Мы свяжемся с вами.';
  form.reset();
  setTimeout(() => { formNote.textContent = ''; }, 5000);
});