// Atualiza ano no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

/* ===== Menu móvel ===== */
const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('main-nav');

menuToggle?.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('show');
});

// Fecha menu ao clicar em um link (melhora navegação mobile)
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('show');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ===== Alternador de tema (light/dark) ===== */
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;
const PILL_TEXT = themeToggle?.querySelector('.pill-text');

// Carrega preferência salva
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  root.setAttribute('data-theme', 'light');
  themeToggle.setAttribute('aria-label', 'Ativar modo escuro');
  themeToggle.setAttribute('aria-pressed', 'true');
  if (PILL_TEXT) PILL_TEXT.textContent = 'Modo: Claro';
} else {
  // padrão: modo escuro
  root.removeAttribute('data-theme');
  themeToggle.setAttribute('aria-label', 'Ativar modo claro');
  themeToggle.setAttribute('aria-pressed', 'false');
  if (PILL_TEXT) PILL_TEXT.textContent = 'Modo: Escuro';
}

themeToggle?.addEventListener('click', () => {
  const isLight = root.getAttribute('data-theme') === 'light';
  if (isLight) {
    // volta para escuro
    root.removeAttribute('data-theme');
    localStorage.setItem('theme', '');
    themeToggle.setAttribute('aria-label', 'Ativar modo claro');
    themeToggle.setAttribute('aria-pressed', 'false');
    if (PILL_TEXT) PILL_TEXT.textContent = 'Modo: Escuro';
  } else {
    // ativa modo claro
    root.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
    themeToggle.setAttribute('aria-label', 'Ativar modo escuro');
    themeToggle.setAttribute('aria-pressed', 'true');
    if (PILL_TEXT) PILL_TEXT.textContent = 'Modo: Claro';
  }
});

/* ===== Validação do formulário ===== */
const form = document.getElementById('contact-form');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modal-close');

function isValidEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert('Por favor, preencha todos os campos.');
    return;
  }
  if (!isValidEmail(email)) {
    alert('Por favor, informe um e-mail válido.');
    return;
  }

  form.reset();
  modal.setAttribute('aria-hidden', 'false');
  modalClose?.focus();
});

// Fechar modal
modalClose?.addEventListener('click', () => {
  modal.setAttribute('aria-hidden', 'true');
});

// Fechar modal com Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
    modal.setAttribute('aria-hidden', 'true');
  }
});
