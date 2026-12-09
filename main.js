(() => {
  const video = document.getElementById('heroVideo');
  const WHATSAPP_URL = 'https://wa.me/254718719855?text=Hi%20David%2C%20I%27d%20like%20to%20discuss%20a%20project%20with%20you.%20Please%20let%20me%20know%20how%20we%20can%20get%20started.';
  const muxSource = 'https://stream.mux.com/kimF2ha9zLrX64H00UgLGPflCzNtl1T0215MlAmeOztv8.m3u8';
  const whatsappNumber = '254718719855';
  const whatsappMessage = encodeURIComponent(
    'Hi David, I found your TechUrbanVest portfolio and I would like to discuss a project with you.'
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  // Make every WhatsApp CTA open a ready-to-send direct chat.
  document.querySelectorAll('a[href*="wa.me/254718719855"]').forEach(link => {
    link.href = whatsappUrl;
  });

  if (video) {
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = muxSource;
      video.play().catch(() => {});
    } else if (window.Hls && Hls.isSupported()) {
      const hls = new Hls({ enableWorker: true, lowLatencyMode: true });
      hls.loadSource(muxSource);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => video.play().catch(() => {}));
    }
  }

  // Project cards are present in the HTML so the portfolio still renders even
  // when a CDN or JavaScript feature is unavailable. JavaScript only enhances filtering.
  const grid = document.getElementById('projectGrid');
  const filters = [...document.querySelectorAll('.filter')];

  function renderProjects(filter = 'all') {
    if (!grid) return;
    grid.querySelectorAll('.project-card').forEach((card, index) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.hidden = !match;
      if (match) {
        card.style.setProperty('--delay', `${Math.min(index * .04, .2)}s`);
        requestAnimationFrame(() => card.classList.add('show'));
      }
    });
  }

  filters.forEach(btn => btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  }));
  renderProjects();

  const menuButton = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const toggleMenu = (open) => {
    if (!menuButton || !mobileMenu) return;
    menuButton.setAttribute('aria-expanded', String(open));
    mobileMenu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuButton?.addEventListener('click', () => toggleMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  mobileMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  window.addEventListener('resize', () => { if (window.innerWidth > 680) toggleMenu(false); });

  // Visual reveal enhancement only. Content is never hidden by JavaScript.
  const revealItems = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {threshold: 0.08, rootMargin: '0px 0px -40px 0px'});
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('show'));
  }

  const counters = [...document.querySelectorAll('[data-count]')];
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || entry.target.dataset.done) return;
      entry.target.dataset.done = '1';
      const target = Number(entry.target.dataset.count);
      const duration = 1200;
      const start = performance.now();
      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        entry.target.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, {threshold:.45});
  counters.forEach(c => counterObserver.observe(c));

  const navLinks = [...document.querySelectorAll('.desktop-nav a')];
  const sections = ['home','about','work','services','contact'].map(id => document.getElementById(id)).filter(Boolean);
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    });
  }, {rootMargin:'-45% 0px -45% 0px', threshold:0});
  sections.forEach(section => navObserver.observe(section));
  document.querySelectorAll('a[href^="https://wa.me/254718719855"]').forEach(a => a.href = WHATSAPP_URL);
})();
