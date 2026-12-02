/* ============================================================
   RIDMORA — Home prototype behaviour (T05)
   Vanilla JS + GSAP/ScrollTrigger + Lenis, with graceful
   degradation when the CDNs are unavailable.
   ============================================================ */
(function () {
  'use strict';

  var doc = document;
  var body = doc.body;
  var SNAP = /[?&]snap=1(&|$)/.test(location.search);
  var reduce = SNAP || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) doc.documentElement.classList.add('no-motion');

  /* ── Element data ──────────────────────────────────────────
     Single source is assets/js/data.js (T10). This file used to
     carry its own ELEMENTS copy, which meant two truths for every
     element label and every reading.
     ─────────────────────────────────────────────────────────── */
  var DATA = window.RIDMORA_DATA;
  var I18N = window.RIDMORA_I18N;

  function elementView(key) {
    return DATA && DATA.elementView ? DATA.elementView(key) : null;
  }

  function elementLabel(key, fallback) {
    if (!I18N) return fallback;
    var s = I18N.t('el.' + key);
    return s === 'el.' + key ? fallback : s;
  }

  /* The cards are static markup on purpose — the element grid has to
     survive a blocked CDN. Their labels still belong to data.js, so
     repaint them from it once the script is alive. */
  function syncCards() {
    if (!DATA) return;
    doc.querySelectorAll('.card[data-element]').forEach(function (card) {
      var key = card.getAttribute('data-element');
      var v = elementView(key);
      if (!v) return;
      var name = card.querySelector('.card__name');
      var cn = card.querySelector('.card__cn');
      var sa = card.querySelector('.card__sa');
      var stone = card.querySelector('.card__stone');
      var img = card.querySelector('img');
      if (name) name.textContent = elementLabel(key, v.name);
      if (cn) cn.textContent = v.cn;
      if (sa) sa.textContent = v.sa ? v.sa.dev + ' (' + v.sa.iast + ')' : '';
      if (stone) stone.textContent = v.stone;
      if (img) { img.src = v.img; img.alt = v.stone; }
    });
  }

  /* ── 1. Loader ─────────────────────────────────────────── */
  function dismissLoader() {
    body.classList.add('is-loaded');
  }
  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', function () { setTimeout(dismissLoader, 200); });
  } else {
    setTimeout(dismissLoader, 200);
  }
  // hard fallback: never let the loader outstay its welcome
  setTimeout(dismissLoader, 900);

  /* ── 2. Smooth scrolling (Lenis) + ScrollTrigger ───────── */
  var lenis = null;
  var hasGsap = typeof window.gsap !== 'undefined';
  var hasST = hasGsap && typeof window.ScrollTrigger !== 'undefined';

  if (hasST) window.gsap.registerPlugin(window.ScrollTrigger);

  if (!reduce && typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true,
      wheelMultiplier: 0.95
    });
    if (hasGsap) {
      lenis.on('scroll', hasST ? window.ScrollTrigger.update : function () {});
      window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      var raf = function (time) { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  // anchor links → lenis
  /* T15.2 - hero CTA fallback */
  doc.querySelectorAll('.hero__cta a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!e.defaultPrevented) return;
      var href = a.getAttribute('href');
      if (href) window.location.href = href;
    });
  });

  doc.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      var target = doc.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -60, duration: 1.4 });
      else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ── 3. Header state ───────────────────────────────────── */
  var header = doc.getElementById('header');
  var lastState = false;
  function syncHeader() {
    var on = window.scrollY > 40;
    if (on !== lastState) {
      header.classList.toggle('is-scrolled', on);
      lastState = on;
    }
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  /* ── 4. Reveal on scroll ───────────────────────────────── */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('[data-reveal]'));

  // stagger the element cards
  var cards = doc.querySelectorAll('.card[data-reveal]');
  cards.forEach(function (c, i) { c.style.setProperty('--d', (i * 90) + 'ms'); });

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
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ── 5. Parallax ───────────────────────────────────────── */
  if (hasST && !reduce) {
    // hero media: 0.9× scroll speed (spec §6)
    var heroMedia = doc.getElementById('heroMedia');
    if (heroMedia) {
      window.gsap.to(heroMedia, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }
    // story imagery: subtle parallax
    doc.querySelectorAll('[data-parallax] img').forEach(function (img) {
      window.gsap.fromTo(img, { yPercent: -3 }, {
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

  /* ── 6. Hero video source by viewport ──────────────────── */
  var heroVideo = doc.getElementById('heroVideo');
  var mqNarrow = window.matchMedia('(max-width: 820px)');
  var curMode = null;

  function setHeroSource() {
    if (!heroVideo) return;
    var narrow = mqNarrow.matches;
    if (narrow === curMode) return;
    curMode = narrow;
    var src = narrow ? 'media/t15-hero/t15-hero-video-9x16.mp4' : 'media/t15-hero/t15-hero-video-16x9.mp4';
    var poster = narrow ? 'media/t15-hero/t15-hero-poster-9x16.png' : 'media/t15-hero/t15-hero-poster-16x9.png';
    heroVideo.setAttribute('poster', poster);
    var source = heroVideo.querySelector('source');
    if (source) {
      source.setAttribute('src', src);
      heroVideo.load();
      var p = heroVideo.play();
      if (p && p.catch) p.catch(function () { /* autoplay blocked — poster remains */ });
    }
  }
  setHeroSource();
  if (mqNarrow.addEventListener) mqNarrow.addEventListener('change', setHeroSource);
  else if (mqNarrow.addListener) mqNarrow.addListener(setHeroSource);

  /* ── 6b. Film band: play only while it is on screen ────── */
  /* The clip is 3.8 MB; letting it run from page load costs the
     visitor bandwidth they never asked for. */
  var filmVideo = doc.getElementById('filmVideo');
  if (filmVideo && !SNAP) {
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            var fp = filmVideo.play();
            if (fp && fp.catch) fp.catch(function () { /* autoplay blocked — poster stays */ });
          } else {
            filmVideo.pause();
          }
        });
      }, { threshold: 0.25 }).observe(filmVideo);
    } else {
      var fp = filmVideo.play();
      if (fp && fp.catch) fp.catch(function () {});
    }
  }

  /* ── 7. Mobile nav ─────────────────────────────────────── */
  var menuToggle = doc.getElementById('menuToggle');
  var mobileNav = doc.getElementById('mobileNav');

  function openMenu() {
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', I18N ? I18N.t('menu.close') : 'Close menu');
    body.classList.add('menu-open', 'is-locked');
    if (lenis) lenis.stop();
  }
  function closeMenu() {
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', I18N ? I18N.t('menu.open') : 'Open menu');
    body.classList.remove('menu-open', 'is-locked');
    if (lenis) lenis.start();
  }
  if (menuToggle) {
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
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    cartToggle.setAttribute('aria-expanded', 'true');
    scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add('is-on'); });
    body.classList.add('is-locked');
    if (lenis) lenis.stop();
    cartClose.focus();
  }
  function closeCart() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    cartToggle.setAttribute('aria-expanded', 'false');
    scrim.classList.remove('is-on');
    body.classList.remove('is-locked');
    if (lenis) lenis.start();
    setTimeout(function () { scrim.hidden = true; }, 600);
  }
  cartToggle.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  doc.querySelectorAll('[data-close-cart]').forEach(function (el) {
    el.addEventListener('click', closeCart);
  });

  /* ── 8b. Quick view modal ──────────────────────────────── */
  var modal = doc.getElementById('quickView');
  var qvImg = doc.getElementById('qvImg');
  var qvLabel = doc.getElementById('qvLabel');
  var qvTitle = doc.getElementById('qvTitle');
  var qvStone = doc.getElementById('qvStone');
  var qvReading = doc.getElementById('qvReading');
  var qvFor = doc.getElementById('qvFor');
  var qvClose = doc.getElementById('qvClose');
  var qvCta = doc.getElementById('qvCta');
  var quickKey = null;

  function openQuickView(key) {
    var d = elementView(key);
    if (!d) return;
    var m = (DATA && DATA.MATERIALS && DATA.MATERIALS[d.lead]) || {};
    quickKey = key;
    qvImg.src = d.img;
    qvImg.alt = d.stone;
    var kicker = I18N ? I18N.t('home.quick.element') : 'Element';
    /* T14: the hanzi is a Chinese-mode lens only — English mode reads
       just "Element", the title below already carries the name. */
    if (I18N && I18N.lang === 'zh') kicker += ' ' + d.cn;
    qvLabel.textContent = kicker;
    qvTitle.textContent = elementLabel(key, d.name);
    qvStone.textContent = d.stone;
    qvReading.textContent = I18N ? I18N.field(m, 'reading') : d.reading;
    qvFor.textContent = I18N ? I18N.field(m, 'forWhom') : d.forWhom;
    qvCta.setAttribute('href', 'collections.html?element=' + key);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    body.classList.add('is-locked');
    if (lenis) lenis.stop();
    qvClose.focus();
  }
  function closeQuickView() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    body.classList.remove('is-locked');
    if (lenis) lenis.start();
  }

  doc.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('click', function () {
      openQuickView(card.getAttribute('data-element'));
    });
  });
  syncCards();

  /* language switch repaints the cards and, if open, the panel */
  doc.addEventListener('ridmora:lang', function () {
    syncCards();
    if (quickKey && modal.classList.contains('is-open')) openQuickView(quickKey);
  });

  qvClose.addEventListener('click', closeQuickView);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeQuickView();
  });

  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (modal.classList.contains('is-open')) closeQuickView();
    else if (drawer.classList.contains('is-open')) closeCart();
    else if (mobileNav.classList.contains('is-open')) closeMenu();
  });

  /* ── 9. Product rows: NEW PIECES + SELECTION (T16) ──────
     The home page used to open with three full screens of brand
     story; the products only appeared at the very bottom. Two rows
     now sit right under the hero and are painted from data.js, so
     a price or a blurb changes in one place.

     They are <a>, not <button>: a home card is a door to the piece,
     the quick-view panel belongs to the five element cards below. */
  var npGrid = doc.getElementById('npGrid');
  var selGrid = doc.getElementById('selGrid');

  function moneyHTML(n) { return '$' + n; }

  function productCard(p, kind, i) {
    var e = DATA.ELEMENTS[p.element] || { name: p.element, cn: '' };
    var a = doc.createElement('a');
    a.className = kind + 'card piece--' + p.element;
    a.href = 'product.html?element=' + p.element + '&p=' + p.id;
    a.style.animationDelay = (i * 70) + 'ms';
    a.innerHTML =
      '<span class="' + kind + 'card__frame">' +
        '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy"' +
          (p.pos ? ' style="object-position:' + p.pos + '"' : '') + '>' +
      '</span>' +
      '<span class="' + kind + 'card__body">' +
        '<span class="' + kind + 'card__el">' + elementLabel(p.element, e.name) + '</span>' +
        '<span class="' + kind + 'card__row">' +
          '<span class="' + kind + 'card__name">' + p.name + '</span>' +
          '<span class="' + kind + 'card__price">' + moneyHTML(p.price) + '</span>' +
        '</span>' +
        '<span class="' + kind + 'card__blurb">' + field(p, 'blurb') + '</span>' +
      '</span>';
    return a;
  }

  /* price/blurb do not follow the language switch on their own — the
     rows are repainted from the same data each time it changes */
  function field(o, n) {
    return I18N ? I18N.field(o, n) : (o[n] || '');
  }

  function paintRows() {
    if (!DATA) return;
    if (npGrid && DATA.newPieces) {
      npGrid.innerHTML = '';
      DATA.newPieces().forEach(function (p, i) {
        npGrid.appendChild(productCard(p, 'np', i));
      });
    }
    if (selGrid && DATA.selectionPieces) {
      selGrid.innerHTML = '';
      DATA.selectionPieces().forEach(function (p, i) {
        selGrid.appendChild(productCard(p, 'sel', i));
      });
    }
  }
  paintRows();
  doc.addEventListener('ridmora:lang', paintRows);

  /* ── 10. Notice bar ────────────────────────────────────── */
  var notice = doc.getElementById('notice');
  var noticeClose = doc.getElementById('noticeClose');
  setTimeout(function () { notice.classList.add('is-on'); }, 2200);
  noticeClose.addEventListener('click', function () {
    notice.classList.remove('is-on');
    notice.classList.add('is-off');
  });

  /* ── 11. Ambient sound (synthesised — audio files come later) ── */
  var soundBtn = doc.getElementById('soundToggle');
  var audioCtx = null;
  var ambient = null;

  function buildAmbient(ctx) {
    var master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // singing-bowl style drone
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

    // slow breath — LFO on master
    var lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.055;
    var lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.35;
    lfo.connect(lfoGain); lfoGain.connect(master.gain);
    lfo.start();

    // air / wind noise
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

  /* ── 12. Newsletter form ───────────────────────────────── */
  var form = doc.getElementById('letterForm');
  var msg = doc.getElementById('letterMsg');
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


  /* Copy length changes on a language switch; pinned/reveal geometry
     has to be measured again once the new text is in place. */
  doc.addEventListener('ridmora:lang', function () {
    if (!window.ScrollTrigger) return;
    setTimeout(function () { window.ScrollTrigger.refresh(); }, 90);
  });

  /* ── 13. Keep ScrollTrigger honest on resize ───────────── */
  if (hasST) {
    window.addEventListener('load', function () { window.ScrollTrigger.refresh(); });
    window.addEventListener('resize', function () {
      clearTimeout(window.__stTimer);
      window.__stTimer = setTimeout(function () { window.ScrollTrigger.refresh(); }, 260);
    });
  }
})();
