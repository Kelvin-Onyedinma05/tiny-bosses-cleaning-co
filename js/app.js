/* ==========================================================================
   TINY BOSSES CLEANING CO. — Quote engine, booking drawer + mobile menu
   ========================================================================== */

(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
  const setText = (sel, value) => {
    const el = $(sel);
    if (el) el.textContent = value;
  };
  const setHidden = (sel, hidden) => {
    const el = $(sel);
    if (el) el.hidden = hidden;
  };

  /* ------------------------------------------------------------------ icons */
  const SVG = (d, size = 16) =>
    '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';

  const ICONS = {
    oven: SVG('<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M4 9h16"/><circle cx="8" cy="6" r="1"/><path d="M9 14h6"/>', 18),
    fridge: SVG('<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M5 10h14"/><path d="M8 6.5v1.5"/><path d="M8 13.5v2"/>', 18),
    cabinet: SVG('<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M12 4v16"/><path d="M9 11h1"/><path d="M14 11h1"/>', 18),
    window: SVG('<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M12 3.5v17"/><path d="M3.5 12h17"/>', 18),
    baseboard: SVG('<path d="M3 7h18"/><path d="M3 12h18"/><path d="M3 17h12"/>', 18),
    wall: SVG('<path d="M4 5h16v14H4z"/><path d="M8 9h8"/><path d="M8 13h5"/>', 18),
    garage: SVG('<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-7h10v7"/><path d="M7 17h10"/>', 18),
    laundry: SVG('<path d="M7 3h10l1.5 18h-13z"/><path d="M7.5 7.5h9"/><path d="M9 3v2"/><path d="M12 3v2"/>', 18),
    organize: SVG('<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>', 18),
    check: SVG('<path d="M4 12.5l5 5L20 6.5"/>', 12),
    tick: SVG('<path d="M4 12.5l4.5 4.5L20 6.5"/>', 11),
    star: SVG('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', 13),
    crown: SVG('<path d="M3 8l4 3 5-6 5 6 4-3v10H3z"/>', 18),
    card: SVG('<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/>', 16),
    apple: SVG('<path d="M16 3c.3 1.6-.5 2.9-1.4 3.8-.9 1-2.1 1.6-3.4 1.5-.3-1.5.5-2.9 1.4-3.8C13.5 3.5 14.8 3 16 3z"/><path d="M19 17c-.6 1.4-1.4 2.7-2.6 3.9-.9.9-2 1.3-3.1 1.1-.9-.2-1.6-.6-2.5-.6-.9 0-1.7.4-2.6.6-1 .2-2.1-.2-3-1.2C3 18.3 1.9 14.3 3.2 11.4c.9-1.9 2.6-3.1 4.5-3.2 1 0 1.9.4 2.7.8.7.3 1.2.5 1.6.5.4 0 1-.2 1.9-.6 1.5-.6 2.7-.5 3.7.1-1.9 1.2-2.9 3-2.6 5.1.3 1.9 1.6 3.1 3 3.7z"/>', 16),
    cash: SVG('<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5"/><path d="M18 9.5v5"/>', 16),
    zap: SVG('<path d="M13 2L4.5 13.5H11l-1 8.5L19.5 10H13z"/>', 16),
    pin: SVG('<path d="M12 21s7-5.7 7-11a7 7 0 10-14 0c0 5.3 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>', 16),
    shield: SVG('<path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>', 18),
    leaf: SVG('<path d="M4 20c0-8 5-13 16-14 1 11-4 16-12 16z"/><path d="M4 20c3-5 7-8 12-10"/>', 18),
    clock: SVG('<circle cx="12" cy="12" r="9"/><path d="M12 7v5.3l3.4 2"/>', 18),
    sparkle: SVG('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18 16l.8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8z"/>', 16),
    phone: SVG('<path d="M6.5 3h3l1.5 4-2 1.5a11 11 0 005.5 5.5L16 12l4 1.5v3a2.5 2.5 0 01-2.7 2.5C10.5 18.4 5.6 13.5 4 6.7A2.5 2.5 0 016.5 3z"/>', 15),
    arrow: SVG('<path d="M5 12h13"/><path d="M12.5 5.5L19 12l-6.5 6.5"/>', 15),
    gift: SVG('<path d="M3.5 10.5h17V20h-17z"/><path d="M2.5 7h19v3.5h-19z"/><path d="M12 7v13"/><path d="M12 7S10.5 3 8 3.6 8.4 7 12 7z"/><path d="M12 7s1.5-4 4-3.4S15.6 7 12 7z"/>', 16),
    home: SVG('<path d="M3.5 11L12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>', 16),
  };

  /* ------------------------------------------------------------------ data */
  const CATEGORIES = {
    basic: {
      label: 'Basic Cleaning',
      blurb: 'Your weekly reset — kitchens, baths, floors and surfaces.',
      items: [
        { id: 'b1', name: '1 Bed / 1 Bath', price: 100, meta: 'Essential refresh for compact homes' },
        { id: 'b2', name: '2 Bed / 2 Bath', price: 150, meta: 'The Memphis favourite' },
        { id: 'b3', name: '3 Bed / 2 Bath', price: 180, meta: 'Family-home sweet spot' },
        { id: 'b4', name: '4 Bed / 2+ Bath', price: 220, meta: 'Larger households' },
        { id: 'b5', name: '5+ Bed', custom: true, meta: 'Custom quote — we size it with you' },
      ],
    },
    deep: {
      label: 'Deep Cleaning',
      blurb: 'Top-to-bottom detail — buildup, grout, edges and the spots you skip.',
      items: [
        { id: 'd1', name: '1 Bed / 1 Bath', price: 175, meta: 'Intensive single-room detail' },
        { id: 'd2', name: '2 Bed / 2 Bath', price: 250, meta: 'Full-home deep reset' },
        { id: 'd3', name: '3 Bed / 2 Bath', price: 325, meta: 'Most requested deep clean' },
        { id: 'd4', name: '4 Bed / 3 Bath', price: 425, meta: 'Large-home deep detail' },
        { id: 'd5', name: '5+ Bed', custom: true, meta: 'Custom quote after walkthrough' },
      ],
    },
    move: {
      label: 'Move-In / Move-Out',
      blurb: 'Deposit-ready, landlord-approved, empty-home detailing.',
      items: [
        { id: 'm1', name: '1–2 Bed', price: 200, meta: 'Move-ready refresh' },
        { id: 'm2', name: '3 Bed', price: 300, meta: 'Full empty-home detail' },
        { id: 'm3', name: '4 Bed', price: 400, meta: 'Every room, every corner' },
        { id: 'm4', name: '5+ Bed', custom: true, meta: 'Custom quote after walkthrough' },
      ],
    },
    holiday: {
      label: 'Holiday Fresh Special',
      blurb: 'Guest-ready glow-up. Flat $149 base, $25 per extra bedroom or bathroom.',
      items: [],
    },
    specialty: {
      label: 'Specialty & Commercial',
      blurb: 'Pick one or stack several — priced individually.',
      items: [
        { id: 's1', name: 'Kitchen Deep Clean', price: 100, meta: 'Degrease, detail, sanitise' },
        { id: 's2', name: 'Bathroom Deep Clean', price: 75, perUnit: true, unit: 'bath', meta: 'Per bathroom' },
        { id: 's3', name: 'Baseboards Throughout', price: 65, meta: 'Hand-wiped, every room' },
        { id: 's4', name: 'Commercial Cleaning', price: 150, from: true, meta: 'Offices & storefronts' },
        { id: 's5', name: '18-Wheeler Truck Interior Detail', price: 130, from: true, meta: 'Cab, sleeper & surfaces' },
      ],
    },
  };

  const FREQUENCIES = [
    { id: 'onetime', label: 'One-Time Clean', note: 'Standard rate, no commitment', discount: 0, save: '' },
    { id: 'biweekly', label: 'Bi-Weekly Shine', note: 'Priority weekend slots', discount: 0.15, save: 'Save 15% · Most Popular' },
    { id: 'monthly', label: 'Monthly Refresh', note: 'Keep the shine consistent', discount: 0.1, save: 'Save 10%' },
  ];

  const EXTRAS = [
    { id: 'oven', label: 'Inside Oven', price: 35, icon: 'oven' },
    { id: 'fridge', label: 'Inside Refrigerator', price: 35, icon: 'fridge' },
    { id: 'cabinets', label: 'Inside Cabinets', price: 40, icon: 'cabinet' },
    { id: 'windows', label: 'Interior Windows', price: 7, perUnit: true, unit: 'window', icon: 'window' },
    { id: 'baseboards', label: 'Baseboards Only', price: 65, icon: 'baseboard' },
    { id: 'walls', label: 'Wall Washing', price: 75, icon: 'wall' },
    { id: 'garage', label: 'Interior Garage Sweep', price: 30, icon: 'garage' },
    { id: 'laundry', label: 'Laundry Folding', price: 40, icon: 'laundry' },
    { id: 'organize', label: 'Home Organization', price: 45, perUnit: true, unit: 'hour', icon: 'organize' },
  ];

  const WINDOWS = ['Morning 9–11 AM', 'Midday 12–2 PM', 'Evening 4–6 PM', 'Weekend Slot'];

  const state = {
    cat: 'basic',
    pkg: 'b2',
    beds: 0,
    baths: 0,
    extras: {},
    specialty: {},
    freq: 'onetime',
    firstTime: false,
    window: '',
    pay: 'card',
  };

  /* ------------------------------------------------------------- calculation */
  function calculate() {
    const cat = CATEGORIES[state.cat];
    let base = 0;
    let custom = false;
    let label = cat.label;
    let meta = '';
    let extrasCount = 0;

    if (state.cat === 'specialty') {
      const chosen = Object.keys(state.specialty);
      chosen.forEach((id) => {
        const item = cat.items.find((i) => i.id === id);
        if (item) base += item.price * (state.specialty[id] || 1);
      });
      extrasCount = 0;
      label = chosen.length === 1 ? 'Specialty Service' : chosen.length > 1 ? chosen.length + ' Specialty Services' : 'Specialty & Commercial';
      meta = chosen.length ? 'Priced per selected service' : 'Select the services you need below';
    } else if (state.cat === 'holiday') {
      base = 149 + state.beds * 25 + state.baths * 25;
      label = 'Holiday Fresh Clean Special';
      const bits = ['$149 flat base'];
      if (state.beds) bits.push(state.beds + ' extra bed' + (state.beds > 1 ? 's' : ''));
      if (state.baths) bits.push(state.baths + ' extra bath' + (state.baths > 1 ? 's' : ''));
      meta = bits.join(' · ');
    } else {
      const item = cat.items.find((i) => i.id === state.pkg) || cat.items[0];
      if (item.custom) custom = true;
      else base = item.price;
      meta = item.name;
    }

    let extrasTotal = 0;
    Object.keys(state.extras).forEach((id) => {
      const item = EXTRAS.find((e) => e.id === id);
      if (!item) return;
      const qty = state.extras[id] || 1;
      extrasTotal += item.price * qty;
      extrasCount += qty;
    });

    const freq = FREQUENCIES.find((f) => f.id === state.freq) || FREQUENCIES[0];
    const discountRate = (custom ? 0 : freq.discount) + (state.firstTime && !custom ? 0.2 : 0);
    const discount = Math.round(base * discountRate);
    const total = custom ? 0 : Math.max(0, base - discount + extrasTotal);

    return {
      base,
      custom,
      label,
      meta,
      extrasTotal,
      extrasCount,
      discount,
      discountRate,
      total,
      freq,
      hasDiscount: discount > 0 && !custom,
    };
  }

  /* --------------------------------------------------------------- rendering */
  function isPkgSelected(item) {
    if (state.cat === 'specialty') return state.specialty[item.id] != null;
    return state.pkg === item.id;
  }

  function renderPackages() {
    const wrap = $('#packageOptions');
    if (!wrap) return;

    const cat = CATEGORIES[state.cat];
    const holiday = $('#holidayControls');
    wrap.innerHTML = '';

    if (state.cat === 'holiday') {
      if (holiday) holiday.hidden = false;
      const div = document.createElement('div');
      div.className = 'pkg pkg--single is-active';
      div.innerHTML =
        '<span class="pkg-top"><strong>Holiday Fresh Clean Special</strong><span class="pkg-price">$149</span></span>' +
        '<span class="pkg-meta">Includes kitchen surface cleaning, 1 full bathroom, dusting, vacuuming, mopping, trash removal &amp; general tidying.</span>';
      wrap.appendChild(div);
      return;
    }

    if (holiday) holiday.hidden = true;

    cat.items.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const selected = isPkgSelected(item);
      btn.className = 'pkg' + (state.cat === 'specialty' ? ' pkg--specialty' : '') + (selected ? ' is-active' : '');
      btn.dataset.pkg = item.id;
      btn.setAttribute('aria-pressed', selected ? 'true' : 'false');

      let priceLabel = item.custom ? 'Custom' : (item.from ? 'from ' : '') + money(item.price);
      if (item.perUnit) priceLabel = money(item.price) + ' / ' + item.unit;

      let inner =
        '<span class="pkg-top"><strong>' + item.name + '</strong><span class="pkg-price">' + priceLabel + '</span></span>' +
        '<span class="pkg-meta">' + (item.meta || '') + '</span>';

      if (item.perUnit && selected) {
        const qty = state.specialty[item.id] || 1;
        inner +=
          '<span class="pkg-step">' +
          '<button type="button" data-spq="' + item.id + '" data-delta="-1" aria-label="Fewer">−</button>' +
          '<em>' + qty + '</em>' +
          '<button type="button" data-spq="' + item.id + '" data-delta="1" aria-label="More">+</button>' +
          '</span>';
      }

      btn.innerHTML = inner;
      wrap.appendChild(btn);
    });
  }

  function buildExtras() {
    const grid = $('#extrasGrid');
    if (!grid) return;

    grid.innerHTML = EXTRAS.map((x) =>
      '<div class="extra" data-extra="' + x.id + '">' +
        '<button type="button" class="extra-toggle" aria-pressed="false">' +
          '<span class="extra-icon">' + ICONS[x.icon] + '</span>' +
          '<span class="extra-text"><strong>' + x.label + '</strong>' +
            '<small>+' + money(x.price) + (x.perUnit ? ' / ' + x.unit : '') + '</small>' +
          '</span>' +
          '<span class="extra-check" aria-hidden="true">' + ICONS.check + '</span>' +
        '</button>' +
        '<div class="extra-qty" hidden>' +
          '<span>Quantity</span>' +
          '<div class="counter">' +
            '<button type="button" class="counter-btn" data-extra-step="' + x.id + '" data-delta="-1" aria-label="Decrease ' + x.label + '">−</button>' +
            '<output data-extra-out="' + x.id + '">1</output>' +
            '<button type="button" class="counter-btn" data-extra-step="' + x.id + '" data-delta="1" aria-label="Increase ' + x.label + '">+</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    ).join('');

    syncExtras();
  }

  function syncExtras() {
    EXTRAS.forEach((x) => {
      const card = $('[data-extra="' + x.id + '"]');
      if (!card) return;
      const on = state.extras[x.id] != null;
      card.classList.toggle('is-on', on);
      const toggle = $('.extra-toggle', card);
      if (toggle) toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
      const qtyBox = $('.extra-qty', card);
      if (qtyBox) qtyBox.hidden = !(on && x.perUnit);
      const out = $('[data-extra-out="' + x.id + '"]', card);
      if (out) out.textContent = state.extras[x.id] || 1;
    });
  }

  function renderFrequencies() {
    $$('#freqGroup .freq').forEach((btn) => {
      const on = btn.dataset.freq === state.freq;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function renderSummary() {
    const c = calculate();

    setText('#sumPkgLabel', c.label);
    setText('#sumPkgMeta', c.meta);
    setText('#sumBase', c.custom ? 'Custom quote' : money(c.base));

    if (c.extrasTotal > 0) {
      setHidden('#sumExtrasRow', false);
      setText('#sumExtras', money(c.extrasTotal));
      setText('#sumExtrasLabel', 'Extras (' + c.extrasCount + ')');
    } else {
      setHidden('#sumExtrasRow', true);
    }

    if (c.hasDiscount) {
      setHidden('#sumDiscountRow', false);
      setText('#sumDiscountLabel', 'Discount (' + Math.round(c.discountRate * 100) + '%)');
      setText('#sumDiscount', '−' + money(c.discount));
    } else {
      setHidden('#sumDiscountRow', true);
    }

    setText('#sumTotal', c.custom ? 'Custom' : money(c.total));

    const note = $('#sumNote');
    if (note) {
      if (c.custom) {
        note.textContent = '5+ bedroom homes are quoted after a quick walkthrough — no card needed to book.';
      } else if (state.cat === 'specialty') {
        note.textContent = 'Commercial and truck pricing is a starting rate; final quote confirmed after walkthrough.';
      } else {
        note.textContent = 'Flat-rate pricing. No hidden fees. Deposit is $25 and comes off your final total.';
      }
    }

    setText('#sumFreqTag', c.freq.label.replace(' Clean', '').replace(' Shine', '').replace(' Refresh', ''));

    /* sticky bar (quote page) */
    setText('#barTitle', c.label);
    setText('#barSub', c.meta + ' · ' + c.freq.label);
    setText('#barTotal', c.custom ? 'Custom' : money(c.total));
    const save = $('#barSave');
    if (save) {
      if (c.hasDiscount) {
        save.hidden = false;
        save.textContent = 'You save ' + money(c.discount);
      } else {
        save.hidden = true;
      }
    }

    /* drawer mini summary */
    setText('#drawerPkg', c.label);
    setText('#drawerMeta', c.meta);
    setText('#drawerTotal', c.custom ? 'Custom' : money(c.total));

    return c;
  }

  function renderAll() {
    renderPackages();
    renderFrequencies();
    renderSummary();
  }

  /* -------------------------------------------------------------- interaction */
  function selectCategory(cat) {
    state.cat = cat;
    if (cat === 'specialty' && Object.keys(state.specialty).length === 0) {
      state.specialty = { s1: 1 };
    }
    if (cat !== 'specialty' && cat !== 'holiday' && cat !== 'move' && cat !== 'deep') {
      state.pkg = 'b1';
    }
    if ((cat === 'deep' || cat === 'move') && !CATEGORIES[cat].items.some((i) => i.id === state.pkg)) {
      state.pkg = CATEGORIES[cat].items[1].id;
    }
    $$('.tab').forEach((t) => {
      const on = t.dataset.cat === cat;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    renderAll();
  }

  function toggleExtra(id) {
    if (state.extras[id] != null) delete state.extras[id];
    else state.extras[id] = 1;
    syncExtras();
    renderSummary();
  }

  function stepExtra(id, delta) {
    if (state.extras[id] == null) return;
    const item = EXTRAS.find((e) => e.id === id);
    const max = item && item.id === 'windows' ? 20 : 8;
    const next = Math.min(max, Math.max(1, (state.extras[id] || 1) + delta));
    state.extras[id] = next;
    syncExtras();
    renderSummary();
  }

  function stepSpecialty(id, delta) {
    if (state.specialty[id] == null) return;
    const next = Math.min(10, Math.max(1, (state.specialty[id] || 1) + delta));
    state.specialty[id] = next;
    renderPackages();
    renderSummary();
  }

  function bindEvents() {
    $$('.tab').forEach((tab) => {
      tab.addEventListener('click', () => selectCategory(tab.dataset.cat));
    });

    const pkgWrap = $('#packageOptions');
    if (pkgWrap) {
      pkgWrap.addEventListener('click', (e) => {
        const spq = e.target.closest('[data-spq]');
        if (spq) {
          stepSpecialty(spq.dataset.spq, Number(spq.dataset.delta));
          return;
        }
        const pkg = e.target.closest('[data-pkg]');
        if (!pkg) return;
        const id = pkg.dataset.pkg;
        if (state.cat === 'specialty') {
          if (state.specialty[id] != null) delete state.specialty[id];
          else state.specialty[id] = 1;
          renderPackages();
          renderSummary();
        } else {
          state.pkg = id;
          renderPackages();
          renderSummary();
        }
      });
    }

    const extrasGrid = $('#extrasGrid');
    if (extrasGrid) {
      extrasGrid.addEventListener('click', (e) => {
        const step = e.target.closest('[data-extra-step]');
        if (step) {
          stepExtra(step.dataset.extraStep, Number(step.dataset.delta));
          return;
        }
        const toggle = e.target.closest('.extra-toggle');
        if (!toggle) return;
        const card = toggle.closest('[data-extra]');
        if (card) toggleExtra(card.dataset.extra);
      });
    }

    $$('#freqGroup .freq').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.freq = btn.dataset.freq;
        renderFrequencies();
        renderSummary();
      });
    });

    const firstTime = $('#firstTime');
    if (firstTime) {
      firstTime.addEventListener('change', (e) => {
        state.firstTime = e.target.checked;
        renderSummary();
      });
    }

    $$('[data-holiday]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.holiday === 'beds' ? 'beds' : 'baths';
        const next = Math.min(8, Math.max(0, state[key] + Number(btn.dataset.delta)));
        state[key] = next;
        setText('#' + key + 'Count', next);
        const minus = $('[data-holiday="' + key + '"][data-delta="-1"]');
        if (minus) minus.disabled = next === 0;
        renderSummary();
      });
    });

    $$('[data-select-special]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (!$('#packageOptions')) return;
        e.preventDefault();
        selectCategory('holiday');
        const target = $('#quote');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    $$('[data-open-drawer]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openDrawer();
      });
    });

    $$('.check-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const which = tab.dataset.check;
        $$('.check-tab').forEach((t) => {
          const on = t === tab;
          t.classList.toggle('is-active', on);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        $$('.check-panel').forEach((p) => {
          p.hidden = p.dataset.panel !== which;
        });
      });
    });

    $$('.choice[data-window]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.window = btn.dataset.window;
        $$('.choice[data-window]').forEach((b) => b.classList.toggle('is-active', b === btn));
        const err = $('#windowError');
        if (err) err.classList.remove('is-on');
      });
    });

    $$('.choice[data-pay]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.pay = btn.dataset.pay;
        $$('.choice[data-pay]').forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });

    const drawerClose = $('#drawerClose');
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    const drawerScrim = $('#drawerScrim');
    if (drawerScrim) drawerScrim.addEventListener('click', closeDrawer);

    const form = $('#bookingForm');
    if (form) form.addEventListener('submit', submitBooking);

    const receiptEdit = $('#receiptEdit');
    if (receiptEdit) {
      receiptEdit.addEventListener('click', () => {
        setHidden('#receipt', true);
        setHidden('#bookingForm', false);
        setHidden('#drawerSummaryTop', false);
        setHidden('#drawerFoot', false);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const menu = $('#mobileMenuShell');
      if (menu && menu.classList.contains('is-open')) {
        closeMenu();
        return;
      }
      const shell = $('#drawerShell');
      if (shell && shell.classList.contains('is-open')) closeDrawer();
    });

    const phone = $('#bkPhone');
    if (phone) {
      phone.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^\d()+\-.\s]/g, '');
      });
    }

    /* ---- mobile menu ---- */
    const menuToggle = $('#menuToggle');
    if (menuToggle) menuToggle.addEventListener('click', openMenu);
    const menuClose = $('#menuClose');
    if (menuClose) menuClose.addEventListener('click', closeMenu);

    const menuShell = $('#mobileMenuShell');
    if (menuShell) {
      menuShell.addEventListener('click', (e) => {
        if (e.target === menuShell) closeMenu();
      });
    }

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 980) closeMenu();
    });
  }

  /* ------------------------------------------------------------------- menu */
  function openMenu() {
    const shell = $('#mobileMenuShell');
    if (!shell) return;
    closeDrawer();
    shell.classList.add('is-open');
    shell.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    const toggle = $('#menuToggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    const close = $('#menuClose');
    if (close) close.focus({ preventScroll: true });
  }

  function closeMenu() {
    const shell = $('#mobileMenuShell');
    if (!shell || !shell.classList.contains('is-open')) return;
    const focusWasInside = shell.contains(document.activeElement);
    shell.classList.remove('is-open');
    shell.setAttribute('aria-hidden', 'true');
    const toggle = $('#menuToggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (focusWasInside && toggle) toggle.focus({ preventScroll: true });
    const drawer = $('#drawerShell');
    if (!drawer || !drawer.classList.contains('is-open')) document.body.classList.remove('no-scroll');
  }

  /* ------------------------------------------------------------------ drawer */
  let lastFocus = null;

  function openDrawer() {
    const shell = $('#drawerShell');
    if (!shell) return;
    closeMenu();

    lastFocus = document.activeElement;
    renderSummary();
    shell.classList.add('is-open');
    shell.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    const bar = $('#stickyBar');
    if (bar) bar.classList.add('is-hidden');
    setHidden('#receipt', true);
    setHidden('#bookingForm', false);
    setHidden('#drawerSummaryTop', false);
    setHidden('#drawerFoot', false);
    const formError = $('#formError');
    if (formError) formError.classList.remove('is-on');
    setTimeout(() => {
      const first = $('#bkName');
      if (first) first.focus({ preventScroll: true });
    }, 340);
  }

  function closeDrawer() {
    const shell = $('#drawerShell');
    if (!shell || !shell.classList.contains('is-open')) return;
    shell.classList.remove('is-open');
    shell.setAttribute('aria-hidden', 'true');
    if (!document.body.classList.contains('no-scroll')) return;
    const menu = $('#mobileMenuShell');
    if (!menu || !menu.classList.contains('is-open')) document.body.classList.remove('no-scroll');
    const bar = $('#stickyBar');
    if (bar) bar.classList.remove('is-hidden');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function submitBooking(e) {
    e.preventDefault();
    const name = $('#bkName').value.trim();
    const address = $('#bkAddress').value.trim();
    const phone = $('#bkPhone').value.trim();
    const email = $('#bkEmail').value.trim();
    const date = $('#bkDate').value;
    const err = $('#formError');

    if (!name || !address || !phone || !email || !date) {
      err.textContent = 'Please complete your name, address, phone, email and preferred date.';
      err.classList.add('is-on');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) {
      err.textContent = 'That email doesn’t look right — double-check it so we can send your confirmation.';
      err.classList.add('is-on');
      return;
    }
    if (!state.window) {
      err.textContent = 'Choose an arrival window so we can hold your slot.';
      err.classList.add('is-on');
      const windowError = $('#windowError');
      if (windowError) windowError.classList.add('is-on');
      return;
    }
    err.classList.remove('is-on');

    const c = calculate();
    const ref = 'TB-' + Math.floor(1000 + Math.random() * 9000);

    setText('#rRef', ref);
    setText('#rName', name.split(' ')[0] || name);
    setText('#rPackage', c.label + (c.meta ? ' — ' + c.meta : ''));
    setText('#rDate', formatDate(date));
    setText('#rWindow', state.window);
    setText('#rAddress', address);
    setText('#rTotal', c.custom ? 'Custom quote' : money(c.total));
    setText('#rDeposit', '$25.00 ' + payLabel(state.pay));
    setText('#rDue', c.custom ? 'Confirmed after walkthrough' : money(Math.max(0, c.total - 25)));

    setHidden('#bookingForm', true);
    setHidden('#drawerSummaryTop', true);
    setHidden('#drawerFoot', true);
    setHidden('#receipt', false);
    const scroll = $('#drawerScroll');
    if (scroll) scroll.scrollTop = 0;
  }

  function payLabel(pay) {
    const map = {
      apple: 'via Apple Pay',
      card: 'via Card',
      cashapp: 'via Cash App',
      zelle: 'via Zelle',
    };
    return map[pay] || 'via Card';
  }

  function formatDate(value) {
    if (!value) return '—';
    const d = new Date(value + 'T12:00:00');
    if (isNaN(d)) return value;
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  }

  /* ------------------------------------------------------------------- init */
  function init() {
    const hasBuilder = !!$('#packageOptions');

    if (hasBuilder) {
      buildExtras();
      renderAll();
    } else {
      renderSummary();
    }

    /* min date = today */
    const dateInput = $('#bkDate');
    if (dateInput) {
      const t = new Date();
      const iso = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
      dateInput.min = iso;
    }

    bindEvents();

    /* ?special=holiday → pre-select the seasonal offer on the quote page */
    if (hasBuilder) {
      const params = new URLSearchParams(window.location.search);
      if (params.get('special') === 'holiday') selectCategory('holiday');
    }

    /* reveal on scroll */
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
      );
      $$('.reveal').forEach((el) => io.observe(el));
    } else {
      $$('.reveal').forEach((el) => el.classList.add('is-in'));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
