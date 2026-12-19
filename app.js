/* Vanaprastha front end. No backend yet: forms validate and show a thank-you.
   TODO before launch:
   1) Replace WA_NUMBER and EMAIL below.
   2) Add the Meta Pixel snippet to the <head> of every page (marked in each file).
   3) In submitLead(), send the data to your CRM, Google Sheet or email service. */
(function () {
  var WA_NUMBER = '91XXXXXXXXXX';
  var EMAIL = 'sathyakam@gmail.com'; // the contact email shown on vanaprastha.life today

  // ---- shared bits -------------------------------------------------------
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var t = a.getAttribute('data-wa') || 'Hi, I would like to know more about Vanaprastha';
    a.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(t);
  });
  document.querySelectorAll('[data-email]').forEach(function (a) {
    a.href = 'mailto:' + EMAIL; if (!a.classList.contains('btn')) a.textContent = EMAIL;
  });
  // scroll progress bar
  var bar = document.createElement('div'); bar.className = 'progress'; document.body.appendChild(bar);
  function prog() { var h = document.documentElement.scrollHeight - window.innerHeight; bar.style.width = (h > 0 ? Math.min(100, window.scrollY / h * 100) : 0) + '%'; }
  window.addEventListener('scroll', prog, { passive: true }); prog();
  // count-up numbers
  var nums = document.querySelectorAll('[data-count]');
  if (nums.length && 'IntersectionObserver' in window && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return; io.unobserve(e.target);
        var el = e.target, to = +el.getAttribute('data-count'), t0 = null;
        function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { n.textContent = '0'; io.observe(n); });
  }
  var navEl = document.querySelector('.nav');
  if (navEl) {
    var onScroll = function () { var h = document.querySelector('.hero'); var t = h ? Math.max(90, h.offsetHeight - 80) : 90; navEl.classList.toggle('stuck', window.scrollY > t); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
  var mb = document.querySelector('.menu-btn'), nl = document.querySelector('.nav ul');
  if (mb && nl) {
    mb.addEventListener('click', function () {
      var o = nl.classList.toggle('open'); mb.setAttribute('aria-expanded', o);
    });
    nl.addEventListener('click', function (e) { if (e.target.tagName === 'A') nl.classList.remove('open'); });
  }

  // ---- lead form ---------------------------------------------------------
  var uid = 0;
  function chips(name, id, arr, first) {
    return arr.map(function (v, i) { return '<input type="radio" name="' + name + '" id="' + name + id + i + '" value="' + v + '"' + (first && i === first - 1 ? ' checked' : '') + '><label for="' + name + id + i + '">' + v + '</label>'; }).join('');
  }
  function formHTML(mode, id, title) {
    if (mode === 'book') {
      return '<div class="fields bk">' +
        '<div class="seg" role="radiogroup" aria-label="I am interested in"><input type="radio" name="who' + id + '" id="wm' + id + '" value="member" checked><label for="wm' + id + '">I want to live here</label><input type="radio" name="who' + id + '" id="wd' + id + '" value="dev"><label for="wd' + id + '">I want to build one</label></div>' +
        '<fieldset class="chipset"><legend>Preferred day</legend>' + chips('day', id, ['Today', 'Tomorrow', 'This weekend', 'Next week'], 2) + '</fieldset>' +
        '<fieldset class="chipset"><legend>Preferred time</legend>' + chips('time', id, ['Morning', 'Afternoon', 'Evening'], 1) + '</fieldset>' +
        '<div class="row"><div class="field"><label for="n' + id + '">Your name</label><input id="n' + id + '" name="name" autocomplete="name" required><div class="err" data-e="name"></div></div>' +
        '<div class="field"><label for="p' + id + '">Mobile number</label><input id="p' + id + '" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+91" required><div class="err" data-e="phone"></div></div></div>' +
        '<button class="btn btn-primary" type="submit">Request my slot</button><small>Our team will contact you to confirm the time. Nothing is booked until then.</small></div>' +
        '<div class="thanks" role="status" aria-live="polite"><h3>Slot requested.</h3><p>Our team will confirm the time with you.</p></div>';
    }
    var both = mode === 'both' || mode === 'book';
    var seg = both
      ? '<div class="seg" role="radiogroup" aria-label="I am interested in">' +
        '<input type="radio" name="who' + id + '" id="wm' + id + '" value="member" checked><label for="wm' + id + '">I want to live here</label>' +
        '<input type="radio" name="who' + id + '" id="wd' + id + '" value="dev"><label for="wd' + id + '">I want to build one</label></div>'
      : '';
    return '' +
      '<div class="fields">' + (title ? '<h3>' + title + '</h3>' : '') + seg +
      '<div class="field"><label for="n' + id + '">Full name</label><input id="n' + id + '" name="name" autocomplete="name" required><div class="err" data-e="name"></div></div>' +
      '<div class="field"><label for="p' + id + '">Mobile number</label><input id="p' + id + '" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+91" required><div class="err" data-e="phone"></div></div>' +
      '<div class="row">' +
        '<div class="field"><label for="c' + id + '">City</label><input id="c' + id + '" name="city" autocomplete="address-level2" required><div class="err" data-e="city"></div></div>' +
        '<div class="field is-member"><label for="a' + id + '">Age group</label><select id="a' + id + '" name="age"><option value="">Choose</option><option>50 to 59</option><option>60 to 69</option><option>70 and above</option><option>Asking for a parent or relative</option></select></div>' +
        '<div class="field is-dev"><label for="t' + id + '">Tier of interest</label><select id="t' + id + '" name="tier"><option value="">Choose</option><option>Adopt the concept</option><option>License the know-how</option><option>Full execution</option><option>Not sure yet</option></select></div>' +
      '</div>' +
      '<div class="field is-member"><label for="w' + id + '">When are you thinking of moving?</label><select id="w' + id + '" name="when"><option value="">Choose</option><option>Within a year</option><option>In one to three years</option><option>Just exploring</option></select></div>' +
      '<div class="field is-dev"><label for="l' + id + '">Do you have land?</label><select id="l' + id + '" name="land"><option value="">Choose</option><option>Yes</option><option>Not yet</option></select></div>' +
      '<button class="btn btn-primary" type="submit">' + (mode === 'dev' ? 'Send my details' : mode === 'member' ? 'Join the interest list' : 'Send my details') + '</button>' +
      '<small>We use your details only so our team can contact you. Costs and details are shared in your first conversation.</small></div>' +
      '<div class="thanks" role="status" aria-live="polite"><h3>Thank you. We have your details.</h3><p>Our team will contact you soon.</p></div>';
  }
  function phoneOk(v) { var d = v.replace(/\D/g, ''); if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2); if (d.length === 11 && d[0] === '0') d = d.slice(1); return d.length === 10; }
  function setMode(form, m) { form.setAttribute('data-mode', m); }
  // Campaign tags (utm_*, fbclid) are kept for the visit so every lead carries its ad source.
  var ENDPOINT = ''; // paste your Google Apps Script / Zapier / API URL here to receive leads
  var tags = {};
  try {
    var q = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'].forEach(function (k) {
      if (q.get(k)) sessionStorage.setItem('vp_' + k, q.get(k));
      var v = sessionStorage.getItem('vp_' + k); if (v) tags[k] = v;
    });
  } catch (e) {}
  function submitLead(form, data) {
    var lead = {}; data.forEach(function (v, k) { lead[k] = v; });
    for (var k in tags) lead[k] = tags[k];
    lead.page = location.pathname.split('/').pop() || 'index.html';
    lead.sent_at = new Date().toISOString();
    if (ENDPOINT) { try { fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(lead), keepalive: true }); } catch (e) {} }
    if (window.fbq) { try { fbq('track', 'Lead', { content_name: lead.page, mode: lead.mode || form.getAttribute('data-mode') }); } catch (e) {} }
    return true;
  }
  // hide the mobile sticky button while the form is on screen
  var sc = document.querySelector('.sticky-cta'), jf = document.getElementById('join');
  if (sc && jf && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { sc.classList.toggle('off', en[0].isIntersecting); }, { threshold: 0.15 }).observe(jf);
  }
  document.querySelectorAll('[data-lead-form]').forEach(function (host) {
    var mode = host.getAttribute('data-lead-form');
    var id = ++uid;
    var form = document.createElement('form');
    form.className = 'form'; form.noValidate = true; form.id = host.id || ('lead' + id);
    form.setAttribute('data-mode', (mode === 'both' || mode === 'book') ? 'member' : mode);
    form.innerHTML = formHTML(mode, id, host.getAttribute('data-title'));
    host.replaceWith(form);
    form.querySelectorAll('input[type=radio]').forEach(function (r) {
      r.addEventListener('change', function () { setMode(form, r.value); });
    });
    var ph = form.elements.phone;
    ph.addEventListener('input', function () { ph.value = ph.value.replace(/[^\d+\s]/g, ''); });
    ['name', 'phone', 'city'].forEach(function (n) {
      var el = form.elements[n]; if (!el) return;
      el.addEventListener('blur', function () {
        if (!el.value.trim()) return;
        var bad = n === 'phone' && !phoneOk(el.value);
        el.setAttribute('aria-invalid', bad);
        var e2 = form.querySelector('[data-e="' + n + '"]'); if (e2) e2.textContent = bad ? 'Enter a 10-digit mobile number, for example 98765 43210.' : '';
      });
      el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true' && el.value.trim() && (n !== 'phone' || phoneOk(el.value))) { el.setAttribute('aria-invalid', 'false'); var e3 = form.querySelector('[data-e="' + n + '"]'); if (e3) e3.textContent = ''; } });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      function msg(n, t) { var el = form.querySelector('[data-e="' + n + '"]'); if (el) el.textContent = t || ''; }
      ['name', 'city'].forEach(function (n) {
        if (!form.elements[n]) return;
        if (!form.elements[n].value.trim()) { msg(n, 'Please fill this in.'); ok = false; } else msg(n);
      });
      if (!phoneOk(form.elements.phone.value)) { msg('phone', 'Enter a 10-digit mobile number, for example 98765 43210.'); ok = false; } else msg('phone');
      ['name', 'phone', 'city'].forEach(function (n) { if (form.elements[n]) form.elements[n].setAttribute('aria-invalid', !!form.querySelector('[data-e="' + n + '"]').textContent); });
      if (!ok) { var bad = form.querySelector('[aria-invalid=true]'); if (bad) bad.focus(); return; }
      var btn = form.querySelector('button[type=submit]'), label = btn.textContent;
      btn.disabled = true; btn.innerHTML = '<span class="spin" aria-hidden="true"></span> Sending';
      submitLead(form, new FormData(form));
      setTimeout(function () {
        form.classList.add('sent'); btn.disabled = false; btn.textContent = label;
        var th = form.querySelector('.thanks'); if (th) { th.setAttribute('tabindex', '-1'); th.focus({ preventScroll: true }); }
        var next = document.body.getAttribute('data-thanks');
        if (next) setTimeout(function () { try { location.href = next; } catch (e) {} }, 1200);
      }, 500);
    });
  });
  // links to the form move focus to its first field
  document.querySelectorAll('a[href="#join"]').forEach(function (a) {
    a.addEventListener('click', function () {
      setTimeout(function () { var f = document.querySelector('form.form input[name=name]'); if (f && f.getBoundingClientRect().top < window.innerHeight) f.focus({ preventScroll: true }); }, 650);
    });
  });
  // buttons that pre-select a form mode on the same page
  document.querySelectorAll('[data-pick]').forEach(function (a) {
    a.addEventListener('click', function () {
      var m = a.getAttribute('data-pick');
      document.querySelectorAll('form.form').forEach(function (f) {
        setMode(f, m);
        var r = f.querySelector('input[type=radio][value="' + m + '"]'); if (r) r.checked = true;
      });
    });
  });

  // ---- sun-path day explorer --------------------------------------------
  var stage = document.getElementById('stage');
  if (stage) {
    var stops = [
      { t: '6:00 am', h: 6, title: 'Walk the Discovery Trail', text: 'Cool air, birdsong and a slow loop around the farm and the lake.' },
      { t: '8:30 am', h: 8.5, title: 'Harvest in the greenhouse', text: 'Pick what is ripe from the hydroponic and aquaponic beds, then eat it together.' },
      { t: '11:00 am', h: 11, title: 'Farm walk or a check-up', text: 'A guided farm walk, a Berry to Bake class, or an outpatient visit at Namma Clinic.' },
      { t: '1:00 pm', h: 13, title: 'Long community lunch', text: 'A shared lunch of food grown on the estate.' },
      { t: '5:30 pm', h: 17.5, title: 'Water, shade and mind games', text: 'Evenings are for company and mind games, or for sitting quietly by the water.' }
    ];
    var sun = document.getElementById('sunG'), skies = stage.querySelectorAll('.sky');
    var tabs = document.querySelectorAll('.times button'), card = document.getElementById('daycard');
    var P0 = [60, 330], P1 = [500, -170], P2 = [940, 330];
    function pos(t) {
      var a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
      return [a * P0[0] + b * P1[0] + c * P2[0], a * P0[1] + b * P1[1] + c * P2[1]];
    }
    function show(i) {
      var s = stops[i], p = pos((s.h - 6) / 12);
      var tl = document.getElementById('stagetime'); if (tl) tl.textContent = s.t;
      if (sun) sun.style.transform = 'translate(' + p[0] + 'px,' + p[1] + 'px)';
      skies.forEach(function (k, n) { k.classList.toggle('on', n === i); });
      tabs.forEach(function (b, n) { b.setAttribute('aria-selected', n === i); });
      card.innerHTML = '<h3>' + s.title + '</h3><p>' + s.text + '</p>';
    }
    var cur = 1, timer = null, touched = false;
    function go(n, user) { cur = (n + stops.length) % stops.length; if (user) { touched = true; stop(); } show(cur); tabs.forEach(function (b, k) { b.tabIndex = k === cur ? 0 : -1; }); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function play() { if (timer || touched || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return; timer = setInterval(function () { go(cur + 1, false); }, 5200); }
    tabs.forEach(function (b, n) {
      b.addEventListener('click', function () { go(n, true); });
      b.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); go(cur + d, true); tabs[cur].focus(); }
      });
    });
    go(1, false);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { en[0].isIntersecting ? play() : stop(); }, { threshold: 0.5 }).observe(stage);
    stage.addEventListener('pointerenter', stop); stage.addEventListener('pointerleave', function () { if (!touched) play(); });
  }
})();

