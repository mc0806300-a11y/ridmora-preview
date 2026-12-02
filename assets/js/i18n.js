/* ============================================================
   RIDMORA — i18n layer (T11)
   English is the source language and is also the fallback for
   every key. Chinese copy comes from 01_content/t11-zh-copy.md
   (Muse, 2026-12-02); any key missing there falls back to English
   rather than showing a blank.

   Markup contract
     data-i18n="key"                  → textContent replaced
     data-i18n-html="key"             → innerHTML replaced (inline
                                        <em> / <br> kept in the value)
     data-i18n-attr="ph:key;al:key2"  → attribute replaced
   Data-driven copy (data.js) is read through RIDMORA_I18N.field(),
   which looks for `<name>Zh` on the record. Nothing here translates
   Sanskrit / Chinese lens labels — those are a decorative layer and
   do not follow the language switch.
   ============================================================ */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'ridmora.lang';
  var SUPPORTED = ['en', 'zh'];
  var HTML_LANG = { en: 'en', zh: 'zh-CN' };

  /* ── English (source) ──────────────────────────────────── */
  var EN = {
    /* chrome */
    'skip': 'Skip to content',
    'nav.shop': 'Shop',
    'nav.story': 'Story',
    'nav.about': 'About',
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',
    'sound.label': 'Toggle ambient sound',
    'sound.on': 'Turn ambient sound on',
    'sound.off': 'Turn ambient sound off',
    'cart.label': 'Open cart',
    'cart.close': 'Close cart',
    'cart.title': 'Cart',
    'cart.empty': 'Your cart is empty.',
    'cart.emptyNote': 'Objects for the walk will appear here.',
    'cart.continue': 'Continue shopping',
    'notice.shipping': 'Complimentary worldwide shipping on orders over $150.',
    'notice.dismiss': 'Dismiss notice',
    'scroll': 'Scroll',
    'lang.label': 'Language',

    /* footer */
    'footer.tag': 'Carry the mountain, lightly.',
    'footer.shop': 'Shop',
    'footer.house': 'House',
    'footer.care': 'Care',
    'common.allPieces': 'All pieces',
    'footer.materials': 'Materials',
    'footer.contact': 'Contact',
    'footer.shipping': 'Shipping',
    'footer.returns': 'Returns',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms',
    'footer.letters': 'Letters from the mountain',
    'footer.note': 'Occasional notes. No noise.',
    'footer.emailLabel': 'Email address',
    'footer.emailPlaceholder': 'Email address',
    'footer.join': 'Join',
    'footer.subscribe': 'Subscribe',
    'footer.five': 'Earth · Water · Fire · Wind · Space',
    'footer.altitude': 'Kangchenjunga, 8,586 m',
    'letters.sent': 'Noted. Letters will find you.',
    'letters.invalid': 'Please enter a valid email address.',

    /* shared verbs / labels */
    'common.readStory': 'Read the Story',
    'common.findYourCalling': 'Find your calling',
    'common.all': 'All',
    'common.featured': 'Featured',
    'count.piece': 'piece',
    'count.pieces': 'pieces',

    /* elements */
    'el.earth': 'Earth',
    'el.water': 'Water',
    'el.fire': 'Fire',
    'el.wind': 'Wind',
    'el.space': 'Space',
    'el.neutral': 'Neutral carrier',
    'el.material': 'Material',

    /* home */
    'home.hero.eyebrow': 'Five Treasures of the Great Snow · 8,586 m',
    'home.hero.line1': 'Do not conquer.',
    'home.hero.line2': 'Only pilgrimage.',
    'home.hero.sub': 'At 8,586 metres, Kangchenjunga is the world\u2019s third-highest mountain, whose first climbers stopped just short of the true summit, honouring a promise that it remain inviolate.',
    'home.hero.cta': 'Shop the collection',
    'home.np.label': 'New pieces',
    'home.np.title': 'Four ways to carry it',
    'home.sel.label': 'RIDMORA Selection',
    'home.sel.title': 'Chosen for the evening',
    'home.sel.lead': 'The one piece we would leave on the table after dark \u2014 labradorite, lit by a single wick.',
    'home.origin.label': 'Origin',
    'home.origin.title': 'The mountain that keeps its summit',
    'home.origin.subhead': 'At 8,586 metres, a mountain that keeps its summit.',
    'home.origin.body': 'At 8,586 metres, Kangchenjunga is the world\u2019s third-highest mountain, whose first climbers stopped just short of the true summit, honouring a promise that it remain inviolate. RIDMORA begins there: not with a conquest, but with a promise kept.',
    'home.inner.label': 'Inner Light',
    'home.inner.title': 'Five treasures, five elements',
    'home.inner.subhead': 'What the mountain guards, we carry.',
    'home.inner.body': 'In Tibetan, Kangchenjunga means the Five Treasuries of the Great Snow — five summits, five treasures, five elements: earth, water, fire, wind, and space. Each treasure is paired with a stone, not as a charm, but as a reminder: a weight to hold, a colour to return to, a quiet moment carried through the day.',
    'home.journey.label': 'Journey',
    'home.journey.title': 'The pilgrimage, not the peak',
    'home.journey.subhead': 'Walk slowly. Return changed.',
    'home.journey.body': 'A pilgrimage is not measured in metres. It is measured in attention — in the foot of the mountain, the snowline, the five treasuries, and the return. RIDMORA makes objects for that walk: things to carry, not to display. The mountain does not need to be conquered. It only asks to be approached, slowly, and remembered.',
    'home.elements.titleHtml': 'Five treasures.<br>Five elements.',
    'home.quick.element': 'Element',
    'home.quick.cta': 'View the collection',
    'home.teaser.quote': '\u201cNo one returns from the mountain unchanged, and no one returns with the mountain.\u201d',
    'home.teaser.cite': 'The Return — The Story of Kangchenjunga',
    'home.film.line': 'Made by hand, one at a time.',

    /* story */
    'story.ch.foot': 'Foot',
    'story.ch.snowline': 'Snowline',
    'story.ch.treasuries': 'Treasuries',
    'story.ch.return': 'Return',
    'story.b1.label': 'The Foot',
    'story.b1.title': 'The Foot of the Mountain',
    'story.b1.text': 'We begin where the road ends, at the foot of a mountain too large to be seen whole. Everything we carry must earn its place.',
    'story.b2.label': 'The Snowline',
    'story.b2.title': 'The Snowline',
    'story.b2.text': 'Above the trees, the air thins and the noise falls away. Here, the mountain stops being a view and becomes a presence.',
    'story.b3.label': 'The Five Treasuries',
    'story.b3.title': 'The Five Treasuries',
    'story.b3.text': 'Five summits. Five elements. Five treasures the mountain has guarded for centuries — earth, water, fire, wind, and space — each one a colour, a weight, a way of returning.',
    'story.b4.label': 'The Return',
    'story.b4.title': 'The Return',
    'story.b4.text': 'No one returns from the mountain unchanged, and no one returns with the mountain. We come back lighter, quieter, carrying only what the walk taught us to keep.',
    'story.end.quote': 'The summit is not the destination. The return is.',
    'story.end.meta': 'Kangchenjunga · 8,586 m · Five Treasuries of the Great Snow',
    'story.end.note': 'हिमरेखा (Himarekhā) and पञ्चनिधि (Pañcanidhi) are RIDMORA’s own renderings from standard Sanskrit roots — not traditional place names.',
    'story.end.home': 'Return home',

    /* collections */
    'shop.title': 'Objects for the walk',
    'shop.lead': 'Each treasure is paired with a stone, not as a charm, but as a reminder: a weight to hold, a colour to return to, a quiet moment carried through the day.',
    'shop.empty': 'Nothing under this element yet.',
    'shop.teaser.quote': '\u201cCarry the mountain, lightly.\u201d',
    'shop.teaser.cite': 'The RIDMORA Catalogue',

    /* product */
    'product.hint': 'Tap a marker to read the material',
    'product.stubNote': 'Prototype — cart and checkout are stubbed',
    'product.matsHead': 'What it is made of',
    'product.pending': 'Notes to follow',
    'product.add': 'Add to cart',
    'product.added': 'Added',
    'product.qtyMinus': 'Decrease quantity',
    'product.qtyPlus': 'Increase quantity',
    'product.readAbout': 'Read about',
    'product.fireNote': 'A study object. Cinnabar is kept sealed here — held as colour and as a sacred pigment, not as a material for the skin.',
    'product.tipClose': 'Close',
    'product.acc1': 'Materials & element',
    'product.acc1.body': 'Every material above is listed with its element and its reading. A piece can carry more than one element — that is the point of the notation, not a contradiction. Stones are reminders, not charms: no material here is presented as a cure, a treatment, or a promise of fortune.',
    'product.acc2': 'Care',
    'product.acc2.body': 'Wipe with a dry, soft cloth. Keep away from perfume, chlorine and prolonged water. Store flat, away from direct sun — labradorite keeps its colour best when it is turned to the light, not left in it.',
    'product.acc3': 'Shipping & returns',
    'product.acc3.body': 'Complimentary worldwide shipping on orders over $150. Returns accepted within 30 days, unworn, in the original box.',
    'product.related': 'Carried in the same direction',

    /* about */
    'about.label': 'The House',
    'about.titleHtml': 'Five treasures,<br>carried.',
    'about.lead': 'RIDMORA is a small house built around one mountain — its five summits, its five elements, and the stones we carry to remember the walk.',
    'about.origin.label': 'Origin',
    'about.origin.title': 'The mountain that keeps its summit',
    'about.origin.body1': 'Kangchenjunga stands on the border of Nepal and Sikkim, 8,586 metres above the sea — the third-highest mountain on earth, and a massif of five summits. In Tibetan its name is <em>Gangs-chen mdzod-lnga</em>: the Five Treasuries of the Great Snow.',
    'about.origin.body2': 'On 25 May 1955, the first climbers stopped just short of the true summit, keeping a promise that the mountain\u2019s top would remain inviolate. That promise, more than the ascent, is where this house begins.',
    'about.origin.body3': 'So the work here is not conquest. It is approach — slowly, with attention, and with the intention of coming back different.',
    'about.facts.height': 'Height',
    'about.facts.height.v': '8,586 m',
    'about.facts.rank': 'Rank',
    'about.facts.rank.v': 'Third-highest on earth',
    'about.facts.border': 'Border',
    'about.facts.border.v': 'Nepal · Sikkim',
    'about.facts.summits': 'Summits',
    'about.facts.summits.v': 'Five',
    'about.facts.tibetan': 'Tibetan name',
    'about.facts.tibetan.v': 'Five Treasuries of the Great Snow',
    'about.facts.first': 'First ascent',
    'about.facts.first.v': '25 May 1955',
    'about.facts.summit': 'True summit',
    'about.facts.summit.v': 'Left inviolate',
    'about.system.label': 'The System',
    'about.system.title': 'Five elements, five materials',
    'about.system.lead': 'Each of the five summits is paired with an element, and each element with one or two materials — chosen for colour, weight, and the feeling they carry on a long walk.',
    'about.system.note': 'These pairings are RIDMORA\u2019s own system, built in the Kangchenjunga context. They are not a traditional classification, and we do not present them as one.',
    'about.materials.label': 'Materials',
    'about.materials.title': 'Stones are reminders, not charms.',
    'about.materials.lead1': 'Nothing here is offered as a cure, a medicine, or a guarantee of fortune. A stone is a weight in the pocket, a colour to return to, a small interruption in a loud day. That is the whole of the claim.',
    'about.materials.lead2': 'Not everything in the system is a stone. Thokcha is meteoric iron; dzi is a traditional patterned bead. We label each material as what it is, and we do not state where any of them was found.',
    'about.table.element': 'Element',
    'about.table.materials': 'Materials',
    'about.table.colour': 'Main colour',
    'about.materialPending': 'Notes to follow — no reading yet.',
    'about.contact.label': 'Contact',
    'about.contact.title': 'Write to the studio',
    'about.contact.lead': 'For orders, repairs, sizing, or a question about a material, write to us directly. A person answers, usually within two working days.',
    'about.contact.meta1': 'Press and wholesale — same address.',
    'about.contact.meta2': 'Studio hours · Monday to Friday, 10:00–18:00 (GMT+8)',
    'about.policies.label': 'House Policies',
    'about.policies.title': 'The practical part',
    'about.policy.draft': 'Draft',
    'about.policy.shipping': 'Shipping',
    'about.policy.shipping.body': 'Complimentary worldwide shipping on orders over $150. Dispatch times, carriers and duties are to be confirmed before launch.',
    'about.policy.returns': 'Returns',
    'about.policy.returns.body': 'Return window and conditions are to be confirmed. Pieces marked as sealed objects are not returnable once opened.',
    'about.policy.privacy': 'Privacy',
    'about.policy.privacy.body': 'We keep only what an order requires, and we do not sell it. The full policy is to be confirmed before launch.',
    'about.policy.terms': 'Terms',
    'about.policy.terms.body': 'Terms of sale, warranty and repair are to be confirmed before launch.',
    'about.policies.note': 'Placeholder copy — shipping, returns, privacy, terms and the contact address above are drafts, to be supplied and approved before the site goes live.',
    'about.craft.label': 'The Craft',
    'about.craft.title': 'Made by hand, unhurried.',
    'about.craft.lead': 'Each piece is made by hand, one at a time — the stone set, the silver worked around it, the surface finished by hand, not by machine.',
    'about.craft.body': 'There is no production line here, and no two pieces are identical. The stone decides a great deal: its shape, its weight, the way it takes the light. The setting is built around what the stone already is, not the other way round.',
    'about.craft.cap1': 'Working the silver',
    'about.craft.cap2': 'Threading the dzi',
    'about.craft.cap3': 'The bench'
  };

  /* ── 中文 ─────────────────────────────────────────────────
     Written by Muse (01_content/t11-zh-copy.md), key for key,
     2026-12-02. Element names stay English by design. Missing
     keys fall back to EN one by one — never to blanks.
     ─────────────────────────────────────────────────────────── */
  var ZH = {

    /* 结构 / 通用 */
    'skip': '跳到正文',
    'scroll': '往下滚动',
    'lang.label': '语言',
    'common.allPieces': '全部作品',
    'common.readStory': '读故事',
    'common.findYourCalling': '找到你的召唤',
    'common.all': '全部',
    'common.featured': '精选',
    'count.piece': '件',
    'count.pieces': '件',

    /* 导航与页头 */
    'nav.shop': '商店',
    'nav.story': '故事',
    'nav.about': '关于',
    'menu.open': '打开菜单',
    'menu.close': '关闭菜单',
    'sound.label': '切换氛围音',
    'sound.on': '打开氛围音',
    'sound.off': '关闭氛围音',
    'cart.label': '打开购物车',
    'cart.close': '关闭购物车',

    /* 购物车 / 通知条 */
    'cart.title': '购物车',
    'cart.empty': '购物车是空的。',
    'cart.emptyNote': '朝圣路上要带的东西会出现在这里。',
    'cart.continue': '继续逛',
    'notice.shipping': '满 150 美元全球包邮。',
    'notice.dismiss': '关闭通知',

    /* 页脚 */
    'footer.tag': '把山，轻轻带在身上。',
    'footer.shop': '商店',
    'footer.house': '品牌',
    'footer.care': '保养',
    'footer.materials': '材质',
    'footer.contact': '联系',
    'footer.shipping': '配送',
    'footer.returns': '退换',
    'footer.privacy': '隐私',
    'footer.terms': '条款',
    'footer.letters': '来自山里的信',
    'footer.note': '偶尔写信。不打扰。',
    'footer.emailLabel': '邮箱地址',
    'footer.emailPlaceholder': '邮箱地址',
    'footer.join': '加入',
    'footer.subscribe': '订阅',
    'footer.five': '地 · 水 · 火 · 风 · 空',
    'footer.altitude': '岗城章嘉峰，8,586 米',
    'letters.sent': '记下了。山里的信会找到你。',
    'letters.invalid': '请输入有效的邮箱地址。',

    /* 五行（不随语言切换，保持英文） */
    'el.earth': 'Earth',
    'el.water': 'Water',
    'el.fire': 'Fire',
    'el.wind': 'Wind',
    'el.space': 'Space',
    'el.neutral': 'Neutral carrier',
    'el.material': 'Material',

    /* 首页 */
    'home.hero.eyebrow': '伟大雪山的五大宝库 · 8,586 米',
    'home.hero.line1': '不征服。',
    'home.hero.line2': '只朝圣。',
    'home.hero.sub': '岗城章嘉峰海拔 8,586 米，是世界第三高峰，首登者停在了真正峰顶之前，守住了一个让它保持不可侵犯的承诺。',
    'home.hero.cta': '进入系列',
    'home.np.label': '新品',
    'home.np.title': '四种带上山的方式',
    'home.sel.label': 'RIDMORA 精选',
    'home.sel.title': '留给夜晚的那一件',
    'home.sel.lead': '入夜后，我们愿意留在桌上的那一件——拉长石，一盏灯。',
    'home.origin.label': '缘起',
    'home.origin.title': '守住自己峰顶的山',
    'home.origin.subhead': '海拔 8,586 米，一座守住自己峰顶的山。',
    'home.origin.body': '岗城章嘉峰海拔 8,586 米，是世界第三高峰，首登者停在了真正峰顶之前，守住了一个让它保持不可侵犯的承诺。RIDMORA 从这里开始：不是征服，而是一个被守住的承诺。',
    'home.inner.label': '内在的光',
    'home.inner.title': '五宝库，五元素',
    'home.inner.subhead': '山守护的东西，由我们带在身上。',
    'home.inner.body': '藏语里，岗城章嘉峰的意思是“伟大雪山的五大宝库”——五座峰、五宝库、五元素：地、水、火、风、空。每一宝库配一块石头，不是作为护身符，而是作为提醒：一个重量、一种颜色、一天里一个安静的时刻。',
    'home.journey.label': '朝圣',
    'home.journey.title': '朝圣，而不是登顶',
    'home.journey.subhead': '慢慢走。归来时已不同。',
    'home.journey.body': '朝圣不是用米来衡量的。它是用注意力衡量的——山脚、雪线、五宝库、归来。RIDMORA 为这趟路做东西：带在身上的东西，不是拿来展示的东西。山不需要被征服。它只需要被慢慢靠近，被记住。',
    'home.elements.titleHtml': '五宝库。<br>五元素。',
    'home.quick.element': '元素',
    'home.quick.cta': '看系列',
    'home.teaser.quote': '“没有人从山里回来还是原来的样子，也没有人把山带回来。”',
    'home.teaser.cite': '《归来——岗城章嘉峰的故事》',
    'home.film.line': '手工做，一次一件。',

    /* 故事页 */
    'story.ch.foot': '山脚',
    'story.ch.snowline': '雪线',
    'story.ch.treasuries': '宝库',
    'story.ch.return': '归来',
    'story.b1.label': '山脚',
    'story.b1.title': '山脚',
    'story.b1.text': '我们从路的尽头开始，在一座大得看不全的山脚下。带在身上的每一样东西，都要配得上它的位置。',
    'story.b2.label': '雪线',
    'story.b2.title': '雪线',
    'story.b2.text': '树线之上，空气变薄，喧闹落下。在这里，山不再是一道风景，而是一种在场。',
    'story.b3.label': '五宝库',
    'story.b3.title': '五宝库',
    'story.b3.text': '五座峰。五元素。山守护了几个世纪的五宝库——地、水、火、风、空——每一样都是一种颜色、一个重量、一种归来的方式。',
    'story.b4.label': '归来',
    'story.b4.title': '归来',
    'story.b4.text': '没有人从山里回来还是原来的样子，也没有人把山带回来。我们回来时更轻、更安静，只带走这趟路教会我们留下的东西。',
    'story.end.quote': '山顶不是终点，归来才是。',
    'story.end.meta': '岗城章嘉峰 · 8,586 米 · 伟大雪山的五大宝库',
    'story.end.note': 'हिमरेखा（Himarekhā）与 पञ्चनिधि（Pañcanidhi）是 RIDMORA 按标准梵文词根所取的译名，不是传统地名。',
    'story.end.home': '回到首页',

    /* 列表页 */
    'shop.title': '路上要带的东西',
    'shop.lead': '每一宝库配一块石头，不是作为护身符，而是作为提醒：一个重量、一种颜色、一天里一个安静的时刻。',
    'shop.empty': '这个元素下面暂时还没有作品。',
    'shop.teaser.quote': '“把山，轻轻带在身上。”',
    'shop.teaser.cite': 'RIDMORA 作品册',

    /* 单品页 */
    'product.hint': '点一个标记，看材质',
    'product.stubNote': '原型——购物车和结账暂未接通',
    'product.matsHead': '它由什么做成',
    'product.pending': '待补充',
    'product.add': '加入购物车',
    'product.added': '已加入',
    'product.qtyMinus': '减少数量',
    'product.qtyPlus': '增加数量',
    'product.readAbout': '了解更多',
    'product.fireNote': '一件研究对象。朱砂密封保存——作为颜色和神圣颜料，不作为接触皮肤的材料。',
    'product.tipClose': '关闭',
    'product.acc1': '材质与元素',
    'product.acc1.body': '上面每种材质都标了它所属的元素和它的解读。一件作品可以带不止一个元素——这正是这套标注的用意，不是矛盾。石头是提醒，不是护身符：这里没有任何材质被说成是治疗、疗法或带来好运的保证。',
    'product.acc2': '保养',
    'product.acc2.body': '用干软布擦拭。远离香水、氯和长时间浸水。平放保存，避免阳光直射——拉长石在转向光的时候颜色最美，不要一直晒着它。',
    'product.acc3': '配送与退换',
    'product.acc3.body': '满 150 美元全球包邮。30 天内可退，需未佩戴、保留原盒。',
    'product.related': '同一个方向的作品',

    /* About 页 */
    'about.label': '品牌',
    'about.titleHtml': '五宝库，<br>带在身上。',
    'about.lead': 'RIDMORA 是一间围着一座山建起来的小屋——它的五座峰、五元素，和我们带在身上、用来记住这趟路的石头。',
    'about.origin.label': '缘起',
    'about.origin.title': '守住自己峰顶的山',
    'about.origin.body1': '岗城章嘉峰位于尼泊尔与锡金交界，海拔 8,586 米——世界第三高峰，一座由五座峰组成的山体。藏语里它的名字是 <em>Gangs-chen mdzod-lnga</em>：伟大雪山的五大宝库。',
    'about.origin.body2': '1955 年 5 月 25 日，首登者停在了真正峰顶之前，守住了一个让山顶保持不可侵犯的承诺。这个承诺，比登顶本身更能说明这间屋子从哪里开始。',
    'about.origin.body3': '所以这里的工作不是征服。是靠近——慢慢地、带着注意力、带着回来时会不同的心意。',
    'about.facts.height': '高度',
    'about.facts.height.v': '8,586 米',
    'about.facts.rank': '排名',
    'about.facts.rank.v': '世界第三高峰',
    'about.facts.border': '交界',
    'about.facts.border.v': '尼泊尔 · 锡金',
    'about.facts.summits': '峰',
    'about.facts.summits.v': '五座',
    'about.facts.tibetan': '藏语名',
    'about.facts.tibetan.v': '伟大雪山的五大宝库',
    'about.facts.first': '首登',
    'about.facts.first.v': '1955 年 5 月 25 日',
    'about.facts.summit': '真正峰顶',
    'about.facts.summit.v': '保持不可侵犯',
    'about.system.label': '体系',
    'about.system.title': '五元素，五种材质',
    'about.system.lead': '五座峰各配一个元素，每个元素配一到两种材质——按颜色、重量，以及在长路上带来的感觉来选。',
    'about.system.note': '这些配对是 RIDMORA 自己的体系，建在岗城章嘉峰的语境里。它们不是传统分类，我们也不这样呈现。',
    'about.materials.label': '材质',
    'about.materials.title': '石头是提醒，不是护身符。',
    'about.materials.lead1': '这里没有任何东西被说成是治疗、药物或带来好运的保证。石头是口袋里的一个重量、一种要回去看的颜色、喧闹的一天里一个小小的停顿。这就是全部的说法。',
    'about.materials.lead2': '这套体系里不是每样东西都是石头。天铁是陨铁，天珠是传统带纹样的珠子。我们按每种材质实际是什么来标注，也不说其中任何一种是在哪里找到的。',
    'about.table.element': '元素',
    'about.table.materials': '材质',
    'about.table.colour': '主色',
    'about.materialPending': '待补充——暂无解读。',
    'about.contact.label': '联系',
    'about.contact.title': '写信给工作室',
    'about.contact.lead': '订购、维修、尺寸，或关于材质的问题，请直接写信给我们。会有人回复，通常在两个工作日内。',
    'about.contact.meta1': '媒体与批发——同一个地址。',
    'about.contact.meta2': '工作室时间 · 周一至周五，10:00–18:00（GMT+8）',
    'about.policies.label': '品牌政策',
    'about.policies.title': '实际的部分',
    'about.policy.draft': '草稿',
    'about.policy.shipping': '配送',
    'about.policy.shipping.body': '满 150 美元全球包邮。派送时间、承运商和关税待上线前确认。',
    'about.policy.returns': '退换',
    'about.policy.returns.body': '退换期限与条件待确认。标注为密封对象的作品，一经开封不予退换。',
    'about.policy.privacy': '隐私',
    'about.policy.privacy.body': '我们只保留订单所需的信息，不出售。完整政策待上线前确认。',
    'about.policy.terms': '条款',
    'about.policy.terms.body': '销售、保修与维修条款待上线前确认。',
    'about.policies.note': '占位文案——配送、退换、隐私、条款和上面的联系地址均为草稿，待上线前提供并确认。',
    'about.craft.label': '工艺',
    'about.craft.title': '手工做，慢慢做。',
    'about.craft.lead': '每一件都是手工做的，一次只做一件——镶石头、托银、手工打磨收尾，不走机器。',
    'about.craft.body': '这里没有流水线，也没有两件完全相同。石头决定了很多事：形状、重量、接住光的方式。镶嵌是围着石头已有的样子做，而不是反过来。',
    'about.craft.cap1': '托银',
    'about.craft.cap2': '穿珠',
    'about.craft.cap3': '工作台'
  };

  var DICT = { en: EN, zh: ZH };
  var current = 'en';

  function has(dict, key) {
    return Object.prototype.hasOwnProperty.call(dict, key) && dict[key] !== '';
  }

  /* Per-key fallback: dict[lang] → EN → null (leave the DOM as-is) */
  function lookup(key, lang) {
    var d = DICT[lang];
    if (d && has(d, key)) return d[key];
    if (lang !== 'en' && has(EN, key)) return EN[key];
    return null;
  }

  function t(key) {
    var v = lookup(key, current);
    return v === null ? key : v;
  }

  /* Data-layer field accessor: prefers `<name>Zh` when reading Chinese. */
  function field(obj, name) {
    if (!obj) return '';
    if (current !== 'en') {
      var zh = obj[name + 'Zh'];
      if (zh) return zh;
    }
    var en = obj[name];
    return en === undefined || en === null ? '' : en;
  }

  function readStored() {
    try {
      var s = global.localStorage.getItem(STORAGE_KEY);
      if (s && SUPPORTED.indexOf(s) > -1) return s;
    } catch (e) { /* private mode / file:// */ }
    return null;
  }

  function detect() {
    var q = null;
    try { q = new URLSearchParams(global.location.search).get('lang'); } catch (e) {}
    if (q) {
      q = q.toLowerCase();
      if (SUPPORTED.indexOf(q) > -1) return q;
    }
    return readStored() || 'en';
  }

  function syncButtons() {
    var btns = document.querySelectorAll('[data-lang]');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-lang') === current;
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      btns[i].classList.toggle('is-on', on);
    }
  }

  function applyAttrs(node) {
    var spec = node.getAttribute('data-i18n-attr');
    if (!spec) return;
    spec.split(';').forEach(function (pair) {
      var bits = pair.split(':');
      if (bits.length !== 2) return;
      var attr = bits[0].trim();
      var val = lookup(bits[1].trim(), current);
      if (attr && val !== null) node.setAttribute(attr, val);
    });
  }

  function apply() {
    var doc = document;
    var nodes = doc.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var v = lookup(nodes[i].getAttribute('data-i18n'), current);
      if (v !== null) nodes[i].textContent = v;
    }
    var hnodes = doc.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < hnodes.length; j++) {
      var hv = lookup(hnodes[j].getAttribute('data-i18n-html'), current);
      if (hv !== null) hnodes[j].innerHTML = hv;
    }
    var anodes = doc.querySelectorAll('[data-i18n-attr]');
    for (var k = 0; k < anodes.length; k++) applyAttrs(anodes[k]);

    var root = doc.documentElement;
    root.lang = HTML_LANG[current] || 'en';
    root.setAttribute('data-lang', current);
    syncButtons();

    /* give every page script a chance to repaint data-driven copy */
    try {
      doc.dispatchEvent(new CustomEvent('ridmora:lang', { detail: { lang: current } }));
    } catch (e) {
      var ev = doc.createEvent('CustomEvent');
      ev.initCustomEvent('ridmora:lang', false, false, { lang: current });
      doc.dispatchEvent(ev);
    }
  }

  function setLang(lang, opts) {
    lang = String(lang || '').toLowerCase();
    if (SUPPORTED.indexOf(lang) === -1) lang = 'en';
    current = lang;
    try { global.localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    if (!opts || opts.url !== false) {
      try {
        var url = new URL(global.location.href);
        if (lang === 'en') url.searchParams.delete('lang');
        else url.searchParams.set('lang', lang);
        global.history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (e) { /* file:// — harmless */ }
    }
    apply();
  }

  /* ── Boot ──────────────────────────────────────────────── */
  current = detect();
  apply();

  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-lang]') : null;
    if (!btn) return;
    e.preventDefault();
    setLang(btn.getAttribute('data-lang'));
  });

  global.RIDMORA_I18N = {
    t: t,
    field: field,
    apply: apply,
    setLang: setLang,
    get lang() { return current; },
    has: function (key) { return has(DICT[current] || {}, key); },
    missing: function () {
      var out = [];
      Object.keys(EN).forEach(function (k) {
        if (!has(ZH, k)) out.push(k);
      });
      return out;
    }
  };
})(window);
