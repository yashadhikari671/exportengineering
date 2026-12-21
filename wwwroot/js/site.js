/* ========================================================================
   Site-wide JS
   - Navbar (hide on scroll down, show on scroll up, mobile drawer)
   - Scroll progress bar
   - Reveal on scroll
   - Count-up stat numbers
   - FAQ accordion
   - Contact form validation + mailto fallback
   - Hero auto-slider
   ======================================================================== */

(function () {
  'use strict';

  /* ---------- Navbar behavior ---------- */
  const header = document.querySelector('.site-header');
  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 20);
      // Hide on scroll down past threshold, show on scroll up
      if (y > 120 && y > lastY + 6) {
        header.classList.add('is-hidden');
      } else if (y < lastY - 6) {
        header.classList.remove('is-hidden');
      }
    }
    // scroll progress
    const sp = document.querySelector('.scroll-progress');
    if (sp) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (y / max) * 100 : 0;
      sp.style.width = pct + '%';
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });

  /* ---------- Mobile drawer ---------- */
  const drawer = document.querySelector('.mobile-drawer');
  const openBtn = document.querySelector('.menu-btn');
  const closeBtn = drawer && drawer.querySelector('[data-close]');
  const scrim = drawer && drawer.querySelector('.scrim');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (openBtn) openBtn.addEventListener('click', () => setDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
  if (scrim) scrim.addEventListener('click', () => setDrawer(false));

  /* ---------- Reveal on scroll ---------- */
  const io = ('IntersectionObserver' in window) ? new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;
  document.querySelectorAll('.fade-up').forEach(el => io && io.observe(el));

  /* ---------- Count-up ---------- */
  function easeOutCubic(t){ return 1 - Math.pow(1 - t, 3); }
  function countUp(el) {
    const target = parseFloat(el.dataset.target);
    if (isNaN(target)) return;
    const suffix = el.dataset.suffix || '';
    const dur = 1600;
    const start = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - start) / dur);
      const v = target * easeOutCubic(p);
      const display = (target % 1 === 0) ? Math.round(v) : v.toFixed(1);
      el.textContent = display + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  const countIO = ('IntersectionObserver' in window) ? new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { countUp(e.target); countIO.unobserve(e.target); }
    });
  }, { threshold: 0.3 }) : null;
  document.querySelectorAll('[data-target]').forEach(el => countIO && countIO.observe(el));

  /* ---------- FAQ ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      if (open) {
        a.style.maxHeight = a.scrollHeight + 'px';
      } else {
        a.style.maxHeight = '0px';
      }
    });
  });

  /* ---------- Hero auto-slider ---------- */
  const slider = document.querySelector('[data-hero-slider]');
  if (slider) {
    const slides = slider.querySelectorAll('.hero-slide');
    const dots = slider.parentElement.querySelectorAll('.dot-bar button');
    let idx = 0;
    function setActive(n) {
      slides.forEach((s, i) => s.classList.toggle('is-active', i === n));
      dots.forEach((d, i) => d.classList.toggle('is-active', i === n));
      idx = n;
    }
    dots.forEach((d, i) => d.addEventListener('click', () => setActive(i)));
    setActive(0);
    setInterval(() => setActive((idx + 1) % slides.length), 5500);
  }

  /* ---------- Contact form ---------- */
  const form = document.querySelector('#contact-form');
  if (form) {
    function getField(name) { return form.querySelector('[name="' + name + '"]'); }
    function setError(name, msg) {
      const field = getField(name);
      if (!field) return;
      const wrap = field.closest('.field');
      const m = wrap.querySelector('.msg');
      wrap.classList.toggle('has-error', !!msg);
      if (m) m.textContent = msg || '';
    }
    function validate(name, v) {
      v = (v || '').trim();
      if (name === 'name') {
        if (!v) return 'Name is required';
        if (v.length < 2) return 'Name must be at least 2 characters';
      }
      if (name === 'email') {
        if (!v) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Please enter a valid email';
      }
      if (name === 'phone' && v) {
        if (!/^[\+]?[0-9\s\-()]{7,20}$/.test(v)) return 'Please enter a valid phone number';
      }
      if (name === 'message') {
        if (!v) return 'Message is required';
        if (v.length < 10) return 'Message must be at least 10 characters';
      }
      return '';
    }

    form.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('blur', () => setError(input.name, validate(input.name, input.value)));
      input.addEventListener('input', () => {
        if (input.closest('.field').classList.contains('has-error')) setError(input.name, validate(input.name, input.value));
      });
    });

    const msgEl = form.querySelector('textarea[name="message"]');
    const counter = form.querySelector('.count');
    if (msgEl && counter) {
      msgEl.addEventListener('input', () => counter.textContent = msgEl.value.length + '/1000');
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      ['name', 'email', 'phone', 'message'].forEach(n => {
        const field = getField(n);
        if (!field) return;
        const err = validate(n, field.value);
        setError(n, err);
        if (err) valid = false;
      });
      if (!valid) { showToast('Please fix the errors above', 'err'); return; }

      // Compose mailto since this is a static site
      const data = new FormData(form);
      const subject = encodeURIComponent(data.get('subject') || 'Website Contact: ' + data.get('name'));
      const body = encodeURIComponent(
        'Name: ' + data.get('name') + '\n' +
        'Email: ' + data.get('email') + '\n' +
        'Phone: ' + (data.get('phone') || '—') + '\n\n' +
        data.get('message')
      );
      window.location.href = 'mailto:info@expertengineering.com.np?subject=' + subject + '&body=' + body;
      showToast('Opening your email client…', 'ok');
      form.reset();
      if (counter) counter.textContent = '0/1000';
    });
  }

  function showToast(text, type) {
    const t = document.createElement('div');
    t.className = 'toast ' + (type === 'err' ? 'err' : 'ok');
    const icon = type === 'err'
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
    t.innerHTML = icon + '<span>' + text + '</span>';
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add('is-show'));
    setTimeout(() => { t.classList.remove('is-show'); setTimeout(() => t.remove(), 350); }, 4000);
  }

})();
