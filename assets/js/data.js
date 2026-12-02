/* ============================================================
   RIDMORA — catalogue data (T07)
   Copy is taken verbatim from 01_content/t02-five-elements.md.
   Nothing here adds an origin, a claim, or a therapeutic use.
   Swap this file for a Shopify Storefront query later; the shape
   (element -> materials -> products) is meant to survive it.
   ============================================================ */
(function (global) {
  'use strict';

  /* ── Materials ─────────────────────────────────────────── */
  var MATERIALS = {
    'smoky-quartz': {
      name: 'Smoky Quartz', cn: '烟晶', element: 'earth',
      kind: 'Mineral',
      colour: 'Smoky brown-grey',
      reading: 'Like stone warmed by the foot of the mountain, smoky quartz holds the quiet weight of earth. It asks for slowness, for standing still, for carrying only what the path truly needs.',
      forWhom: 'For those who want to slow down and stand on solid ground again.',
      colourZh: '烟棕灰色',
      readingZh: '像山脚下被晒暖的石头，烟晶握着大地安静的重量。它要的是慢下来，是站稳，是只带路上真正需要的东西。',
      forWhomZh: '给想慢下来、重新站稳的人。',
      keywords: ['grounding', 'stillness', 'weight', 'patience', 'carrying']
    },
    'black-obsidian': {
      name: 'Black Obsidian', cn: '黑曜石', element: 'earth',
      kind: 'Mineral',
      colour: 'Black, glassy',
      reading: 'Born of cooled fire, black obsidian is earth at its most honest — dark, smooth, unadorned. It marks a boundary: what is carried forward, and what is left behind on the mountain.',
      forWhom: 'For those deciding what to keep, and what to leave behind.',
      colourZh: '黑色，玻璃光泽',
      readingZh: '生于冷却的火，黑曜石是大地最诚实的样子——深黑、光滑、不加修饰。它划出一条界线：什么带上山，什么留在山里。',
      forWhomZh: '给正在决定留下什么、放下什么的人。',
      keywords: ['boundary', 'honesty', 'letting go', 'clarity', 'protection']
    },
    'labradorite': {
      name: 'Labradorite', cn: '拉长石', element: 'water',
      kind: 'Mineral',
      colour: 'Grey-blue, blue-green flash',
      reading: 'Grey as glacial water until the light moves, labradorite keeps its colour hidden until it is turned toward the sun. It belongs to those learning to look again, and to trust what first seemed plain.',
      forWhom: 'For those learning to look twice — at water, at light, at themselves.',
      colourZh: '灰蓝，带蓝绿闪光',
      readingZh: '灰得像冰川水，直到光一动；拉长石把颜色藏着，直到转向太阳才显现。它属于学着再看一眼的人，学着相信第一眼看来平凡的东西。',
      forWhomZh: '给学着看两遍的人——看水，看光，看自己。',
      keywords: ['reflection', 'hidden light', 'patience', 'looking again', 'depth']
    },
    'cinnabar': {
      name: 'Cinnabar', cn: '朱砂', element: 'fire',
      kind: 'Pigment',
      colour: 'Vermilion red',
      note: 'Held as colour and as sacred pigment. Kept sealed, never offered as a material for the skin.',
      reading: "Vermilion as a prayer flag at dawn, cinnabar carries the mountain's fire in a single grain of red. It is warmth kept small and deliberate — a flame for the coldest stretch of the path.",
      forWhom: 'For cold mornings, long climbs, and the part of the walk that needs warmth.',
      colourZh: '朱红色',
      noteZh: '作为颜色与神圣颜料保存。密封存放，绝不作为接触皮肤的材料。',
      readingZh: '朱红如黎明时的经幡，朱砂把山里的火收进一粒红里。它是被收得很小、很克制的暖——一段最冷的路上的火焰。',
      forWhomZh: '给清晨、长坡，以及路上需要暖的那一段。',
      keywords: ['warmth', 'dawn', 'prayer', 'ember', 'devotion']
    },
    'thokcha': {
      name: 'Thokcha', cn: '天铁', element: 'wind',
      kind: 'Meteoric iron',
      colour: 'Weathered grey-black',
      note: 'Not a stone. Meteoric iron, kept as a sacred object and listed here as a material of the sky.',
      reading: 'Fallen from the sky long before any road reached the mountain, thokcha is iron the heavens let go of. It speaks of movement without hurry, and of protection carried lightly, not worn as armour.',
      forWhom: 'For travellers — those always moving, and those learning to move lightly.',
      colourZh: '风化的灰黑色',
      noteZh: '不是石头。是陨铁，作为神圣之物保存，在此列为天空的材质。',
      readingZh: '在路通到山里之前很久就从天上掉下来，天铁是天放开的铁。它说的是不急的移动，和轻轻携带的护佑，而不是穿在身上的铠甲。',
      forWhomZh: '给旅人——一直在走的人，和学着轻轻走的人。',
      keywords: ['sky', 'movement', 'lightness', 'protection', 'journey']
    },
    'dzi': {
      name: 'Dzi', cn: '天珠', element: 'space',
      kind: 'Traditional bead',
      colour: 'Patterned brown-black',
      note: 'A traditional patterned bead, usually agate — not a single mineral species.',
      reading: 'Patterned like a sky that remembers every star, dzi is carried as a blessing rather than an ornament. It stands for the fifth treasure: space itself, open, unclaimed, and large enough to hold the rest.',
      forWhom: 'For those who need room — space to breathe, to be still, to begin again.',
      colourZh: '带纹样的棕黑色',
      noteZh: '传统带纹样的珠子，通常为玛瑙——不是单一矿物。',
      readingZh: '纹样像一片记得每一颗星的天空，天珠是作为祝福携带的，而不是饰物。它代表第五个宝库：空间本身，敞开、无主、大到装得下其余一切。',
      forWhomZh: '给需要空间的人——呼吸的空间、安静的空间、重新开始的空间。',
      keywords: ['blessing', 'openness', 'sky', 'watchfulness', 'space']
    },
    'clear-quartz': {
      name: 'Clear Quartz', cn: '白水晶', element: 'space',
      kind: 'Mineral',
      colour: 'Clear, colourless',
      reading: 'Clear as high air, quartz holds nothing and hides nothing. It is the empty room at the end of the pilgrimage — light passing through, leaving the traveller quieter than before.',
      forWhom: 'For the end of the walk, when nothing more needs to be carried.',
      colourZh: '透明，无色',
      readingZh: '清澈如高处的空气，白水晶什么都不握着，也什么都不藏着。它是朝圣尽头那间空屋子——光穿过去，留下比来时更安静的旅人。',
      forWhomZh: '给路的尽头，什么都不必再带的时候。',
      keywords: ['emptiness', 'clarity', 'light', 'stillness', 'return']
    },

    /* A neutral carrier: paired with every element, belonging to none.
       Reading supplied by Muse 2026-12-01 (codex T06/T07 review, item 1). */
    'silver': {
      name: 'Sterling Silver', cn: '银', element: null,
      kind: 'Metal',
      colour: 'White metal',
      role: 'Neutral carrier',
      roleKey: 'el.neutral',
      reading: 'Polished to a quiet mirror, sterling silver carries light without claiming it. Cool as moonlight on snow, it is a neutral carrier — it lets the stone it holds speak first, and keeps the mountain\u2019s stillness close.',
      forWhom: 'For those who want their silver to carry the stone, not compete with it.',
      colourZh: '白色金属',
      readingZh: '磨成一面安静的镜子，纯银载着光，却不据为己有。像雪上的月光一样凉，它是中性载体——让它托着的石头先说话，把山的安静留在身边。',
      forWhomZh: '给希望银托着石头、而不是跟石头争的人。',
      keywords: ['reflection', 'clarity', 'coolness', 'moonlight']
    }
  };

  /* ── Elements ──────────────────────────────────────────── */
  /* `lead` is the material whose reading carries the element in the
     home quick-view; the element label and its stone line stay here
     so there is exactly one copy of them. `stone` is the credit line
     printed on the card, not a join over products (silver is a
     carrier, not a treasure, and must not appear in it). */
  var ELEMENTS = {
    earth: {
      name: 'Earth', cn: '地', index: 'I', lead: 'smoky-quartz',
      stone: 'Smoky Quartz · Black Obsidian',
      sa: { dev: 'पृथ्वी', iast: 'pṛthvī' },
      img: 'media/t03-stone-earth.png'
    },
    water: {
      name: 'Water', cn: '水', index: 'II', lead: 'labradorite',
      stone: 'Labradorite',
      sa: { dev: 'जल', iast: 'jala' },
      img: 'media/t03-stone-water.png'
    },
    fire: {
      name: 'Fire', cn: '火', index: 'III', lead: 'cinnabar',
      stone: 'Cinnabar',
      sa: { dev: 'अग्नि', iast: 'agni' },
      img: 'media/t03-stone-fire.png'
    },
    wind: {
      name: 'Wind', cn: '风', index: 'IV', lead: 'thokcha',
      stone: 'Thokcha',
      sa: { dev: 'वायु', iast: 'vāyu' },
      img: 'media/t03-stone-wind.png'
    },
    space: {
      name: 'Space', cn: '空', index: 'V', lead: 'dzi',
      stone: 'Dzi · Clear Quartz',
      sa: { dev: 'आकाश', iast: 'ākāśa' },
      img: 'media/t03-stone-space.png'
    }
  };

  /* ── Products ──────────────────────────────────────────── */
  /* `hotspots` are percentages against the product image box. They
     are placeholders until real product photography arrives — every
     one will need re-pinning against the final shot. */
  var PRODUCTS = [
    {
      id: 'earth-bracelet',
      name: 'Earth Bracelet',
      element: 'earth',
      type: 'Bracelet',
      price: 148,
      img: 'media/t16-products/t16-product-stand-bracelet.png',
      pos: '40% 50%',
      blurb: 'Smoky quartz beads, one obsidian marker at the clasp.',
      blurbZh: '烟晶珠串，扣处一颗黑曜石作标记。',
      materials: ['smoky-quartz', 'black-obsidian', 'silver'],
      hotspots: [
        { material: 'smoky-quartz', x: 41, y: 70 },
        { material: 'black-obsidian', x: 65, y: 62 }
      ],
      status: 'available'
    },
    {
      id: 'earth-pendant',
      name: 'Stone Pendant',
      element: 'earth',
      type: 'Pendant',
      price: 186,
      img: 'media/t03-stone-earth.png',
      blurb: 'A single polished obsidian drop, unset at the back.',
      blurbZh: '一滴抛光的黑曜石，背面不镶嵌。',
      materials: ['black-obsidian', 'silver'],
      hotspots: [
        { material: 'black-obsidian', x: 50, y: 44 }
      ],
      status: 'available'
    },
    {
      id: 'water-pendant',
      name: 'Snowline Pendant',
      element: 'water',
      type: 'Pendant',
      price: 210,
      img: 'media/t16-products/t16-product-plinth-pendant.png',
      pos: '64% 50%',
      blurb: 'Labradorite cabochon, thokcha at the bail, obsidian as the spacer.',
      blurbZh: '拉长石弧面，天铁在吊环处，黑曜石作隔珠。',
      materials: ['labradorite', 'thokcha', 'black-obsidian', 'silver'],
      hotspots: [
        { material: 'labradorite', x: 67, y: 73 },
        { material: 'thokcha', x: 68, y: 58 },
        { material: 'black-obsidian', x: 63, y: 66 }
      ],
      status: 'featured'
    },
    {
      id: 'fire-object',
      name: 'The Dawn Object',
      element: 'fire',
      type: 'Object',
      price: 96,
      img: 'media/t03-stone-fire.png',
      pos: '86% 52%',
      blurb: 'Cinnabar kept sealed — as colour and as sacred pigment.',
      blurbZh: '朱砂密封保存——作为颜色，也作为神圣颜料。',
      materials: ['cinnabar'],
      hotspots: [
        { material: 'cinnabar', x: 69, y: 76 }
      ],
      status: 'sealed'
    },
    {
      id: 'wind-charm',
      name: 'Thokcha Charm',
      element: 'wind',
      type: 'Charm',
      price: 132,
      img: 'media/t03-stone-wind.png',
      blurb: 'Weathered iron, hung from a plain cord. Nothing else.',
      blurbZh: '风化的铁，挂在一条素绳上。仅此而已。',
      materials: ['thokcha', 'silver'],
      hotspots: [
        { material: 'thokcha', x: 50, y: 45 }
      ],
      status: 'available'
    },
    {
      id: 'space-necklace',
      name: 'Treasury Necklace',
      element: 'space',
      type: 'Necklace',
      price: 268,
      img: 'media/t16-products/t16-product-platform-necklace.png',
      pos: '37% 50%',
      blurb: 'A single patterned dzi, spaced with clear quartz.',
      blurbZh: '一颗带纹样的天珠，以白水晶相隔。',
      materials: ['dzi', 'clear-quartz', 'silver'],
      hotspots: [
        { material: 'dzi', x: 32, y: 66 },
        { material: 'clear-quartz', x: 69, y: 57 },
        { material: 'silver', x: 22, y: 52 }
      ],
      status: 'available'
    },
    {
      id: 'space-ring',
      name: 'High Air Ring',
      element: 'space',
      type: 'Ring',
      price: 154,
      img: 'media/t03-stone-space.png',
      blurb: 'Clear quartz, open-backed, almost nothing at all.',
      blurbZh: '白水晶，背面敞开，几乎什么都没有。',
      materials: ['clear-quartz', 'silver'],
      hotspots: [
        { material: 'clear-quartz', x: 52, y: 50 }
      ],
      status: 'available'
    }
  ];

  /* ── Story beats (verbatim from t02-brand-narrative.md §4) ── */
  var BEATS = [
    {
      no: '01', key: 'foot', name: 'The Foot',
      title: 'The Foot of the Mountain',
      cn: '山脚',
      sa: { dev: 'गिरिपाद', iast: 'Giripāda' },
      img: 'media/t03-story-foot.png',
      text: 'We begin where the road ends, at the foot of a mountain too large to be seen whole. Everything we carry must earn its place.'
    },
    {
      no: '02', key: 'snowline', name: 'The Snowline',
      title: 'The Snowline',
      cn: '雪线',
      sa: { dev: 'हिमरेखा', iast: 'Himarekhā' },
      img: 'media/t03-story-snowline.png',
      text: 'Above the trees, the air thins and the noise falls away. Here, the mountain stops being a view and becomes a presence.'
    },
    {
      no: '03', key: 'treasuries', name: 'The Five Treasuries',
      title: 'The Five Treasuries',
      cn: '五宝库',
      sa: { dev: 'पञ्चनिधि', iast: 'Pañcanidhi' },
      img: 'media/t03-story-treasuries.png',
      text: 'Five summits. Five elements. Five treasures the mountain has guarded for centuries — earth, water, fire, wind, and space — each one a colour, a weight, a way of returning.'
    },
    {
      no: '04', key: 'return', name: 'The Return',
      title: 'The Return',
      cn: '归来',
      sa: { dev: 'प्रत्यागमन', iast: 'Pratyāgamana' },
      img: 'media/t03-story-return.png',
      text: 'No one returns from the mountain unchanged, and no one returns with the mountain. We come back lighter, quieter, carrying only what the walk taught us to keep.'
    }
  ];

  global.RIDMORA_DATA = {
    MATERIALS: MATERIALS,
    ELEMENTS: ELEMENTS,
    PRODUCTS: PRODUCTS,
    BEATS: BEATS,
    productById: function (id) {
      for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
      return null;
    },
    productsByElement: function (el) {
      return PRODUCTS.filter(function (p) { return p.element === el; });
    },
    /* Home page curation (T16). The two product blocks are editorial
       picks, not a filter — kept here so the home page has one source
       and nothing shows up in both rows. Re-curate by editing the ids. */
    newPieces: function () {
      /* T15/T16: only the pieces Muse has photographed. Daylight first,
         the lamp last, so the row darkens as it runs. */
      return ['earth-bracelet', 'water-pendant', 'space-necklace', 'fire-object']
        .map(function (id) { return this.productById(id); }, this).filter(Boolean);
    },
    /* T15/T16: the evening look is the same pendant shot by candlelight.
       One card, not two — five frames cover three products, and a second
       card would either repeat a piece or borrow a photo of something else. */
    selectionPieces: function () {
      var p = this.productById('water-pendant');
      if (!p) return [];
      var copy = {};
      for (var k in p) if (p.hasOwnProperty(k)) copy[k] = p[k];
      copy.img = 'media/t16-products/t16-product-candle-necklace.png';
      copy.pos = '50% 93%';
      return [copy];
    },
    /* One shape for every element panel: the element's own label plus
       the reading of its lead material. Home and About both read this,
       so an edit here moves both. */
    elementView: function (key) {
      var e = ELEMENTS[key];
      if (!e) return null;
      var m = MATERIALS[e.lead] || {};
      return {
        key: key,
        name: e.name,
        cn: e.cn,
        index: e.index,
        stone: e.stone,
        sa: e.sa,
        img: e.img,
        reading: m.reading || '',
        forWhom: m.forWhom || '',
        lead: e.lead
      };
    }
  };
})(window);
