/* ============================================================
   RIDMORA — Story page (T06)
   Four pinned beats, chapter rail that tracks them.
   Pinning is desktop-only: on a phone a pin costs scroll and
   reads badly, so narrow screens simply stack full-height beats.

   Order matters — the pin triggers are created first and they own
   the chapter state. ScrollTrigger recalculates every start/end as
   soon as a pin rewrites the document height, so a beat-position
   trigger built before the pins lands in the wrong place.
   ============================================================ */
(function () {
  'use strict';

  var doc = document;
  var SITE = window.RIDMORA || {};
  var reduce = SITE.reduce;
  var hasST = SITE.hasST;
  var gsap = window.gsap;

  var beats = Array.prototype.slice.call(doc.querySelectorAll('.beat'));
  var chapters = Array.prototype.slice.call(doc.querySelectorAll('.chapters__item'));
  if (!beats.length) return;

  /* ── 1. Chapter state ──────────────────────────────────── */
  var current = 0;
  chapters.forEach(function (c, n) { c.classList.toggle('is-on', n === 0); });

  function setChapter(i) {
    if (i === current || i < 0 || i >= beats.length) return;
    current = i;
    chapters.forEach(function (c, n) { c.classList.toggle('is-on', n === i); });
  }

  var wide = window.matchMedia('(min-width: 981px)').matches;
  var willPin = hasST && !reduce && !SITE.snap && wide && gsap && gsap.matchMedia;

  /* ── 2. Beat motion (background push-in + text reveal) ─── */
  beats.forEach(function (beat, i) {
    var inner = beat.querySelector('.beat__inner');
    var img = beat.querySelector('[data-beat-bg] img');

    if (img) {
      if (hasST && !reduce) {
        gsap.fromTo(img, { scale: 1.1 }, {
          scale: 1.012,
          ease: 'none',
          scrollTrigger: {
            trigger: beat,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        });
      } else {
        img.style.transform = 'scale(1.02)';
      }
    }

    if (!inner) return;

    if (hasST && !reduce) {
      gsap.fromTo(inner.children, { y: 30, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 1.3,
        stagger: 0.13,
        ease: 'power2.out',
        scrollTrigger: { trigger: beat, start: 'top 68%', once: true }
      });
    } else {
      // HTMLCollection has no forEach — flatten it first
      Array.prototype.slice.call(inner.children).forEach(function (c) {
        c.style.opacity = 1;
        c.style.transform = 'none';
      });
    }
  });

  /* ── 3. Pins, and the chapter they own ─────────────────── */
  if (willPin) {
    var pinTriggers = [];
    var mm = gsap.matchMedia();
    mm.add('(min-width: 981px) and (prefers-reduced-motion: no-preference)', function () {
      beats.forEach(function (beat, i) {
        var inner = beat.querySelector('.beat__inner');

        pinTriggers.push(window.ScrollTrigger.create({
          trigger: beat,
          start: 'top top',
          end: 'bottom top',
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          onEnter: function () { setChapter(i); },
          onEnterBack: function () { setChapter(i); }
        }));

        // the text drifts up a little while the beat is held
        if (inner) {
          gsap.to(inner, {
            yPercent: -7,
            ease: 'none',
            scrollTrigger: {
              trigger: beat,
              start: 'top top',
              end: 'bottom top',
              scrub: true
            }
          });
        }
      });
    });

    /* A single jump (anchor, history restore) can fire several onEnter
       callbacks at once; resolve the position directly instead of
       trusting whichever ran last. */
    window.addEventListener('scroll', function () {
      if (!pinTriggers.length) return;
      var y = window.scrollY;
      var idx = 0;
      for (var i = 0; i < pinTriggers.length; i++) {
        if (y >= pinTriggers[i].start - 1) idx = i;
      }
      setChapter(idx);
    }, { passive: true });

    window.addEventListener('resize', function () {
      clearTimeout(window.__storyT);
      window.__storyT = setTimeout(function () {
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      }, 330);
    });
  } else {
    /* no pin — track which beat owns the middle of the viewport */
    var onScroll = function () {
      var mid = window.innerHeight * 0.5;
      var best = 0;
      var bestDist = Infinity;
      beats.forEach(function (beat, i) {
        var r = beat.getBoundingClientRect();
        var d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      setChapter(best);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── 4. Hide the rail once the closing block arrives ───── */
  var rail = doc.getElementById('chapters');
  var endBlock = doc.querySelector('.story-end');
  if (rail && endBlock && 'IntersectionObserver' in window) {
    var endIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        rail.classList.toggle('is-hidden', en.isIntersecting);
      });
    }, { rootMargin: '0px 0px -16% 0px', threshold: 0.01 });
    endIo.observe(endBlock);
  }

  /* ── 4b. Chinese gloss under each title (T14) ─────────────
     The hanzi line is a lens, not a label: it only earns its place
     when it says something the title does not. In Chinese mode the
     four titles are already 山脚 / 雪线 / 五宝库 / 归来, so printing
     the gloss would repeat the word twice in a row. Marked rather
     than deleted — lengthen a Chinese title and it comes back. */
  function syncGloss() {
    var list = doc.querySelectorAll('.beat');
    for (var i = 0; i < list.length; i++) {
      var cn = list[i].querySelector('.beat__cn');
      var meta = list[i].querySelector('.beat__meta');
      var title = list[i].querySelector('.beat__title span[data-i18n]');
      if (!cn || !meta || !title) continue;
      var dup = cn.textContent.trim() === title.textContent.trim();
      meta.setAttribute('data-dup', dup ? '1' : '0');
    }
  }
  syncGloss();
  doc.addEventListener('ridmora:lang', syncGloss);

  /* ── 5. Keyboard: jump between beats ───────────────────── */  doc.addEventListener('keydown', function (e) {
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    var idx = current;
    if (e.key === 'ArrowDown' && e.shiftKey) { idx = Math.min(beats.length - 1, current + 1); }
    else if (e.key === 'ArrowUp' && e.shiftKey) { idx = Math.max(0, current - 1); }
    else return;
    e.preventDefault();
    if (SITE.lenis) SITE.lenis.scrollTo(beats[idx], { duration: 1.4 });
    else beats[idx].scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
