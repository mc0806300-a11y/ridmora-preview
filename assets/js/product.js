/* ============================================================
   RIDMORA — Product page (T07)
   The piece of work here is the material notation: every material
   on the object can be opened, and each opening reads straight
   from 01_content/t02-five-elements.md.
   Hotspot coordinates are placeholders against the stone imagery
   and will need re-pinning once real product photography lands.
   ============================================================ */
(function () {
  'use strict';

  var doc = document;
  var DATA = window.RIDMORA_DATA;
  var SITE = window.RIDMORA || {};
  if (!DATA) return;

  var frame = doc.getElementById('pdpFrame');
  if (!frame) return;

  /* ── 1. Resolve which piece ────────────────────────────── */
  var params = new URLSearchParams(location.search);
  var wantId = params.get('p');
  var wantEl = (params.get('element') || '').toLowerCase();

  var product = wantId ? DATA.productById(wantId) : null;
  if (!product && wantEl) {
    var pool = DATA.productsByElement(wantEl);
    product = pool.length ? pool[0] : null;
  }
  if (!product) {
    // default to the featured piece so the page is never blank
    product = DATA.productById('water-pendant') || DATA.PRODUCTS[0];
  }

  var el = DATA.ELEMENTS[product.element] || { name: 'Element', cn: '' };
  var money = function (n) { return '$' + n; };

  var I18N = window.RIDMORA_I18N;
  var t = function (k) { return I18N ? I18N.t(k) : k; };
  var field = function (o, n) { return I18N ? I18N.field(o, n) : (o[n] || ''); };
  /* Chinese material labels are a reading aid on the zh page only;
     the English page keeps the material name bare (Codex 2026-12-02). */
  var withCn = function () { return !I18N || I18N.lang === 'zh'; };

  var elLabel = function () {
    var s2 = t('el.' + product.element);
    return s2 === 'el.' + product.element ? el.name : s2;
  };
  var roleLabel = function (m) {
    if (m.roleKey) return t(m.roleKey);
    if (m.role) return m.role;
    var e = DATA.ELEMENTS[m.element];
    return e ? t('el.' + m.element) : t('el.material');
  };

  /* ── 2. Header block (repainted on language switch) ────── */
  var img = doc.getElementById('pdpImg');
  var elNode = doc.getElementById('pdpEl');
  var noteNode = doc.getElementById('pdpNote');

  function paintHeader() {
    doc.title = product.name + ' — RIDMORA';

    img.src = product.img;
    if (product.pos) img.style.objectPosition = product.pos;
    img.alt = product.name + ', ' + product.materials.map(function (k) {
      return DATA.MATERIALS[k] ? DATA.MATERIALS[k].name : k;
    }).join(', ');

    var crumbEl = doc.getElementById('crumbEl');
    crumbEl.textContent = elLabel();
    crumbEl.href = 'collections.html?element=' + product.element;
    doc.getElementById('crumbName').textContent = product.name;

    elNode.className = 'pdp__el' + (product.element === 'water' ? ' pdp__el--water'
      : product.element === 'fire' ? ' pdp__el--fire' : '');
    elNode.innerHTML = '<span class="dot" aria-hidden="true"></span>' + elLabel()
      + (withCn() && el.cn ? ' \u00b7 ' + el.cn : '');

    doc.getElementById('pdpTitle').textContent = product.name;
    doc.getElementById('pdpPrice').textContent = money(product.price);
    doc.getElementById('pdpBlurb').textContent = field(product, 'blurb');

    /* Fire is the one piece that needs a standing qualifier: the
       content brief keeps cinnabar as a sealed, sacred pigment and
       never as something worn against the skin. */
    if (product.element === 'fire') {
      noteNode.hidden = false;
      noteNode.textContent = t('product.fireNote');
    }
  }

  /* ── 3. Materials list (repainted on language switch) ──── */
  var mats = doc.getElementById('pdpMats');
  var ROLES = ['Main stone', 'Accent', 'Spacer', 'Setting'];

  function renderMats() {
    /* keep the heading, drop the rows */
    var rows = mats.querySelectorAll('.mat');
    for (var i = 0; i < rows.length; i++) rows[i].parentNode.removeChild(rows[i]);

    product.materials.forEach(function (key, i) {
      var m = DATA.MATERIALS[key];
      if (!m) return;

      var row = doc.createElement('button');
      row.type = 'button';
      row.className = 'mat';
      row.setAttribute('data-mat', key);

      var dot = doc.createElement('span');
      dot.className = 'mat__dot';
      dot.setAttribute('aria-hidden', 'true');

      var name = doc.createElement('span');
      name.className = 'mat__name';
      name.textContent = m.name + (withCn() && m.cn ? ' · ' + m.cn : '');

      var role = doc.createElement('span');
      if (m.pending) {
        role.className = 'mat__pending';
        role.textContent = t('product.pending');
      } else {
        role.className = 'mat__role';
        role.textContent = roleLabel(m) || ROLES[i] || t('el.material');
      }

      row.appendChild(dot);
      row.appendChild(name);
      row.appendChild(role);
      mats.appendChild(row);

      if (!m.pending) {
        row.addEventListener('click', function () { openMaterial(key, row); });
      } else {
        row.setAttribute('aria-disabled', 'true');
        row.style.cursor = 'default';
      }
    });
  }

  paintHeader();
  renderMats();

  /* ── 4. Hotspots ───────────────────────────────────────── */
  var tips = [];
  var activeKey = null;

  function toRoman(n) { return DATA.ELEMENTS[n] ? DATA.ELEMENTS[n].index : ''; }

  var hotspotNodes = product.hotspots.map(function (h) {
    var m = DATA.MATERIALS[h.material];
    if (!m) return null;

    var btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'hotspot';
    btn.style.left = h.x + '%';
    btn.style.top = h.y + '%';
    btn.setAttribute('data-mat', h.material);
    btn.setAttribute('aria-label', t('product.readAbout') + ' ' + m.name);
    btn.setAttribute('aria-expanded', 'false');
    frame.appendChild(btn);

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (activeKey === h.material) { closeTip(); return; }
      openMaterial(h.material, btn);
    });

    return btn;
  });

  /* one bubble, reused */
  var tip = doc.createElement('div');
  tip.className = 'tip';
  tip.setAttribute('role', 'dialog');
  tip.setAttribute('aria-hidden', 'true');
  tip.innerHTML =
    '<button class="tip__close" type="button" aria-label="' + t('product.tipClose') + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" ' +
      'stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
    '</button>' +
    '<div class="tip__head"><span class="tip__name"></span><span class="tip__cn"></span></div>' +
    '<p class="tip__el"><span class="dot" aria-hidden="true"></span><span class="tip__elname"></span></p>' +
    '<p class="tip__reading"></p>' +
    '<p class="tip__for"></p>' +
    '<div class="tip__kw"></div>';
  frame.appendChild(tip);

  /* sheet backdrop (narrow screens only, styled via CSS media query) */
  var sheetScrim = doc.createElement('div');
  sheetScrim.className = 'tip__scrim';
  doc.body.appendChild(sheetScrim);
  sheetScrim.addEventListener('click', closeTip);

  function isNarrow() { return window.matchMedia('(max-width: 820px)').matches; }

  function openMaterial(key, sourceNode) {
    var m = DATA.MATERIALS[key];
    if (!m || m.pending) return;

    var h = null;
    for (var i = 0; i < product.hotspots.length; i++) {
      if (product.hotspots[i].material === key) { h = product.hotspots[i]; break; }
    }

    /* A material can appear on a piece without carrying a pin on the
       photograph — sterling silver is one: a neutral carrier, not a
       stone. The material list is the primary index, so the bubble must
       still open; it simply centres on the frame when no pin exists. */
    var anchor = h || { x: 50, y: 26 };

    activeKey = key;

    tip.querySelector('.tip__name').textContent = m.name;
    tip.querySelector('.tip__cn').textContent = withCn() ? (m.cn || '') : '';
    tip.querySelector('.tip__elname').textContent = m.element
      ? (t('el.' + m.element) + (withCn() ? ' \u00b7 ' + DATA.ELEMENTS[m.element].cn : ''))
      : roleLabel(m);
    tip.querySelector('.tip__reading').textContent = field(m, 'reading');
    tip.querySelector('.tip__for').textContent = field(m, 'forWhom');

    var kw = tip.querySelector('.tip__kw');
    kw.innerHTML = '';
    (m.keywords || []).forEach(function (k) {
      var s = doc.createElement('span');
      s.textContent = k;
      kw.appendChild(s);
    });

    if (isNarrow()) {
      // the narrow layout is a fixed bottom sheet — any inline anchor
      // would fight the media query that places it
      tip.style.left = '';
      tip.style.top = '';
      tip.removeAttribute('data-side');
      sheetScrim.classList.add('is-on');
    } else {
      // pick the side with room for the bubble; below wins ties because
      // the space under the frame is page content, not the fixed header
      var H = frame.offsetHeight || 600;
      var topPx = (anchor.y / 100) * H;
      var spaceAbove = topPx - 24;
      var spaceBelow = H - topPx - 24;
      var side = (spaceBelow >= 300 || spaceAbove < 300) ? 'below' : 'above';
      tip.setAttribute('data-side', side);
      tip.style.left = 'clamp(158px, ' + anchor.x + '%, calc(100% - 158px))';
      tip.style.top = anchor.y + '%';
    }

    tip.classList.add('is-open');
    tip.setAttribute('aria-hidden', 'false');

    hotspotNodes.forEach(function (n) {
      if (!n) return;
      var on = n.getAttribute('data-mat') === key;
      n.classList.toggle('is-on', on);
      n.classList.toggle('is-dim', !on);
      n.setAttribute('aria-expanded', on ? 'true' : 'false');
    });

    doc.querySelectorAll('.mat').forEach(function (r) {
      r.classList.toggle('is-on', r.getAttribute('data-mat') === key);
    });
  }

  function closeTip() {
    activeKey = null;
    tip.classList.remove('is-open');
    tip.setAttribute('aria-hidden', 'true');
    sheetScrim.classList.remove('is-on');
    hotspotNodes.forEach(function (n) {
      if (!n) return;
      n.classList.remove('is-on', 'is-dim');
      n.setAttribute('aria-expanded', 'false');
    });
    doc.querySelectorAll('.mat').forEach(function (r) { r.classList.remove('is-on'); });
  }

  tip.querySelector('.tip__close').addEventListener('click', closeTip);
  frame.addEventListener('click', function (e) {
    if (!tip.contains(e.target) && !e.target.classList.contains('hotspot')) closeTip();
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeTip();
  });

  /* Language switch: repaint the copy, and the open bubble if any. */
  doc.addEventListener('ridmora:lang', function () {
    paintHeader();
    renderMats();
    renderRelated();
    if (activeKey) openMaterial(activeKey);
  });

  /* ── 5. Quantity + add to cart (stub) ──────────────────── */
  var qty = 1;
  var qtyOut = doc.getElementById('qtyOut');
  var addBtn = doc.getElementById('addToCart');
  var addLabel = doc.getElementById('addLabel');
  var countEl = doc.getElementById('cartCount');
  var drawerBody = doc.getElementById('drawerBody');

  doc.getElementById('qtyMinus').addEventListener('click', function () {
    qty = Math.max(1, qty - 1);
    qtyOut.textContent = qty;
  });
  doc.getElementById('qtyPlus').addEventListener('click', function () {
    qty = Math.min(9, qty + 1);
    qtyOut.textContent = qty;
  });

  addBtn.addEventListener('click', function () {
    if (countEl) { countEl.hidden = false; countEl.textContent = String(qty); }

    if (drawerBody) {
      drawerBody.innerHTML = '';
      drawerBody.className = 'drawer__body drawer__body--filled';

      var row = doc.createElement('div');
      row.className = 'line-item';

      var thumb = doc.createElement('div');
      thumb.className = 'line-item__thumb';
      var timg = doc.createElement('img');
      timg.src = product.img;
      timg.alt = '';
      thumb.appendChild(timg);

      var meta = doc.createElement('div');
      meta.className = 'line-item__meta';

      var nm = doc.createElement('p');
      nm.className = 'line-item__name';
      nm.textContent = product.name;

      var sub = doc.createElement('p');
      sub.className = 'line-item__sub';
      sub.textContent = elLabel() + ' · Qty ' + qty;

      var pr = doc.createElement('p');
      pr.className = 'line-item__price';
      pr.textContent = money(product.price * qty);

      meta.appendChild(nm);
      meta.appendChild(sub);
      meta.appendChild(pr);

      row.appendChild(thumb);
      row.appendChild(meta);
      drawerBody.appendChild(row);
    }

    addLabel.textContent = t('product.added');
    setTimeout(function () { addLabel.textContent = t('product.add'); }, 1800);

    if (SITE.openCart) setTimeout(SITE.openCart, 260);
  });

  /* ── 6. Accordion ──────────────────────────────────────── */
  doc.querySelectorAll('.acc__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var acc = btn.parentElement;
      var open = acc.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* ── 7. Related pieces ─────────────────────────────────── */
  var relGrid = doc.getElementById('relatedGrid');
  var relPicks = null;
  function renderRelated() {
    if (!relGrid || !relPicks) return;
    relGrid.innerHTML = '';
    relPicks.forEach(function (p) {
      var e = DATA.ELEMENTS[p.element];
      var a = doc.createElement('a');
      a.className = 'piece piece--' + p.element;
      a.href = 'product.html?element=' + p.element + '&p=' + p.id;
      a.innerHTML =
        '<span class="piece__frame">' +
          '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy"' +
            (p.pos ? ' style="object-position:' + p.pos + '"' : '') + '>' +
          '<span class="piece__tag">' + (withCn() ? '<b>' + e.cn + '</b><span class="dot"></span>' : '') + e.name + '</span>' +
        '</span>' +
        '<span class="piece__body">' +
          '<span class="piece__row">' +
            '<span class="piece__name">' + p.name + '</span>' +
            '<span class="piece__price">' + money(p.price) + '</span>' +
          '</span>' +
          '<span class="piece__blurb">' + field(p, 'blurb') + '</span>' +
        '</span>';
      relGrid.appendChild(a);
    });
  }
  if (relGrid) {
    var rpool = DATA.PRODUCTS.filter(function (p) { return p.id !== product.id; });
    var sameEl = rpool.filter(function (p) { return p.element === product.element; });
    var others = rpool.filter(function (p) { return p.element !== product.element; });
    relPicks = sameEl.concat(others).slice(0, 3);
    renderRelated();
  }
})();
