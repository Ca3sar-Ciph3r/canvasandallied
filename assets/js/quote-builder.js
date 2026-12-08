/* ============================================================
   QUOTE BUILDER: /custom-cover-cost
   Builds a WhatsApp quote request and explains what drives the price.

   PRICE RANGES: fill in [min, max] in rand per size tier once the
   owner has confirmed them. While a tier is null the tool says the
   job is quoted individually. Never put a guess in here.
   ============================================================ */
(function () {
  'use strict';

  var PRICES = {
    boat:      { small: null, medium: null, large: null },
    caravan:   { small: null, medium: null, large: null },
    bakkie:    { small: null, medium: null, large: null },
    truck:     { small: null, medium: null, large: null },
    pool:      { small: null, medium: null, large: null },
    household: { small: null, medium: null, large: null },
    shade:     { small: null, medium: null, large: null },
    welding:   { small: null, medium: null, large: null },
    tent:      { small: null, medium: null, large: null },
    repair:    { small: null, medium: null, large: null }
  };

  var TYPES = {
    boat:      { label: 'Boat cover',                  tiers: ['Under 5 m', '5 to 7 m', 'Over 7 m'] },
    caravan:   { label: 'Caravan or trailer cover',    tiers: ['Small trailer', 'Caravan up to 5 m', 'Large caravan or motorhome'] },
    bakkie:    { label: 'Bakkie load cover',           tiers: ['Single cab', 'Extended cab', 'Double cab'] },
    truck:     { label: 'Truck tarpaulin or curtain',  tiers: ['Small truck', 'Medium truck', 'Large truck or trailer'] },
    pool:      { label: 'Pool cover',                  tiers: ['Small pool', 'Medium pool', 'Large pool'] },
    household: { label: 'Patio, furniture or braai cover', tiers: ['Single item', 'Patio set', 'Several items'] },
    shade:     { label: 'Shade structure or carport',  tiers: ['Single carport', 'Double carport', 'Larger area'] },
    welding:   { label: 'Welding curtain or screen',   tiers: ['One bay', 'Two or three bays', 'Larger installation'] },
    tent:      { label: 'Tent (new)',                  tiers: ['Small', 'Medium', 'Large'] },
    repair:    { label: 'Repair',                      tiers: ['Small repair (zip, patch)', 'Medium (seams, eyelets)', 'Large (panel replacement)'] }
  };

  var EXTRAS = {
    zips:     'zips or access panels',
    windows:  'clear windows',
    straps:   'straps or tie-downs',
    logo:     'logo or branding',
    measure:  'an on-site measuring visit',
    delivery: 'delivery outside Gqeberha'
  };

  var form = document.querySelector('[data-quote-form]');
  if (!form) return;

  var tierWrap = form.querySelector('[data-tier-choices]');
  var out = {
    title: document.querySelector('[data-q-title]'),
    price: document.querySelector('[data-q-price]'),
    note: document.querySelector('[data-q-note]'),
    drivers: document.querySelector('[data-q-drivers]'),
    wa: document.querySelector('[data-q-wa]'),
    mail: document.querySelector('[data-q-mail]')
  };

  function rand(n) {
    return 'R' + Math.round(n).toLocaleString('en-ZA').replace(/,/g, ' ');
  }

  function renderTiers(type) {
    var current = (form.querySelector('input[name="tier"]:checked') || {}).value;
    tierWrap.innerHTML = '';
    var labels = TYPES[type] ? TYPES[type].tiers : ['Small', 'Medium', 'Large'];
    ['small', 'medium', 'large'].forEach(function (key, i) {
      var lab = document.createElement('label');
      lab.className = 'tool-choice';
      var inp = document.createElement('input');
      inp.type = 'radio'; inp.name = 'tier'; inp.value = key;
      if (key === current) inp.checked = true;
      var span = document.createElement('span');
      span.textContent = labels[i];
      lab.appendChild(inp); lab.appendChild(span);
      tierWrap.appendChild(lab);
    });
  }

  function val(name) {
    var el = form.querySelector('[name="' + name + '"]:checked') || form.querySelector('[name="' + name + '"]:not([type="radio"]):not([type="checkbox"])');
    return el ? el.value.trim() : '';
  }

  function update() {
    var type = val('type');
    var tier = val('tier');
    var material = val('material');
    var extras = Array.prototype.map.call(form.querySelectorAll('input[name="extras"]:checked'), function (c) { return c.value; });
    var length = val('length'), width = val('width');
    var town = val('town'), notes = val('notes'), name = val('name'), timing = val('timing');

    if (!type) {
      out.title.textContent = 'Pick what you need to get started';
      out.price.textContent = '';
      out.note.textContent = 'Your summary and quote request will build here as you go.';
      out.drivers.innerHTML = '';
      out.wa.hidden = true; out.mail.hidden = true;
      return;
    }

    var t = TYPES[type];
    var tierLabel = tier ? t.tiers[['small', 'medium', 'large'].indexOf(tier)] : '';
    out.title.textContent = t.label + (tierLabel ? ' · ' + tierLabel : '');

    var range = tier && PRICES[type] ? PRICES[type][tier] : null;
    if (range && range.length === 2) {
      out.price.textContent = rand(range[0]) + ' to ' + rand(range[1]);
      out.note.textContent = 'A rough guide for a standard job of this size. Your actual price depends on the details below, and we confirm it before we start.';
    } else {
      out.price.textContent = 'Quoted individually';
      out.note.textContent = 'Every job we do is made to measure, so we price this one from your details. You\'ll usually hear back within one business day.';
    }

    // What drives the price
    var d = [];
    d.push(type === 'repair'
      ? 'How much damage there is and how much fabric needs replacing'
      : 'Size: a bigger cover uses more fabric and more sewing time');
    if (material === 'pvc') d.push('PVC-coated fabric: fully waterproof and easy to clean');
    else if (material === 'canvas') d.push('Canvas: breathes, so damp doesn\'t get trapped underneath');
    else d.push('Material: we\'ll recommend canvas or PVC for how you use it');
    if (type === 'boat' || type === 'caravan' || type === 'pool' || type === 'tent') d.push('Shape: curves, cut-outs and fittings take more time than straight edges');
    extras.forEach(function (x) { if (EXTRAS[x]) d.push('Includes ' + EXTRAS[x]); });
    if (timing === 'urgent') d.push('Urgent timing: tell us your deadline and we\'ll say honestly if we can make it');
    out.drivers.innerHTML = '';
    d.forEach(function (line) { var li = document.createElement('li'); li.textContent = line; out.drivers.appendChild(li); });

    // Message
    var lines = ['Hi Canvas & Allied, I\'d like a quote.', '', 'What: ' + t.label + (tierLabel ? ' (' + tierLabel + ')' : '')];
    if (length || width) lines.push('Size: ' + (length || '?') + ' m x ' + (width || '?') + ' m');
    if (material) lines.push('Material: ' + ({ canvas: 'Canvas', pvc: 'PVC', unsure: 'Not sure, please advise' })[material]);
    if (extras.length) lines.push('Extras: ' + extras.map(function (x) { return EXTRAS[x]; }).join(', '));
    if (timing) lines.push('Timing: ' + ({ flexible: 'No rush', soon: 'Within 2 weeks', urgent: 'Urgent' })[timing]);
    if (town) lines.push('Area: ' + town);
    if (notes) lines.push('Notes: ' + notes);
    if (name) lines.push('', 'Thanks, ' + name);
    lines.push('', '(I\'ll send photos in this chat.)');
    var msg = lines.join('\n');

    out.wa.href = 'https://wa.me/27414533231?text=' + encodeURIComponent(msg);
    out.mail.href = 'mailto:sales@canvasandallied.co.za?subject=' + encodeURIComponent('Quote request: ' + t.label) + '&body=' + encodeURIComponent(msg.replace('(I\'ll send photos in this chat.)', '(I\'ll attach photos.)'));
    out.wa.hidden = false; out.mail.hidden = false;
  }

  form.addEventListener('change', function (e) {
    if (e.target.name === 'type') renderTiers(e.target.value);
    update();
  });
  form.addEventListener('input', update);
  form.addEventListener('submit', function (e) { e.preventDefault(); });

  renderTiers(val('type'));
  update();
})();
