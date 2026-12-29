/* 📷 APNA INSTAGRAM LINK YAHAN LIKHO (poora link, jaise https://www.instagram.com/alpine_coaching) */
const INSTAGRAM = "https://www.instagram.com/alpinecareerinstitute";
document.querySelectorAll('[data-insta]').forEach(a => { a.href = INSTAGRAM; a.target = '_blank'; a.rel = 'noopener'; });

/* 🏆 TOPPERS KI LIST: har topper ke liye naam, class, subject aur percentage yahan badlo.
   Subject nahi dikhana ho to subject: '' likh do.
   Photo isi folder mein hai (T1 ... T15, jpg ya png dono chalenge). Naya topper: ek line copy karo.
   Kisi ko hatana ho to uski line delete kar do. */
const TOPPERS = [
  { img: 'T1', name: 'VAISHNAVI', cls: 'Class 12', subject: 'CHEMISTRY', score: '82%' },
  { img: 'T2', name: 'SHIVANI SINGH', cls: 'Class 10', subject: 'SCIENCE', score: '89.2%' },
  { img: 'T3', name: 'SHAGUN RAJAWAT', cls: 'Class  10', subject: 'SCIENCE', score: '86.2%' },
  { img: 'T4', name: 'HAPPY', cls: 'Class 12', subject: 'CHEMISTRY', score: '91%' },
  { img: 'T5', name: 'MEDHAVI', cls: 'Class 10', subject: 'SCIENCE', score: '92%' },
  { img: 'T6', name: 'MAYANK', cls: 'Class 10', subject: 'SCIENCE', score: '91%' },
  { img: 'T7', name: 'HARSH VARSHAN', cls: 'Class 10', subject: 'SCIENCE', score: '90%' },
  { img: 'T8', name: 'DIPIKA', cls: 'Class 10', subject: 'SCIENCE', score: '94%' },
  { img: 'T9', name: 'CHETANIYA PANDEY', cls: 'Class 10', subject: 'SCIENCE', score: '92%' },
  { img: 'T10', name: 'AYUSH YADAV', cls: 'Class 10', subject: 'SCIENCE', score: '90%' },
  { img: 'T11', name: 'AYUSHI', cls: 'Class 10', subject: 'SCIENCE', score: '88%' },
  { img: 'T12', name: 'ASTHA', cls: 'Class 10', subject: 'SCIENCE', score: '95%' },
  { img: 'T13', name: 'APARNA YADAV', cls: 'Class 10', subject: 'SCIENCE', score: '92%' },
  { img: 'T14', name: 'AKANSHA PANDEY', cls: 'Class 10', subject: 'SCIENCE', score: '94.2%' },
  { img: 'T15', name: 'AANCHAL PANDEY', cls: 'Class 10', subject: 'SCIENCE', score: '82.2%' }
];
/* photo .jpg, .png, .jpeg ya .webp kisi bhi format mein ho to chalegi */
const EXTS = ['jpg', 'png', 'jpeg', 'webp', 'JPG', 'PNG', 'JPEG', 'WEBP']; /* bade akshar wale (.JPG) bhi chalenge */
function nextExt(img) {
  const i = +img.dataset.i + 1;
  if (i < EXTS.length) { img.dataset.i = i; img.src = `${img.dataset.base}.${EXTS[i]}`; } else img.remove();
}
const topsBox = document.getElementById('tops');
if (topsBox) topsBox.innerHTML = TOPPERS.map(t =>
  `<div class="top"><div class="pic">🎓<img src="${t.img}.jpg" data-base="${t.img}" data-i="0" alt="${t.name}" onerror="nextExt(this)"></div><div class="score">${t.score}</div><h3>${t.name}</h3><span>${t.cls}</span>${t.subject ? `<b class="tsub">${t.subject}</b>` : ''}</div>`
).join('');

/* 🖼️ GALLERY: isi folder mein G1 ... G32 photos (jpg/png/jpeg/webp kuch bhi chalega).
   Photos kam ya zyada hon to GALLERY_COUNT badlo. Pehle SHOW_FIRST photos dikhti hain, baaki "Show more" se. */
const GALLERY_COUNT = 30, SHOW_FIRST = 12;
const galBox = document.getElementById('gallery-grid');
if (galBox) {
  galBox.innerHTML = Array.from({ length: GALLERY_COUNT }, (_, i) =>
    `<figure class="g-item${i % 5 === 1 ? ' tall' : ''}${i >= SHOW_FIRST ? ' hide' : ''}"><span class="ph">Photo ${i + 1}</span><img src="G${i + 1}.jpg" data-base="G${i + 1}" data-i="0" alt="ALPINE photo ${i + 1}" loading="lazy" onerror="nextExt(this)"></figure>`
  ).join('');
  const more = document.getElementById('gmore');
  if (GALLERY_COUNT <= SHOW_FIRST) more.remove();
  else more.onclick = () => { galBox.querySelectorAll('.hide').forEach(f => f.classList.remove('hide')); more.remove(); };
}

/* 🔔 TICKER (upar chalti patti): yahan likha text badlo, ya naya jodo */
const TICKER = ['ENROLL NOW!', 'CBSE / ICSE BOARD', 'CLASS 1 TO 12', 'ENGLISH CLASSES AVAILABLE', 'MORNING BATCHES FOR K.V SECOND SHIFT', 'CALL 88299 56645'];
const ttrack = document.getElementById('ttrack');
if (ttrack) ttrack.innerHTML = [...TICKER, ...TICKER].map(t => `<span>${t}</span>`).join('');

/* 🕒 BATCH TIMINGS & FEES: jab tak list khali hai, ye section chhupa rehta hai.
   Aise likho (har class ke liye ek line):
   { cls: 'Class 9 – 12', timing: '4:00 PM – 6:00 PM', fee: '₹ 1000 / month' }, */
const BATCHES = [];

/* ⭐ REVIEWS: jab tak list khali hai, ye section chhupa rehta hai.
   Aise likho: { name: 'Parent of Rahul, Class 10', text: 'Bahut accha padhate hain.' }, */
const REVIEWS = [];

const addNav = (href, label) => { const b = document.querySelector('#links .btn'); if (b) { const a = document.createElement('a'); a.href = href; a.textContent = label; b.before(a); } };
if (BATCHES.length) {
  const sec = document.getElementById('timings'), tabs = document.getElementById('ttabs'), panel = document.getElementById('tpanel');
  sec.hidden = false; addNav('#timings', 'Fees');
  const showB = i => {
    const b = BATCHES[i];
    tabs.querySelectorAll('button').forEach((x, j) => x.classList.toggle('on', i === j));
    panel.innerHTML = `<div class="tcell"><span>🕒 Timing</span><b>${b.timing || '-'}</b></div><div class="tcell"><span>💰 Fees</span><b>${b.fee || '-'}</b></div><a class="btn" href="#contact">Enquire now</a>`;
    panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
  };
  BATCHES.forEach((b, i) => { const x = document.createElement('button'); x.textContent = b.cls; x.onclick = () => showB(i); tabs.appendChild(x); });
  showB(0);
}
if (REVIEWS.length) {
  document.getElementById('reviews').hidden = false; addNav('#reviews', 'Reviews');
  document.getElementById('rgrid').innerHTML = REVIEWS.map(r => `<div class="rcard"><p>${r.text}</p><b>${r.name}</b></div>`).join('');
}

/* 👩‍🏫 TEACHERS: jab tak list khali hai, ye section chhupa rehta hai.
   Aise likho (photo isi folder mein, jaise teacher1.jpg):
   { name: 'Naam', role: 'Maths Teacher', qual: 'M.Sc, B.Ed', photo: 'teacher1' }, */
