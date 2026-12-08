/* ============================================================
   BOAT MEASURING GUIDE: /how-to-measure-a-boat-cover
   Highlights each dimension on the diagram as its field is used,
   and builds a WhatsApp message with the measurements.
   ============================================================ */
(function () {
  'use strict';

  var form = document.querySelector('[data-measure-form]');
  if (!form) return;

  var out = {
    summary: document.querySelector('[data-m-summary]'),
    wa: document.querySelector('[data-m-wa]'),
    mail: document.querySelector('[data-m-mail]'),
    status: document.querySelector('[data-m-status]')
  };

  function highlight(key) {
    document.querySelectorAll('[data-dim]').forEach(function (el) {
      el.classList.toggle('is-active', el.getAttribute('data-dim') === key);
    });
    document.querySelectorAll('[data-tip]').forEach(function (el) {
      el.classList.toggle('is-active', el.getAttribute('data-tip') === key);
    });
  }

  form.querySelectorAll('[data-for-dim]').forEach(function (input) {
    var key = input.getAttribute('data-for-dim');
    input.addEventListener('focus', function () { highlight(key); });
    input.addEventListener('mouseenter', function () { highlight(key); });
  });

  function v(name) {
    var el = form.querySelector('[name="' + name + '"]:checked') || form.querySelector('[name="' + name + '"]:not([type="radio"]):not([type="checkbox"])');
    return el ? el.value.trim() : '';
  }

  function feet(m) {
    var n = parseFloat(String(m).replace(',', '.'));
    if (!n) return '';
    var totalIn = Math.round(n * 39.3701);
    return ' (' + Math.floor(totalIn / 12) + "' " + (totalIn % 12) + '")';
  }

  var LABELS = {
    type: { ski: 'Ski boat / bowrider', console: 'Centre console', cabin: 'Cabin boat', inflatable: 'Inflatable / rubber duck', other: 'Other' },
    stored: { trailer: 'On a trailer', mooring: 'On a mooring or in the water', roof: 'Under a roof' },
    motor: { outboard: 'Outboard', inboard: 'Inboard / sterndrive', none: 'No motor' }
  };

  function update() {
    var A = v('length'), B = v('beam'), C = v('height');
    var fittings = Array.prototype.map.call(form.querySelectorAll('input[name="fittings"]:checked'), function (c) { return c.value; });
    var rows = [];
    if (A) rows.push(['A · Length', A + ' m' + feet(A)]);
    if (B) rows.push(['B · Beam', B + ' m' + feet(B)]);
    if (C) rows.push(['C · Height', C + ' m' + feet(C)]);
    if (v('type')) rows.push(['Boat', LABELS.type[v('type')]]);
    if (v('make')) rows.push(['Make / model', v('make')]);
    if (v('motor')) rows.push(['Motor', LABELS.motor[v('motor')] + (v('covermotor') === 'yes' ? ', cover the motor too' : '')]);
    if (v('stored')) rows.push(['Kept', LABELS.stored[v('stored')]]);
    if (fittings.length) rows.push(['Fittings', fittings.join(', ')]);

    out.summary.innerHTML = '';
    if (!rows.length) {
      var p = document.createElement('p');
      p.className = 'tool-result__empty';
      p.textContent = 'Your measurements will show here as you fill them in.';
      out.summary.appendChild(p);
    } else {
      var dl = document.createElement('dl');
      dl.className = 'measure-summary';
      rows.forEach(function (r) {
        var dt = document.createElement('dt'); dt.textContent = r[0];
        var dd = document.createElement('dd'); dd.textContent = r[1];
        dl.appendChild(dt); dl.appendChild(dd);
      });
      out.summary.appendChild(dl);
    }

    var ready = A && B;
    out.status.textContent = ready
      ? 'That\'s enough for a quote. Send it with your photos.'
      : 'Length (A) and beam (B) are the minimum we need to quote.';

    var lines = ['Hi Canvas & Allied, I\'d like a quote for a boat cover.', ''];
    rows.forEach(function (r) { lines.push(r[0].replace(' · ', ' ') + ': ' + r[1]); });
    if (v('town')) lines.push('Area: ' + v('town'));
    if (v('notes')) lines.push('Notes: ' + v('notes'));
    lines.push('', '(Photos to follow in this chat: side, front, back and from above if possible.)');
    var msg = lines.join('\n');

    out.wa.href = 'https://wa.me/27414533231?text=' + encodeURIComponent(msg);
    out.mail.href = 'mailto:sales@canvasandallied.co.za?subject=' + encodeURIComponent('Boat cover quote') + '&body=' + encodeURIComponent(msg.replace('to follow in this chat', 'attached'));
  }

  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  update();
})();
