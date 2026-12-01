if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
