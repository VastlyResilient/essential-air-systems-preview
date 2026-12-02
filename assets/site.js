(() => {
  const TEL = 'tel:+12039811555', M = 'media/';
  // [name, description (verbatim from the company site), offer title, chips, photo, alt, cta label, cta href, review, reviewer]
  const SVC = [
    ['Evaluations','We provide free consultation and recommend the HVAC system that works best for you.','What you get',['Free evaluation','Free estimates','Free consultation'],'attic-air-handler-wide.webp','Attic air handler installed under timber rafters','Book a visit','#book'],
    ['Installation & Replacement','Our installation service ensures that your HVAC system is set up for maximum efficiency and performance.','Systems we install',['A/C systems','Gas furnaces','Boilers, oil or gas','Heat pumps','Hydro air','Ductless mini splits'],'bryant-furnace-a.webp','Bryant furnace installation','Book a visit','#book','“I’ve been using Essential Air Systems for 3 years now. They are a rock solid team. They installed my new unit and have been servicing it ever since. Highly recommended.”','Patrick Robertson'],
    ['Maintenance & Repairs','We provide timely maintenance to prevent unexpected breakdowns and extend the lifespan of your system.','For homes and businesses',['Timely maintenance','Repairs','Comfortable year-round'],'furnace-air-handler-basement.webp','Basement furnace and air handler','Book a visit','#book','“Ricky was a pleasure to work with. Easy communication, timely and thorough service, fair pricing. I would absolutely hire him and his team again. They fixed my air conditioning after multiple failed attempts by a different technician.”','Christine Meche'],
    ['Service calls','Our team promptly responds to service calls, ensuring any HVAC issues are resolved quickly and efficiently.','Technical support',['203-981-1555','Mon–Fri 8:30 am – 4:00 pm'],'boiler-room-gas-boiler.webp','Gas boiler room with copper piping','Call 203-981-1555',TEL],
    ['Emergency calls','We are available for emergency calls to ensure your comfort is maintained at all times.','Technical support',['203-981-1555'],'oil-boiler.webp','Boiler with copper piping','Call 203-981-1555',TEL]
  ];
  const IC = '<svg viewBox="0 0 16 16" fill="none" stroke="#242424" stroke-width="1.3"><rect x="2" y="2" width="12" height="12" rx="3" stroke-dasharray="3 2"/><circle cx="8" cy="8" r="2"/></svg>';
  const esc = t => t.replace(/&/g, '&amp;');
  const HOME = !!document.getElementById('hero');
  if (HOME) document.getElementById('cards').innerHTML = SVC.map((s, i) => `
    <div class="wrap" style="z-index:${i + 1}"><div class="card">
      <div class="left"><div class="panel">
        <div><div class="top"><span class="pill">${IC}Heating and cooling</span><span class="t-20">0${i + 1}</span></div>
          <h3 class="h-30">${esc(s[0])}</h3><p class="ds">${s[1]}</p></div>
        <div class="offer"><h4>${s[2]}</h4><div>${s[3].map(t => `<span>${esc(t)}</span>`).join('')}</div></div>
      </div><a class="gs" href="${s[7]}">${s[6]}</a></div>
      <div class="right"><img class="im" loading="lazy" src="${M + s[4]}" srcset="${M + s[4].replace('.webp','-600.webp')} 600w, ${M + s[4].replace('.webp','-1000.webp')} 1000w, ${M + s[4].replace('.webp','-1200.webp')} 1200w, ${M + s[4]} 1600w" sizes="(max-width:700px) 100vw, 50vw" decoding="async" alt="${s[5]}"><div class="dk"></div>
        ${s[8] ? `<div class="tchip"><p>${s[8]}</p><div class="who"><div>${s[9]}<small>Customer review</small></div></div></div>` : ''}
      </div></div></div>`).join('');

  // phone menu
  const navEl = document.getElementById('nav'), ham = document.getElementById('ham');
  ham.addEventListener('click', () => ham.setAttribute('aria-expanded', navEl.classList.toggle('open')));
  document.querySelectorAll('#menu a').forEach(a => a.addEventListener('click', () => { navEl.classList.remove('open'); ham.setAttribute('aria-expanded', false); }));
  // list / card appear family (in view, once)
  const rvIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rvIO.unobserve(e.target); } }), { threshold: 0.2 });
  document.querySelectorAll('.rv').forEach(r => rvIO.observe(r));
  // footer wordmark: fit to width (the reference wordmark is fit-to-width text)
  const word = document.getElementById('word'), fitWord = () => { const sp = word.firstElementChild; word.style.fontSize = '100px'; const cs = getComputedStyle(word), avail = word.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); word.style.fontSize = Math.floor(100 * avail / sp.offsetWidth) + 'px'; };
  addEventListener('resize', fitWord); document.fonts.ready.then(fitWord); fitWord();

  // split words
  document.querySelectorAll('[data-split]').forEach(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w, i) => `<span class="w">${w}</span>${i < words.length - 1 ? ' ' : ''}`).join('');
    if (el.dataset.split === 'appear') el.querySelectorAll('.w').forEach((w, i) => w.style.transitionDelay = ((HOME ? 0.95 : 0.15) + i * 0.02 + 0.02) + 's');
  });

  const $ = s => document.querySelector(s);
  const hero = $('#hero'), inside = $('#inside'), problem = $('#problem'), statementWords = [...document.querySelectorAll('#statement .w')];
  const head = $('#cmpHead'), w1 = $('#w1'), w2 = $('#w2'), cmpCards = $('#cmpCards'), comp = $('#comp'), trig1 = $('#trig1'), trig2 = $('#trig2');
  const cardsEl = $('#cards'), bar = $('#bar'), wraps = [...document.querySelectorAll('.wrap')], ims = [...document.querySelectorAll('.card .im')];
  const cta = $('.cta.last') || $('.cta'), footer = $('#footer'), circle = $('#circle'), fcard = $('#fcard');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const circInOut = t => t < .5 ? (1 - Math.sqrt(1 - 4 * t * t)) / 2 : (Math.sqrt(1 - Math.pow(-2 * t + 2, 2)) + 1) / 2;
  const phone = () => innerWidth < 810;

  // load intro
  // intro plays once fonts + window are loaded (Framer starts it on hydration/mount) 
  const go = () => requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));
  const heroImg = new Image(); if (HOME) heroImg.src = 'media/outdoor-condensers-pair.webp';
  Promise.all([document.fonts.ready, new Promise(r => { if (!HOME || heroImg.complete) r(); else { heroImg.onload = heroImg.onerror = r; } })]).then(go);
  setTimeout(go, 4000);

  // headline "In View" spring (stiffness 358, damping 100, mass 1 => overdamped) [m]; simulated
  let headState = { p: 0, v: 0, target: 0 };
  const headIO = new IntersectionObserver(es => es.forEach(e => { headState.target = e.intersectionRatio >= 0.99 ? 1 : (e.isIntersecting ? headState.target : 0); }), { threshold: [0, 0.99] });
  if (HOME) headIO.observe(head.parentElement); // observe the untransformed wrapper

  // testimonial chips appear at 50% in view
  const chipIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), { threshold: 0.5 });
  document.querySelectorAll('.tchip').forEach(c => chipIO.observe(c));

  const tocLinks = [...document.querySelectorAll('.toc a.t')];
  if (tocLinks.length) { const tIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) tocLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-30% 0px -60% 0px' }); document.querySelectorAll('.art section[id]').forEach(s => tIO.observe(s)); }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const vh = innerHeight, y = scrollY, ph = phone();
    if (HOME) {

    // 1) hero sticky scale: Framer onScrollTarget(ref=Problem Intro, threshold .5) => p=(0.5vh - introTop)/vh, scale 1->1.8 (phone 1->1.2) [m]
    const it = problem.getBoundingClientRect().top;
    const hp = clamp((0.5 * vh - it) / vh);
    hero.style.transform = `scale(${1 + (ph ? 0.2 : 0.8) * hp})`;
    // inner content parallax: speed 275 => translateY(-1.75*y) (phone speed 175 => -0.75*y) [m]
    inside.style.transform = `translateY(${-(ph ? 0.75 : 1.75) * Math.min(y, vh * 3)}px)`;
    // Hero BG Scroll variant when Problem Intro >= 50% visible [m]
    document.body.classList.toggle('blur-on', it <= 0.5 * vh);

    // 2) statement scrub = Revelo code component (GSAP SplitText words + ScrollTrigger scrub) [m, live source re-read 2026-10-14]:
    //    words {duration .36, stagger {amount .558, from start}, ease circ.inOut}; timeline length .558+.36 = .918;
    //    ScrollTrigger start "top center", end "bottom center" of the 100vh Problem Intro (phone viewport "top") => scrub length 1vh.
    //    => word i runs from (i*.558/(n-1))/.918 to that +.36/.918 of the scrub (0.076vh apart, 0.392vh long; the visible 10-90% opacity
    //    span under circ.inOut is ~0.22vh, which is what the probe measured).
    const pTop = hero.offsetHeight /* natural top of the sticky Problem Intro (offsetTop of a stuck sticky element moves) */, start = ph ? pTop : pTop - 0.5 * vh, P = clamp((y - start) / problem.offsetHeight), n = statementWords.length, T = 0.558 + 0.36;
    statementWords.forEach((w, i) => {
      const t = circInOut(clamp((P * T - i * 0.558 / Math.max(1, n - 1)) / 0.36));
      w.style.opacity = t; w.style.filter = `blur(${5 - 5 * t}px)`;
      w.style.transform = `scale(${0.9 + 0.1 * t}) translateY(${2 * t}px)`;
    });

    // 3) comparison headline spring (opacity 0 / scale 1.1 / y -300 -> rest)
    const k = 358, c = 100, a = -k * (headState.p - headState.target) - c * headState.v;
    headState.v += a * dt; headState.p += headState.v * dt;
    const hpp = ph ? 1 : clamp(headState.p, 0, 1.2);
    head.style.opacity = clamp(hpp); head.style.transform = `translateY(${-300 * (1 - hpp)}px) scale(${1.1 - 0.1 * hpp})`;

    if (!ph) {
      // split words + cards: onScrollTarget(ref=Cards Trigger 1, threshold 1) => p=(vh - trig1Top)/vh [m]
      const p1 = clamp((vh - trig1.getBoundingClientRect().top) / vh);
      w1.style.transform = `perspective(1200px) translateX(${-2000 * p1}px) scale(${1 + 0.5 * p1}) rotateY(${-60 * p1}deg)`;
      w2.style.transform = `perspective(1200px) translateX(${2000 * p1}px) scale(${1 + 0.5 * p1}) rotateY(${60 * p1}deg)`;
      w1.style.opacity = w2.style.opacity = 1 - p1;
      cmpCards.style.opacity = p1; cmpCards.style.transform = `scale(${0.7 + 0.3 * p1})`;
      // variant Show when Cards Trigger 2 is 50% in view [m]
      comp.classList.toggle('show', trig2.getBoundingClientRect().top <= 0.5 * vh);

      // 4) services: bar graph opacity 1->0 & scale 1->.9 as cards arrive [m range]
      const cardsTop = cardsEl.getBoundingClientRect().top; // non-sticky list container = natural top of card 1
      const bp = clamp((0.573 * vh - cardsTop) / vh);
      bar.style.opacity = 1 - bp; bar.style.transform = `scale(${1 - 0.1 * bp})`;
    } else { w1.style.cssText = w2.style.cssText = ''; cmpCards.style.cssText = ''; comp.classList.add('show'); bar.style.cssText = ''; }

    }
    // card images: rotate -5 scale 1.3 x30 y30 -> rest; p=(0.5vh - wrapTop)/vh [m]
    wraps.forEach((wr, i) => {
      const p = ph ? 1 : clamp((0.5 * vh - wr.getBoundingClientRect().top) / vh);
      ims[i].style.transform = `translate(${30 - 30 * p}px,${30 - 30 * p}px) rotate(${-5 + 5 * p}deg) scale(${1.3 - 0.3 * p})`;
    });

    // 5) footer reveal: circle scale 1->10, footer card .85->1, CTA scale 1->.8 & y 0->500; p=(vh - footerTop)/footerHeight [m]
    if (!ph) {
      const fr = footer.getBoundingClientRect();
      const fp = clamp((vh - fr.top) / fr.height);
      circle.style.transform = `scale(${1 + 9 * fp})`;
      fcard.style.transform = `scale(${0.85 + 0.15 * fp})`;
      cta.style.transform = `translateY(${500 * fp}px) scale(${1 - 0.2 * fp})`;
    } else { circle.style.transform = fcard.style.transform = cta.style.transform = ''; }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

})();

;(function(){var els=document.querySelectorAll('[data-bg]');if(!els.length)return;var set=function(e){e.style.backgroundImage='url("'+(innerWidth<=700&&e.dataset.bgm||e.dataset.bg)+'")'};if(!('IntersectionObserver' in window)){els.forEach(set);return}var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){set(x.target);io.unobserve(x.target)}})},{rootMargin:'900px 0px'});els.forEach(function(e){io.observe(e)})})();
