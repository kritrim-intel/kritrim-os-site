(() => {
  const root = document.documentElement;
  const savedTheme = (() => { try { return localStorage.getItem('kritrim-theme'); } catch { return null; } })();
  root.dataset.theme = savedTheme === 'light' ? 'light' : 'dark';

  const page = location.pathname.split('/').pop() || 'index.html';
  const navItems = [
    ['Home', 'index.html'], ['Downloads', 'downloads.html'], ['About', 'about.html'],
    ['Dev Zone', 'dev-zone.html']
  ];
  const header = document.querySelector('#site-header');
  if (header) {
    header.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <div class="nav-wrap container">
        <a class="brand" href="index.html" aria-label="Kritrim home">
          <img src="assets/logo.svg" alt="" width="42" height="42">
          <span class="brand-word">Ki<span>Lab</span><small>SOFTWARE, SHAPED AROUND YOU</small></span>
        </a>
        <button class="mobile-menu-toggle icon-button" type="button" aria-label="Open navigation" aria-expanded="false"><span></span><span></span></button>
        <nav class="main-nav" aria-label="Main navigation">
          ${navItems.map(([label, href]) => `<a href="${href}" ${page === href ? 'aria-current="page"' : ''}>${label}</a>`).join('')}
          <a class="nav-contact" href="contact.html" ${page === 'contact.html' ? 'aria-current="page"' : ''}>Let’s talk <span aria-hidden="true">↗</span></a>
        </nav>
        <div class="nav-tools">
          <button class="theme-toggle icon-button" type="button" aria-label="Switch to light theme" title="Switch theme"><span class="theme-glyph" aria-hidden="true">☼</span></button>
          <a class="nav-account" href="account.html"><span class="account-dot"></span><span>Sign in</span></a>
        </div>
      </div>`;
  }

  const footer = document.querySelector('#site-footer');
  if (footer) {
    footer.innerHTML = `
      <div class="container footer-main">
        <div class="footer-brand-column">
          <a class="brand" href="index.html"><img src="assets/logo.svg" alt="" width="42" height="42"><span class="brand-word">Ki<span>Lab</span><small>SOFTWARE, SHAPED AROUND YOU</small></span></a>
          <p>Thoughtful software support and practical digital solutions. Your next idea starts here.</p>
        </div>
        <div class="footer-links"><strong>Explore</strong><a href="index.html">Home</a><a href="downloads.html">Downloads</a><a href="about.html">About Kritrim</a><a href="dev-zone.html">Dev Zone</a></div>
        <div class="footer-links"><strong>Work with us</strong><a href="contact.html">Contact</a><a href="contact.html#build">We will build for you</a><a href="account.html">Create an account</a></div>
        <div class="footer-note"><span class="eyebrow">A small idea can become a great tool.</span><h3>Let’s make it useful.</h3><a class="text-link" href="contact.html">Start a conversation <span>↗</span></a></div>
      </div>
      <div class="container footer-bottom"><span>© <span data-year></span> Kritrim. All rights reserved.</span><span>Built with curiosity <b>✳</b></span><a href="privacy.html">Privacy notice</a></div>`;
  }

  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const themeButton = document.querySelector('.theme-toggle');
  const syncThemeButton = () => {
    const light = root.dataset.theme === 'light';
    if (themeButton) {
      themeButton.querySelector('.theme-glyph').textContent = light ? '☾' : '☼';
      themeButton.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
      themeButton.title = light ? 'Switch to dark theme' : 'Switch to light theme';
    }
  };
  syncThemeButton();
  themeButton?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('kritrim-theme', root.dataset.theme); } catch { /* local storage may be unavailable */ }
    syncThemeButton();
  });

  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  const accountLink = document.querySelector('.nav-account');
  fetch('/api/auth/me', { credentials: 'same-origin' }).then(async response => {
    if (!response.ok) return null;
    return response.json();
  }).then(data => {
    if (data?.user && accountLink) {
      const firstName = data.user.name.split(' ')[0];
      accountLink.href = 'dev-zone.html';
      accountLink.innerHTML = `<span class="account-avatar">${escapeHtml(firstName.slice(0, 1).toUpperCase())}</span><span>${escapeHtml(firstName)}</span>`;
    }
  }).catch(() => {});

  document.querySelectorAll('[data-reveal]').forEach(el => {
    if (!('IntersectionObserver' in window)) { el.classList.add('is-visible'); return; }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13 });
    observer.observe(el);
  });

  window.Kritrim = {
    escapeHtml,
    async request(url, options = {}) {
      const response = await fetch(url, {
        credentials: 'same-origin',
        ...options,
        headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
      });
      let data = {};
      try { data = await response.json(); } catch { data = {}; }
      if (!response.ok) {
        const detail = Array.isArray(data.detail) ? data.detail.map(item => item.msg).join(' ') : data.detail;
        throw new Error(detail || `Request failed (${response.status}).`);
      }
      return data;
    },
    setStatus(element, message, type = 'info') {
      if (!element) return;
      element.textContent = message;
      element.className = `form-status ${type}`;
      element.hidden = false;
    },
    clearStatus(element) { if (element) { element.hidden = true; element.textContent = ''; } }
  };

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  }
})();
