// ============================================================
// Smooth scroll — CTA button
// ============================================================
document.getElementById('cta-btn').addEventListener('click', (e) => {
  e.preventDefault();
  const target = document.querySelector('#projects');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

// ============================================================
// Smooth scroll — all nav / anchor links
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================================================
// Scroll reveal — sections & cards fade in on scroll
// ============================================================
const revealElements = document.querySelectorAll(
  '.section-title, .section-subtitle, .about-content, .project-card, .footer-cta, .footer-links'
);

revealElements.forEach((el) => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));

// ============================================================
// Nav background on scroll
// ============================================================
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.style.background = 'rgba(13, 13, 15, 0.97)';
  } else {
    nav.style.background = 'rgba(13, 13, 15, 0.85)';
  }
}, { passive: true });
