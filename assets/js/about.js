/* ============================================================
   RIDMORA — About page (T08, i18n in T11)
   The element table and the material ledger are both rendered
   from assets/js/data.js. There is no second copy of the copy:
   when silver's reading arrives, data.js is the only file that
   changes, and every page (about, product, collections) follows.

   Both blocks are repainted on a language switch, so the page
   never mixes two languages after the header toggle is used.
   ============================================================ */
(function () {
  'use strict';

  var DATA = window.RIDMORA_DATA;
  if (!DATA) return;

  var doc = document;
  var I18N = window.RIDMORA_I18N;
  var t = function (k) { return I18N ? I18N.t(k) : k; };
  var field = function (o, n) { return I18N ? I18N.field(o, n) : (o[n] || ''); };
  var ORDER = ['earth', 'water', 'fire', 'wind', 'space'];

  function node(tag, cls) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    return n;
  }

  var allMaterials = Object.keys(DATA.MATERIALS).map(function (k) {
    return DATA.MATERIALS[k];
  });

  function elName(key) {
    var s = t('el.' + key);
    return s === 'el.' + key ? (DATA.ELEMENTS[key] || {}).name : s;
  }

  /* ── 1. Element table ──────────────────────────────────── */
  var table = doc.getElementById('elementTable');

  function renderTable() {
    if (!table) return;
    table.innerHTML = '';

    var head = node('div', 'etable__head');
    head.setAttribute('role', 'row');
    [t('about.table.element'), t('about.table.materials'), t('about.table.colour')]
      .forEach(function (label) {
        var c = node('span');
        c.setAttribute('role', 'columnheader');
        c.textContent = label;
        head.appendChild(c);
      });
    table.appendChild(head);

    ORDER.forEach(function (key) {
      var meta = DATA.ELEMENTS[key];
      if (!meta) return;

      var own = allMaterials.filter(function (m) { return m.element === key; });

      var row = node('div', 'etable__row');
      row.setAttribute('role', 'row');

      var nameCell = node('span', 'etable__el');
      nameCell.setAttribute('role', 'rowheader');
      var num = node('b');
      num.textContent = meta.index;
      nameCell.appendChild(num);
      nameCell.appendChild(doc.createTextNode(' ' + elName(key) + ' '));
      var lens = node('em');
      /* T14: the hanzi belongs to the Chinese page only — the English
         row is number + element + Sanskrit. */
      if (zhOn) {
        lens.textContent = meta.cn;
        nameCell.appendChild(lens);
      }
      if (meta.sa) {
        var sa = node('i', 'etable__sa');
        sa.textContent = meta.sa.dev + ' · ' + meta.sa.iast;
        nameCell.appendChild(sa);
      }
      row.appendChild(nameCell);

      var zhOn = I18N && I18N.lang === 'zh';

      [
        [t('about.table.materials'), own.map(function (m) {
          /* English page: bare material name. Chinese page: name plus
             the Chinese label, same rule as the product page rows. */
          return zhOn && m.cn ? m.name + ' · ' + m.cn : m.name;
        }).join(' · ')],
        [t('about.table.colour'), own.map(function (m) { return field(m, 'colour') || '\u2014'; }).join(' · ')]
      ].forEach(function (pair) {
        var cell = node('span');
        cell.setAttribute('role', 'cell');
        cell.setAttribute('data-label', pair[0]);
        cell.textContent = pair[1] || '\u2014';
        row.appendChild(cell);
      });

      table.appendChild(row);
    });
  }

  /* ── 2. Material ledger ────────────────────────────────── */
  var ledger = doc.getElementById('materialList');

  function renderLedger() {
    if (!ledger) return;
    ledger.innerHTML = '';
    var zhOn = I18N && I18N.lang === 'zh';

    allMaterials.forEach(function (m) {
      var item = node('article', 'mat-item' + (m.pending ? ' is-pending' : ''));

      var title = node('h3', 'mat-item__name');
      title.textContent = m.name;
      /* The Chinese lens label is a reading aid for the Chinese page
         only; the English page keeps the material name bare. */
      if (!I18N || I18N.lang === 'zh') {
        var lens = node('span');
        lens.textContent = m.cn;
        title.appendChild(lens);
      }
      item.appendChild(title);

      var bits = [field(m, 'kind')];
      if (m.element && DATA.ELEMENTS[m.element]) {
        bits.push(elName(m.element) + (zhOn ? ' \u00b7 ' + DATA.ELEMENTS[m.element].cn : ''));
      } else if (m.role) {
        bits.push(m.roleKey ? t(m.roleKey) : m.role);
      }
      var colour = field(m, 'colour');
      if (colour) bits.push(colour);

      var meta = node('p', 'mat-item__meta');
      meta.textContent = bits.filter(Boolean).join(' · ');
      item.appendChild(meta);

      var reading = node('p', 'mat-item__reading');
      reading.textContent = m.pending ? t('about.materialPending') : field(m, 'reading');
      item.appendChild(reading);

      var noteText = field(m, 'note');
      if (noteText) {
        var note = node('p', 'mat-item__note');
        note.textContent = noteText;
        item.appendChild(note);
      }

      if (m.keywords && m.keywords.length) {
        var kw = node('div', 'mat-item__kw');
        m.keywords.forEach(function (k) {
          var s = node('span');
          s.textContent = k;
          kw.appendChild(s);
        });
        item.appendChild(kw);
      }

      ledger.appendChild(item);
    });
  }

  renderTable();
  renderLedger();

  doc.addEventListener('ridmora:lang', function () {
    renderTable();
    renderLedger();
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  });

  /* ── 3. Footer year ────────────────────────────────────── */
  var year = doc.getElementById('footerYear');
  if (year) year.textContent = new Date().getFullYear();
})();
