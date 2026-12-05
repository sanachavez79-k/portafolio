document.addEventListener('DOMContentLoaded', () => {
  const supportedLangs = ['es', 'ca', 'en', 'ja'];
  let currentLang = localStorage.getItem('portfolio-lang');

  // If no stored language, detect from browser
  if (!currentLang || !supportedLangs.includes(currentLang)) {
    const browserLang = navigator.language || navigator.userLanguage;
    const shortLang = browserLang.substring(0, 2).toLowerCase();
    
    if (shortLang === 'ja') {
      currentLang = 'ja';
    } else if (shortLang === 'ca') {
      currentLang = 'ca';
    } else if (shortLang === 'es') {
      currentLang = 'es';
    } else {
      currentLang = 'en'; // default to English
    }
  }

  // Set initial language
  setLanguage(currentLang);

  // Bind click event to language buttons
  const langButtons = document.querySelectorAll('.lang-btn');
  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.getAttribute('data-lang-select');
      if (supportedLangs.includes(selectedLang)) {
        setLanguage(selectedLang);
      }
    });
  });

  function setLanguage(lang) {
    // 1. Remove other language classes from body and add current
    supportedLangs.forEach(l => {
      document.body.classList.remove(`lang-${l}`);
    });
    document.body.classList.add(`lang-${lang}`);

    // 2. Save language in localStorage
    localStorage.setItem('portfolio-lang', lang);

    // 3. Highlight the active switcher button
    document.querySelectorAll('.lang-btn').forEach(btn => {
      if (btn.getAttribute('data-lang-select') === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    console.log(`Language set to: ${lang}`);
  }

  // Mobile hamburger menu toggle
  const navContainer = document.querySelector('.nav-container');
  if (navContainer && !navContainer.querySelector('.nav-toggle')) {
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'nav-toggle';
    toggleBtn.setAttribute('aria-label', 'Menu');
    toggleBtn.setAttribute('aria-expanded', 'false');
    const iconMenu = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
    const iconClose = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
    toggleBtn.innerHTML = iconMenu;

    const logoEl = navContainer.querySelector('.logo');
    if (logoEl && logoEl.nextSibling) {
      navContainer.insertBefore(toggleBtn, logoEl.nextSibling);
    } else {
      navContainer.appendChild(toggleBtn);
    }

    toggleBtn.addEventListener('click', () => {
      const isOpen = navContainer.classList.toggle('nav-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.innerHTML = isOpen ? iconClose : iconMenu;
    });

    navContainer.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navContainer.classList.remove('nav-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.innerHTML = iconMenu;
      });
    });
  }
});