const FACULTY = [];
if (FACULTY.length) {
  document.getElementById('faculty').hidden = false; addNav('#faculty', 'Teachers');
  document.getElementById('fcards').innerHTML = FACULTY.map(f => `<div class="fc"><div class="fpic">🧑‍🏫<img src="${f.photo}.jpg" data-base="${f.photo}" data-i="0" alt="${f.name}" onerror="nextExt(this)"></div><h3>${f.name}</h3><b>${f.role || ''}</b><small>${f.qual || ''}</small></div>`).join('');
}

/* 🧠 QUIZ: class chuno, 10 random sawal (questions.js ke bank se). Naye sawal har baar, purane sawal tab tak nahi aate jab tak bank khatam na ho. */
const QUIZ_COUNT = 10;
/* Kis class ke kitne sawal aayein: [class, kitne]. Jaise Class 10 chuno to 7 sawal Class 10 ke aur 3 Class 9 ke. */
const MIX = { 9: [[9, 10]], 10: [[10, 7], [9, 3]], 11: [[11, 6], [10, 2], [9, 2]], 12: [[12, 5], [11, 3], [10, 1], [9, 1]] };
const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let seen = {};
try { seen = JSON.parse(localStorage.getItem('alpineSeen') || '{}'); } catch (e) {}
const saveSeen = () => { try { const k = Object.keys(seen); if (k.length > 800) k.slice(0, 400).forEach(x => delete seen[x]); localStorage.setItem('alpineSeen', JSON.stringify(seen)); } catch (e) {} };
function getQ(lvl, group, used) {
  const subs = lvl <= 10 ? ['Science', 'Maths'] : ['Physics', 'Chemistry', group];
  for (let t = 0; t < 40; t++) {
    const sub = pk(subs); let q;
    if (sub === 'Maths') q = pk(GEN[lvl])();
    else {
      const arr = BANK[lvl][sub]; let fresh = arr.filter(x => !seen[x[0]] && !used.has(x[0]));
      if (!fresh.length) { arr.forEach(x => delete seen[x[0]]); fresh = arr.filter(x => !used.has(x[0])); }
      if (!fresh.length) continue; q = pk(fresh);
    }
    if (used.has(q[0])) continue;
    used.add(q[0]); seen[q[0]] = 1; return q;
  }
}
function buildRound(cls, group) {
  const used = new Set(), all = [];
  MIX[cls].forEach(([lvl, n]) => { for (let i = 0; i < n; i++) { const q = getQ(lvl, group, used); if (q) all.push(q); } });
  saveSeen();
  return shuffle(all).map(q => ({ q: q[0], o: shuffle(q.slice(1).map((t, i) => ({ t, ok: i === 0 }))) }));
}
const qbox = document.getElementById('qbox');
if (qbox) {
  let cls = 0, group = '', round = [], qi = 0, score = 0;
  const label = () => `Class ${cls}${cls >= 11 ? ' · ' + (group === 'Maths' ? 'Maths (PCM)' : 'Biology (PCB)') : ''}`;
  const start = () => { round = buildRound(cls, group); qi = 0; score = 0; draw(); };
  const pickClass = () => {
    qbox.innerHTML = '<h3>Choose your class</h3><div class="qopts">' + [9, 10, 11, 12].map(c => `<button data-c="${c}">Class ${c}</button>`).join('') + '</div>';
    qbox.querySelectorAll('button').forEach(b => b.onclick = () => { cls = +b.dataset.c; cls >= 11 ? pickGroup() : start(); });
  };
  const pickGroup = () => {
    qbox.innerHTML = `<h3>Class ${cls}: choose your group</h3><p class="qnote">Physics and Chemistry questions are included. Pick one more subject:</p><div class="qopts"><button data-g="Maths">Maths (PCM)</button><button data-g="Biology">Biology (PCB)</button></div><button class="qback" id="qb">← Back</button>`;
    qbox.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { group = b.dataset.g; start(); });
    document.getElementById('qb').onclick = pickClass;
  };
  const draw = () => {
    if (qi >= round.length) {
      const good = score >= round.length * .8, msg = good ? 'Excellent! 🎉' : score >= round.length / 2 ? 'Good try! 👍' : 'Keep practising! 💪';
      qbox.innerHTML = `<div class="qres"><small>${label()}</small><div class="qscore">${score}/${round.length}</div><h3>${msg}</h3><p>Want to score even better? Join ALPINE.</p><a class="btn" href="#contact">Join now</a> <button class="btn ghost2" id="qagain">Try new questions</button> <button class="btn ghost2" id="qchg">Change class</button></div>`;
      document.getElementById('qagain').onclick = start; document.getElementById('qchg').onclick = pickClass;
      if (good) { const r = qbox.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + 60); }
      return;
    }
    const q = round[qi];
    qbox.innerHTML = `<div class="qbar"><i style="width:${qi / round.length * 100}%"></i></div><small>${label()} · Question ${qi + 1} of ${round.length}</small><h3>${q.q}</h3><div class="qopts">${q.o.map((o, i) => `<button data-i="${i}">${o.t}</button>`).join('')}</div>`;
    qbox.querySelectorAll('.qopts button').forEach(b => b.onclick = () => {
      const pick = q.o[+b.dataset.i]; if (pick.ok) score++;
      qbox.querySelectorAll('.qopts button').forEach((x, i) => { x.disabled = true; if (q.o[i].ok) x.classList.add('ok'); });
      if (!pick.ok) b.classList.add('no');
      setTimeout(() => { qi++; draw(); }, 1000);
    });
  };
  pickClass();
}

/* save number + share */
const vcfBtn = document.getElementById('vcf'), shareBtn = document.getElementById('share');
if (vcfBtn) vcfBtn.onclick = () => {
  const v = `BEGIN:VCARD\nVERSION:3.0\nFN:ALPINE Career Institute\nORG:ALPINE Career Institute\nTEL;TYPE=CELL:+918829956645\nEMAIL:alpinecareerinstitute@gmail.com\nADR;TYPE=WORK:;;Sadhana Sadan B-140 UPSIDC Navipur;Kanpur;Uttar Pradesh;209311;India\n${location.protocol.startsWith('http') ? 'URL:' + location.href + '\n' : ''}END:VCARD`;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([v], { type: 'text/vcard' })); a.download = 'ALPINE-Career-Institute.vcf'; a.click();
};
if (shareBtn) shareBtn.onclick = () => {
  const text = 'ALPINE Career Institute, Kanpur: CBSE / ICSE coaching for Class 1 to 12.';
  if (navigator.share) navigator.share({ title: 'ALPINE Career Institute', text, url: location.href }).catch(() => {});
  else window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + location.href), '_blank');
};

/* Footer year */
document.getElementById('yr').textContent = new Date().getFullYear();

/* Mobile menu */
const burger = document.getElementById('burger'), links = document.getElementById('links');
burger.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

/* Navbar turns solid on scroll */
const nav = document.getElementById('nav');
if (!nav.classList.contains('solid')) {
  const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll); onScroll();
}

/* Count-up numbers (home page) */
const nums = document.querySelectorAll('[data-n]');
if (nums.length) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.n; let n = 0;
    const step = Math.max(1, Math.ceil(end / 50));
    const t = setInterval(() => {
      n = Math.min(end, n + step);
      el.textContent = n + (el.dataset.s || '');
      if (n >= end) clearInterval(t);
    }, 30);
    io.unobserve(el);
  }), { threshold: .6 });
  nums.forEach(n => io.observe(n));
}

