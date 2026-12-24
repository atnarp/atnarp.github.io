// Theme preference, mobile navigation, icon rendering, and scroll reveals.
(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('pranta-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;

  function renderIcons() {
    if (window.lucide) window.lucide.createIcons();
  }
  renderIcons();

  themeButton?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('pranta-theme', root.dataset.theme);
    renderIcons();
  });

  const menuButton = document.getElementById('menuToggle');
  const nav = document.getElementById('navLinks');
  menuButton?.addEventListener('click', () => {
    nav.classList.toggle('open');
    menuButton.innerHTML = nav.classList.contains('open')
      ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
    renderIcons();
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

  const revealTargets = document.querySelectorAll('.section-heading, .intro-grid, .tech-card, .timeline-item, .project-card, .education-card');
  revealTargets.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('visible'));
  }
})();
