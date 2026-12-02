/* ============================================================
   RIDMORA — shared site layer (T06 / T07)
   Header, cart, sound, smooth scroll, reveal. Every binding is
   null-guarded so the same file serves story / collections /
   product without throwing on absent nodes.
   Home keeps its own main.js (already signed off in T05).
   ============================================================ */
(function () {
  'use strict';

  var doc = document;
  var body = doc.body;
  var I18N = window.RIDMORA_I18N;
  var SNAP = /[?&]snap=1(&|$)/.test(location.search);
  var reduce = SNAP || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) doc.documentElement.classList.add('no-motion');

  var gsap = window.gsap;
  var hasGsap = typeof gsap !== 'undefined';
  var hasST = hasGsap && typeof window.ScrollTrigger !== 'undefined';
  if (hasST) gsap.registerPlugin(window.ScrollTrigger);

  /* ── 1. Loader ─────────────────────────────────────────── */
  function dismissLoader() { body.classList.add('is-loaded'); }
  if (doc.readyState === 'complete') {
    setTimeout(dismissLoader, 700);
  } else {
    window.addEventListener('load', function () { setTimeout(dismissLoader, 450); });
    setTimeout(dismissLoader, 2600);
  }

  /* ── 2. Lenis + ScrollTrigger ──────────────────────────── */
  var lenis = null;
  if (!reduce && typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true,
      wheelMultiplier: 0.95
    });
    if (hasGsap) {
      lenis.on('scroll', hasST ? window.ScrollTrigger.update : function () {});
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      var raf = function (time) { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  /* ── 3. Header state ───────────────────────────────────── */
  var header = doc.getElementById('header');
  if (header) {
    var lastState = null;
    var syncHeader = function () {
      var on = window.scrollY > 40;
      if (on !== lastState) {
        header.classList.toggle('is-scrolled', on);
        lastState = on;
      }
    };
    window.addEventListener('scroll', syncHeader, { passive: true });
    syncHeader();
  }

  /* ── 4. Anchor links → lenis ───────────────────────────── */
  doc.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      var target = doc.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -60, duration: 1.4 });
      else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ── 5. Reveal on scroll ───────────────────────────────── */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('[data-reveal]'));
  revealEls.forEach(function (el) {
    if (el.dataset.delay) el.style.setProperty('--d', el.dataset.delay + 'ms');
  });

  if (hasST && !reduce) {
    revealEls.forEach(function (el) {
      window.ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: function () { el.classList.add('is-in'); }
      });
    });
  } else if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ── 6. Generic parallax ───────────────────────────────── */
  if (hasST && !reduce) {
    doc.querySelectorAll('[data-parallax] img').forEach(function (img) {
      gsap.fromTo(img, { yPercent: -3 }, {
        yPercent: 3,
        ease: 'none',
        scrollTrigger: {
          trigger: img.closest('[data-parallax]'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });
  }

  /* ── 7. Mobile nav ─────────────────────────────────────── */
  var menuToggle = doc.getElementById('menuToggle');
  var mobileNav = doc.getElementById('mobileNav');

  function openMenu() {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', I18N ? I18N.t('menu.close') : 'Close menu');
    body.classList.add('menu-open', 'is-locked');
    if (lenis) lenis.stop();
  }
  function closeMenu() {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', I18N ? I18N.t('menu.open') : 'Open menu');
    body.classList.remove('menu-open', 'is-locked');
    if (lenis) lenis.start();
  }
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      mobileNav.classList.contains('is-open') ? closeMenu() : openMenu();
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }

  /* ── 8. Cart drawer ────────────────────────────────────── */
  var scrim = doc.getElementById('scrim');
  var drawer = doc.getElementById('cartDrawer');
  var cartToggle = doc.getElementById('cartToggle');
  var cartClose = doc.getElementById('cartClose');

  function openCart() {
    if (!drawer || !scrim || !cartToggle) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    cartToggle.setAttribute('aria-expanded', 'true');
    scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add('is-on'); });
    body.classList.add('is-locked');
    if (lenis) lenis.stop();
    if (cartClose) cartClose.focus();
  }
  function closeCart() {
    if (!drawer || !scrim) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (cartToggle) cartToggle.setAttribute('aria-expanded', 'false');
    scrim.classList.remove('is-on');
    body.classList.remove('is-locked');
    if (lenis) lenis.start();
    setTimeout(function () { scrim.hidden = true; }, 600);
  }
  if (cartToggle) cartToggle.addEventListener('click', openCart);
  if (cartClose) cartClose.addEventListener('click', closeCart);
  if (scrim) scrim.addEventListener('click', closeCart);
  doc.querySelectorAll('[data-close-cart]').forEach(function (el) {
    el.addEventListener('click', closeCart);
  });

  /* ── 9. Notice bar ─────────────────────────────────────── */
  var notice = doc.getElementById('notice');
  var noticeClose = doc.getElementById('noticeClose');
  if (notice && noticeClose) {
    if (!SNAP) setTimeout(function () { notice.classList.add('is-on'); }, 2200);
    noticeClose.addEventListener('click', function () {
      notice.classList.remove('is-on');
      notice.classList.add('is-off');
    });
  }

  /* ── 10. Ambient sound (synthesised — real audio comes later) ── */
  var soundBtn = doc.getElementById('soundToggle');
  var audioCtx = null;
  var ambient = null;

  function buildAmbient(ctx) {
    var master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    var drone = ctx.createGain();
    drone.gain.value = 0.5;
    drone.connect(master);

    [110, 165, 220, 330].forEach(function (freq, i) {
      var osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      var g = ctx.createGain();
      g.gain.value = [0.5, 0.22, 0.14, 0.06][i];
      osc.connect(g); g.connect(drone);
      osc.start();
    });

    var lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.055;
    var lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.35;
    lfo.connect(lfoGain); lfoGain.connect(master.gain);
    lfo.start();

    var dur = 4;
    var buffer = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    var data = buffer.getChannelData(0);
    var last = 0;
    for (var i = 0; i < data.length; i++) {
      var white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    var noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    var nf = ctx.createBiquadFilter();
    nf.type = 'lowpass';
    nf.frequency.value = 620;
    var ng = ctx.createGain();
    ng.gain.value = 0.14;
    noise.connect(nf); nf.connect(ng); ng.connect(master);
    noise.start();

    return master;
  }

  if (soundBtn) {
    soundBtn.addEventListener('click', function () {
      var on = soundBtn.getAttribute('aria-pressed') === 'true';
      if (on) {
        if (ambient && audioCtx) {
          ambient.gain.cancelScheduledValues(audioCtx.currentTime);
          ambient.gain.setTargetAtTime(0, audioCtx.currentTime, 0.4);
        }
        soundBtn.setAttribute('aria-pressed', 'false');
        soundBtn.setAttribute('aria-label', I18N ? I18N.t('sound.on') : 'Turn ambient sound on');
        return;
      }
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
        ambient = buildAmbient(audioCtx);
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      ambient.gain.cancelScheduledValues(audioCtx.currentTime);
      ambient.gain.setTargetAtTime(0.055, audioCtx.currentTime, 0.8);
      soundBtn.setAttribute('aria-pressed', 'true');
      soundBtn.setAttribute('aria-label', I18N ? I18N.t('sound.off') : 'Turn ambient sound off');
    });
  }

  /* ── 11. Newsletter ────────────────────────────────────── */
  var form = doc.getElementById('letterForm');
  var msg = doc.getElementById('letterMsg');
  if (form && msg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = doc.getElementById('letterEmail');
      var val = (input.value || '').trim();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
      msg.textContent = ok
        ? (I18N ? I18N.t('letters.sent') : 'Noted. Letters will find you.')
        : (I18N ? I18N.t('letters.invalid') : 'Please enter a valid email address.');
      msg.classList.add('is-on');
      if (ok) input.value = '';
    });
  }

  /* ── 12. Resize housekeeping ───────────────────────────── */
  if (hasST) {
    window.addEventListener('load', function () { window.ScrollTrigger.refresh(); });
    window.addEventListener('resize', function () {
      clearTimeout(window.__stTimer);
      window.__stTimer = setTimeout(function () { window.ScrollTrigger.refresh(); }, 260);
    });
  }


  /* Copy length changes on a language switch; pinned/reveal geometry
     has to be measured again once the new text is in place. */
  doc.addEventListener('ridmora:lang', function () {
    if (!window.ScrollTrigger) return;
    setTimeout(function () { window.ScrollTrigger.refresh(); }, 90);
  });

  /* ── 13. Expose for page scripts ───────────────────────── */
  window.RIDMORA = {
    lenis: lenis,
    hasGsap: hasGsap,
    hasST: hasST,
    reduce: reduce,
    snap: SNAP,
    openCart: openCart,
    closeCart: closeCart,
    closeMenu: closeMenu,
    lock: function () { body.classList.add('is-locked'); if (lenis) lenis.stop(); },
    unlock: function () { body.classList.remove('is-locked'); if (lenis) lenis.start(); }
  };
})();