/* Gallery: reveal + lightbox */
const items = document.querySelectorAll('.g-item');
if (items.length) {
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('show'), (e.target.dataset.i % 3) * 120);
      reveal.unobserve(e.target);
    }
  }), { threshold: .15 });
  items.forEach((it, i) => { it.dataset.i = i; reveal.observe(it); });

  const lb = document.getElementById('lb'), lbImg = lb.querySelector('img');
  let list = [], li = 0;
  const showAt = i => { li = (i + list.length) % list.length; lbImg.src = list[li].querySelector('img').src; };
  items.forEach(it => it.addEventListener('click', () => {
    list = [...items].filter(f => { const im = f.querySelector('img'); return im && im.naturalWidth && !f.classList.contains('hide'); });
    if (!list.includes(it)) return; // empty slot
    showAt(list.indexOf(it)); lb.classList.add('open');
  }));
  lb.querySelector('.prev').addEventListener('click', e => { e.stopPropagation(); showAt(li - 1); });
  lb.querySelector('.next').addEventListener('click', e => { e.stopPropagation(); showAt(li + 1); });
  lb.addEventListener('click', () => lb.classList.remove('open'));
  addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') lb.classList.remove('open');
    if (e.key === 'ArrowRight') showAt(li + 1);
    if (e.key === 'ArrowLeft') showAt(li - 1);
  });

}

/* Contact form: class -> subject dropdowns, then WhatsApp */
/* 📚 COURSES BADLO TO YAHAN BHI BADLO: class ka naam aur uske subjects */
const CLASS_SUBJECTS = {
  'Class 1 – 5': ['All subjects'],
  'Class 6 – 8': ['Math', 'Science', 'English'],
  'Class 9 – 12': ['Physics', 'Maths', 'Chemistry', 'Biology', 'Accountancy', 'BST (Business Studies)', 'Economics', 'English']
};
const form = document.getElementById('form');
if (form) {
  const clsSel = document.getElementById('fclass'), subSel = document.getElementById('fsub');
  const opt = (v, text = v, sel = false) => { const o = document.createElement('option'); o.value = v; o.textContent = text; o.selected = sel; return o; };
  Object.keys(CLASS_SUBJECTS).forEach(k => clsSel.appendChild(opt(k)));
  clsSel.addEventListener('change', () => {
    const list = CLASS_SUBJECTS[clsSel.value];
    subSel.innerHTML = ''; subSel.disabled = false;
    if (list.length === 1) subSel.appendChild(opt(list[0], list[0], true));
    else {
      const ph = opt('', 'Select subject', true); ph.disabled = true; subSel.appendChild(ph);
      list.forEach(x => subSel.appendChild(opt(x)));
      subSel.appendChild(opt('Multiple subjects (write in message)'));
    }
    subSel.classList.remove('pop'); void subSel.offsetWidth; subSel.classList.add('pop');
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = `Hello ALPINE Career Institute, I am ${fname.value}. Class: ${clsSel.value}. Subject: ${subSel.value}. ${fmsg.value}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank');
  });
}

/* Toppers slider: auto-slide, arrows, pause on hover/touch */
const track = document.getElementById('tops');
if (track) {
  const step = () => track.querySelector('.top').offsetWidth + 24;
  const go = dir => {
    const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    if (dir > 0 && end) track.scrollTo({ left: 0 });
    else if (dir < 0 && track.scrollLeft <= 4) track.scrollTo({ left: track.scrollWidth });
    else track.scrollBy({ left: dir * step() });
  };
  document.getElementById('tnext').onclick = () => go(1);
  document.getElementById('tprev').onclick = () => go(-1);
  let timer = setInterval(() => go(1), 2800);
  const hold = () => clearInterval(timer);
  const play = () => { clearInterval(timer); timer = setInterval(() => go(1), 2800); };
  track.addEventListener('mouseenter', hold); track.addEventListener('mouseleave', play);
  track.addEventListener('touchstart', hold, { passive: true }); track.addEventListener('touchend', play);
}

/* ===== EXTRA ANIMATIONS ===== */
/* scroll progress bar */
const bar = document.createElement('div'); bar.className = 'progress'; document.body.appendChild(bar);

/* tag elements for scroll reveal */
const tag = (sel, cls, gap) => document.querySelectorAll(sel).forEach((el, i) => {
  el.classList.add('rv'); if (cls) el.classList.add(cls);
  el.style.setProperty('--d', (i * gap) + 's');
});
tag('.head', '', 0);
tag('.stats .stat', 'z', .12);
tag('.courses .card', 'z', .12);
tag('.why li', 'l', .15);
tag('.ibox', 'z', 0);
tag('.note', '', .15);
tag('.fphoto', 'l', 0);
tag('.fbio', 'r', 0);
tag('.cbox .info', 'l', 0);
tag('.cbox form', 'r', 0);
tag('.step', 'z', .12);
tag('.tcard', 'z', .15);
tag('.fc', 'z', .12);
tag('.rcard', 'z', .12);
tag('.qbox', 'z', 0);
tag('details', '', .1);
tag('.mapbox', '', 0);
tag('footer', '', 0);
const rvIO = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target; el.classList.add('show'); if (el.classList.contains('head')) el.classList.add('ul');
  rvIO.unobserve(el);
  /* remove reveal classes afterwards so hover effects stay snappy */
  setTimeout(() => el.classList.remove('rv', 'show', 'l', 'r', 'z'), 1800 + parseFloat(el.style.getPropertyValue('--d') || 0) * 1000);
}), { threshold: .15 });
document.querySelectorAll('.rv').forEach(el => rvIO.observe(el));

/* 3D tilt on cards (mouse devices only) */
if (matchMedia('(hover:hover)').matches) {
  document.querySelectorAll('.card,.stat,.top,.tcard').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transition = 'transform .1s';
      el.style.transform = `perspective(700px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-8px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transition = ''; el.style.transform = ''; });
  });
}

/* floating WhatsApp button (home page, where the number is set) */
let wa = null;
if (typeof WHATSAPP !== 'undefined') {
  wa = document.createElement('a'); wa.className = 'wa'; wa.textContent = '💬';
  wa.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello ALPINE, I want to know more.')}`;
  wa.target = '_blank'; wa.setAttribute('aria-label', 'Chat on WhatsApp'); document.body.appendChild(wa);
}

/* scroll: progress bar, parallax, WhatsApp button */
const peaks = document.querySelector('.peaks'), bubs = document.querySelectorAll('.bub');
let tick = false;
addEventListener('scroll', () => {
  if (tick) return; tick = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (scrollY / max * 100) + '%';
    if (wa) wa.classList.toggle('show', scrollY > 300);
    if (peaks && scrollY < 1000) {
      peaks.style.transform = `translateY(${scrollY * .12}px)`;
      bubs.forEach((b, i) => b.style.translate = `0 ${scrollY * (.08 + i * .05)}px`);
    }
    tick = false;
  });
}, { passive: true });

/* form button feedback */
if (form) form.addEventListener('submit', () => {
  const b = form.querySelector('button'), old = b.textContent;
  b.textContent = 'Opening WhatsApp ✓'; b.classList.add('sent');
  setTimeout(() => { b.textContent = old; b.classList.remove('sent'); }, 2500);
});

/* founder photo: wipe-in reveal */
const fp = document.querySelector('.fphoto');
if (fp) new IntersectionObserver((en, o) => en.forEach(e => { if (e.isIntersecting) { fp.classList.add('in'); o.disconnect(); } }), { threshold: .3 }).observe(fp);

/* rotating subject word in hero — typewriter */
const rot = document.getElementById('rot');
if (rot) {
  const words = ['Physics', 'Maths', 'Chemistry', 'Biology', 'Accountancy', 'Economics', 'English'];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { let wi = 0; setInterval(() => { wi = (wi + 1) % words.length; rot.textContent = words[wi]; }, 2400); }
  else {
    let wi = 0, ci = words[0].length, del = true;
    const type = () => {
      const w = words[wi];
      ci += del ? -1 : 1;
      rot.textContent = w.slice(0, Math.max(ci, 0)) || '\u00a0';
      let wait = del ? 42 : 82;
      if (!del && ci === w.length) { del = true; wait = 1500; }
      else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; wait = 320; }
      setTimeout(type, wait);
    };
    setTimeout(type, 1600);
  }
}

