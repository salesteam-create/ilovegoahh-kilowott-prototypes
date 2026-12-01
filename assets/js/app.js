/* I Love Goahh! web app: router, screens and flows (prototype, no backend). */
(function () {
  'use strict';
  const D = window.GOAHH;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const view = $('#view');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const inr = (n) => (n === 0 ? 'Free' : '₹' + Number(n).toLocaleString('en-IN'));
  const byId = (arr, id) => arr.find((x) => x.id === id);
  const P = (id) => byId(D.products, id);
  const E = (id) => byId(D.events, id);
  const V = (id) => byId(D.venues, id);
  const A = (id) => byId(D.artists, id);
  const G = (id) => byId(D.genres, id);
  const nimg = (n, small) => D.N + n + (small ? '-s' : '') + '.webp';
  const pimg = (n) => D.I + n + '.webp';
  const vid = (n) => 'assets/video/' + n + '.mp4';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesk = () => matchMedia('(min-width:900px)').matches;

  /* ---------- icons ---------- */
  const ic = (p, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24">${p}</svg>`;
  const I = {
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>',
    pin: '<path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    id: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.6-1.4 1.7-2 3-2s2.4.6 3 2M14.5 10h3.5M14.5 13.5h3.5"/>',
    share: '<path d="M12 15V3M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowl: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
    fire: '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.3 2.4-5.4 3.6-8.3.4 1.6 1.3 2.6 2.3 3.1.1-2.6 1.4-4.9 3.6-6.6-.2 2.6.8 4.4 2.2 6.1 1.1 1.4 1.8 3 1.8 5.1 0 3.9-2.9 6.8-7 6.8z"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    shirt: '<path d="M8 3l-5 3 2 4 2-1v12h10V9l2 1 2-4-5-3a4 4 0 01-8 0z"/>',
    glass: '<path d="M6 3h12l-6 8z"/><path d="M12 11v9M8 21h8"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    scan: '<path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3M4 12h16"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
    mega: '<path d="M3 10v4a1 1 0 001 1h2l5 4V5L6 9H4a1 1 0 00-1 1z"/><path d="M15 9a4 4 0 010 6M18 6a8 8 0 010 12"/>',
    gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 8 3.5 7 8 12 8zm0 0s1.5-5 4-4.5S17 8 12 8z"/>',
    truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
    leaf: '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15M5 19l7-7"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
    ticket: '<path d="M3 8a2 2 0 002-2h14a2 2 0 002 2v2a2 2 0 000 4v2a2 2 0 00-2 2H5a2 2 0 00-2-2v-2a2 2 0 000-4z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 016 0v2"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-1 .6-1.5 1.1-1.5 2.5M12 17h.01"/>',
    store: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/>',
    reset: '<path d="M4 4v6h6"/><path d="M5 15a8 8 0 102-8.3L4 10"/>',
    vol: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"/>',
    volon: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 010 6M18.5 6.5a7.5 7.5 0 010 11"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5c2.6 0 4.5 1.4 5.5 4.5"/>'
  };
  const HEART = '<svg viewBox="-12 -12 24 21"><path d="M0 9 C-7 4 -12 0 -12 -5 C-12 -9 -9 -12 -5.5 -12 C-3 -12 -1 -10.6 0 -8.6 C1 -10.6 3 -12 5.5 -12 C9 -12 12 -9 12 -5 C12 0 7 4 0 9Z" fill="#d62b2b"/></svg>';
  $$('[data-heart]').forEach((e) => (e.innerHTML = HEART));

  /* ---------- store (local only) ---------- */
  const S = {
    get(k, d) { try { const v = localStorage.getItem('goahh.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('goahh.' + k, JSON.stringify(v)); } catch (e) { } }
  };
  let cart = S.get('cart', []);
  let tickets = S.get('tickets', []);
  let saved = S.get('saved', []);
  let orders = S.get('orders', 0);
  const saveCart = () => { S.set('cart', cart); badges(); };
  const saveTix = () => { S.set('tickets', tickets); badges(); };
  function badges() {
    const n = cart.reduce((a, c) => a + c.q, 0);
    const b = $('#cartBadge');
    b.textContent = n; b.classList.toggle('on', n > 0);
    b.classList.remove('bump'); void b.offsetWidth; if (n) b.classList.add('bump');
    const up = tickets.filter((t) => new Date(t.start) > Date.now() - 864e5).length;
    const tb = $('#tixBadge'); tb.textContent = up; tb.classList.toggle('on', up > 0);
  }

  /* ---------- dates ---------- */
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const sod = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const dayDiff = (d) => Math.round((sod(d) - sod(new Date())) / 864e5);
  const tm = (d) => { let h = d.getHours(), m = d.getMinutes(); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return h + (m ? ':' + String(m).padStart(2, '0') : '') + ' ' + ap; };
  const dlabel = (d) => { const n = dayDiff(d); if (n === 0) return 'Tonight'; if (n === 1) return 'Tomorrow'; return DAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MON[d.getMonth()]; };
  const endOf = (e) => { const [h, m] = e.end.split(':').map(Number); const x = new Date(e.start); x.setHours(h, m, 0, 0); if (x <= e.start) x.setDate(x.getDate() + 1); return x; };
  const isLive = (e) => Date.now() >= e.start && Date.now() < endOf(e);
  const isPast = (e) => Date.now() >= endOf(e);
  const upcoming = () => D.events.filter((e) => !isPast(e));

  /* ---------- reusable bits ---------- */
  const genreLine = (e) => e.genres.map((g) => G(g).name).join(' · ');
  function ecard(e) {
    const v = V(e.venue), g = G(e.genres[0]), sv = saved.includes(e.id);
    const left = e.tiers.reduce((a, t) => a + t.left, 0);
    const tag = isLive(e) ? '<span class="tag live">Live now</span>' : e.sold > 0.85 ? `<span class="tag hot">${ic(I.fire, 'sm')}Almost gone</span>` : e.sold > 0.6 ? '<span class="tag">Selling fast</span>' : '';
    return `<a class="ecard" href="#/nights/e/${e.id}" style="--c:${g.c}">
      <img src="${nimg(e.img, true)}" alt="" loading="lazy">
      <div class="date"><small>${MON[e.start.getMonth()].toUpperCase()}</small><b>${e.start.getDate()}</b></div>
      <div class="tr"><button class="save${sv ? ' on' : ''}" data-save="${e.id}" aria-label="Save ${esc(e.title)}">${ic(I.heart, 'sm')}</button>${tag}</div>
      <div class="b"><div class="g">${genreLine(e)}</div><h3>${esc(e.title)}</h3>
      <div class="v">${ic(I.pin, 'sm')}${esc(v.name)}, ${v.area}</div>
      <div class="f"><span>${dlabel(e.start)} · ${tm(e.start)}</span><b>${e.from === 0 ? 'Free' : 'from ' + inr(e.from)}</b></div>
      <div class="bar"><i style="width:${Math.round(e.sold * 100)}%"></i></div>
      <div class="sold"><span>${Math.round(e.sold * 100)}% sold</span>${left < 40 ? `<em>${left} left</em>` : `<span>${e.going.toLocaleString('en-IN')} going</span>`}</div></div></a>`;
  }
  function pcard(p) {
    return `<div class="pcard"><a href="#/shop/p/${p.id}"><div class="pic" style="background:${p.tile}"><img src="${pimg(p.img)}" alt="${esc(p.name)}" loading="lazy">${p.badge ? `<span class="tag">${p.badge}</span>` : ''}</div>
      <div class="nm">${esc(p.name)}</div><div class="pr">${inr(p.price)} <span>· ${p.size}</span></div></a>
      <button class="add" data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">${ic(I.plus, 'sm')}</button></div>`;
  }
  function vcard(v) {
    const n = upcoming().filter((e) => e.venue === v.id).length;
    return `<a class="vcard" href="#/nights/v/${v.id}" style="--c:${v.c}"><div class="pic"><img src="${nimg(v.img, true)}" alt="" loading="lazy"><span class="tag">${n} upcoming</span></div>
      <div class="info"><div class="mono">${v.mono}</div><div><h4>${esc(v.name)}</h4><p>${v.type} · ${v.area}</p></div><span class="rate">${ic(I.star, 'sm fill')}${v.rating}</span></div></a>`;
  }
  function rail(inner, cls = '') {
    return `<div class="railwrap"><button class="rarr l" data-rail="-1" aria-label="Scroll left">${ic(I.arrowl, 'sm')}</button><div class="rail ${cls}">${inner}</div><button class="rarr r" data-rail="1" aria-label="Scroll right">${ic(I.arrow, 'sm')}</button></div>`;
  }
  const sh = (k, title, more) => `<div class="sh wrap"><div>${k ? `<span class="k">${k}</span>` : ''}<h2 class="h2">${title}</h2></div>${more ? `<a class="more" href="${more[1]}">${more[0]} ${ic(I.chev, 'sm')}</a>` : ''}</div>`;
  const AV = ['#ff2d7a', '#7b5cff', '#22d3ee', '#c6ff3d', '#ffb020', '#f472b6'];
  const avs = (n = 5) => '<div class="avs">' + 'RAMSNK'.slice(0, n).split('').map((l, i) => `<i style="background:${AV[i]}">${l}</i>`).join('') + '</div>';

  function footer() {
    return `<footer class="foot">
      <div class="mark">I<span>${HEART}</span>GOAHH!</div>
      <div class="cols">
        <div><h5>Shop</h5><ul><li><a href="#/shop?c=snacks">Cashews</a></li><li><a href="#/shop?c=drinks">Drinks</a></li><li><a href="#/shop?c=fragrance">Fragrance</a></li><li><a href="#/shop?c=apparel">Apparel</a></li></ul></div>
        <div><h5>Nights</h5><ul><li><a href="#/nights">What’s on</a></li><li><a href="#/nights?d=0">Tonight</a></li><li><a href="#/tickets">My tickets</a></li><li><a href="#/partner">List your venue</a></li></ul></div>
        <div><h5>Help</h5><ul><li><a href="#/profile">Account</a></li><li><a href="#/partner">For venues</a></li><li><a href="classic/index.html">Classic website</a></li></ul></div>
        <div><h5>Made in Goa</h5><ul><li>Panaji, Goa (sample address)</li><li>hello@ilovegoahh.com</li></ul></div>
      </div>
      <div class="legal"><span>© 2026 I Love Goahh! · Design prototype. Venues, artists, events and prices are fictional. Photos from Unsplash.</span><span>Powered by <b>KILOWOTT</b></span></div>
    </footer>`;
  }

  /* ================= HOME ================= */
  function home() {
    const tonight = upcoming().slice(0, 8);
    const goingOut = upcoming().filter((e) => dayDiff(e.start) <= 2).reduce((a, e) => a + e.going, 0);
    const best = ['cashew-plain', 'perfume', 'cashew-spicy', 'coffee', 'tee-chest', 'cashew-salted', 'tea', 'water-bottle'].map(P);
    const reels = [['ugc-walk', '@susegad.days'], ['ugc-bowl', '@goa.eats'], ['ugc-tea', '@morningsinpanjim'], ['ugc-water', '@coastal.runs'], ['ugc-tee', '@palolem.life']];
    return `
    <section class="hhero" id="hhero" aria-roledescription="carousel">
      <div class="hslide on" data-d="7"><img src="${nimg('dj-crowd')}" alt="DJ playing to a packed club" style="object-position:60% 40%">
        <div class="hcopy"><span class="k">New · Goahh! Nights</span><h1 class="h1"><span><i>Goa,</i></span><span><i>after dark</i></span></h1><a class="btn" href="#/nights">Book tonight ${ic(I.arrow, 'sm')}</a></div></div>
      <div class="hslide light" data-d="11.8"><video src="${vid('hero-cashews')}" poster="${pimg('hero-cashews')}" muted playsinline loop preload="metadata"></video>
        <div class="hcopy"><span class="k">The cashew edit</span><h1 class="h1"><span><i>Goan cashews,</i></span><span><i>roasted for crunch</i></span></h1><a class="btn" href="#/shop?c=snacks">Shop cashews ${ic(I.arrow, 'sm')}</a></div></div>
      <div class="hslide" data-d="9"><video src="${vid('hero-perfume')}" poster="${pimg('hero-perfume')}" muted playsinline loop preload="metadata"></video>
        <div class="hcopy"><span class="k">After dark</span><h1 class="h1"><span><i>Night Lover,</i></span><span><i>made to be noticed</i></span></h1><a class="btn" href="#/shop/p/perfume">Shop fragrance ${ic(I.arrow, 'sm')}</a></div></div>
      <div class="hslide light" data-d="9"><video src="${vid('hero-water')}" poster="${pimg('hero-water')}" muted playsinline loop preload="metadata"></video>
        <div class="hcopy"><span class="k">Hydration, Goa style</span><h1 class="h1"><span><i>Drink the</i></span><span><i>susegad life</i></span></h1><a class="btn" href="#/shop?c=drinks">Shop drinks ${ic(I.arrow, 'sm')}</a></div></div>
      <div class="hdots"><button class="on" aria-label="Slide 1"></button><button aria-label="Slide 2"></button><button aria-label="Slide 3"></button><button aria-label="Slide 4"></button></div>
    </section>

    <section class="tonight rv">
      <div class="top"><div><span class="livecount"><i></i><b>${goingOut.toLocaleString('en-IN')}</b> people going out this week</span><h2 class="h1" style="margin-top:10px">Tonight<br><span class="gtext">in Goa</span></h2></div><a class="btn sm" href="#/nights">See all</a></div>
      <div class="rail" style="--cw:68%">${tonight.map(ecard).join('')}</div>
    </section>

    <section class="sec lg">${sh('Shop by category', 'Goa, bottled, brewed and packed', ['Shop all', '#/shop'])}
      <div class="cats">${D.cats.map((c) => `<a class="cat" href="#/shop?c=${c.to || c.id}"><div class="c"><img src="${pimg(c.img)}" alt="" loading="lazy"></div>${c.name}</a>`).join('')}</div></section>

    <section class="sec lg">${sh('Most loved', 'Bestsellers', ['See all', '#/shop'])}
      ${rail(best.map(pcard).join(''), '')}</section>

    <section class="sec lg"><div class="promo">
      <a class="pbox rv" href="#/shop/p/perfume"><video src="${vid('night-perfume')}" poster="${pimg('night-perfume')}" muted playsinline loop autoplay preload="metadata"></video>
        <div><span class="k">Night Lover eau de parfum</span><h3 class="h1">Smell like<br>the night out</h3><p>Warm, a little sweet and made for long evenings by the sea. ₹500 for 50 ml.</p><span class="btn">Shop now</span></div></a>
      <a class="pbox rv" href="#/shop?c=snacks"><video src="${vid('orchard-cashews')}" poster="${pimg('orchard-cashews')}" muted playsinline loop autoplay preload="metadata"></video>
        <div><span class="k">From the orchards</span><h3 class="h1">Cashew,<br>done properly</h3><span class="btn">Explore</span></div></a>
    </div></section>

    <section class="sec lg"><div class="pband rv"><div><span class="k">For clubs, bars & promoters</span><h3 class="h1">Sell your nights<br>on Goahh!</h3><p>List your events, sell tickets, tables and guest lists, and reach the people who love Goa most.</p></div><a class="btn glow" href="#/partner">Partner with us ${ic(I.arrow, 'sm')}</a></div></section>

    <section class="sec lg">${sh('Goa, as you live it', 'Seen on the gram')}
      ${rail(reels.map(([v, h]) => `<div class="reel"><video data-src="${vid(v)}" poster="${pimg(v)}" muted playsinline loop preload="none"></video><span class="h">${h}</span></div>`).join(''), 'reels')}</section>

    <section class="sec lg"><div class="trust">
      <div>${ic(I.truck)}<span>Free shipping<small>On orders over ₹999</small></span></div>
      <div>${ic(I.cash)}<span>Cash on delivery<small>Pay when it arrives</small></span></div>
      <div>${ic(I.leaf)}<span>Made in Goa<small>Small batches</small></span></div>
      <div>${ic(I.ticket)}<span>Instant e-tickets<small>QR entry at the door</small></span></div>
    </div></section>
    ${footer()}`;
  }
  function mountHome() {
    const hero = $('#hhero'); if (!hero) return;
    const slides = $$('.hslide', hero), dots = $$('.hdots button', hero);
    let i = 0, t;
    const show = (n) => {
      slides[i].classList.remove('on'); dots[i].classList.remove('on');
      const ov = slides[i].querySelector('video'); if (ov) ov.pause();
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('on');
      const d = parseFloat(slides[i].dataset.d) || 7;
      dots[i].style.setProperty('--d', d + 's'); void dots[i].offsetWidth; dots[i].classList.add('on');
      const v = slides[i].querySelector('video'); if (v && !RM) { v.currentTime = 0; v.play().catch(() => { }); }
      clearTimeout(t); t = setTimeout(() => show(i + 1), d * 1000);
    };
    dots.forEach((b, n) => (b.onclick = () => show(n)));
    let sx = 0;
    hero.addEventListener('touchstart', (e) => (sx = e.touches[0].clientX), { passive: true });
    hero.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
    show(0);
    cleanups.push(() => clearTimeout(t));
    // reels autoplay in view
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      const v = en.target; if (en.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!RM) v.play().catch(() => { }); } else v.pause();
    }), { threshold: 0.5 });
    $$('.reel video').forEach((v) => io.observe(v));
    cleanups.push(() => io.disconnect());
  }

  /* ================= NIGHTS ================= */
  const NS = { d: 'all', g: null, area: 'All Goa', q: '' };
  function dayMatch(e) {
    if (NS.d === 'all') return true;
    const n = dayDiff(e.start);
    if (NS.d === 'wk') { const w = e.start.getDay(); return n >= 0 && n <= 7 && (w === 5 || w === 6 || w === 0); }
    return n === Number(NS.d);
  }
  function filtered() {
    const q = NS.q.trim().toLowerCase();
    return upcoming().filter((e) => {
      const v = V(e.venue);
      if (!dayMatch(e)) return false;
      if (NS.g && !e.genres.includes(NS.g)) return false;
      if (NS.area !== 'All Goa' && v.area !== NS.area) return false;
      if (q && !(e.title + ' ' + v.name + ' ' + v.area + ' ' + genreLine(e) + ' ' + e.lineup.map((a) => A(a).name).join(' ')).toLowerCase().includes(q)) return false;
      return true;
    });
  }
  function nights(qs) {
    if (qs.d !== undefined) NS.d = qs.d;
    if (qs.g !== undefined) NS.g = qs.g || null;
    const feat = upcoming().filter((e) => e.featured);
    const trend = [...upcoming()].sort((a, b) => b.sold * b.going - a.sold * a.going).slice(0, 6);
    const days = [];
    for (let n = 0; n < 14; n++) { const d = new Date(); d.setDate(d.getDate() + n); days.push(d); }
    const hasEv = (d) => upcoming().some((e) => dayDiff(e.start) === dayDiff(d));
    const weekGoing = upcoming().filter((e) => dayDiff(e.start) <= 7).reduce((a, e) => a + e.going, 0);
    const tick = upcoming().slice(0, 8).map((e) => `<span>${e.sold > 0.85 ? '<em>Almost gone</em>' : e.sold > 0.6 ? '<em class="p">Selling fast</em>' : '<em>On sale</em>'} ${esc(e.title)} · ${V(e.venue).area}</span>`).join('');
    const vibeImg = { techno: 'lasers-pink', house: 'dj-decks', psy: 'lasers-green', bolly: 'stage-blue', hiphop: 'hands-red', beach: 'pool-party', sunset: 'beach-sunset', live: 'lounge', disco: 'disco-ball', cocktails: 'cocktail-neon' };
    return `
    <section class="wrap nhead">
      <div class="row"><label class="loc">${ic(I.pin, 'sm')}<select id="area" aria-label="Area">${D.areas.map((a) => `<option${a === NS.area ? ' selected' : ''}>${a}</option>`).join('')}</select>${ic('<path d="M6 9l6 6 6-6"/>', 'sm')}</label>
      <span class="livecount"><i></i><b>${weekGoing.toLocaleString('en-IN')}</b>&nbsp;going this week</span></div>
      <h1 class="h1">Goa<br><span class="o">after</span> <span class="gtext">dark</span></h1>
      <p>Clubs, beach parties, sunset sessions and rooftop bars. Instant e-tickets, QR entry, no queues at the box office.</p>
      <label class="search">${ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 'sm')}<input id="nq" type="search" placeholder="Search events, clubs, artists" value="${esc(NS.q)}" autocomplete="off"></label>
      <div class="days" id="days">
        <button class="day wide${NS.d === 'all' ? ' on' : ''}" data-d="all">All dates</button>
        <button class="day wide${NS.d === 'wk' ? ' on' : ''}" data-d="wk">This weekend</button>
        ${days.map((d, n) => `<button class="day${NS.d === String(n) ? ' on' : ''}" data-d="${n}"><small>${n === 0 ? 'Today' : DAYS[d.getDay()]}</small><b>${d.getDate()}</b>${hasEv(d) ? '<span class="dt"></span>' : ''}</button>`).join('')}
      </div>
      <div class="vibes" id="vibes"><button class="chip${!NS.g ? ' on' : ''}" data-g="">All vibes</button>${D.genres.map((g) => `<button class="chip${NS.g === g.id ? ' on' : ''}" data-g="${g.id}" style="--c:${g.c}"><i></i>${g.name}</button>`).join('')}</div>
    </section>

    <section class="feat" id="feat">
      <div class="ftrack" id="ftrack">${feat.map((e) => {
        const v = V(e.venue); return `<a class="fcard" href="#/nights/e/${e.id}"><img src="${nimg(e.img)}" alt="" ${feat[0] === e ? '' : 'loading="lazy"'}>
        <div class="tags">${isLive(e) ? '<span class="tag live">Live now</span>' : ''}${e.hot ? `<span class="tag hot">${ic(I.fire, 'sm')}${Math.round(e.sold * 100)}% sold</span>` : '<span class="tag">Featured</span>'}${e.genres.map((g) => `<span class="tag">${G(g).name}</span>`).join('')}</div>
        <div class="body"><span class="k" style="color:rgba(255,255,255,.75)">${dlabel(e.start)} · ${tm(e.start)}</span><h2 class="h1">${esc(e.title)}</h2>
        <div class="meta"><span>${ic(I.pin, 'sm')}${esc(v.name)}, ${v.area}</span><span>${ic(I.music, 'sm')}${e.lineup.map((a) => A(a).name).slice(0, 2).join(', ')}</span></div>
        ${isLive(e) ? '' : `<div class="cd" data-cd="${+e.start}"></div>`}
        <div class="cta"><div class="from">Tickets from<b>${inr(e.from)}</b></div><span class="btn glow">Get tickets ${ic(I.arrow, 'sm')}</span></div></div></a>`;
      }).join('')}</div>
      <div class="fdots" id="fdots">${feat.map((_, n) => `<i${n ? '' : ' class="on"'}></i>`).join('')}</div>
    </section>

    <section class="sec lg" id="results">
      <div class="sh wrap"><div><span class="k" id="rk"></span><h2 class="h2" id="rt"></h2></div><button class="more" id="clear" hidden>Clear filters</button></div>
      <div class="wrap"><div class="egrid" id="egrid"></div></div>
    </section>

    <div class="ticker" aria-hidden="true"><div>${tick}${tick}</div></div>

    <section class="sec lg wrap"><div class="proof rv">${avs(6)}<p><b>Priya, Rohan and 1,240 others</b> booked a night out on Goahh! this week.</p></div></section>

    <section class="sec">${sh('Trending', 'Hottest tickets right now')}
      <div class="wrap"><div class="ranks">${trend.map((e, n) => `<a class="rank rv" href="#/nights/e/${e.id}"><span class="n">${n + 1}</span><div class="th"><img src="${nimg(e.img, true)}" alt="" loading="lazy"></div><div><h4>${esc(e.title)}</h4><p>${dlabel(e.start)} · ${V(e.venue).area}</p><span class="up">${ic('<path d="M4 17l6-6 4 4 6-7M14 8h6v6"/>', 'sm')}${Math.round(e.sold * 100)}% sold</span></div><div class="pr">${inr(e.from)}<small>onwards</small></div></a>`).join('')}</div></div></section>

    <section class="sec lg">${sh('Where to go', 'Clubs & venues', null)}
      ${rail(D.venues.map(vcard).join(''))}</section>

    <section class="sec lg">${sh('Pick a vibe', 'What are you in the mood for?')}
      <div class="wrap"><div class="vtiles">${D.genres.map((g) => `<a class="vtile" href="#/nights?g=${g.id}" style="--c:${g.c}"><img src="${nimg(vibeImg[g.id], true)}" alt="" loading="lazy">${g.name}<small>${upcoming().filter((e) => e.genres.includes(g.id)).length} events</small></a>`).join('')}</div></div></section>

    <section class="sec lg">${sh('On the decks', 'Artists playing Goa this month')}
      ${rail(D.artists.map((a) => `<a class="art" href="#/nights?q=${encodeURIComponent(a.name)}" data-q="${esc(a.name)}"><div class="ring"><img src="${nimg(a.img, true)}" alt="" loading="lazy"></div>${esc(a.name)}<small>${a.g}</small></a>`).join(''), 'arts')}</section>

    <section class="sec lg wrap"><div class="pcta rv"><div><span class="k" style="color:var(--lime)">Run a club, bar or party?</span><h3 class="h1">Sell out<br>your <span class="gtext">nights</span></h3><p>List events in minutes, sell tickets, tables and guest lists, scan QR codes at the door and get paid fast. Plus a launch push to the Goahh! community.</p><a class="btn glow" href="#/partner">List your venue ${ic(I.arrow, 'sm')}</a></div>
      <div class="pstats"><div><b>0</b><small>setup cost</small></div><div><b>48h</b><small>to go live</small></div><div><b>QR</b><small>door scanning</small></div></div></div></section>
    ${footer()}`;
  }
  function renderResults() {
    const list = filtered();
    const dl = NS.d === 'all' ? 'All upcoming' : NS.d === 'wk' ? 'This weekend' : NS.d === '0' ? 'Tonight' : NS.d === '1' ? 'Tomorrow' : dlabel((() => { const d = new Date(); d.setDate(d.getDate() + Number(NS.d)); return d; })());
    $('#rk').textContent = list.length + (list.length === 1 ? ' event' : ' events') + (NS.area !== 'All Goa' ? ' in ' + NS.area : '');
    $('#rt').textContent = dl + (NS.g ? ' · ' + G(NS.g).name : '') + (NS.q ? ' · “' + NS.q + '”' : '');
    $('#clear').hidden = !(NS.d !== 'all' || NS.g || NS.area !== 'All Goa' || NS.q);
    $('#egrid').innerHTML = list.length ? list.map(ecard).join('') : `<div class="empty" style="grid-column:1/-1"><b>Nothing matches yet</b>Try another date or vibe. New nights are added every day.</div>`;
  }
  function mountNights(qs) {
    if (qs.q) { NS.q = qs.q; $('#nq').value = qs.q; }
    renderResults();
    const jump = () => { if (window.scrollY < $('#results').offsetTop - 300) return; };
    $('#days').onclick = (e) => { const b = e.target.closest('[data-d]'); if (!b) return; NS.d = b.dataset.d; $$('#days .day').forEach((x) => x.classList.toggle('on', x === b)); renderResults(); scrollResults(); };
    $('#vibes').onclick = (e) => { const b = e.target.closest('[data-g]'); if (!b) return; NS.g = b.dataset.g || null; $$('#vibes .chip').forEach((x) => x.classList.toggle('on', x === b)); renderResults(); scrollResults(); };
    $('#area').onchange = (e) => { NS.area = e.target.value; renderResults(); };
    let qt; $('#nq').oninput = (e) => { clearTimeout(qt); qt = setTimeout(() => { NS.q = e.target.value; renderResults(); }, 120); };
    $('#clear').onclick = () => { NS.d = 'all'; NS.g = null; NS.area = 'All Goa'; NS.q = ''; go('#/nights', true); };
    $$('.art[data-q]').forEach((a) => a.onclick = (e) => { e.preventDefault(); NS.q = a.dataset.q; $('#nq').value = NS.q; renderResults(); scrollResults(true); });
    if (qs.g || qs.d || qs.q) setTimeout(() => scrollResults(true), 300);
    // featured carousel
    const tr = $('#ftrack'), dots = $$('#fdots i'), cards = $$('.fcard', tr);
    let fi = 0, timer, paused = false;
    const setActive = () => { const c = tr.scrollLeft + tr.clientWidth / 2; let best = 0, bd = 1e9; cards.forEach((el, n) => { const m = el.offsetLeft + el.offsetWidth / 2, d = Math.abs(m - c); if (d < bd) { bd = d; best = n; } }); fi = best; dots.forEach((d, n) => d.classList.toggle('on', n === best)); cards.forEach((el, n) => el.classList.toggle('in', n === best)); };
    tr.addEventListener('scroll', () => requestAnimationFrame(setActive), { passive: true });
    const next = () => { if (paused || document.hidden) return; const n = (fi + 1) % cards.length; tr.scrollTo({ left: cards[n].offsetLeft - (tr.clientWidth - cards[n].offsetWidth) / 2, behavior: 'smooth' }); };
    tr.addEventListener('pointerdown', () => (paused = true));
    tr.addEventListener('mouseenter', () => (paused = true)); tr.addEventListener('mouseleave', () => (paused = false));
    timer = setInterval(next, 6500); setActive();
    cleanups.push(() => clearInterval(timer));
  }
  function scrollResults(force) {
    const r = $('#results'); if (!r) return;
    const y = r.getBoundingClientRect().top + window.scrollY - (isDesk() ? 90 : 70);
    if (force || window.scrollY < y - 200) window.scrollTo({ top: y, behavior: 'smooth' });
  }

  /* ================= EVENT ================= */
  let sel = {};
  function eventPage(id) {
    const e = E(id); if (!e) return notFound();
    const v = V(e.venue), sv = saved.includes(e.id);
    sel = {};
    const left = e.tiers.reduce((a, t) => a + t.left, 0);
    const more = upcoming().filter((x) => x.id !== e.id && (x.venue === e.venue || x.genres.some((g) => e.genres.includes(g)))).slice(0, 8);
    const gal = [v.img, ...D.venues.filter((x) => x.id !== v.id).slice(0, 2).map((x) => x.img)];
    let lt = new Date(e.start);
    const slots = e.lineup.map((a, n) => { const s = new Date(lt); lt = new Date(lt.getTime() + 2 * 36e5); return [A(a), tm(s)]; }).reverse();
    return `
    <section class="ehero"><img src="${nimg(e.img)}" alt="" id="eimg">
      <div class="acts2"><button class="glass" data-share aria-label="Share">${ic(I.share, 'sm')}</button><button class="glass${sv ? ' on' : ''}" data-save="${e.id}" aria-label="Save">${ic(I.heart, 'sm')}</button></div>
      <div class="body"><div style="display:flex;gap:6px;flex-wrap:wrap">${isLive(e) ? '<span class="tag live">Live now</span>' : ''}${e.hot ? `<span class="tag hot">${ic(I.fire, 'sm')}Almost gone</span>` : ''}${e.genres.map((g) => `<span class="tag">${G(g).name}</span>`).join('')}<span class="tag">${e.age}+</span></div>
      <h1 class="h1">${esc(e.title)}</h1><p class="sub">${esc(e.sub)}</p></div></section>

    <div class="wrap elay">
      <div style="display:grid;gap:30px">
        <div class="facts">
          <div class="fact"><span class="ib">${ic(I.cal, 'sm')}</span><div><b>${dlabel(e.start)}</b><small>${DAYS[e.start.getDay()]}, ${e.start.getDate()} ${MON[e.start.getMonth()]}</small></div></div>
          <div class="fact"><span class="ib">${ic(I.clock, 'sm')}</span><div><b>${tm(e.start)}</b><small>till ${tm(endOf(e))}</small></div></div>
          <a class="fact" href="#/nights/v/${v.id}"><span class="ib">${ic(I.pin, 'sm')}</span><div><b>${esc(v.name)}</b><small>${v.area}, Goa</small></div></a>
          <div class="fact"><span class="ib">${ic(I.id, 'sm')}</span><div><b>${e.age}+ only</b><small>Photo ID at entry</small></div></div>
        </div>
        <div class="hype"><div class="row"><span>${ic(I.fire, 'sm')} ${Math.round(e.sold * 100)}% sold</span><em>${left} tickets left</em></div><div class="bar"><i style="width:${Math.round(e.sold * 100)}%"></i></div>
          <div style="display:flex;align-items:center;gap:10px;margin-top:12px">${avs(5)}<p style="margin:0"><b style="color:var(--ink)">${e.going.toLocaleString('en-IN')}</b> people are going</p></div>
          ${isLive(e) ? '' : `<div class="cd" data-cd="${+e.start}" style="margin-top:14px"></div>`}</div>
        <div><h2 class="h2" style="margin-bottom:10px">About</h2><p class="prose">${esc(e.about)}</p></div>
        <div><h2 class="h2" style="margin-bottom:12px">Lineup</h2><div class="lineup">${slots.map(([a, t]) => `<div class="lu"><img src="${nimg(a.img, true)}" alt="" loading="lazy"><div><b>${esc(a.name)}</b><small>${a.g}</small></div><span class="t">${t}</span></div>`).join('')}</div></div>
        <div><h2 class="h2" style="margin-bottom:12px">Good to know</h2><ul class="rules">
          <li>${ic(I.id, 'sm')}${e.age}+ with valid photo ID</li><li>${ic(I.shirt, 'sm')}Smart casual, no flip flops</li>
          <li>${ic(I.scan, 'sm')}QR e-ticket on your phone</li><li>${ic(I.glass, 'sm')}Cashless bar inside</li></ul></div>
        <div><h2 class="h2" style="margin-bottom:12px">Venue</h2>
          <div class="map">${mapSvg()}<div class="pin"><b>${esc(v.name)}</b><i></i></div></div>
          <a class="lu" href="#/nights/v/${v.id}" style="margin-top:10px"><img src="${nimg(v.img, true)}" alt=""><div><b>${esc(v.name)}</b><small>${v.type} · ${v.area} · ${ic(I.star, 'sm fill')} ${v.rating}</small></div><span class="t">${ic(I.chev, 'sm')}</span></a></div>
      </div>
      <aside class="book" id="tickets"><h3>Tickets</h3><p class="mut" style="margin:0;font-size:13px">Prices include taxes. Cover charges are redeemable at the bar.</p>
        <div class="tiers" id="tiers">${e.tiers.map(tierRow).join('')}</div>
        <div class="tot"><div><small id="tcount">No tickets selected</small><b id="ttot">₹0</b></div></div>
        <button class="btn glow block" id="bookBtn" disabled>Select tickets</button>
        <div class="secure">${ic(I.lock, 'sm')} Secure checkout · Instant QR e-ticket</div></aside>
    </div>
    <section class="sec lg">${sh('Inside', 'Gallery')}${rail(gal.map((g) => `<img src="${nimg(g, true)}" alt="" loading="lazy">`).join(''), 'gal')}</section>
    ${more.length ? `<section class="sec lg">${sh('More like this', 'You might also like', ['All events', '#/nights'])}${rail(more.map(ecard).join(''))}</section>` : ''}
    <div style="height:40px"></div>
    <div class="buybar" id="buybar"><div class="l"><small id="bcount">from ${inr(e.from)}</small><b id="btot">Pick your tickets</b></div><button class="btn glow" id="bbBtn">Get tickets</button></div>`;
  }
  function tierRow(t) {
    const out = t.left <= 0, q = sel[t.id] || 0;
    return `<div class="tier${out ? ' out' : ''}${q ? ' sel' : ''}" data-tier="${t.id}"><div><b>${esc(t.name)}</b><small>${esc(t.desc)}</small><div class="p">${out ? 'Sold out' : inr(t.price)}</div>${!out && t.left < 20 ? `<div class="few">Only ${t.left} left</div>` : ''}</div>
      ${out ? '' : q ? `<div class="step"><button data-dq="-1" aria-label="Fewer">−</button><span>${q}</span><button data-dq="1" aria-label="More" ${q >= Math.min(10, t.left) ? 'disabled' : ''}>+</button></div>` : `<button class="addbtn" data-dq="1">Add</button>`}</div>`;
  }
  function mountEvent(id) {
    const e = E(id); if (!e) return;
    const upd = () => {
      $('#tiers').innerHTML = e.tiers.map(tierRow).join('');
      const n = Object.values(sel).reduce((a, b) => a + b, 0);
      const tot = e.tiers.reduce((a, t) => a + (sel[t.id] || 0) * t.price, 0);
      $('#tcount').textContent = n ? n + (n > 1 ? ' tickets' : ' ticket') : 'No tickets selected';
      $('#ttot').textContent = '₹' + tot.toLocaleString('en-IN');
      const bb = $('#bookBtn'); bb.disabled = !n; bb.textContent = n ? (tot ? 'Book now · ' + inr(tot) : 'Reserve free') : 'Select tickets';
      $('#bcount').textContent = n ? n + (n > 1 ? ' tickets' : ' ticket') : 'from ' + inr(e.from);
      $('#btot').textContent = n ? '₹' + tot.toLocaleString('en-IN') : 'Pick your tickets';
      $('#bbBtn').textContent = n ? (tot ? 'Book now' : 'Reserve') : 'Get tickets';
    };
    $('#tiers').onclick = (ev) => {
      const b = ev.target.closest('[data-dq]'); if (!b) return;
      const tid = b.closest('[data-tier]').dataset.tier, t = e.tiers.find((x) => x.id === tid);
      sel[tid] = Math.max(0, Math.min(Math.min(10, t.left), (sel[tid] || 0) + Number(b.dataset.dq)));
      if (!sel[tid]) delete sel[tid];
      if (navigator.vibrate) navigator.vibrate(8);
      upd();
    };
    $('#bookBtn').onclick = () => checkout(e);
    $('#bbBtn').onclick = () => { const n = Object.values(sel).reduce((a, b) => a + b, 0); if (n) checkout(e); else $('#tickets').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    const bar = $('#buybar'); setTimeout(() => bar.classList.add('on'), 400);
    const img = $('#eimg');
    const onS = () => { if (!RM) img.style.transform = `translateY(${Math.min(window.scrollY * 0.3, 200)}px) scale(${1 + Math.min(window.scrollY, 400) / 4000})`; };
    addEventListener('scroll', onS, { passive: true }); cleanups.push(() => removeEventListener('scroll', onS));
    upd();
  }
  function mapSvg() {
    let s = '<svg viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice"><rect width="400" height="180" fill="#0e1420"/><path d="M0 120 C60 110 90 140 150 130 S260 95 300 110 S370 140 400 125 V180 H0z" fill="#0b2a3f"/><path d="M0 128 C60 118 90 148 150 138 S260 103 300 118 S370 148 400 133" fill="none" stroke="#14425f" stroke-width="2"/>';
    const rd = ['M10 40 L120 60 L230 50 L390 80', 'M60 0 L90 70 L80 120', 'M200 0 L230 50 L250 110', 'M300 10 L320 80 L310 115', 'M120 60 L160 100 L250 95'];
    rd.forEach((d, n) => (s += `<path d="${d}" stroke="${n === 0 ? '#2b3548' : '#1f2838'}" stroke-width="${n === 0 ? 6 : 3}" fill="none" stroke-linecap="round"/>`));
    for (let n = 0; n < 26; n++) { const x = (n * 53) % 380 + 10, y = (n * 37) % 90 + 8; s += `<rect x="${x}" y="${y}" width="${8 + (n % 3) * 4}" height="${6 + (n % 2) * 4}" rx="1.5" fill="#182132"/>`; }
    return s + '</svg>';
  }

  /* ---------- checkout (tickets) ---------- */
  function checkout(e) {
    const lines = e.tiers.filter((t) => sel[t.id]).map((t) => ({ t, q: sel[t.id] }));
    const sub = lines.reduce((a, l) => a + l.q * l.t.price, 0);
    const fee = sub ? Math.round(sub * 0.04) : 0;
    const total = sub + fee;
    const n = lines.reduce((a, l) => a + l.q, 0);
    openSheet({
      title: 'Checkout', theme: 'night',
      body: `<div class="lu" style="margin-bottom:16px"><img src="${nimg(e.img, true)}" alt=""><div><b>${esc(e.title)}</b><small>${dlabel(e.start)} · ${tm(e.start)} · ${V(e.venue).name}</small></div></div>
        ${lines.map((l) => `<div class="sumrow"><span>${l.q} × ${esc(l.t.name)}</span><span>${inr(l.q * l.t.price)}</span></div>`).join('')}
        <div class="sumrow mut"><span>Booking fee</span><span>${inr(fee)}</span></div>
        <div class="sumrow t"><span>Total</span><span>${'₹' + total.toLocaleString('en-IN')}</span></div>
        <h4 style="margin:22px 0 12px">Your details</h4>
        <label class="field"><span>Full name (as on ID)</span><input id="cn" autocomplete="name" required><em class="em">Please enter your name</em></label>
        <div class="row2"><label class="field"><span>Mobile</span><input id="cp" type="tel" inputmode="tel" autocomplete="tel" placeholder="+91" required><em class="em">Enter a valid number</em></label>
        <label class="field"><span>Email</span><input id="ce" type="email" autocomplete="email" required><em class="em">Enter a valid email</em></label></div>
        ${total ? `<h4 style="margin:10px 0 10px">Pay with</h4><div class="pay">
          <label><input type="radio" name="pm" value="UPI" checked>UPI<small>GPay, PhonePe, Paytm</small></label>
          <label><input type="radio" name="pm" value="Card">Credit or debit card<small>Visa, Mastercard, RuPay</small></label>
          <label><input type="radio" name="pm" value="Netbanking">Netbanking</label></div>` : ''}
        <p class="mut" style="font-size:12px;margin:6px 0 0">Prototype checkout. No payment is taken and no data leaves this device.</p>`,
      foot: `<button class="btn glow block" id="payBtn">${total ? 'Pay ₹' + total.toLocaleString('en-IN') : 'Reserve ' + n + (n > 1 ? ' spots' : ' spot')}</button>`
    });
    $('#payBtn').onclick = () => {
      const f = { n: $('#cn'), p: $('#cp'), e: $('#ce') };
      const ok = { n: f.n.value.trim().length > 1, p: f.p.value.replace(/\D/g, '').length >= 10, e: /.+@.+\..+/.test(f.e.value) };
      Object.keys(f).forEach((k) => f[k].parentElement.classList.toggle('err', !ok[k]));
      if (!ok.n || !ok.p || !ok.e) return;
      $('#sheetBody').innerHTML = `<div class="proc"><div class="spin"></div><b>${total ? 'Confirming payment' : 'Reserving your spot'}</b><span class="mut" style="font-size:13px">Don’t close this screen</span></div>`;
      $('#sheetFoot').innerHTML = '';
      setTimeout(() => {
        const ref = 'GH' + Math.random().toString(36).slice(2, 8).toUpperCase();
        const t = { ref, eventId: e.id, lines: lines.map((l) => ({ name: l.t.name, q: l.q })), qty: n, total, holder: f.n.value.trim(), start: +e.start, booked: Date.now() };
        tickets.unshift(t); saveTix();
        sel = {};
        $('#sheetTitle').textContent = '';
        $('#sheetBody').innerHTML = `<div class="proc" style="padding-top:10px"><div class="okmark">${ic(I.check)}</div><h3 class="h1" style="font-size:40px;margin:6px 0 0">You’re<br><span class="gtext">going!</span></h3><p class="mut" style="margin:0">Your e-ticket is saved in Tickets. Show the QR code at the door.</p></div>${tixCard(t)}`;
        $('#sheetFoot').innerHTML = `<div class="row2"><button class="btn ghost" id="icsBtn">${ic(I.cal, 'sm')} Add to calendar</button><a class="btn glow" href="#/tickets/${ref}" data-close>View ticket</a></div>`;
        $('#icsBtn').onclick = () => ics(e);
        confetti();
        if (navigator.vibrate) navigator.vibrate([20, 40, 20]);
      }, 1600);
    };
  }

  /* ---------- tickets ---------- */
  function qr(seed, n = 25) {
    let h = 2166136261; for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    const rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
    let s = `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/>`;
    const fin = (x, y) => (s += `<rect x="${x}" y="${y}" width="7" height="7" fill="#0a0910"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#0a0910"/>`);
    const inF = (x, y) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!inF(x, y) && rnd() > 0.52) s += `<rect x="${x}" y="${y}" width="1" height="1" fill="#0a0910"/>`;
    fin(0, 0); fin(n - 7, 0); fin(0, n - 7);
    return s + '</svg>';
  }
  function tixCard(t, link) {
    const e = E(t.eventId); if (!e) return '';
    const v = V(e.venue);
    const inner = `<div class="top"><img src="${nimg(e.img, true)}" alt=""><span class="tag" style="align-self:flex-start">${t.lines.map((l) => l.q + ' × ' + l.name).join(', ')}</span><h3>${esc(e.title)}</h3></div>
      <div class="perf"><i></i></div>
      <div class="bot"><div class="kv"><div><small>Date</small><b>${dlabel(e.start)}</b></div><div><small>Doors</small><b>${tm(e.start)}</b></div><div><small>Venue</small><b>${esc(v.name)}</b></div><div><small>Booking</small><b>${t.ref}</b></div></div><div class="qr">${qr(t.ref)}</div></div>`;
    return link ? `<a class="tix rv" href="#/tickets/${t.ref}">${inner}</a>` : `<div class="tix" style="margin-top:18px">${inner}</div>`;
  }
  let tixTab = 'up';
  function ticketsPage() {
    const up = tickets.filter((t) => t.start > Date.now() - 864e5 && E(t.eventId));
    const past = tickets.filter((t) => t.start <= Date.now() - 864e5 && E(t.eventId));
    const list = tixTab === 'up' ? up : past;
    return `<section class="wrap phead"><span class="k">Your wallet</span><h1 class="h1">My <span class="gtext">tickets</span></h1></section>
    <section class="wrap sec"><div class="ptabs" id="ttabs"><button data-t="up" class="${tixTab === 'up' ? 'on' : ''}">Upcoming (${up.length})</button><button data-t="past" class="${tixTab === 'past' ? 'on' : ''}">Past (${past.length})</button></div>
    ${list.length ? `<div class="tixgrid">${list.map((t) => tixCard(t, true)).join('')}</div>` : `<div class="empty" style="padding:56px 20px"><div class="okmark" style="margin:0 auto 18px;animation:none">${ic(I.ticket)}</div><b>${tixTab === 'up' ? 'No plans yet?' : 'No past nights'}</b>${tixTab === 'up' ? 'Book a night out and your QR e-ticket lands here instantly.' : 'Nights you’ve been to will show up here.'}<div style="margin-top:20px"><a class="btn glow" href="#/nights">Find a night out</a></div></div>`}
    </section>
    ${saved.length ? `<section class="sec lg">${sh('Saved', 'Nights you liked')}${rail(saved.map(E).filter((e) => e && !isPast(e)).map(ecard).join(''))}</section>` : ''}
    <div style="height:30px"></div>`;
  }
  function ticketPage(ref) {
    const t = tickets.find((x) => x.ref === ref); if (!t) return notFound();
    const e = E(t.eventId), v = V(e.venue);
    return `<section class="wrap" style="max-width:560px;margin:0 auto;padding-top:20px">
      <div class="tix"><div class="top" style="height:220px"><img src="${nimg(e.img)}" alt=""><span class="tag" style="align-self:flex-start">${isLive(e) ? 'Happening now' : dlabel(e.start)}</span><h3 style="font-size:32px">${esc(e.title)}</h3></div>
      <div class="perf"><i></i></div>
      <div style="padding:8px 20px 4px;text-align:center"><div class="qr big">${qr(t.ref, 29)}</div><p style="margin:14px 0 2px;font-weight:800;letter-spacing:.2em">${t.ref}</p><p class="mut" style="margin:0;font-size:12.5px">Turn your brightness up at the door</p></div>
      <div class="perf"><i></i></div>
      <div class="bot" style="grid-template-columns:1fr"><div class="kv"><div><small>Name</small><b>${esc(t.holder)}</b></div><div><small>Tickets</small><b>${t.lines.map((l) => l.q + ' × ' + esc(l.name)).join(', ')}</b></div><div><small>Date</small><b>${DAYS[e.start.getDay()]}, ${e.start.getDate()} ${MON[e.start.getMonth()]}</b></div><div><small>Doors</small><b>${tm(e.start)}</b></div><div><small>Venue</small><b>${esc(v.name)}, ${v.area}</b></div><div><small>Paid</small><b>${t.total ? inr(t.total) : 'Free'}</b></div></div></div></div>
      <div class="row2" style="margin-top:16px"><button class="btn ghost" id="icsBtn">${ic(I.cal, 'sm')} Calendar</button><a class="btn" href="#/nights/e/${e.id}">Event details</a></div>
    </section><div style="height:30px"></div>`;
  }
  function ics(e) {
    const f = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const v = V(e.venue);
    const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Goahh//Nights//EN', 'BEGIN:VEVENT', 'UID:' + e.id + '@goahh', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(e.start), 'DTEND:' + f(endOf(e)), 'SUMMARY:' + e.title, 'LOCATION:' + v.name + ', ' + v.area + ', Goa', 'DESCRIPTION:Booked on Goahh! Nights', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' })); a.download = e.id + '.ics'; a.click();
    toast('Calendar file downloaded');
  }

  /* ================= VENUE ================= */
  function venuePage(id) {
    const v = V(id); if (!v) return notFound();
    const evs = upcoming().filter((e) => e.venue === id);
    return `<section class="ehero vhero"><img src="${nimg(v.img)}" alt="" id="eimg">
      <div class="body"><div style="display:flex;gap:6px;flex-wrap:wrap"><span class="tag">${v.type}</span><span class="tag">${v.area}</span><span class="tag">${ic(I.star, 'sm fill')} ${v.rating} · ${v.reviews.toLocaleString('en-IN')} reviews</span></div>
      <h1 class="h1">${esc(v.name)}</h1><p class="sub">Capacity ${v.cap} · ${evs.length} upcoming ${evs.length === 1 ? 'night' : 'nights'}</p></div></section>
    <div class="wrap" style="display:grid;gap:30px;padding-top:22px;max-width:1100px">
      <p class="prose">${esc(v.about)}</p>
      <div class="amen">${v.amen.map((a) => `<span class="chip">${ic(I.check, 'sm')}${a}</span>`).join('')}</div>
      <div><h2 class="h2" style="margin-bottom:14px">Upcoming at ${esc(v.name)}</h2>${evs.length ? `<div class="egrid">${evs.map(ecard).join('')}</div>` : '<div class="empty"><b>Nothing listed right now</b>Check back soon.</div>'}</div>
      <div><h2 class="h2" style="margin-bottom:12px">Find it</h2><div class="map">${mapSvg()}<div class="pin"><b>${esc(v.name)}</b><i></i></div></div></div>
    </div>
    <section class="sec lg">${sh('Nearby', 'More places to go')}${rail(D.venues.filter((x) => x.id !== id).map(vcard).join(''))}</section><div style="height:40px"></div>`;
  }
  function mountVenue() {
    const img = $('#eimg'); if (!img) return;
    const onS = () => { if (!RM) img.style.transform = `translateY(${Math.min(window.scrollY * 0.3, 200)}px)`; };
    addEventListener('scroll', onS, { passive: true }); cleanups.push(() => removeEventListener('scroll', onS));
  }

  /* ================= SHOP ================= */
  function shop(qs) {
    const c = qs.c || 'all';
    const list = c === 'all' ? D.products : D.products.filter((p) => p.cat === c);
    const tabs = [['all', 'All'], ['snacks', 'Cashews'], ['drinks', 'Drinks & coffee'], ['fragrance', 'Fragrance'], ['apparel', 'Apparel']];
    return `<section class="wrap phead"><span class="k">The Goahh! store</span><h1 class="h1">Goa, bottled<br>& packed</h1><p>Ten small things that carry the feeling home. Free shipping over ₹999.</p>
      <div class="stabs">${tabs.map(([id, n]) => `<a class="chip${c === id ? ' on' : ''}" href="#/shop${id === 'all' ? '' : '?c=' + id}">${n}</a>`).join('')}</div>
      <div class="pgrid">${list.map(pcard).join('')}</div></section>
      <section class="sec lg"><div class="promo">
        <a class="pbox" href="#/nights"><img src="${nimg('beach-sparklers')}" alt="" loading="lazy"><div><span class="k">Goahh! Nights</span><h3 class="h1">Plans for<br>tonight?</h3><p>Book clubs, beach parties and sunset sessions across Goa.</p><span class="btn">Explore Nights</span></div></a>
        <a class="pbox" href="#/shop/p/tee-chest"><img src="${pimg('ugc-tee')}" alt="" loading="lazy" style="object-position:50% 30%"><div><span class="k">Apparel</span><h3 class="h1">Wear the<br>coast</h3><span class="btn">Shop tees</span></div></a>
      </div></section>${footer()}`;
  }
  let pq = 1, psize = 'M';
  function productPage(id) {
    const p = P(id); if (!p) return notFound();
    pq = 1; psize = 'M';
    const extra = { snacks: ['cashew-bowl', 'cashewfruits', 'duo-snacks-img'], drinks: ['duo-drinks-img', 'coffee', 'edit-coffee'], fragrance: ['p-perfume2', 'night-perfume', 'sunset'], apparel: ['ugc-tee', 'p-tee2', 'palolem'] }[p.cat];
    const pairs = D.products.filter((x) => x.id !== p.id).slice(0, 6);
    return `<section class="wrap pd">
      <div class="gal2"><div style="background:${p.tile}"><img src="${pimg(p.img)}" alt="${esc(p.name)}"></div>${extra.map((x) => `<div><img src="${pimg(x)}" alt="" loading="lazy"></div>`).join('')}</div>
      <div class="info">
        <div><span class="k">${{ snacks: 'Goan cashews', drinks: 'Drinks', fragrance: 'Fragrance', apparel: 'Apparel' }[p.cat]}</span><h1>${esc(p.name)}</h1></div>
        <div class="price">${inr(p.price)} <span class="mut" style="font-size:14px;font-weight:500">· ${p.size} · incl. taxes</span></div>
        ${p.cat === 'apparel' ? `<div><span class="k" style="display:block;margin-bottom:8px">Size</span><div class="opts" id="sizes">${['S', 'M', 'L', 'XL', 'XXL'].map((s) => `<button class="chip${s === 'M' ? ' on' : ''}" data-s="${s}">${s}</button>`).join('')}</div></div>` : ''}
        <div style="display:flex;gap:10px;align-items:center"><div class="step" id="pqs"><button data-q="-1" aria-label="Fewer">−</button><span id="pqv">1</span><button data-q="1" aria-label="More">+</button></div><button class="btn red" style="flex:1" id="addP">Add to bag · ${inr(p.price)}</button></div>
        <div class="trust" style="margin:0;grid-template-columns:1fr 1fr"><div>${ic(I.truck)}<span>Free shipping<small>Over ₹999</small></span></div><div>${ic(I.cash)}<span>Cash on delivery<small>Available</small></span></div></div>
        ${p.cat === 'fragrance' ? `<a class="lu" href="#/nights" style="background:#0a0910;color:#fff"><img src="${nimg('dj-crowd', true)}" alt=""><div><b>Wearing it tonight?</b><small style="color:#aaa">See what’s on in Goa</small></div><span class="t">${ic(I.chev, 'sm')}</span></a>` : ''}
        <div class="acc"><details open><summary>Description</summary><p>${esc(p.desc)}</p></details><details><summary>Delivery & returns</summary><p>Ships in 1 to 2 days from Goa. Delivered across India in 3 to 6 days. Unopened items can be returned within 7 days.</p></details><details><summary>Made in Goa</summary><p>Every product is made or packed in small batches in Goa, with local hands and local ingredients wherever we can.</p></details></div>
      </div></section>
      <section class="sec lg">${sh('Goes well with', 'Complete the bag')}${rail(pairs.map(pcard).join(''))}</section>
      <div style="height:30px"></div>
      <div class="stickybuy"><div style="flex:1"><small class="mut" style="font-size:12px">${esc(p.name)}</small><div style="font-weight:800;font-size:18px">${inr(p.price)}</div></div><button class="btn red" id="addP2">Add to bag</button></div>`;
  }
  function mountProduct(id) {
    const p = P(id); if (!p) return;
    const sz = $('#sizes'); if (sz) sz.onclick = (e) => { const b = e.target.closest('[data-s]'); if (!b) return; psize = b.dataset.s; $$('#sizes .chip').forEach((x) => x.classList.toggle('on', x === b)); };
    $('#pqs').onclick = (e) => { const b = e.target.closest('[data-q]'); if (!b) return; pq = Math.max(1, Math.min(10, pq + Number(b.dataset.q))); $('#pqv').textContent = pq; $('#addP').textContent = 'Add to bag · ' + inr(p.price * pq); };
    const add = () => addToCart(p.id, pq, p.cat === 'apparel' ? psize : null);
    $('#addP').onclick = add; $('#addP2').onclick = add;
  }

  /* ---------- cart ---------- */
  function addToCart(id, q = 1, opt = null) {
    const ex = cart.find((c) => c.id === id && c.opt === opt);
    if (ex) ex.q += q; else cart.push({ id, q, opt });
    saveCart();
    toast(`Added to bag · <a href="#" data-open="cart">View bag</a>`);
  }
  function cartSheet() {
    const sub = cart.reduce((a, c) => a + c.q * P(c.id).price, 0);
    const need = Math.max(0, 999 - sub);
    openSheet({
      title: 'Your bag', theme: 'day',
      body: cart.length ? `<div class="ship">${need ? `You’re <b>${inr(need)}</b> away from free shipping` : '<b>Free shipping unlocked</b>'}<div class="bar"><i style="width:${Math.min(100, (sub / 999) * 100)}%"></i></div></div>
        ${cart.map((c, n) => { const p = P(c.id); return `<div class="line"><div class="t" style="background:${p.tile}"><img src="${pimg(p.img)}" alt=""></div><div><b>${esc(p.name)}</b><small>${p.size}${c.opt ? ' · Size ' + c.opt : ''}</small><div class="q"><button data-cq="${n}" data-d="-1" aria-label="Fewer">−</button><span>${c.q}</span><button data-cq="${n}" data-d="1" aria-label="More">+</button></div></div><b>${inr(p.price * c.q)}</b></div>`; }).join('')}`
        : `<div class="empty" style="margin-top:10px"><b>Your bag is empty</b>Cashews, coffee and a scent for the evening are a tap away.<div style="margin-top:16px"><a class="btn" href="#/shop" data-close>Start shopping</a></div></div>`,
      foot: cart.length ? `<div class="sumrow t" style="border:0;margin:0 0 12px;padding:0"><span>Subtotal</span><span>${inr(sub)}</span></div><button class="btn red block" id="coBtn">Checkout</button>` : ''
    });
    $('#sheetBody').onclick = (e) => { const b = e.target.closest('[data-cq]'); if (!b) return; const c = cart[+b.dataset.cq]; c.q += +b.dataset.d; if (c.q <= 0) cart.splice(+b.dataset.cq, 1); saveCart(); cartSheet(); };
    const co = $('#coBtn'); if (co) co.onclick = () => shopCheckout(sub, need ? 79 : 0);
  }
  function shopCheckout(sub, ship) {
    $('#sheetTitle').textContent = 'Checkout';
    $('#sheetBody').innerHTML = `<label class="field"><span>Full name</span><input id="sn" autocomplete="name"><em class="em">Please enter your name</em></label>
      <div class="row2"><label class="field"><span>Mobile</span><input id="sp" type="tel" inputmode="tel" autocomplete="tel"><em class="em">Enter a valid number</em></label><label class="field"><span>PIN code</span><input id="spin" inputmode="numeric" autocomplete="postal-code"><em class="em">6 digits</em></label></div>
      <label class="field"><span>Address</span><textarea id="sa" rows="2" autocomplete="street-address"></textarea></label>
      <div class="pay"><label><input type="radio" name="spm" checked>Cash on delivery<small>Pay when it arrives</small></label><label><input type="radio" name="spm">UPI<small>Instant</small></label></div>
      <div class="sumrow"><span>Subtotal</span><span>${inr(sub)}</span></div><div class="sumrow"><span>Shipping</span><span>${ship ? inr(ship) : 'Free'}</span></div><div class="sumrow t"><span>Total</span><span>${inr(sub + ship)}</span></div>
      <p class="mut" style="font-size:12px">Prototype checkout. No order is placed and no data leaves this device.</p>`;
    $('#sheetFoot').innerHTML = `<button class="btn red block" id="placeBtn">Place order · ${inr(sub + ship)}</button>`;
    $('#placeBtn').onclick = () => {
      const ok = { sn: $('#sn').value.trim().length > 1, sp: $('#sp').value.replace(/\D/g, '').length >= 10, spin: /^\d{6}$/.test($('#spin').value.trim()) };
      Object.keys(ok).forEach((k) => $('#' + k).parentElement.classList.toggle('err', !ok[k]));
      if (!ok.sn || !ok.sp || !ok.spin) return;
      $('#sheetBody').innerHTML = `<div class="proc"><div class="spin"></div><b>Placing your order</b></div>`; $('#sheetFoot').innerHTML = '';
      setTimeout(() => {
        cart = []; saveCart(); orders++; S.set('orders', orders);
        $('#sheetTitle').textContent = '';
        $('#sheetBody').innerHTML = `<div class="proc"><div class="okmark" style="background:var(--red)">${ic(I.check)}</div><h3 class="h1" style="font-size:38px;margin:8px 0 0">Order placed</h3><p class="mut" style="margin:0;max-width:32ch">Your Goahh! box ships from Goa in 1 to 2 days. We’ll message you tracking details.</p></div>`;
        $('#sheetFoot').innerHTML = `<a class="btn block" href="#/nights" data-close>While you wait, plan a night out</a>`;
        confetti(['#c8262c', '#111', '#f4d33c', '#2f6fd6']);
      }, 1400);
    };
  }

  /* ================= PROFILE ================= */
  function profile() {
    const up = tickets.filter((t) => t.start > Date.now() - 864e5).length;
    return `<section class="wrap phead" style="display:grid;gap:18px;max-width:820px;margin:0 auto">
      <div class="me"><div class="av">G</div><div style="flex:1"><b>Hey, guest</b><span class="mut" style="font-size:13px">Sign in to sync tickets across devices</span></div><button class="btn sm" data-toast="Sign in is coming soon in this prototype">Sign in</button></div>
      <div class="statgrid"><div><b>${up}</b><small>Upcoming</small></div><div><b>${saved.length}</b><small>Saved</small></div><div><b>${orders}</b><small>Orders</small></div></div>
      <div class="menu">
        <a href="#/tickets"><span class="ib">${ic(I.ticket, 'sm')}</span><span>My tickets<small>QR e-tickets for your nights out</small></span><span class="chev">${ic(I.chev, 'sm')}</span></a>
        <a href="#/tickets"><span class="ib">${ic(I.heart, 'sm')}</span><span>Saved nights<small>${saved.length} saved</small></span><span class="chev">${ic(I.chev, 'sm')}</span></a>
        <button data-open="cart"><span class="ib">${ic(I.bag, 'sm')}</span><span>Bag & orders<small>${orders} orders placed</small></span><span class="chev">${ic(I.chev, 'sm')}</span></button>
      </div>
      <div class="menu">
        <a href="#/partner"><span class="ib">${ic(I.store, 'sm')}</span><span>List your venue<small>Sell tickets on Goahh! Nights</small></span><span class="chev">${ic(I.chev, 'sm')}</span></a>
        <a href="classic/index.html"><span class="ib">${ic(I.globe, 'sm')}</span><span>Classic website<small>The original brand site</small></span><span class="chev">${ic(I.chev, 'sm')}</span></a>
        <button data-toast="Help centre is coming soon"><span class="ib">${ic(I.help, 'sm')}</span><span>Help & support<small>Refunds, entry, orders</small></span><span class="chev">${ic(I.chev, 'sm')}</span></button>
        <button id="resetDemo"><span class="ib">${ic(I.reset, 'sm')}</span><span>Reset demo data<small>Clears bag, tickets and saved nights on this device</small></span></button>
      </div>
      <p class="mut" style="font-size:12px;text-align:center">Tip: add this app to your home screen from the browser menu for the full app feel.</p>
    </section>${footer()}`;
  }

  /* ================= PARTNER ================= */
  function partner() {
    const chart = (() => { const pts = [12, 18, 15, 26, 34, 30, 48, 62, 58, 80, 96, 120]; const mx = 130; const d = pts.map((p, n) => `${(n / (pts.length - 1)) * 400},${140 - (p / mx) * 130}`).join(' L'); return `<svg viewBox="0 0 400 140" preserveAspectRatio="none"><defs><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#ff2d7a"/><stop offset=".5" stop-color="#a43dff"/><stop offset="1" stop-color="#22d3ee"/></linearGradient><linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a43dff" stop-opacity=".45"/><stop offset="1" stop-color="#a43dff" stop-opacity="0"/></linearGradient></defs><path d="M${d} L400,140 L0,140Z" fill="url(#gf)"/><path d="M${d}" fill="none" stroke="url(#gl)" stroke-width="3" stroke-linejoin="round"/></svg>`; })();
    const ben = [
      [I.ticket, '#ff2d7a', 'Every kind of ticket', 'Phases, early birds, couples, stag, ladies, groups and VIP tables. Change prices live as a night sells.'],
      [I.scan, '#c6ff3d', 'QR door scanning', 'Scan tickets and guest lists from any phone. No printed lists, no duplicate entries.'],
      [I.wallet, '#22d3ee', 'Fast payouts', 'Clear settlement reports and quick payouts after every night, straight to your bank.'],
      [I.mega, '#ffb020', 'Promotion built in', 'Get featured on Goahh! Nights and in front of the Goahh! brand community across India.'],
      [I.chart, '#7b5cff', 'Live dashboard', 'See sales, check-ins and who your crowd is in real time, by tier and by channel.'],
      [I.gift, '#f472b6', 'Brand collabs', 'Goahh! cashews, water and Night Lover sampling at your bar for featured nights.']
    ];
    return `<section class="phero"><img src="${nimg('crowd-screens')}" alt="">
      <div><span class="k">Goahh! Nights for venues</span><h1 class="h1">Sell out<br>your <span class="gtext">nights</span></h1><p>Clubs, beach clubs, bars and promoters: list your events on Goahh!, sell tickets and tables, and fill the floor with people who came to Goa to go out.</p>
      <div class="row"><a class="btn glow" href="#/partner/apply">Apply to list your venue ${ic(I.arrow, 'sm')}</a><a class="btn ghost" style="color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.35)" href="#how">How it works</a></div></div></section>

    <section class="wrap sec lg"><div class="pstats rv" style="max-width:900px;margin:0 auto">
      <div><b>₹0</b><small>setup or listing cost</small></div><div><b>48h</b><small>from approval to live</small></div><div><b>24/7</b><small>partner support</small></div></div></section>

    <section class="sec lg">${sh('Why Goahh!', 'Everything you need to run a night')}<div class="wrap"><div class="benefits">${ben.map(([i, c, h, p]) => `<div class="ben rv" style="--c:${c}"><div class="ib">${ic(i)}</div><h4>${h}</h4><p>${p}</p></div>`).join('')}</div></div></section>

    <section class="sec lg wrap"><div style="display:grid;gap:28px;align-items:center" class="pdash">
      <div><span class="k">Your dashboard</span><h2 class="h1" style="font-size:clamp(34px,5vw,64px);margin:10px 0 12px">Know your<br>numbers live</h2><p class="mut" style="max-width:44ch">Track ticket sales by tier, see check-ins as they happen at the door and compare nights week on week. Export everything for your accounts.</p></div>
      <div class="dash rv"><div class="dh"><span>Saturday · Kaju After Dark</span><span class="tag live">Live</span></div>
        <div class="kpis"><div><small>Tickets sold</small><b>742</b><em>+18% vs last Sat</em></div><div><small>Checked in</small><b>516</b><em>70% of sold</em></div><div><small>Gross sales</small><b>₹10.9L</b><em>+22%</em></div></div>${chart}</div>
    </div></section>

    <section class="sec lg" id="how">${sh('How it works', 'Live in three steps')}<div class="wrap"><div class="steps">
      <div class="stp rv"><h4>Apply in 3 minutes</h4><p>Tell us about your venue and the nights you run. No contracts to sign up front.</p></div>
      <div class="stp rv"><h4>Set up your events</h4><p>Our team calls within 48 hours, verifies the venue and helps load your first events and ticket tiers.</p></div>
      <div class="stp rv"><h4>Sell and scan</h4><p>Go live on Goahh! Nights, share your link everywhere and scan QR tickets at the door.</p></div>
    </div></div></section>

    <section class="sec lg wrap" style="max-width:900px;margin:0 auto">${'<h2 class="h2" style="margin-bottom:12px">Questions venues ask</h2>'}<div class="faq">
      <details><summary>What does it cost?</summary><p>There is no setup or listing cost. We charge a simple per-ticket fee, agreed with you before you go live. Free events and guest lists are free to run.</p></details>
      <details><summary>Who can list?</summary><p>Licensed clubs, beach clubs, bars, lounges, live music venues and event promoters operating in Goa.</p></details>
      <details><summary>Can I keep selling on other platforms?</summary><p>Yes. Goahh! does not require exclusivity. Many partners use us alongside their own channels.</p></details>
      <details><summary>How do I check people in?</summary><p>Open the Goahh! door scanner on any phone, scan the guest’s QR e-ticket and it is marked as used instantly. Works offline and syncs later.</p></details>
      <details><summary>When do I get paid?</summary><p>Payouts are settled to your bank account after each event, with a full report of every ticket sold.</p></details>
    </div></section>

    <section class="sec lg wrap"><div class="pcta rv"><div><span class="k" style="color:var(--lime)">Ready when you are</span><h3 class="h1">Put your venue<br>on the <span class="gtext">map</span></h3><p>Join the first wave of Goahh! Nights partners and get launch placement in front of the whole community.</p><a class="btn glow" href="#/partner/apply">Apply now ${ic(I.arrow, 'sm')}</a></div>
      <div class="pstats"><div><b>3 min</b><small>to apply</small></div><div><b>48h</b><small>call back</small></div><div><b>₹0</b><small>to start</small></div></div></div></section>
    ${footer()}`;
  }
  const W = { step: 0, d: {} };
  const WSTEPS = [
    { t: 'Your venue', p: 'Tell us where the nights happen.', f: [['vname', 'Venue or brand name', 'text', true], ['vtype', 'Type of venue', ['Club', 'Beach club', 'Bar or lounge', 'Rooftop', 'Live music venue', 'Event promoter'], true], ['varea', 'Area', D.areas.slice(1).concat(['Other']), true], ['vcap', 'Capacity', ['Under 150', '150 to 500', '500 to 1,500', '1,500+'], true]] },
    { t: 'Your nights', p: 'What kind of events do you run?', picks: true, f: [['vfreq', 'How often do you host events?', ['Every night', '3 to 5 nights a week', 'Weekends', 'A few times a month', 'One-off events'], true], ['vprice', 'Typical ticket or cover price', ['Free / guest list', 'Under ₹500', '₹500 to ₹1,500', '₹1,500 to ₹3,000', '₹3,000+'], true], ['vig', 'Instagram handle', 'text', false]] },
    { t: 'Contact', p: 'Who should our partnerships team call?', f: [['cname', 'Your name', 'text', true], ['crole', 'Your role', ['Owner', 'Manager', 'Promoter', 'Marketing', 'Other'], true], ['cphone', 'Mobile number', 'tel', true], ['cemail', 'Work email', 'email', true]] }
  ];
  function partnerApply() {
    return `<section class="wrap phead" style="text-align:center;max-width:720px;margin:0 auto"><span class="k" style="color:var(--lime)">Partner application</span><h1 class="h1" style="font-size:clamp(36px,6vw,72px)">List your <span class="gtext">venue</span></h1><p>Takes about 3 minutes. We’ll call you within 48 hours.</p></section>
      <section class="wrap sec"><div class="wiz" id="wiz"></div></section><div style="height:40px"></div>`;
  }
  function renderWiz() {
    const wz = $('#wiz'); if (!wz) return;
    const n = W.step;
    const prog = `<div class="wprog">${[0, 1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div>`;
    if (n === 4) {
      wz.innerHTML = `${prog}<div class="wstep proc" style="padding:20px 0"><div class="okmark">${ic(I.check)}</div><h3 class="h1" style="font-size:40px;margin:8px 0 0">Application<br><span class="gtext">received</span></h3><p class="mut" style="margin:0;max-width:40ch">Thanks${W.d.cname ? ', ' + esc(W.d.cname.split(' ')[0]) : ''}. Your reference is <b style="color:var(--ink)">${W.ref}</b>. Our partnerships team will call you within 48 hours to verify ${esc(W.d.vname || 'your venue')} and set up your first nights.</p>
        <div class="steps" style="text-align:left;margin-top:14px;width:100%"><div class="stp"><h4>Call back</h4><p>Within 48 hours</p></div><div class="stp"><h4>Verification</h4><p>Licence and payout details</p></div><div class="stp"><h4>Go live</h4><p>Your nights on Goahh!</p></div></div>
        <div class="row2" style="width:100%;margin-top:8px"><a class="btn ghost" href="#/partner">Back to partner page</a><a class="btn glow" href="#/nights">See Goahh! Nights</a></div></div>`;
      return;
    }
    if (n === 3) {
      const rows = [['Venue', W.d.vname], ['Type', W.d.vtype], ['Area', W.d.varea], ['Capacity', W.d.vcap], ['Music', (W.d.genres || []).map((g) => G(g).name).join(', ') || 'Not specified'], ['Frequency', W.d.vfreq], ['Price range', W.d.vprice], ['Contact', W.d.cname + ' (' + W.d.crole + ')'], ['Mobile', W.d.cphone], ['Email', W.d.cemail]];
      wz.innerHTML = `${prog}<div class="wstep"><span class="k">Step 4 of 4</span><h3>Review & submit</h3><p>Check everything looks right.</p><div class="review">${rows.map(([k, v]) => `<div><span>${k}</span><b>${esc(v || '')}</b></div>`).join('')}</div>
        <label style="display:flex;gap:10px;align-items:flex-start;font-size:13px;color:var(--mut);margin-bottom:14px"><input type="checkbox" id="agree" style="accent-color:var(--pink);width:18px;height:18px;margin-top:1px">I confirm I’m authorised to list this venue and agree to be contacted by Goahh!</label>
        <div class="wnav"><button class="btn ghost" data-wb>Back</button><button class="btn glow" id="wsubmit">Submit application</button></div></div>`;
      $('#wsubmit').onclick = () => {
        if (!$('#agree').checked) { toast('Please tick the confirmation box'); return; }
        W.ref = 'GP-' + Math.random().toString(36).slice(2, 7).toUpperCase();
        const apps = S.get('partnerApps', []); apps.push(Object.assign({ ref: W.ref, at: Date.now() }, W.d)); S.set('partnerApps', apps);
        W.step = 4; renderWiz(); confetti(); scrollTo({ top: 0, behavior: 'smooth' });
      };
      return;
    }
    const st = WSTEPS[n];
    const field = ([k, label, type, req]) => {
      const v = W.d[k] || '';
      if (Array.isArray(type)) return `<label class="field"><span>${label}${req ? '' : ' (optional)'}</span><select id="w_${k}"><option value="">Choose one</option>${type.map((o) => `<option${o === v ? ' selected' : ''}>${o}</option>`).join('')}</select><em class="em">Please choose one</em></label>`;
      return `<label class="field"><span>${label}${req ? '' : ' (optional)'}</span><input id="w_${k}" type="${type}" value="${esc(v)}" ${type === 'tel' ? 'inputmode="tel"' : ''} autocomplete="${{ cname: 'name', cphone: 'tel', cemail: 'email' }[k] || 'off'}"><em class="em">${type === 'email' ? 'Enter a valid email' : type === 'tel' ? 'Enter a valid 10 digit number' : 'This is required'}</em></label>`;
    };
    wz.innerHTML = `${prog}<div class="wstep"><span class="k">Step ${n + 1} of 4</span><h3>${st.t}</h3><p>${st.p}</p>
      ${st.picks ? `<span class="k" style="display:block;margin-bottom:8px">Music & vibe (pick any)</span><div class="picks" id="picks">${D.genres.map((g) => `<span class="chip${(W.d.genres || []).includes(g.id) ? ' on' : ''}" data-pk="${g.id}" style="--c:${g.c}"><i></i>${g.name}</span>`).join('')}</div>` : ''}
      ${st.f.length === 4 ? `<div>${field(st.f[0])}</div><div class="row2">${field(st.f[1])}${field(st.f[2])}</div>${field(st.f[3])}` : st.f.map(field).join('')}
      <div class="wnav">${n ? '<button class="btn ghost" data-wb>Back</button>' : '<span></span>'}<button class="btn glow" id="wnext">Continue ${ic(I.arrow, 'sm')}</button></div></div>`;
    const pk = $('#picks'); if (pk) pk.onclick = (e) => { const c = e.target.closest('[data-pk]'); if (!c) return; const a = W.d.genres || (W.d.genres = []); const i = a.indexOf(c.dataset.pk); if (i < 0) a.push(c.dataset.pk); else a.splice(i, 1); c.classList.toggle('on'); };
    $('#wnext').onclick = () => {
      let ok = true;
      st.f.forEach(([k, , type, req]) => {
        const el = $('#w_' + k), v = el.value.trim(); W.d[k] = v;
        let good = !req || !!v;
        if (v && type === 'email') good = /.+@.+\..+/.test(v);
        if (v && type === 'tel') good = v.replace(/\D/g, '').length >= 10;
        el.parentElement.classList.toggle('err', !good); if (!good) ok = false;
      });
      if (!ok) return;
      W.step++; renderWiz(); $('#wiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }

  function notFound() {
    return `<section class="wrap phead" style="text-align:center;padding:80px 16px"><h1 class="h1">Lost in<br><span class="gtext">Goa?</span></h1><p>That page doesn’t exist. Happens to the best of us.</p><div style="margin-top:20px"><a class="btn" href="#/">Take me home</a></div></section>`;
  }

  /* ================= SHEET + SEARCH ================= */
  function openSheet({ title, body, foot, theme }) {
    const sh = $('#sheet');
    sh.dataset.theme = theme || document.body.dataset.theme;
    $('#sheetTitle').textContent = title || '';
    $('#sheetBody').innerHTML = body || ''; $('#sheetBody').onclick = null;
    $('#sheetFoot').innerHTML = foot || ''; $('#sheetFoot').style.display = foot === '' ? 'none' : '';
    $('#scrim').classList.add('on'); sh.classList.add('on'); $('#toast').classList.remove('on');
    document.documentElement.style.overflow = 'hidden';
    setTimeout(() => { const f = $('#sheetBody input'); if (f && isDesk()) f.focus(); }, 400);
  }
  function closeSheet() { $('#scrim').classList.remove('on'); $('#sheet').classList.remove('on'); document.documentElement.style.overflow = ''; $('#sheetFoot').style.display = ''; }
  function searchSheet() {
    openSheet({ title: 'Search', theme: document.body.dataset.theme, body: `<label class="search" style="margin-top:0">${ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 'sm')}<input id="sq" type="search" placeholder="Events, clubs, artists, cashews…" autocomplete="off"></label><div class="sres" id="sres"></div>`, foot: '' });
    const run = (q) => {
      q = q.trim().toLowerCase();
      const ev = (q ? D.events.filter((e) => !isPast(e) && (e.title + ' ' + V(e.venue).name + ' ' + V(e.venue).area + ' ' + genreLine(e) + ' ' + e.lineup.map((a) => A(a).name).join(' ')).toLowerCase().includes(q)) : upcoming().filter((e) => e.featured)).slice(0, 6);
      const vs = q ? D.venues.filter((v) => (v.name + ' ' + v.area + ' ' + v.type).toLowerCase().includes(q)).slice(0, 4) : [];
      const ps = q ? D.products.filter((p) => (p.name + ' ' + p.cat).toLowerCase().includes(q)).slice(0, 4) : [];
      const row = (href, img, b, s) => `<a href="${href}" data-close><img src="${img}" alt=""><div><b>${esc(b)}</b><small>${esc(s)}</small></div></a>`;
      $('#sres').innerHTML = (q ? '' : '<span class="k">Featured nights</span>') + ev.map((e) => row('#/nights/e/' + e.id, nimg(e.img, true), e.title, dlabel(e.start) + ' · ' + V(e.venue).name)).join('') + vs.map((v) => row('#/nights/v/' + v.id, nimg(v.img, true), v.name, v.type + ' · ' + v.area)).join('') + ps.map((p) => row('#/shop/p/' + p.id, pimg(p.img), p.name, inr(p.price))).join('') + (q && !ev.length && !vs.length && !ps.length ? '<div class="empty">No matches. Try “techno”, “Anjuna” or “cashews”.</div>' : '');
    };
    $('#sq').oninput = (e) => run(e.target.value); run('');
    setTimeout(() => $('#sq').focus(), 350);
  }

  /* ================= TOAST + CONFETTI ================= */
  let tt;
  function toast(html) { const t = $('#toast'); t.innerHTML = html; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); }
  function confetti(cols = ['#ff2d7a', '#7b5cff', '#22d3ee', '#c6ff3d', '#ffb020', '#fff']) {
    if (RM) return;
    const c = $('#confetti'), x = c.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
    c.width = innerWidth * dpr; c.height = innerHeight * dpr; x.scale(dpr, dpr);
    const ps = Array.from({ length: 160 }, () => ({ x: innerWidth / 2, y: innerHeight * 0.45, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 15 - 5, r: Math.random() * 6 + 4, c: cols[(Math.random() * cols.length) | 0], a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4 }));
    let f = 0;
    (function tick() {
      x.clearRect(0, 0, innerWidth, innerHeight);
      ps.forEach((p) => { p.vy += 0.42; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.a += p.va; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); });
      if (++f < 150) requestAnimationFrame(tick); else x.clearRect(0, 0, innerWidth, innerHeight);
    })();
  }

  /* ================= ROUTER ================= */
  let cleanups = [];
  const NIGHT = ['nights', 'event', 'venue', 'tickets', 'ticket', 'partner', 'apply'];
  const DETAIL = ['event', 'venue', 'product', 'ticket', 'apply'];
  function parse() {
    const h = location.hash.replace(/^#/, '') || '/';
    const [path, q] = h.split('?');
    const qs = Object.fromEntries(new URLSearchParams(q || ''));
    const p = path.split('/').filter(Boolean);
    if (!p.length) return { r: 'home', qs };
    if (p[0] === 'nights' && p[1] === 'e') return { r: 'event', id: p[2], qs };
    if (p[0] === 'nights' && p[1] === 'v') return { r: 'venue', id: p[2], qs };
    if (p[0] === 'nights') return { r: 'nights', qs };
    if (p[0] === 'shop' && p[1] === 'p') return { r: 'product', id: p[2], qs };
    if (p[0] === 'shop') return { r: 'shop', qs };
    if (p[0] === 'tickets' && p[1]) return { r: 'ticket', id: p[1], qs };
    if (p[0] === 'tickets') return { r: 'tickets', qs };
    if (p[0] === 'profile') return { r: 'profile', qs };
    if (p[0] === 'partner' && p[1] === 'apply') return { r: 'apply', qs };
    if (p[0] === 'partner') return { r: 'partner', qs };
    return { r: '404', qs };
  }
  let last = null;
  function render() {
    const R = parse();
    cleanups.forEach((f) => f()); cleanups = [];
    closeSheet();
    const night = NIGHT.includes(R.r);
    document.body.dataset.theme = night ? 'night' : 'day';
    document.body.classList.toggle('detail', DETAIL.includes(R.r));
    $('#themeColor').content = night ? '#07060b' : '#ffffff';
    const navKey = { home: 'home', nights: 'nights', event: 'nights', venue: 'nights', shop: 'shop', product: 'shop', tickets: 'tickets', ticket: 'tickets', profile: 'profile', partner: 'partner', apply: 'partner' }[R.r];
    $$('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === navKey || (navKey === 'partner' && a.dataset.nav === 'profile' && a.classList.contains('tab'))));
    let html, title = '';
    switch (R.r) {
      case 'home': html = home(); break;
      case 'nights': html = nights(R.qs); break;
      case 'event': html = eventPage(R.id); title = (E(R.id) || {}).title; break;
      case 'venue': html = venuePage(R.id); title = (V(R.id) || {}).name; break;
      case 'shop': html = shop(R.qs); break;
      case 'product': html = productPage(R.id); title = (P(R.id) || {}).name; break;
      case 'tickets': html = ticketsPage(); break;
      case 'ticket': html = ticketPage(R.id); title = 'Your ticket'; break;
      case 'profile': html = profile(); break;
      case 'partner': html = partner(); break;
      case 'apply': html = partnerApply(); title = 'List your venue'; break;
      default: html = notFound();
    }
    $('#topTitle').textContent = title || '';
    view.innerHTML = `<div class="view">${html}</div>`;
    document.title = (title ? title + ' | ' : '') + (night ? 'Goahh! Nights' : 'I Love Goahh!');
    const keepScroll = last && last.r === R.r && R.r === 'nights';
    if (!keepScroll) window.scrollTo(0, 0);
    last = R;
    if (R.r === 'home') mountHome();
    if (R.r === 'nights') mountNights(R.qs);
    if (R.r === 'event') mountEvent(R.id);
    if (R.r === 'venue') mountVenue();
    if (R.r === 'product') mountProduct(R.id);
    if (R.r === 'apply') { if (W.step === 4) { W.step = 0; W.d = {}; } renderWiz(); }
    if (R.r === 'ticket') { const t = tickets.find((x) => x.ref === R.id); if (t) $('#icsBtn').onclick = () => ics(E(t.eventId)); }
    if (R.r === 'tickets') $('#ttabs').onclick = (e) => { const b = e.target.closest('[data-t]'); if (b) { tixTab = b.dataset.t; render(); } };
    if (R.r === 'profile') $('#resetDemo').onclick = () => { if (!confirm('Clear your bag, tickets and saved nights on this device?')) return; cart = []; tickets = []; saved = []; orders = 0; ['cart', 'tickets', 'saved', 'orders', 'partnerApps'].forEach((k) => S.set(k, k === 'orders' ? 0 : [])); badges(); render(); toast('Demo data cleared'); };
    reveal(); countdowns(); rails();
  }
  function go(h, replace) { if (replace) { history.replaceState(null, '', h); render(); } else location.hash = h; }

  function reveal() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach((el) => io.observe(el)); cleanups.push(() => io.disconnect());
  }
  function countdowns() {
    const els = $$('[data-cd]'); if (!els.length) return;
    const tick = () => els.forEach((el) => {
      let s = Math.max(0, Math.floor((+el.dataset.cd - Date.now()) / 1000));
      const d = Math.floor(s / 86400); s %= 86400; const h = Math.floor(s / 3600); s %= 3600; const m = Math.floor(s / 60); s %= 60;
      const p = (n) => String(n).padStart(2, '0');
      el.innerHTML = (d ? `<div><b>${d}</b><small>DAYS</small></div>` : '') + `<div><b>${p(h)}</b><small>HRS</small></div><div><b>${p(m)}</b><small>MIN</small></div>` + (d ? '' : `<div><b>${p(s)}</b><small>SEC</small></div>`);
    });
    tick(); const t = setInterval(tick, 1000); cleanups.push(() => clearInterval(t));
  }
  function rails() {
    $$('.railwrap').forEach((w) => {
      const r = $('.rail', w), l = $('.rarr.l', w), rr = $('.rarr.r', w);
      const upd = () => { l.style.opacity = r.scrollLeft > 8 ? 1 : 0; l.style.pointerEvents = r.scrollLeft > 8 ? 'auto' : 'none'; const end = r.scrollLeft + r.clientWidth >= r.scrollWidth - 8; rr.style.opacity = end ? 0 : 1; rr.style.pointerEvents = end ? 'none' : 'auto'; };
      r.addEventListener('scroll', upd, { passive: true }); upd();
    });
  }

  /* ================= GLOBAL EVENTS ================= */
  document.addEventListener('click', (e) => {
    const t = e.target;
    const sv = t.closest('[data-save]');
    if (sv) { e.preventDefault(); e.stopPropagation(); const id = sv.dataset.save, i = saved.indexOf(id); if (i < 0) { saved.push(id); toast('Saved to your nights'); } else { saved.splice(i, 1); toast('Removed from saved'); } S.set('saved', saved); $$(`[data-save="${id}"]`).forEach((b) => b.classList.toggle('on', i < 0)); if (navigator.vibrate) navigator.vibrate(10); return; }
    const ad = t.closest('[data-add]');
    if (ad) { e.preventDefault(); e.stopPropagation(); addToCart(ad.dataset.add); ad.classList.add('done'); ad.innerHTML = ic(I.check, 'sm'); setTimeout(() => { ad.classList.remove('done'); ad.innerHTML = ic(I.plus, 'sm'); }, 1400); return; }
    const op = t.closest('[data-open]');
    if (op) { e.preventDefault(); if (op.dataset.open === 'cart') cartSheet(); else searchSheet(); return; }
    const rl = t.closest('[data-rail]');
    if (rl) { const r = $('.rail', rl.parentElement); r.scrollBy({ left: Number(rl.dataset.rail) * r.clientWidth * 0.8, behavior: 'smooth' }); return; }
    if (t.closest('[data-close]')) { closeSheet(); return; }
    if (t.closest('[data-wb]')) { W.step--; renderWiz(); return; }
    const ts = t.closest('[data-toast]'); if (ts) { toast(ts.dataset.toast); return; }
    if (t.closest('[data-share]')) { const d = { title: document.title, url: location.href }; if (navigator.share) navigator.share(d).catch(() => { }); else { navigator.clipboard && navigator.clipboard.writeText(location.href); toast('Link copied'); } return; }
    const a = t.closest('a[href^="#"]');
    if (a && a.getAttribute('href').length > 1 && !a.getAttribute('href').startsWith('#/')) { e.preventDefault(); const el = document.getElementById(a.getAttribute('href').slice(1)); if (el) el.scrollIntoView({ behavior: 'smooth' }); }
  });
  $('#scrim').onclick = closeSheet;
  $('#backBtn').onclick = () => { if (history.length > 1 && last) history.back(); else go('#/'); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });
  // swipe down to close sheet (mobile)
  (() => { const sh = $('#sheet'); let y0 = null, dy = 0; sh.addEventListener('touchstart', (e) => { if ($('#sheetBody').scrollTop > 0 && !e.target.closest('.grab,header')) return; y0 = e.touches[0].clientY; }, { passive: true }); sh.addEventListener('touchmove', (e) => { if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0); sh.style.transition = 'none'; sh.style.transform = `translateY(${dy}px)`; }, { passive: true }); sh.addEventListener('touchend', () => { if (y0 === null) return; sh.style.transition = ''; sh.style.transform = ''; if (dy > 120) closeSheet(); y0 = null; dy = 0; }); })();
  addEventListener('scroll', () => $('#topbar').classList.toggle('scrolled', scrollY > 8), { passive: true });
  addEventListener('hashchange', render);
  badges();
  render();
})();
