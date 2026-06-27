/* ============================================
   STARCIND · JAVASCRIPT PRINCIPAL
   ============================================ */

(function() {
  "use strict";

  // ---------- DARK MODE ----------
  const darkToggle = document.getElementById('darkToggle');
  const darkIcon = darkToggle?.querySelector('.dark-icon');
  const lightIcon = darkToggle?.querySelector('.light-icon');

  // Verificar preferencia guardada o del sistema
  const getPreferredTheme = () => {
    const saved = localStorage.getItem('starcind-theme');
    if (saved) return saved;
    // Detectar preferencia del sistema
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const setTheme = (theme) => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
      if (darkIcon) darkIcon.style.display = 'none';
      if (lightIcon) lightIcon.style.display = 'inline';
    } else {
      document.body.classList.remove('dark-mode');
      if (darkIcon) darkIcon.style.display = 'inline';
      if (lightIcon) lightIcon.style.display = 'none';
    }
    localStorage.setItem('starcind-theme', theme);
  };

  // Aplicar tema inicial
  const initialTheme = getPreferredTheme();
  setTheme(initialTheme);

  // Toggle al hacer clic
  if (darkToggle) {
    darkToggle.addEventListener('click', function() {
      const isDark = document.body.classList.contains('dark-mode');
      setTheme(isDark ? 'light' : 'dark');
    });
  }

  // Escuchar cambios en la preferencia del sistema
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('starcind-theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });

  // ---------- MENÚ MÓVIL ----------
  const toggleBtn = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      navLinks.classList.toggle('open');
      toggleBtn.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });

    navLinks.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        navLinks.classList.remove('open');
        if (toggleBtn) toggleBtn.textContent = '☰';
      });
    });

    document.addEventListener('click', function(e) {
      const header = document.querySelector('header');
      if (header && !header.contains(e.target) && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        if (toggleBtn) toggleBtn.textContent = '☰';
      }
    });
  }

  // ---------- ANIMACIONES AL SCROLL ----------
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { 
      threshold: 0.15, 
      rootMargin: '0px 0px -20px 0px' 
    });

    animatedElements.forEach(function(el) {
      observer.observe(el);
    });
  } else {
    animatedElements.forEach(function(el) {
      el.classList.add('visible');
    });
  }

  // ---------- SMOOTH SCROLL ----------
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

})();