/* hero light follows the mouse */
const heroEl = document.querySelector('.hero');
if (heroEl) heroEl.addEventListener('mousemove', e => {
  const r = heroEl.getBoundingClientRect();
  heroEl.style.setProperty('--mx', (e.clientX - r.left) + 'px'); heroEl.style.setProperty('--my', (e.clientY - r.top) + 'px');
});

/* mobile bar WhatsApp link, scroll-to-top button, menu highlight */
if (typeof WHATSAPP !== 'undefined') document.querySelectorAll('[data-wa]').forEach(a => a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello ALPINE, I want to know more.')}`);
const up = document.createElement('button'); up.className = 'totop'; up.textContent = '↑'; up.setAttribute('aria-label', 'Back to top');
up.onclick = () => scrollTo({ top: 0, behavior: 'smooth' }); document.body.appendChild(up);
addEventListener('scroll', () => up.classList.toggle('show', scrollY > 600), { passive: true });
const spy = new IntersectionObserver(en => en.forEach(e => {
  if (e.isIntersecting) links.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section[id]').forEach(sec => spy.observe(sec));

/* magnetic buttons, hero parallax, confetti */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, hover = matchMedia('(hover:hover)').matches;
if (hover && !reduce) {
  document.querySelectorAll('.btn').forEach(b => {
    b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
    b.addEventListener('mouseleave', () => b.style.transform = '');
  });
  const emb = document.querySelector('.emblem');
  if (heroEl && emb) heroEl.addEventListener('mousemove', e => {
    const r = heroEl.getBoundingClientRect();
    emb.style.translate = `${((e.clientX - r.left) / r.width - .5) * -26}px ${((e.clientY - r.top) / r.height - .5) * -20}px`;
  });
}
function confetti(x, y) {
  if (reduce) return;
  const cols = ['#f5b301', '#ffe9a8', '#2563eb', '#ffffff', '#0e9f8a'];
  for (let i = 0; i < 32; i++) {
    const p = document.createElement('span');
    p.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:9px;height:14px;border-radius:2px;background:${cols[i % 5]};z-index:1000;pointer-events:none`;
    document.body.appendChild(p);
    const a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 190;
    p.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 120}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }],
      { duration: 900 + Math.random() * 700, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => p.remove();
  }
}
document.querySelectorAll('.hero .cta .btn, #form button').forEach(b => b.addEventListener('click', e => confetti(e.clientX, e.clientY)));

/* card spotlight + custom cursor ring (desktop) */
document.querySelectorAll('.card,.step,.stat,.rcard').forEach(el => {
  el.classList.add('glow');
  el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--gx', (e.clientX - r.left) + 'px'); el.style.setProperty('--gy', (e.clientY - r.top) + 'px'); });
});
if (hover && !reduce) {
  const ring = document.createElement('div'); ring.className = 'cur'; document.body.appendChild(ring);
  let cx = -50, cy = -50, tx = -50, ty = -50;
  addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; ring.classList.toggle('big', !!e.target.closest('a,button,summary,.g-item,.card,.top')); }, { passive: true });
  (function loop() { cx += (tx - cx) * .18; cy += (ty - cy) * .18; ring.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`; requestAnimationFrame(loop); })();
}

/* scroll ring on back-to-top button + sparkle trail */
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  up.style.setProperty('--p', max > 0 ? scrollY / max * 100 : 0);
}, { passive: true });
if (hover && !reduce) {
  let last = 0;
  addEventListener('mousemove', e => {
    const n = performance.now(); if (n - last < 45) return; last = n;
    const d = document.createElement('i'); d.className = 'spk';
    d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px';
    d.style.background = Math.random() < .5 ? '#f5b301' : '#5ea8ff';
    document.body.appendChild(d); setTimeout(() => d.remove(), 700);
  }, { passive: true });
}

/* ===== STUDY TOOLS ===== */
const pcRows = document.getElementById('pcRows');
if (pcRows) {
  const out = document.getElementById('pcOut');
  const addRow = () => { const d = document.createElement('div'); d.className = 'pcr'; d.innerHTML = '<input class="pcn" placeholder="e.g. Maths"><input class="pco" type="number" min="0" placeholder="Marks"><input class="pct" type="number" min="1" value="100" aria-label="Total marks">'; pcRows.appendChild(d); };
  for (let i = 0; i < 5; i++) addRow();
  document.getElementById('pcAdd').onclick = addRow;
  pcRows.addEventListener('input', () => {
    let o = 0, t = 0;
    pcRows.querySelectorAll('.pcr').forEach(r => { const a = parseFloat(r.querySelector('.pco').value), b = parseFloat(r.querySelector('.pct').value); if (!isNaN(a) && b > 0) { o += Math.min(a, b); t += b; } });
    if (!t) { out.textContent = 'Enter marks to see your percentage.'; return; }
    const p = o / t * 100, msg = p >= 90 ? 'Outstanding! 🌟' : p >= 75 ? 'Very good! 👏' : p >= 60 ? 'Good, keep going! 👍' : p >= 33 ? 'Pass. Aim higher! 💪' : 'Needs more practice. We can help! 📚';
    out.innerHTML = `<div class="pcbig">${p.toFixed(2)}%</div><div class="pbar"><i style="width:${Math.min(p, 100)}%"></i></div><small>${o} / ${t} marks · ${msg}</small>`;
  });
}
const spCls = document.getElementById('spCls');
if (spCls) {
  const SUBJ = { 'Class 6 – 8': ['Math', 'Science', 'English'], 'Class 9 – 10': ['Maths', 'Science', 'English'], 'Class 11 – 12 · Maths (PCM)': ['Physics', 'Chemistry', 'Maths', 'English'], 'Class 11 – 12 · Biology (PCB)': ['Physics', 'Chemistry', 'Biology', 'English'] };
  Object.keys(SUBJ).forEach(k => { const o = document.createElement('option'); o.value = k; o.textContent = k; spCls.appendChild(o); });
  const spR = document.getElementById('spR'), spH = document.getElementById('spH'), spOut = document.getElementById('spOut');
  const plan = () => {
    spH.textContent = spR.value;
    if (!spCls.value) { spOut.textContent = 'Select your class to get a plan.'; return; }
    const total = spR.value * 60, rev = Math.round(total * .15 / 5) * 5, subs = SUBJ[spCls.value], each = Math.round((total - rev) / subs.length / 5) * 5;
    const rows = [...subs.map(x => [x, each]), ['Revision', rev]], mx = Math.max(...rows.map(r => r[1]));
    spOut.innerHTML = rows.map(([x, m]) => `<div class="sprow"><span>${x}</span><div class="pbar"><i style="width:${m / mx * 100}%"></i></div><b>${m} min</b></div>`).join('') + '<small>💡 Study 50 minutes, then take a 10-minute break.</small>';
  };
  spCls.onchange = plan; spR.oninput = plan; plan();
}

/* button ripple */
document.addEventListener('click', e => {
  const b = e.target.closest('.btn'); if (!b || reduce) return;
  const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), s = document.createElement('span');
  s.className = 'rip'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  b.appendChild(s); setTimeout(() => s.remove(), 600);
});

