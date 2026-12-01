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
