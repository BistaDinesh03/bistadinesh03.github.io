// ─── Skip link accessibility ────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('focus', function() {
      skipLink.style.left = '1rem';
      skipLink.style.top = '1rem';
      skipLink.style.width = 'auto';
      skipLink.style.height = 'auto';
      skipLink.style.overflow = 'visible';
      skipLink.style.background = '#fff';
      skipLink.style.border = '2px solid #0066cc';
      skipLink.style.color = '#1e1e1e';
      skipLink.style.padding = '0.5rem 0.75rem';
    });
    skipLink.addEventListener('blur', function() {
      skipLink.style.left = '-999px';
      skipLink.style.top = 'auto';
      skipLink.style.width = '1px';
      skipLink.style.height = '1px';
      skipLink.style.overflow = 'hidden';
    });
  }
});

// ─── Focus-visible enhancement ───────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  // Add focus outline for better accessibility
  const focusableElements = document.querySelectorAll(
    'a[href]:not([disabled]), button:not([disabled]), input:not([disabled]), '
    'select:not([disabled]), textarea:not([disabled])'
  );

  focusableElements.forEach(el => {
    el.addEventListener('focus', function() {
      this.style.outline = '2px solid #0066cc';
      this.style.outlineOffset = '2px';
    });
    el.addEventListener('blur', function() {
      this.style.outline = '';
      this.style.outlineOffset = '';
    });
  });
});

// ─── Smooth scroll for navigation links ──────────────────────
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href !== '#') {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
});

// ─── Image error handling ────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('error', function() {
      this.onerror = null;
      this.style.display = 'none';
    });
  });
});

// ─── Reduced motion preference ───────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Disable any non-essential animations
    const style = document.createElement('style');
    style.textContent = `
      * {
        transition-duration: 0.01ms !important;
        animation-duration: 0.01ms !important !important;
      }
    `;
    document.head.appendChild(style);
  }
});