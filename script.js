// ── Nav scroll shadow ──
const nav = document.querySelector('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 10);
  });
}

// ── Logo fallback (if logo.png doesn't exist) ──
document.querySelectorAll('img.nav-logo, img.hero-logo').forEach(img => {
  img.addEventListener('error', function () {
    const fallback = document.createElement('div');
    fallback.className = this.className.replace('img', '') + '-fallback';
    fallback.innerHTML = this.classList.contains('hero-logo')
      ? 'SE'
      : 'SE';
    this.replaceWith(fallback);
  });
});

// ── Download button click feedback ──
const dlBtn = document.getElementById('download-btn');
if (dlBtn) {
  dlBtn.addEventListener('click', function () {
    const original = this.innerHTML;
    this.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
      Download Starting…`;
    this.style.background = '#16a34a';
    this.style.boxShadow = '0 4px 24px rgba(22,163,74,0.3)';
    setTimeout(() => {
      this.innerHTML = original;
      this.style.background = '';
      this.style.boxShadow = '';
    }, 3000);
  });
}

// ── Scroll-triggered fade-in for feature cards ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animationDelay = `${i * 0.08}s`;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(24px)';
  card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(card);
});

// Add a tiny CSS class instead of hardcoding in JS
const style = document.createElement('style');
style.textContent = `.feature-card.visible { opacity: 1 !important; transform: translateY(0) !important; }`;
document.head.appendChild(style);