const loader = document.getElementById('loader');
const progressBar = document.getElementById('progressBar');
const customCursor = document.getElementById('customCursor');
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
let cursorX = 0;
let cursorY = 0;

document.documentElement.dataset.theme = document.documentElement.dataset.theme || 'dark';

window.addEventListener('load', () => {
  loader.classList.add('hidden');
  setTimeout(() => loader.style.display = 'none', 400);
});

window.addEventListener('scroll', () => {
  const scrollProgress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  progressBar.style.width = `${Math.min(100, Math.max(0, scrollProgress * 100))}%`;
});

window.addEventListener('mousemove', (event) => {
  cursorX = event.clientX;
  cursorY = event.clientY;
  customCursor.style.transform = `translate(${cursorX}px, ${cursorY}px) scale(1.1)`;
});

document.querySelectorAll('a, button').forEach((element) => {
  element.addEventListener('mouseenter', () => {
    customCursor.style.transform = `translate(${cursorX}px, ${cursorY}px) scale(1.8)`;
    customCursor.style.background = 'rgba(184, 96, 255, 0.95)';
  });
  element.addEventListener('mouseleave', () => {
    customCursor.style.transform = `translate(${cursorX}px, ${cursorY}px) scale(1.0)`;
    customCursor.style.background = 'rgba(184, 96, 255, 0.65)';
  });
});

const updateTheme = () => {
  const currentTheme = document.documentElement.dataset.theme;
  if (currentTheme === 'light') {
    document.documentElement.dataset.theme = 'dark';
    themeToggle.textContent = '🌙';
  } else {
    document.documentElement.dataset.theme = 'light';
    themeToggle.textContent = '☀️';
  }
};

themeToggle.addEventListener('click', updateTheme);

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});
