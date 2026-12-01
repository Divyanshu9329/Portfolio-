const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let chosenTheme = null;
try { chosenTheme = localStorage.getItem('portfolio-theme'); } catch {}

function applyTheme() {
  const theme = chosenTheme === 'light' || chosenTheme === 'dark'
    ? chosenTheme : systemTheme.matches ? 'dark' : 'light';
  root.dataset.theme = theme;
  themeToggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#101611' : '#f4f1e9';
}

if (themeToggle) {
  applyTheme();
  themeToggle.hidden = false;
  themeToggle.addEventListener('click', () => {
    chosenTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', chosenTheme); } catch {}
    applyTheme();
  });
  systemTheme.addEventListener('change', applyTheme);
  window.addEventListener('storage', event => {
    if (event.key !== 'portfolio-theme' && event.key !== null) return;
    chosenTheme = event.newValue;
    applyTheme();
  });
}

const openingNumber = document.querySelector('.opening-number');
if (openingNumber && root.classList.contains('play-intro')) {
  const start = performance.now();

  function count(now) {
    if (!root.classList.contains('play-intro')) return;
    const progress = Math.min(1, Math.max(0, (now - start) / 780));
    openingNumber.textContent = String(Math.round(100 * progress)).padStart(2, '0');
    if (progress < 1) requestAnimationFrame(count);
  }

  document.addEventListener('focusin', () => root.classList.remove('play-intro'), { once: true });
  requestAnimationFrame(count);
}

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('just-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.15 });

  for (const section of document.querySelectorAll('.project-copy, .split > div')) {
    observer.observe(section);
  }
}

const portrait = document.querySelector('.portrait');
const portraitMotion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

if (portrait) {
  function resetFrame() {
    portrait.style.removeProperty('--frame-x');
    portrait.style.removeProperty('--frame-y');
  }

  portrait.addEventListener('pointermove', event => {
    if (!portraitMotion.matches || event.pointerType === 'touch') return;
    const bounds = portrait.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    portrait.style.setProperty('--frame-x', `${x * 14}px`);
    portrait.style.setProperty('--frame-y', `${y * 14}px`);
  });
  portrait.addEventListener('pointerleave', resetFrame);
  portraitMotion.addEventListener('change', resetFrame);
}