/* ===== EXAM COUNTDOWN ===== */
const cdDate = document.getElementById('cdDate');
if (cdDate) {
  const out = document.getElementById('cdOut');
  const show = () => {
    if (!cdDate.value) { out.textContent = 'Pick your exam date to start the countdown.'; return; }
    const d = Math.ceil((new Date(cdDate.value + 'T00:00:00') - new Date().setHours(0, 0, 0, 0)) / 864e5);
    if (d < 0) { out.textContent = 'This date has passed. Pick a new date.'; return; }
    if (d === 0) { out.innerHTML = '<div class="pcbig">Today!</div><small>All the best! 🍀</small>'; return; }
    out.innerHTML = `<div class="pcbig">${d}</div><small>days left (${Math.floor(d / 7)} weeks ${d % 7} days). ${d > 60 ? 'Plenty of time. Start steady! 🌱' : d > 30 ? 'Time to speed up! 🚀' : d > 7 ? 'Focus on revision and practice tests. 🔥' : 'Final sprint! Revise and rest well. 💪'}</small>`;
    try { localStorage.setItem('alpineExam', cdDate.value); } catch (e) {}
  };
  try { const v = localStorage.getItem('alpineExam'); if (v) cdDate.value = v; } catch (e) {}
  cdDate.onchange = show; show();
}

/* ===== FORMULA FLASHCARDS (naye cards jodne ho to ek line copy karo: ['Naam', 'Formula']) ===== */
const FORMULAS = [
  ['Area of a circle', 'πr²'], ['Circumference of a circle', '2πr'], ['Pythagoras theorem', 'a² + b² = c²'],
  ['Quadratic formula', 'x = (−b ± √(b² − 4ac)) / 2a'], ['(a + b)²', 'a² + 2ab + b²'], ['a² − b²', '(a + b)(a − b)'],
  ['nth term of an AP', 'a + (n − 1)d'], ['Sum of n terms of an AP', 'n/2 [2a + (n − 1)d]'], ['sin²θ + cos²θ', '1'],
  ['Volume of a sphere', '4/3 πr³'], ['Curved surface area of a cylinder', '2πrh'], ['Distance formula', '√[(x₂ − x₁)² + (y₂ − y₁)²]'],
  ['Speed', 'Distance / Time'], ['Newton\'s second law', 'F = ma'], ['Ohm\'s law', 'V = IR'], ['Kinetic energy', '½mv²'],
  ['Density', 'Mass / Volume'], ['First equation of motion', 'v = u + at'], ['Second equation of motion', 's = ut + ½at²'],
  ['Pressure', 'Force / Area'], ['Power', 'Work / Time'], ['pH', '−log[H⁺]'], ['Number of moles', 'Mass / Molar mass'], ['Boyle\'s law', 'P₁V₁ = P₂V₂']
];
const flipEl = document.getElementById('flip');
if (flipEl) {
  let order = shuffle(FORMULAS), i = 0;
  const f = document.getElementById('fFront'), bk = document.getElementById('fBack'), cnt = document.getElementById('fCount');
  const put = () => { f.textContent = order[i][0]; bk.textContent = order[i][1]; cnt.textContent = `${i + 1} / ${order.length}`; };
  const go = n => { flipEl.classList.remove('on'); setTimeout(() => { i = (i + n + order.length) % order.length; if (n > 0 && i === 0) order = shuffle(FORMULAS); put(); }, 250); };
  flipEl.onclick = () => flipEl.classList.toggle('on');
  document.getElementById('fNext').onclick = () => go(1); document.getElementById('fPrev').onclick = () => go(-1);
  put();
}

