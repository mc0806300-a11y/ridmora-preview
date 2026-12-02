/* ============================================================
   RIDMORA — Collections page (T07)
   Renders the shelf from RIDMORA_DATA, filters by element.
   Filter state lives in the URL so the story page can deep-link
   straight into an element.
   ============================================================ */
(function () {
  'use strict';

  var doc = document;
  var DATA = window.RIDMORA_DATA;
  var I18N = window.RIDMORA_I18N;
  var grid = doc.getElementById('shelfGrid');
  if (!DATA || !grid) return;

  var empty = doc.getElementById('shelfEmpty');
  var countEl = doc.getElementById('filtersCount');
  var filterBtns = Array.prototype.slice.call(doc.querySelectorAll('.filter'));

  var money = function (n) { return '$' + n; };
  var t = function (k) { return I18N ? I18N.t(k) : k; };
  var field = function (o, n) { return I18N ? I18N.field(o, n) : (o[n] || ''); };

  function materialLine(p) {
    return p.materials.map(function (key) {
      var m = DATA.MATERIALS[key];
      return m ? m.name : key;
    }).join(' · ');
  }

  function buildCard(p) {
    var el = DATA.ELEMENTS[p.element] || { name: p.element, cn: '' };

    var a = doc.createElement('a');
    a.className = 'piece piece--' + p.element;
    a.href = 'product.html?element=' + p.element + '&p=' + p.id;
    a.setAttribute('data-el', p.element);
    a.setAttribute('aria-label', p.name + ' — ' + t('el.' + p.element) + ', ' + money(p.price));

    var frame = doc.createElement('span');
    frame.className = 'piece__frame';

    var img = doc.createElement('img');
    img.src = p.img;
    img.alt = p.name + ', ' + materialLine(p);
    img.loading = 'lazy';
    if (p.pos) img.style.objectPosition = p.pos;
    frame.appendChild(img);

    var tag = doc.createElement('span');
    tag.className = 'piece__tag';
    /* T14: the hanzi on the shelf tag is a Chinese-mode lens */
    var zhOn = I18N && I18N.lang === 'zh';
    tag.innerHTML = (zhOn ? '<b>' + el.cn + '</b><span class="dot"></span>' : '') + t('el.' + p.element);
    frame.appendChild(tag);

    if (p.status === 'featured') {
      var flag = doc.createElement('span');
      flag.className = 'piece__flag';
      flag.textContent = t('common.featured');
      frame.appendChild(flag);
    }

    var body = doc.createElement('span');
    body.className = 'piece__body';

    var row = doc.createElement('span');
    row.className = 'piece__row';

    var name = doc.createElement('span');
    name.className = 'piece__name';
    name.textContent = p.name;

    var price = doc.createElement('span');
    price.className = 'piece__price';
    price.textContent = money(p.price);

    row.appendChild(name);
    row.appendChild(price);

    var blurb = doc.createElement('span');
    blurb.className = 'piece__blurb';
    blurb.textContent = field(p, 'blurb');

    var mat = doc.createElement('span');
    mat.className = 'piece__mat';
    mat.textContent = materialLine(p);

    body.appendChild(row);
    body.appendChild(blurb);
    body.appendChild(mat);

    a.appendChild(frame);
    a.appendChild(body);
    return a;
  }

  /* ── Render, then filter ───────────────────────────────── */
  var cards = [];
  var state = { element: 'all' };

  function renderShelf() {
    grid.innerHTML = '';
    cards = DATA.PRODUCTS.map(function (p) {
      var c = buildCard(p);
      grid.appendChild(c);
      return c;
    });
  }

  function apply(el, silent) {
    state.element = el;
    var shown = 0;

    cards.forEach(function (card) {
      var match = el === 'all' || card.getAttribute('data-el') === el;
      if (match) {
        card.style.display = '';
        // replay the entry animation on re-filter
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = '';
        shown++;
      } else {
        card.style.display = 'none';
      }
    });

    if (empty) empty.hidden = shown > 0;
    if (countEl) {
      countEl.textContent = shown + ' ' + (shown === 1 ? t('count.piece') : t('count.pieces'));
    }

    filterBtns.forEach(function (b) {
      var on = b.getAttribute('data-filter') === el;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    if (!silent) {
      try {
        var url = el === 'all' ? 'collections.html' : 'collections.html?element=' + el;
        history.replaceState(null, '', url);
      } catch (e) { /* file:// — history API unavailable, harmless */ }
    }

    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      apply(b.getAttribute('data-filter'));
    });
  });

  renderShelf();

  /* Language switch rebuilds the shelf, keeping the active filter. */
  doc.addEventListener('ridmora:lang', function () {
    renderShelf();
    apply(state.element, true);
  });

  /* ── Initial state from the URL ────────────────────────── */
  var params = new URLSearchParams(location.search);
  var initial = (params.get('element') || 'all').toLowerCase();
  if (initial !== 'all' && !DATA.ELEMENTS[initial]) initial = 'all';
  apply(initial);
})();