/* Vertical explorer */
(function () {
  var box = document.getElementById('vx'); if (!box) return;
  var data = JSON.parse(box.getAttribute('data-vx')), btns = box.querySelectorAll('.vx-list button'),
    img = box.querySelector('.vx-panel img'), h = box.querySelector('h3'), p = box.querySelector('p'), ul = box.querySelector('ul');
  function show(i) {
    var d = data[i];
    btns.forEach(function (b, k) { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
    img.style.opacity = 0;
    setTimeout(function () { img.src = 'img/' + d.img; img.style.objectPosition = d.pos; img.style.opacity = 1; }, 160);
    h.textContent = d.n; p.textContent = d.t;
    ul.innerHTML = d.c.map(function (x) { return '<li>' + x + '</li>'; }).join('');
  }
  btns.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); });
  show(0);
})();

/* Hero hook: rotating phrase + photo reel */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rot = document.getElementById('rot');
  if (rot) {
    var w = rot.querySelectorAll('span'), n = 0;
    var longest = 0; w.forEach(function (x) { longest = Math.max(longest, x.textContent.length); });
    if (!reduce) setInterval(function () {
      var cur = w[n]; cur.classList.remove('on'); cur.classList.add('out');
      n = (n + 1) % w.length;
      var nx = w[n]; nx.classList.remove('out'); void nx.offsetWidth; nx.classList.add('on');
      setTimeout(function () { cur.classList.remove('out'); }, 600);
    }, 2600);
  }
  var reel = document.getElementById('reel'); if (!reel) return;
  var sl = reel.querySelectorAll('.slide'), dots = reel.querySelectorAll('.dots i'), cap = document.getElementById('reelcap'), k = 0;
  function go(i) {
    sl[k].classList.remove('on'); dots[k].classList.remove('on');
    k = i; sl[k].classList.add('on'); dots[k].classList.add('on'); cap.textContent = sl[k].getAttribute('data-cap');
  }
  dots.forEach(function (d, i) { d.style.cursor = 'pointer'; d.addEventListener('click', function () { go(i); }); });
  if (!reduce) setInterval(function () { go((k + 1) % sl.length); }, 4800);
})();

/* gentle reveal on scroll */
(function () {
  if (!('IntersectionObserver' in window) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var els = document.querySelectorAll('.sec-head,.prin,.post,.persona,.tier,.node,.step,.proj,.fork a,.mosaic figure,.vx,.faq details');
  var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.12 });
  els.forEach(function (el, i) { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
})();