/* ===== HERO: jude hue chamakte dots ===== */
const cv = document.getElementById('net');
if (cv && !reduce && heroEl) {
  const ctx = cv.getContext('2d'); let W, H, pts = [], run = true;
  const size = () => { W = cv.width = heroEl.clientWidth; H = cv.height = heroEl.clientHeight; const n = Math.min(48, Math.floor(W * H / 26000)); pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 })); };
  size(); addEventListener('resize', size);
  new IntersectionObserver(e => run = e[0].isIntersecting).observe(heroEl);
  (function loop() {
    if (run) {
      ctx.clearRect(0, 0, W, H);
      pts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill();
        for (let j = i + 1; j < pts.length; j++) { const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y); if (d < 120) { ctx.strokeStyle = `rgba(252,194,0,${.28 * (1 - d / 120)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); } }
      });
    }
    requestAnimationFrame(loop);
  })();
}


/* ============================================================
   🎆 NEW YEAR EFFECTS — sirf 10 January 2027 tak
   Date check index.html ke head mein hota hai (window.__ALPINE_NY__).
   10 Jan 2027 ke baad ye poora block chalta hi nahi:
   na banner, na fireworks, na countdown — website DEFAULT.
   ============================================================ */
(function () {
  if (!window.__ALPINE_NY__) return;
  document.body.classList.add('ny-theme');
  var reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Banner + countdown (1 Jan 2027 tak countdown, phir greeting) ---------- */
  var banner = document.createElement('div');
  banner.className = 'ny-banner';
  banner.setAttribute('role', 'status');
  document.body.prepend(banner);
  var NEW_YEAR = new Date(2027, 0, 1, 0, 0, 0); /* 1 Jan 2027, raat 12 baje (local time) */
  function pad(n) { return String(n).padStart(2, '0'); }
  function drawBanner() {
    var diff = NEW_YEAR - new Date();
    if (diff <= 0) {
      banner.innerHTML = '<span class="ny-msg">🎆 <b>Happy New Year 2027!</b> ✨ ALPINE Career Institute ki taraf se aap sab ko naye saal ki dher saari shubhkamnayein! 🎉</span>';
      return false; /* greeting set ho gayi, timer band */
    }
    var s = Math.floor(diff / 1000);
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600),
        m = Math.floor(s % 3600 / 60), sec = s % 60;
    banner.innerHTML =
      '<span class="ny-msg">🎆 New Year <b>2027</b> aane mein sirf</span>' +
      '<span class="ny-count">' +
        '<span class="ny-cell"><b>' + pad(d) + '</b><small>Days</small></span>' +
        '<span class="ny-cell"><b>' + pad(h) + '</b><small>Hours</small></span>' +
        '<span class="ny-cell"><b>' + pad(m) + '</b><small>Min</small></span>' +
        '<span class="ny-cell"><b>' + pad(sec) + '</b><small>Sec</small></span>' +
      '</span>' +
      '<span class="ny-msg">baaki! ✨</span>';
    return true;
  }
  if (drawBanner()) {
    var bannerTimer = setInterval(function () { if (!drawBanner()) clearInterval(bannerTimer); }, 1000);
  }

  if (reduceMotion) return; /* banner rahega, baaki motion effects band */

  /* ---------- Confetti burst: page load par ek baar (preloader ke baad) ---------- */
  setTimeout(function () {
    if (typeof confetti === 'function') {
      confetti(innerWidth / 2, innerHeight * 0.32);
      setTimeout(function () { confetti(innerWidth * 0.18, innerHeight * 0.4); }, 220);
      setTimeout(function () { confetti(innerWidth * 0.82, innerHeight * 0.4); }, 420);
    }
  }, 1500);

  /* ---------- Fireworks + girti barf/sparkles (ek hi halka canvas) ---------- */
  var cv = document.createElement('canvas');
  cv.id = 'nyFx';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  var ctx = cv.getContext('2d');
  var W = 0, H = 0, DPR = Math.min(devicePixelRatio || 1, 1.5);
  var rockets = [], sparks = [], flakes = [], running = true, lastLaunch = 0;
  var COLORS = ['#f5b301', '#ffe9a8', '#5ea8ff', '#ff9d85', '#7fe0cd', '#ffffff', '#d4a017'];
  function size() {
    W = innerWidth; H = innerHeight;
    cv.width = W * DPR; cv.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var n = Math.min(90, Math.floor(W / 14)); /* mobile par kam flakes */
    flakes = Array.from({ length: n }, function () {
      return { x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.1,
               vy: .35 + Math.random() * .85, ph: Math.random() * 6.28, gold: Math.random() < .35 };
    });
  }
  size();
  var resizeT;
  addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(size, 180); });
  document.addEventListener('visibilitychange', function () { running = !document.hidden; });

  function launch(now) {
    rockets.push({
      x: W * (0.12 + Math.random() * 0.76), y: H + 8,
      vy: -(H * 0.011 + Math.random() * H * 0.004),
      targetY: H * (0.14 + Math.random() * 0.3),
      color: COLORS[Math.floor(Math.random() * COLORS.length)]
    });
    lastLaunch = now;
  }
  function burst(r) {
    var n = W < 640 ? 42 : 68; /* mobile par halka */
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2 + Math.random() * .18;
      var sp = 1.4 + Math.random() * 3.4;
      sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
                    life: 1, decay: .011 + Math.random() * .012,
                    color: Math.random() < .25 ? '#ffffff' : r.color, r: 1.4 + Math.random() * 1.6 });
    }
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    /* barf / sparkles */
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.vy; f.ph += .012; f.x += Math.sin(f.ph) * .45;
      if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
      ctx.globalAlpha = .5 + Math.sin(f.ph * 2) * .3;
      ctx.fillStyle = f.gold ? '#ffe27a' : '#ffffff';
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    /* fireworks: har ~1.6s mein ek rocket (tab chhupa ho to band) */
    if (now - lastLaunch > 1600 && rockets.length < 3) launch(now);
    rockets = rockets.filter(function (r) {
      r.y += r.vy; r.vy += .045;
      ctx.globalAlpha = .9; ctx.fillStyle = r.color;
      ctx.beginPath(); ctx.arc(r.x, r.y, 2.4, 0, 7); ctx.fill();
      ctx.globalAlpha = .35;
      ctx.fillRect(r.x - 1, r.y, 2, 16);
      ctx.globalAlpha = 1;
      if (r.y <= r.targetY || r.vy >= -1) { burst(r); return false; }
      return true;
    });
    sparks = sparks.filter(function (p) {
      p.x += p.vx; p.y += p.vy; p.vx *= .985; p.vy = p.vy * .985 + .035; p.life -= p.decay;
      if (p.life <= 0) return false;
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
      return true;
    });
    ctx.globalAlpha = 1;
  }
  requestAnimationFrame(frame);
})();


/* ===== v3: extra animations ===== */
(function () {
  const nav = document.getElementById('nav');
  if (nav) addEventListener('scroll', () => nav.classList.toggle('shrink', scrollY > 90), { passive: true });
  /* headline word-by-word reveal */
  const h1 = document.querySelector('.hero h1');
  if (h1 && !reduce) {
    let i = 0;
    [...h1.childNodes].forEach(node => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(part => {
          if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return; }
          const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = part; frag.appendChild(s);
        });
        h1.replaceChild(frag, node);
      } else if (node.nodeType === 1) { node.classList.add('w'); node.style.setProperty('--i', i++); }
    });
  }
  /* hero parallax layers (symbols/bubbles move at different depths) */
  if (heroEl && hover && !reduce) {
    const layers = [...document.querySelectorAll('.hero .sym')].map((el, i) => [el, 10 + i * 5])
      .concat([...document.querySelectorAll('.hero .bub')].map((el, i) => [el, 6 + i * 4]));
    let raf = 0;
    heroEl.addEventListener('mousemove', e => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = heroEl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        layers.forEach(([el, d]) => el.style.translate = `${x * d}px ${y * d}px`);
        raf = 0;
      });
    }, { passive: true });
  }
  /* tool-card glare follows mouse */
  if (hover && !reduce) document.querySelectorAll('.tcard').forEach(el =>
    el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--gx', (e.clientX - r.left) + 'px'); el.style.setProperty('--gy', (e.clientY - r.top) + 'px'); }, { passive: true }));
  /* FAQ smooth open/close */
  document.querySelectorAll('.faq details').forEach(d => {
    const sum = d.querySelector('summary'), ans = d.querySelector('.ans');
    if (!sum || !ans || reduce) return;
    sum.addEventListener('click', e => {
      e.preventDefault();
      if (d.open) {
        ans.animate([{ height: ans.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 280, easing: 'ease' }).onfinish = () => d.open = false;
      } else {
        d.open = true;
        ans.animate([{ height: '0px', opacity: 0 }, { height: ans.offsetHeight + 'px', opacity: 1 }], { duration: 340, easing: 'cubic-bezier(.2,.8,.25,1)' });
      }
    });
  });
  /* chhota confetti burst har button click par (sirf bade CTA) */
  document.querySelectorAll('.cta .btn').forEach(b => b.addEventListener('click', e => confetti(e.clientX, e.clientY)));
})();

/* ===== v3: student help tools ===== */
/*CALC-START*/
const AlpineCalc = {
  marksTarget(got, done, left, target) {
    if ([got, done, left, target].some(v => isNaN(v) || v < 0) || target > 100 || done + left <= 0 || got > done) return { error: 'Sahi numbers bharo — mile marks, total se zyada nahi ho sakte. 🙂' };
    const needTotal = target / 100 * (done + left), need = Math.ceil(needTotal - got);
    if (need <= 0) return { ok: true, need: 0, msg: `🎉 Target already pakka hai! Ab tak ${got}/${done} marks hain — baaki exams mein bas achha perform karte raho.` };
    if (need > left) return { ok: false, need, msg: `😔 ${target}% ab possible nahi hai — chahiye ${need} marks, lekin baaki total sirf ${left} hai. Maximum possible: ${((got + left) / (done + left) * 100).toFixed(1)}%. Phir bhi best do, har mark counts! 💪` };
    return { ok: true, need, msg: `🎯 Target ${target}% ke liye baaki ${left} marks mein se <b>${need} marks</b> chahiye (${(need / left * 100).toFixed(1)}%). Tum kar sakte ho! 🔥` };
  },
  attendance(total, done, target) {
    if ([total, done, target].some(v => isNaN(v) || v < 0) || total <= 0 || done > total || target > 100 || target <= 0) return { error: 'Sahi numbers bharo — attended classes, total se zyada nahi ho sakti. 🙂' };
    const pct = done / total * 100, t = target / 100;
    if (pct >= target) {
      const bunk = Math.floor((done - t * total) / t);
      return { pct, bunk, msg: `✅ Attendance <b>${pct.toFixed(1)}%</b> hai — safe zone! Tum lagbhag <b>${bunk} class${bunk === 1 ? '' : 'es'}</b> aur bunk kar sakte ho, phir bhi ${target}% bani rahegi. (Samajhdari se use karna 😉)` };
    }
    const need = Math.ceil((t * total - done) / (1 - t));
    return { pct, need, msg: `⚠️ Attendance <b>${pct.toFixed(1)}%</b> hai — ${target}% tak pahunchne ke liye agli <b>${need} classes</b> lagatar attend karni hongi. Ek bhi miss mat karna! 📚` };
  },
  convert(cat, val, from, to) {
    const U = {
      length: { mm: .001, cm: .01, m: 1, km: 1000, inch: .0254, foot: .3048, yard: .9144, mile: 1609.344 },
      weight: { mg: .001, g: 1, kg: 1000, quintal: 100000, tonne: 1000000, pound: 453.592 },
      time: { second: 1, minute: 60, hour: 3600, day: 86400, week: 604800 },
      area: { 'cm²': .0001, 'm²': 1, 'km²': 1e6, hectare: 10000, acre: 4046.86 }
    };
    if (isNaN(val)) return { error: 'Pehle value daalo. 🙂' };
    if (cat === 'temp') {
      const c = from === '°C' ? val : from === '°F' ? (val - 32) * 5 / 9 : val - 273.15;
      const out = to === '°C' ? c : to === '°F' ? c * 9 / 5 + 32 : c + 273.15;
      return { value: out };
    }
    if (!U[cat] || !(from in U[cat]) || !(to in U[cat])) return { error: 'Unit chuno. 🙂' };
    return { value: val * U[cat][from] / U[cat][to] };
  },
  cgpa(points) {
    const p = points.filter(v => !isNaN(v));
    if (!p.length) return { error: 'Kam se kam ek subject ka grade point daalo. 🙂' };
    if (p.some(v => v < 0 || v > 10)) return { error: 'Grade point 0 se 10 ke beech hona chahiye. 🙂' };
    const c = p.reduce((a, b) => a + b, 0) / p.length;
    return { cgpa: c, percent: c * 9.5, msg: `🧮 CGPA: <b>${c.toFixed(2)}</b> &nbsp;·&nbsp; Percentage (× 9.5): <b>${(c * 9.5).toFixed(1)}%</b> ${c >= 9 ? '🌟 Outstanding!' : c >= 8 ? '👏 Very good!' : c >= 6 ? '👍 Good, aur upar ja sakte ho!' : '💪 Practice badhao, hum saath hain!'}` };
  },
  wordCount(text) {
    const t = (text || '').trim();
    const words = t ? t.split(/\s+/).length : 0;
    const sentences = t ? (t.match(/[.!?।]+/g) || []).length : 0;
    const readSec = Math.round(words / 200 * 60);
    return { words, chars: text.length, charsNoSpace: text.replace(/\s/g, '').length, sentences, readSec,
      readLabel: readSec < 60 ? readSec + ' sec' : Math.floor(readSec / 60) + ' min ' + (readSec % 60) + ' sec' };
  }
};
/*CALC-END*/

(function () {
  const $ = id => document.getElementById(id);
  const num = id => parseFloat($(id).value);
  /* copy buttons */
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const el = $(b.dataset.copy); if (!el) return;
    try { await navigator.clipboard.writeText(el.innerText.trim()); const o = b.textContent; b.textContent = '✅ Copied!'; setTimeout(() => b.textContent = o, 1600); }
    catch (e) { b.textContent = 'Copy nahi hua 😅'; }
  }));

  /* 1) Pomodoro */
  if ($('pmStart')) {
    let focusMin = 25, breakMin = 5, left = 25 * 60, total = left, running = false, timer = null, sessions = 0, mode = 'focus';
    const ring = $('pmRing'), CIRC = 326.7;
    const fmt = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    const draw = () => { $('pmTime').textContent = fmt(left); ring.style.strokeDashoffset = CIRC * (1 - left / total); ring.style.stroke = mode === 'focus' ? 'var(--pink)' : 'var(--teal)'; $('pmMode').textContent = mode === 'focus' ? 'Focus time 📚' : 'Break time ☕'; };
    const beep = () => { try { const AC = new (window.AudioContext || window.webkitAudioContext)(); [880, 1174, 1568].forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; o.connect(g); g.connect(AC.destination); g.gain.setValueAtTime(.18, AC.currentTime + i * .22); g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + i * .22 + .4); o.start(AC.currentTime + i * .22); o.stop(AC.currentTime + i * .22 + .45); }); } catch (e) {} };
    const setMode = m => { mode = m; total = left = (m === 'focus' ? focusMin : breakMin) * 60; draw(); };
    const stop = () => { running = false; clearInterval(timer); $('pmStart').textContent = '▶ Start'; };
    $('pmStart').onclick = () => {
      if (running) { stop(); $('pmStart').textContent = '▶ Resume'; return; }
      running = true; $('pmStart').textContent = '⏸ Pause';
      timer = setInterval(() => {
        left--; draw();
        if (left <= 0) {
          beep();
          if (mode === 'focus') { sessions++; $('pmOut').innerHTML = `🎉 Session complete! Sessions: <b>${sessions}</b> 🍅 &nbsp;·&nbsp; Ab ${breakMin} min ka break lo, paani piyo! 💧`; setMode('break'); }
          else { $('pmOut').innerHTML = `☕ Break khatam! Sessions: <b>${sessions}</b> 🍅 &nbsp;·&nbsp; Agla focus session shuru karo. 🔥`; setMode('focus'); stop(); }
        }
      }, 1000);
    };
    $('pmReset').onclick = () => { stop(); setMode('focus'); $('pmOut').innerHTML = `Sessions complete: <b>${sessions}</b> 🍅 &nbsp;·&nbsp; Start dabao aur focus karo!`; };
    document.querySelectorAll('.pmpreset').forEach(b => b.onclick = () => {
      document.querySelectorAll('.pmpreset').forEach(x => x.classList.remove('on')); b.classList.add('on');
      focusMin = +b.dataset.f; breakMin = +b.dataset.b; $('pmFocus').value = focusMin; $('pmBreak').value = breakMin; stop(); setMode('focus');
    });
    const custom = () => { const f = Math.min(180, Math.max(1, num('pmFocus') || 25)), br = Math.min(60, Math.max(1, num('pmBreak') || 5)); focusMin = f; breakMin = br; document.querySelectorAll('.pmpreset').forEach(x => x.classList.remove('on')); stop(); setMode('focus'); };
    $('pmFocus').onchange = custom; $('pmBreak').onchange = custom;
    draw();
  }

  /* 2) Marks target */
  if ($('mtGot')) {
    const calc = () => { const r = AlpineCalc.marksTarget(num('mtGot'), num('mtDone'), num('mtLeft'), num('mtTarget')); $('mtOut').innerHTML = r.error || r.msg; };
    ['mtGot', 'mtDone', 'mtLeft', 'mtTarget'].forEach(id => $(id).addEventListener('input', calc));
  }
  /* 3) Attendance */
  if ($('atTotal')) {
    const calc = () => { const r = AlpineCalc.attendance(num('atTotal'), num('atDone'), num('atTarget')); $('atOut').innerHTML = r.error || r.msg; };
    ['atTotal', 'atDone', 'atTarget'].forEach(id => $(id).addEventListener('input', calc));
  }
  /* 4) Unit converter */
  if ($('ucCat')) {
    const UNITS = { length: ['mm', 'cm', 'm', 'km', 'inch', 'foot', 'yard', 'mile'], weight: ['mg', 'g', 'kg', 'quintal', 'tonne', 'pound'], temp: ['°C', '°F', 'Kelvin'], time: ['second', 'minute', 'hour', 'day', 'week'], area: ['cm²', 'm²', 'km²', 'hectare', 'acre'] };
    const fill = () => { const u = UNITS[$('ucCat').value]; $('ucFrom').innerHTML = u.map(x => `<option>${x}</option>`).join(''); $('ucTo').innerHTML = u.map(x => `<option>${x}</option>`).join(''); $('ucFrom').selectedIndex = Math.min(2, u.length - 1); $('ucTo').selectedIndex = Math.min(3, u.length - 1); calc(); };
    const calc = () => {
      const r = AlpineCalc.convert($('ucCat').value, num('ucVal'), $('ucFrom').value, $('ucTo').value);
      $('ucOut').innerHTML = r.error ? r.error : `🔢 <b>${num('ucVal')} ${$('ucFrom').value} = ${(+r.value.toFixed(6)).toLocaleString('en-IN')} ${$('ucTo').value}</b>`;
    };
    $('ucCat').onchange = fill; ['ucVal', 'ucFrom', 'ucTo'].forEach(id => $(id).addEventListener('input', calc));
    $('ucSwap').onclick = () => { const a = $('ucFrom').value; $('ucFrom').value = $('ucTo').value; $('ucTo').value = a; calc(); };
    fill();
  }
  /* 5) Formula finder */
  if ($('ffList')) {
    const F = [
      ['Physics', 'Velocity', 'v = s / t'], ['Physics', 'Acceleration', 'a = (v − u) / t'], ['Physics', 'Force (Newton 2nd law)', 'F = m × a'],
      ['Physics', 'Momentum', 'p = m × v'], ['Physics', 'Kinetic Energy', 'KE = ½ m v²'], ['Physics', 'Potential Energy', 'PE = m g h'],
      ['Physics', 'Work', 'W = F × s'], ['Physics', 'Power', 'P = W / t'], ['Physics', 'Pressure', 'P = F / A'],
      ['Physics', 'Density', 'ρ = m / V'], ['Physics', "Ohm's Law", 'V = I × R'], ['Physics', 'Electric Power', 'P = V × I'],
      ['Physics', 'Speed of wave', 'v = f × λ'], ['Physics', 'Lens formula', '1/f = 1/v − 1/u'], ['Physics', 'Mirror formula', '1/f = 1/v + 1/u'],
      ['Maths', 'Area of circle', 'A = π r²'], ['Maths', 'Circumference', 'C = 2 π r'], ['Maths', 'Pythagoras theorem', 'a² + b² = c²'],
      ['Maths', 'Quadratic formula', 'x = (−b ± √(b²−4ac)) / 2a'], ['Maths', '(a+b)²', 'a² + 2ab + b²'], ['Maths', 'a² − b²', '(a+b)(a−b)'],
      ['Maths', 'AP nth term', 'aₙ = a + (n−1)d'], ['Maths', 'AP sum', 'Sₙ = n/2 [2a + (n−1)d]'], ['Maths', 'sin²θ + cos²θ', '1'],
      ['Maths', 'Volume of sphere', 'V = 4/3 π r³'], ['Maths', 'Volume of cylinder', 'V = π r² h'], ['Maths', 'Distance formula', '√[(x₂−x₁)² + (y₂−y₁)²]'],
      ['Maths', 'Slope', 'm = (y₂−y₁)/(x₂−x₁)'], ['Maths', 'Simple Interest', 'SI = P×R×T/100'], ['Maths', 'Compound Interest', 'A = P(1+R/100)ᵀ'],
      ['Chemistry', 'Number of moles', 'n = mass / molar mass'], ['Chemistry', 'Molarity', 'M = moles / litre'], ['Chemistry', 'pH', 'pH = −log[H⁺]'],
      ['Chemistry', "Boyle's Law", 'P₁V₁ = P₂V₂'], ['Chemistry', "Charles's Law", 'V₁/T₁ = V₂/T₂'], ['Chemistry', 'Ideal Gas Law', 'PV = nRT'],
      ['Chemistry', 'Percentage composition', '% = (mass of element / total mass) × 100'], ['Chemistry', 'Density (chem)', 'ρ = mass / volume'],
      ['Chemistry', 'Avogadro number', '6.022 × 10²³'], ['Chemistry', 'Atomic mass unit', '1 u = 1.66 × 10⁻²⁴ g']
    ];
    let cat = 'All';
    const render = () => {
      const q = $('ffSearch').value.trim().toLowerCase();
      const list = F.filter(([c, n, f]) => (cat === 'All' || c === cat) && (!q || (n + ' ' + f).toLowerCase().includes(q)));
      $('ffList').innerHTML = list.length ? list.map(([c, n, f]) =>
        `<button class="ffitem" type="button" data-copy-text="${n}: ${f}"><span style="text-align:left"><b>${n}</b><small>${c}</small></span><span>${f}</span></button>`).join('')
        : '<p class="toolnote">Koi formula nahi mila 😅 — doosra word try karo.</p>';
      $('ffList').querySelectorAll('.ffitem').forEach(b => b.onclick = async () => {
        try { await navigator.clipboard.writeText(b.dataset.copyText); const o = b.innerHTML; b.innerHTML = '<b>✅ Copied!</b>'; setTimeout(() => b.innerHTML = o, 1300); } catch (e) {}
      });
    };
    $('ffSearch').addEventListener('input', render);
    document.querySelectorAll('.ffchip').forEach(b => b.onclick = () => { document.querySelectorAll('.ffchip').forEach(x => x.classList.remove('on')); b.classList.add('on'); cat = b.dataset.cat; render(); });
    render();
  }
  /* 6) Revision planner */
  if ($('rpSubs')) {
    const SUBS = ['Physics', 'Chemistry', 'Maths', 'Biology', 'English', 'Accountancy', 'Economics', 'BST'];
    $('rpSubs').innerHTML = SUBS.map((s, i) => `<label><input type="checkbox" value="${s}" ${i < 3 ? 'checked' : ''}> ${s}</label>`).join('');
    $('rpMake').onclick = () => {
      const out = $('rpOut');
      if (!$('rpDate').value) { out.textContent = 'Pehle exam date chuno. 📅'; return; }
      const subs = [...$('rpSubs').querySelectorAll('input:checked')].map(x => x.value);
      if (!subs.length) { out.textContent = 'Kam se kam ek subject chuno. 📚'; return; }
      const days = Math.ceil((new Date($('rpDate').value + 'T00:00:00') - new Date().setHours(0, 0, 0, 0)) / 864e5);
      if (days <= 0) { out.textContent = 'Exam date aane wali chuno — ye date beet gayi hai. 🙂'; return; }
      const hrs = Math.min(12, Math.max(1, num('rpHours') || 3));
      const mockDays = days >= 7 ? 2 : days >= 3 ? 1 : 0, studyDays = days - mockDays;
      const rows = [];
      for (let d = 0; d < studyDays; d++) {
        const date = new Date(); date.setDate(date.getDate() + d);
        const main = subs[d % subs.length], second = subs[(d + 1) % subs.length];
        const mainH = Math.round(hrs * .65 * 2) / 2, secH = Math.max(.5, hrs - mainH);
        rows.push(`<div class="rprow"><b>${date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</b><span>${main} — ${mainH} hr (concepts + PYQ) · ${second} — ${secH} hr (revision)</span></div>`);
      }
      for (let d = 0; d < mockDays; d++) {
        const date = new Date(); date.setDate(date.getDate() + studyDays + d);
        rows.push(`<div class="rprow"><b>${date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</b><span>📝 Full mock test + galtiyon ki revision ${d === mockDays - 1 ? '· jaldi so jao, kal exam hai! 🍀' : ''}</span></div>`);
      }
      out.innerHTML = `<b>🗓️ ${days} din ka plan (${hrs} hr/roz, ${subs.length} subjects):</b>` + rows.join('');
    };
  }
  /* 7) CGPA */
  if ($('cgRows')) {
    const addRow = () => { const d = document.createElement('div'); d.className = 'cgprow'; d.innerHTML = '<input placeholder="Subject (e.g. Maths)"><input type="number" min="0" max="10" step="0.5" placeholder="Grade point">'; $('cgRows').appendChild(d); };
    for (let i = 0; i < 5; i++) addRow();
    $('cgAdd').onclick = addRow;
    $('cgRows').addEventListener('input', () => {
      const pts = [...$('cgRows').querySelectorAll('input[type=number]')].map(x => parseFloat(x.value));
      const r = AlpineCalc.cgpa(pts);
      $('cgOut').innerHTML = r.error || r.msg;
    });
  }
  /* 8) Word counter */
  if ($('wcText')) {
    const upd = () => {
      const r = AlpineCalc.wordCount($('wcText').value);
      $('wcOut').innerHTML = `<div><b>${r.words}</b><span>Words</span></div><div><b>${r.chars}</b><span>Characters</span></div><div><b>${r.sentences}</b><span>Sentences</span></div><div><b>${r.readLabel}</b><span>Reading time</span></div>`;
    };
    $('wcText').addEventListener('input', upd);
    $('wcClear').onclick = () => { $('wcText').value = ''; upd(); $('wcText').focus(); };
    upd();
  }
})();
