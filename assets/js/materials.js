/* ============================================================
   MATERIALS EXPLORER: /materials

   !!! PLACEHOLDER DATA !!!
   Every name, weight, composition, roll width, colour and rating below
   is an illustrative placeholder. Replace with the owner's real
   materials before this page goes live, then set PLACEHOLDER = false.
   ============================================================ */
(function () {
  'use strict';

  var PLACEHOLDER = true;
  var TEX = '/assets/images/materials/';

  var MATERIALS = [
    // ── CANVAS ───────────────────────────────────────────────────
    {
      id: 'heavy-canvas', family: 'canvas', name: 'Heavyweight Canvas', texture: 'tex-canvas-heavy.webp',
      tagline: 'Built for the road and the factory floor.',
      about: 'A dense, heavy canvas for jobs that get dragged, strapped down and driven through all weather. It shrugs off abrasion and keeps its shape under load.',
      weight: '650 gsm', composition: 'Polyester / cotton blend', width: '1.5 m and 2 m rolls',
      ratings: { waterproof: 3, breathable: 4, uv: 4, toughness: 5 },
      best: [['Truck tarpaulins', '/page-1/transport'], ['Bakkie covers', '/bakkie-covers'], ['Industrial covers', '/page-1/industrial']],
      care: 'Brush off dirt once dry. Re-proof with a canvas waterproofing spray once a year.',
      products: ['truck', 'bakkie'],
      colours: [['Olive', '#5d6340'], ['Khaki', '#8a7d55'], ['Charcoal', '#3c3f44'], ['Navy', '#1e2a44'], ['Black', '#1d1d1f']]
    },
    {
      id: 'ripstop-canvas', family: 'canvas', name: 'UV-Treated Ripstop Canvas', texture: 'tex-canvas-ripstop.webp',
      tagline: 'Light, strong, and stops a tear in its tracks.',
      about: 'A reinforcement grid is woven into the fabric, so a small snag stays small instead of running. UV-treated for covers that live outside all year.',
      weight: '400 gsm', composition: 'Polyester ripstop, UV-treated', width: '1.5 m rolls',
      ratings: { waterproof: 3, breathable: 4, uv: 5, toughness: 3 },
      best: [['Caravan covers', '/page-1/leisure'], ['Household covers', '/page-1/household'], ['Shade structures', '/shade-structures']],
      care: 'Never fold it away wet. Mild soap and a soft brush for marks.',
      products: ['caravan', 'braai'],
      colours: [['Charcoal', '#45484e'], ['Stone', '#b4ab98'], ['Silver Grey', '#9aa0a6'], ['Forest', '#2f4a3a'], ['Navy', '#22304d']]
    },
    {
      id: 'marine-canvas', family: 'canvas', name: 'Marine Canvas', texture: 'tex-canvas-marine.webp',
      tagline: 'Made for salt air and a summer on the water.',
      about: 'A tight, smooth weave that sheds spray, resists salt and holds its colour in strong sun. It breathes, so damp doesn\'t get trapped against your seats.',
      weight: '300 gsm', composition: 'Solution-dyed acrylic', width: '1.5 m rolls',
      ratings: { waterproof: 4, breathable: 4, uv: 5, toughness: 3 },
      best: [['Boat covers', '/page-1/nautical'], ['Side enclosures', '/page-1/nautical'], ['How to measure a boat', '/how-to-measure-a-boat-cover']],
      care: 'Rinse off salt with fresh water. Keep bleach away from it.',
      products: ['boat'],
      colours: [['Navy', '#1b2a4a'], ['Charcoal', '#3a3d42'], ['Burgundy', '#5e1f2b'], ['Pacific Blue', '#2a5d8a'], ['Toast', '#a68a64'], ['Grey', '#8b9096']]
    },
    {
      id: 'tent-canvas', family: 'canvas', name: 'Proofed Tent Canvas', texture: 'tex-canvas-tent.webp',
      tagline: 'Breathes on a hot day, sheds rain on a wet one.',
      about: 'The classic tent fabric. It stays cooler than nylon in the sun, lets condensation out, and when something gives, it can be repaired.',
      weight: '380 gsm', composition: 'Poly-cotton, water-repellent finish', width: '1.8 m rolls',
      ratings: { waterproof: 3, breathable: 5, uv: 4, toughness: 3 },
      best: [['Tents', '/tents'], ['Caravan tents', '/page-1/leisure'], ['Tent repairs', '/repair']],
      care: 'Dry it fully before packing. Re-proof yearly with a canvas waterproofing spray.',
      products: ['tent', 'caravan'],
      colours: [['Sand', '#cdb88f'], ['Olive', '#6b6a45'], ['Stone', '#a99f8a'], ['Ivory', '#e8e0cc']]
    },
    {
      id: 'duck-canvas', family: 'canvas', name: 'Cotton Duck Canvas', texture: 'tex-canvas-duck.webp',
      tagline: 'Natural, honest canvas with a classic look.',
      about: 'A traditional cotton canvas that softens and wears in with use. A good fit for covers that live under a roof and bags that get carried a lot.',
      weight: '340 gsm', composition: '100% cotton', width: '1.5 m rolls',
      ratings: { waterproof: 2, breathable: 5, uv: 3, toughness: 3 },
      best: [['Furniture & braai covers', '/page-1/household'], ['Storage bags', '/page-1/household'], ['Repairs', '/repair']],
      care: 'Spot clean with mild soap. Keep it dry when stored.',
      products: ['braai', 'tent'],
      colours: [['Natural', '#d8ccb0'], ['Rust', '#9a4a32'], ['Olive', '#5b5e3c'], ['Navy', '#26324d'], ['Black', '#222224']]
    },
    // ── PVC ──────────────────────────────────────────────────────
    {
      id: 'heavy-pvc', family: 'pvc', name: 'Heavy-Duty PVC Tarpaulin', texture: 'tex-pvc-heavy.webp',
      tagline: 'Fully waterproof and built for the long haul.',
      about: 'A polyester scrim coated on both sides in PVC. Nothing gets through it, it wipes clean, and it takes the strain of being strapped down on a moving truck.',
      weight: '650 gsm', composition: 'PVC-coated polyester scrim', width: '2.5 m rolls',
      ratings: { waterproof: 5, breathable: 1, uv: 4, toughness: 5 },
      best: [['Truck tarpaulins', '/page-1/transport'], ['Branded truck curtains', '/branded-truck-curtains'], ['Bakkie covers', '/bakkie-covers']],
      care: 'Wipe down with soapy water. Let it dry before rolling up.',
      products: ['truck', 'bakkie'],
      colours: [['Royal Blue', '#1f4e9c'], ['Red', '#b3262b'], ['Green', '#24613a'], ['Yellow', '#e0b21c'], ['White', '#ecece7'], ['Grey', '#7d8187'], ['Black', '#1d1d1f']]
    },
    {
      id: 'light-pvc', family: 'pvc', name: 'Lightweight PVC', texture: 'tex-pvc-light.webp',
      tagline: 'Waterproof, wipe-clean and easy to handle.',
      about: 'A lighter PVC that\'s still fully waterproof but much easier to put on and take off every day. Our go-to for pool covers.',
      weight: '450 gsm', composition: 'PVC-coated polyester', width: '2 m rolls',
      ratings: { waterproof: 5, breathable: 1, uv: 4, toughness: 3 },
      best: [['Pool covers', '/pool-covers'], ['Household covers', '/page-1/household'], ['Equipment covers', '/page-1/sport']],
      care: 'Hose off leaves and dirt. Keep strong pool chemicals off the fabric.',
      products: ['pool', 'braai'],
      colours: [['Pool Blue', '#1f78b4'], ['Charcoal', '#3f4247'], ['Beige', '#cdbd9c'], ['Green', '#2e6b45'], ['White', '#efefe9']]
    },
    {
      id: 'clear-pvc', family: 'pvc', name: 'Clear PVC', texture: 'tex-pvc-clear.webp', translucent: 0.35,
      tagline: 'Keep the weather out and the view in.',
      about: 'A flexible clear sheet for roll-down patio panels and windows in boat enclosures. Lets the light through, keeps the wind and rain out.',
      weight: '0.5 mm', composition: 'Flexible clear PVC', width: '1.4 m rolls',
      ratings: { waterproof: 5, breathable: 0, uv: 3, toughness: 3 },
      best: [['Patio side panels', '/shade-structures'], ['Boat enclosures', '/page-1/nautical']],
      care: 'Clean with plain water and a soft cloth. Never roll it up with grit on it.',
      products: ['patio', 'boat'],
      colours: [['Clear', '#e9f1f5'], ['Smoke tint', '#7f8a91']]
    },
    {
      id: 'welding-pvc', family: 'pvc', name: 'Welding Curtain PVC', texture: 'tex-pvc-welding.webp', translucent: 0.7,
      tagline: 'Tinted to screen welding light from people walking past.',
      about: 'A tinted, translucent PVC for welding bays. You can still see through it to the work behind, but the glare is cut down for everyone outside the bay.',
      weight: '0.4 mm', composition: 'Tinted transparent PVC', width: '1.4 m rolls',
      ratings: { waterproof: 4, breathable: 0, uv: 3, toughness: 4 },
      best: [['Welding curtains', '/welding-curtains'], ['Industrial screens', '/page-1/industrial']],
      care: 'Wipe down with soapy water. Replace panels that are scorched through.',
      products: ['curtain'],
      colours: [['Red', '#b52a2a'], ['Orange', '#d9641c'], ['Green', '#2f7a46'], ['Dark Green', '#1f4a30']]
    }
  ];

  var RATING_LABELS = { waterproof: 'Waterproof', breathable: 'Breathable', uv: 'UV resistance', toughness: 'Toughness' };
  var PRODUCT_LABELS = { boat: 'Boat', bakkie: 'Bakkie', caravan: 'Caravan', truck: 'Truck', tent: 'Tent', braai: 'Braai', pool: 'Pool', curtain: 'Welding bay', patio: 'Patio' };

  /* ── Product illustrations: [neutral parts, fabric parts] in a 400x240 box ── */
  var N = 'class="pv-n"', D = 'class="pv-d"';
  var SCENES = {
    boat: ['<line ' + D + ' x1="30" y1="198" x2="380" y2="198"/><circle ' + N + ' cx="140" cy="206" r="14"/><circle ' + N + ' cx="178" cy="206" r="14"/><path ' + N + ' d="M44 150 L372 150 Q352 180 300 184 L74 184 Q50 180 44 150 Z"/><rect ' + N + ' x="22" y="120" width="16" height="44" rx="4"/>',
           '<path d="M40 152 Q38 98 118 88 L296 84 Q362 88 376 136 L376 152 Z"/>',
           '<path ' + D + ' d="M120 88 L120 152 M200 86 L200 152 M280 85 L280 152" stroke-dasharray="3 6"/>'],
    bakkie: ['<path ' + N + ' d="M40 150 L40 118 Q42 98 70 96 L120 94 L160 60 L215 58 L215 150 Z"/><path ' + N + ' d="M30 150 L372 150 L372 176 L30 176 Z"/><circle ' + D + ' cx="100" cy="178" r="22"/><circle ' + D + ' cx="300" cy="178" r="22"/><path class="pv-g" d="M168 66 L210 64 L210 94 L140 96 Z"/>',
             '<path d="M218 92 L366 92 Q372 92 372 98 L372 150 L218 150 Z"/>',
             '<path ' + D + ' d="M260 92 L260 150 M310 92 L310 150" stroke-dasharray="3 6"/>'],
    caravan: ['<line ' + D + ' x1="20" y1="168" x2="70" y2="168"/><circle ' + D + ' cx="210" cy="184" r="20"/><rect ' + N + ' x="190" y="168" width="40" height="8"/>',
              '<path d="M70 176 L70 74 Q72 44 110 42 L318 40 Q360 42 366 84 L366 176 Z"/>',
              '<path ' + D + ' d="M140 42 L140 176 M260 40 L260 176" stroke-dasharray="3 6"/>'],
    truck: ['<path ' + N + ' d="M284 70 L340 70 Q372 74 378 110 L380 172 L284 172 Z"/><path class="pv-g" d="M300 82 L338 82 Q360 86 364 110 L300 110 Z"/><circle ' + D + ' cx="90" cy="184" r="20"/><circle ' + D + ' cx="138" cy="184" r="20"/><circle ' + D + ' cx="330" cy="184" r="20"/><rect ' + N + ' x="24" y="164" width="260" height="10"/>',
            '<path d="M24 44 L278 44 L278 164 L24 164 Z"/>',
            '<path ' + D + ' d="M66 44 L66 164 M108 44 L108 164 M150 44 L150 164 M192 44 L192 164 M234 44 L234 164" stroke-dasharray="2 5"/>'],
    tent: ['<line ' + D + ' x1="30" y1="190" x2="370" y2="190"/><line ' + D + ' x1="200" y1="18" x2="200" y2="40"/>',
           '<path d="M200 36 L340 188 L60 188 Z"/>',
           '<path class="pv-door" d="M200 120 L232 188 L168 188 Z"/><path ' + D + ' d="M200 36 L140 188 M200 36 L260 188" stroke-dasharray="3 6"/>'],
    braai: ['<path ' + D + ' d="M168 176 L150 222 M232 176 L250 222 M200 180 L200 222"/><line ' + D + ' x1="120" y1="224" x2="280" y2="224"/>',
            '<path d="M124 182 Q120 72 200 66 Q280 72 276 182 Z"/>',
            '<path ' + D + ' d="M124 168 Q200 178 276 168" stroke-dasharray="3 6"/>'],
    pool: ['<rect ' + N + ' x="30" y="30" width="340" height="180" rx="14"/>',
           '<path d="M80 120 Q80 60 170 62 Q250 64 270 92 Q300 70 330 96 Q350 140 300 168 Q230 190 150 178 Q80 170 80 120 Z"/>',
           '<path ' + D + ' d="M110 100 L320 150 M100 140 L280 100" stroke-dasharray="3 8" opacity=".5"/>'],
    curtain: ['<line ' + D + ' x1="20" y1="30" x2="380" y2="30"/><line ' + D + ' x1="20" y1="214" x2="380" y2="214"/>',
              '<path d="M34 34 L144 34 L144 210 L34 210 Z M148 34 L258 34 L258 210 L148 210 Z M262 34 L372 34 L372 210 L262 210 Z"/>',
              '<path ' + D + ' d="M60 34 L60 210 M90 34 L90 210 M118 34 L118 210 M174 34 L174 210 M204 34 L204 210 M232 34 L232 210 M288 34 L288 210 M318 34 L318 210 M346 34 L346 210" stroke-dasharray="1 7" opacity=".6"/>'],
    patio: ['<path ' + N + ' d="M20 40 L380 40 L380 56 L20 56 Z"/><rect ' + N + ' x="24" y="56" width="10" height="160"/><rect ' + N + ' x="195" y="56" width="10" height="160"/><rect ' + N + ' x="366" y="56" width="10" height="160"/><line ' + D + ' x1="10" y1="216" x2="390" y2="216"/><path class="pv-g" d="M60 150 Q90 90 120 150 Z M260 160 Q300 100 330 160 Z"/>',
            '<path d="M34 58 L195 58 L195 200 L34 200 Z M205 58 L366 58 L366 200 L205 200 Z"/>',
            '<path ' + D + ' d="M34 200 L195 200 M205 200 L366 200" stroke-width="5"/>']
  };

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  var root = document.querySelector('[data-materials]');
  if (!root) return;

  var state = { family: 'canvas', material: null, colour: 0, product: null };
  var rail = root.querySelector('[data-mx-rail]');
  var fabric = root.querySelector('[data-mx-fabric]');
  var lens = root.querySelector('[data-mx-lens]');
  var swatches = root.querySelector('[data-mx-swatches]');
  var scene = root.querySelector('[data-mx-scene]');
  var productTabs = root.querySelector('[data-mx-products]');
  var info = root.querySelector('[data-mx-info]');
  var shown = root.querySelector('[data-mx-shown]');

  if (PLACEHOLDER) {
    var banner = root.querySelector('[data-mx-placeholder]');
    if (banner) banner.hidden = false;
  }

  function byFamily(f) { return MATERIALS.filter(function (m) { return m.family === f; }); }
  function current() { return MATERIALS.filter(function (m) { return m.id === state.material; })[0]; }

  function renderRail() {
    rail.innerHTML = '';
    byFamily(state.family).forEach(function (m) {
      var b = el('button', 'mx-card');
      b.type = 'button';
      b.setAttribute('aria-pressed', String(m.id === state.material));
      b.style.setProperty('--c', m.colours[0][1]);
      b.style.setProperty('--tex', 'url(' + TEX + m.texture + ')');
      if (m.translucent) { b.classList.add('is-translucent'); b.style.setProperty('--a', Math.round(m.translucent * 100) + '%'); }
      b.innerHTML = '<span class="mx-card__swatch" aria-hidden="true"></span><span class="mx-card__name">' + m.name + '</span><span class="mx-card__meta">' + m.weight + ' · ' + m.colours.length + ' colours</span>';
      b.addEventListener('click', function () { selectMaterial(m.id); });
      rail.appendChild(b);
    });
  }

  function selectFamily(f) {
    state.family = f;
    var sw = root.querySelector('.mx-switch');
    if (sw) sw.setAttribute('data-family', f);
    root.querySelectorAll('[data-mx-family]').forEach(function (t) {
      t.setAttribute('aria-pressed', String(t.getAttribute('data-mx-family') === f));
    });
    selectMaterial(byFamily(f)[0].id);
  }

  function selectMaterial(id) {
    state.material = id;
    state.colour = 0;
    var m = current();
    state.product = m.products[0];
    renderRail();
    fabric.style.setProperty('--tex', 'url(' + TEX + m.texture + ')');
    lens.style.setProperty('--tex', 'url(' + TEX + m.texture + ')');
    root.style.setProperty('--mx-a', Math.round((m.translucent || 1) * 100) + '%');
    fabric.classList.toggle('is-translucent', !!m.translucent);
    lens.classList.toggle('is-translucent', !!m.translucent);
    renderSwatches();
    renderProducts();
    renderInfo();
    applyColour();
    root.classList.remove('is-switching');
    void root.offsetWidth;
    root.classList.add('is-switching');
  }

  function renderSwatches() {
    var m = current();
    swatches.innerHTML = '';
    m.colours.forEach(function (c, i) {
      var b = el('button', 'mx-swatch');
      b.type = 'button';
      b.style.setProperty('--c', c[1]);
      b.setAttribute('aria-label', c[0]);
      b.setAttribute('aria-pressed', String(i === state.colour));
      b.title = c[0];
      b.addEventListener('click', function () {
        state.colour = i;
        swatches.querySelectorAll('.mx-swatch').forEach(function (s, j) { s.setAttribute('aria-pressed', String(j === i)); });
        b.classList.remove('is-pop'); void b.offsetWidth; b.classList.add('is-pop');
        applyColour();
        renderInfo();
      });
      swatches.appendChild(b);
    });
  }

  function renderProducts() {
    var m = current();
    productTabs.innerHTML = '';
    m.products.forEach(function (p) {
      var b = el('button', 'mx-product-tab', PRODUCT_LABELS[p]);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(p === state.product));
      b.addEventListener('click', function () {
        state.product = p;
        productTabs.querySelectorAll('button').forEach(function (t) { t.setAttribute('aria-pressed', String(t === b)); });
        drawScene();
      });
      productTabs.appendChild(b);
    });
    productTabs.hidden = m.products.length < 2;
    drawScene();
  }

  function drawScene() {
    var m = current();
    var s = SCENES[state.product];
    var op = m.translucent ? m.translucent : 1;
    scene.innerHTML =
      '<svg viewBox="0 0 400 240" role="img" aria-label="' + PRODUCT_LABELS[state.product] + ' shown in ' + m.name + '">' +
      '<defs><pattern id="mx-tex" patternUnits="userSpaceOnUse" width="96" height="96"><image href="' + TEX + m.texture + '" width="96" height="96" preserveAspectRatio="none"/></pattern></defs>' +
      s[0] +
      '<g class="pv-fab" style="fill-opacity:' + op + '">' + s[1] + '</g>' +
      '<g class="pv-tex" style="opacity:' + (m.translucent ? 0.12 : 0.14) + '">' + s[1] + '</g>' +
      (s[2] || '') +
      '</svg>';
    scene.classList.remove('is-in'); void scene.offsetWidth; scene.classList.add('is-in');
  }

  function applyColour() {
    var m = current();
    var c = m.colours[state.colour];
    root.style.setProperty('--mx-colour', c[1]);
    shown.textContent = c[0] + ' · ' + m.name;
  }

  function dots(n) {
    var h = '';
    for (var i = 1; i <= 5; i++) h += '<span class="mx-dot' + (i <= n ? ' is-on' : '') + '" style="--i:' + i + '"></span>';
    return h;
  }

  function renderInfo() {
    var m = current();
    var c = m.colours[state.colour];
    var ratings = Object.keys(RATING_LABELS).map(function (k) {
      return '<div class="mx-rating"><span class="mx-rating__label">' + RATING_LABELS[k] + '</span><span class="mx-rating__dots" role="img" aria-label="' + m.ratings[k] + ' out of 5">' + dots(m.ratings[k]) + '</span></div>';
    }).join('');
    var best = m.best.map(function (b) { return '<li><a href="' + b[1] + '">' + b[0] + '</a></li>'; }).join('');
    var msg = 'Hi Canvas & Allied, I\'d like a quote in ' + c[0] + ' ' + m.name + '. Here are some details and photos:';
    info.innerHTML =
      '<p class="mx-info__family">' + (m.family === 'pvc' ? 'PVC' : 'Canvas') + '</p>' +
      '<h3 class="mx-info__name">' + m.name + '</h3>' +
      '<p class="mx-info__tagline">' + m.tagline + '</p>' +
      '<p class="mx-info__about">' + m.about + '</p>' +
      '<div class="mx-ratings">' + ratings + '</div>' +
      '<dl class="mx-facts"><dt>Weight</dt><dd>' + m.weight + '</dd><dt>Made from</dt><dd>' + m.composition + '</dd><dt>Roll width</dt><dd>' + m.width + '</dd><dt>Colours</dt><dd>' + m.colours.map(function (x) { return x[0]; }).join(', ') + '</dd></dl>' +
      '<p class="mx-info__sub">Best for</p><ul class="detail-related mx-best">' + best + '</ul>' +
      '<p class="mx-info__care"><strong>Care:</strong> ' + m.care + '</p>' +
      '<a class="btn btn--primary mx-cta" target="_blank" rel="noopener" href="https://wa.me/27414533231?text=' + encodeURIComponent(msg) + '">Get a quote in ' + c[0] + '</a>';
  }

  /* Magnifier lens over the fabric panel */
  function moveLens(e) {
    var r = fabric.getBoundingClientRect();
    var x = e.clientX - r.left, y = e.clientY - r.top;
    if (x < 0 || y < 0 || x > r.width || y > r.height) { lens.classList.remove('is-on'); return; }
    lens.classList.add('is-on');
    lens.style.transform = 'translate(' + (x - 70) + 'px,' + (y - 70) + 'px)';
    lens.style.backgroundPosition = (-x * 3 + 70) + 'px ' + (-y * 3 + 70) + 'px, 0 0';
  }
  fabric.addEventListener('pointermove', moveLens);
  fabric.addEventListener('pointerleave', function () { lens.classList.remove('is-on'); });

  root.querySelectorAll('[data-mx-family]').forEach(function (t) {
    t.addEventListener('click', function () { selectFamily(t.getAttribute('data-mx-family')); });
  });

  selectFamily('canvas');
})();
