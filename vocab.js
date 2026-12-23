// TGAT1 คลังศัพท์ — session / flash card / quiz · ใช้ $, nav, back, esc, icon, toast, showOnly จาก index.html
const Vocab = (() => {
  const { parse, shuffle, makeChoices } = VocabCore;
  const ALL = parse(VOCAB_CATS);
  const SENT = VocabCore.parseSent(VSENT);
  const BY = new Map(ALL.map((x) => [x.w, x]));
  const CAT = Object.fromEntries(VOCAB_CATS.map((c) => [c.id, c]));
  const { SRC_LABEL } = VocabCore;
  const KEY = 'tgat-vocab-v1';
  const root = $('vocab');

  let db = store.get(KEY, null);
  if (!db || !Array.isArray(db.sessions)) db = { sessions: [], words: {}, dir: 'en' };
  db.words = db.words || {};
  const save = () => store.set(KEY, db);
  const findS = (id) => db.sessions.find((s) => s.id === id);

  function record(s, w, ok) {
    for (const st of [s.stats, db.words]) {
      const r = (st[w] = st[w] || { r: 0, x: 0 });
      ok ? r.r++ : r.x++;
      r.last = ok ? 1 : 0;
    }
    practiced();
  }
  function totals(s) {
    let r = 0, x = 0;
    for (const v of Object.values(s.stats)) { r += v.r; x += v.x; }
    return { r, x, pct: r + x ? Math.round((100 * r) / (r + x)) : null };
  }
  const stillWrong = (s) => s.words.filter((w) => s.stats[w] && s.stats[w].last === 0);

  function speak(text) {
    if (!('speechSynthesis' in window)) return toast('เครื่องนี้ไม่รองรับเสียงอ่าน');
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = 0.9;
    speechSynthesis.speak(u);
  }
  const buzz = (p) => navigator.vibrate?.(p);
  const dirOf = () => (db.dir === 'mix' ? (Math.random() < 0.5 ? 'en' : 'th') : db.dir);
  const fmtDate = (t) => new Date(t).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
  const badge = (x) => `<span class="badge ${x.src}">${SRC_LABEL[x.src]}</span>`;
  const posTag = (x) => `<span class="pos">${x.pos}</span>`;

  function render(html) { showOnly('vocab'); root.innerHTML = html; root.querySelector('main')?.scrollTo(0, 0); }
  const on = (sel, fn) => root.querySelectorAll(sel).forEach((el) => el.addEventListener('click', fn));
  const topbar = (title, right = '', backIcon = 'back') =>
    `<div class="topbar"><button class="ib" data-back aria-label="${backIcon === 'x' ? 'ออก' : 'กลับ'}">${icon(backIcon)}</button>${title}${right}</div>`;

  // ---------- หน้าหลักศัพท์: รายการ session ----------
  function home() {
    const ss = db.sessions.slice().sort((a, b) => (b.used || b.created) - (a.used || a.created));
    const wrongAll = Object.entries(db.words).filter(([w, v]) => v.x > 0 && BY.has(w));
    render(`
    ${topbar(`<div class="title">คลังศัพท์ TGAT1</div>`)}
    <main>
      <div class="stats">
        <div class="stat"><b>${ALL.length}</b><span>คำในคลัง</span></div>
        <div class="stat"><b>${Object.keys(db.words).length}</b><span>คำที่เคยฝึก</span></div>
        <div class="stat"><b>${wrongAll.length}</b><span>คำที่เคยผิด</span></div>
      </div>
      <div class="h2">Session ของฉัน</div>
      ${ss.length ? ss.map((s) => {
        const t = totals(s), sw = stillWrong(s).length;
        return `<button class="sess" data-id="${s.id}"><div class="t">${esc(s.name)}</div>
          <div class="m">${s.words.length} คำ · เล่น ${s.rounds.length} รอบ${t.pct !== null ? ` · ถูก ${t.pct}%` : ''}${sw ? ` · <span style="color:var(--bad)">ยังผิด ${sw} คำ</span>` : ''}</div>
          ${t.pct !== null ? `<div class="meter"><i style="width:${t.pct}%"></i></div>` : ''}</button>`;
      }).join('') : `<div class="empty">${icon('cards')}<div>ยังไม่มี session<br>สร้างชุดคำแรกจากปุ่มด้านล่าง</div></div>`}
    </main>
    <footer>
      ${wrongAll.length >= 4 ? `<button class="btn bad" id="fromWrong">${icon('target')}สร้างจากคำที่ผิดบ่อย (${Math.min(30, wrongAll.length)})</button>` : ''}
      <button class="btn pri" id="new">${icon('plus')}สร้าง session ใหม่</button>
    </footer>`);
    on('[data-id]', (e) => { const id = e.currentTarget.dataset.id; nav(() => sessionView(id)); }); // อ่าน id ก่อน: ปุ่มย้อนกลับเรียกฟังก์ชันนี้ซ้ำทีหลัง ตอนนั้น currentTarget เป็น null
    on('#new', () => nav(createView));
    on('#fromWrong', () => {
      const ws = wrongAll.sort((a, b) => (b[1].x - b[1].r) - (a[1].x - a[1].r)).slice(0, 30).map(([w]) => w);
      const s = newSession('คำที่ผิดบ่อย', ws);
      nav(() => sessionView(s.id));
    });
  }

  function newSession(label, words) {
    const s = { id: Date.now().toString(36), name: `${label} · ${words.length} คำ · ${fmtDate(Date.now())}`, created: Date.now(), words, rounds: [], stats: {} };
    db.sessions.push(s); save();
    return s;
  }

  // ---------- สร้าง session ----------
  const pick = { cats: new Set(VOCAB_CATS.map((c) => c.id)), srcs: new Set(['e', 'm', 's']), count: 20, fresh: false };
  function createView() {
    const used = new Set(db.sessions.flatMap((s) => s.words)); // คำที่อยู่ใน session ไหนก็ได้ (ลบ session แล้วคำกลับมาเป็นคำใหม่)
    const pool = ALL.filter((x) => pick.cats.has(x.cat) && pick.srcs.has(x.src) && !(pick.fresh && used.has(x.w)));
    const n = pick.count === 0 ? pool.length : Math.min(pick.count, pool.length);
    const allOn = pick.cats.size === VOCAB_CATS.length;
    const label = allOn ? 'ผสม' : [...pick.cats].map((c) => CAT[c].name.split(' ')[0]).join('+');
    render(`
    ${topbar('<div class="title">สร้าง session</div>')}
    <main>
      <div class="h2">หมวด</div>
      <div class="chips">
        <button class="chip" id="mix" aria-pressed="${allOn}">ผสมทุกหมวด<span class="n">${ALL.length}</span></button>
        ${VOCAB_CATS.map((c) => `<button class="chip" data-cat="${c.id}" aria-pressed="${pick.cats.has(c.id)}">${c.name}<span class="n">${ALL.filter((x) => x.cat === c.id).length}</span></button>`).join('')}
      </div>
      <div class="h2">ที่มาของคำ</div>
      <div class="chips">
        ${Object.entries(SRC_LABEL).map(([k, t]) => `<button class="chip" data-src="${k}" aria-pressed="${pick.srcs.has(k)}"><span class="badge ${k}">${t}</span></button>`).join('')}
      </div>
      <div class="h2">คำที่ใช้</div>
      <div class="chips">
        <button class="chip" id="fresh" aria-pressed="${pick.fresh}">เฉพาะคำที่ยังไม่เคยอยู่ใน session<span class="n">${ALL.length - used.size}</span></button>
      </div>
      <div class="h2">จำนวนคำ (สุ่ม)</div>
      <div class="seg">${[10, 20, 30, 50, 0].map((k) => `<button data-n="${k}" aria-pressed="${pick.count === k}">${k || 'ทั้งหมด'}</button>`).join('')}</div>
      <p class="muted center" style="font-size:.9rem">${pick.cats.size ? `มีคำให้เลือก ${pool.length} คำ` : 'เลือกอย่างน้อย 1 หมวด'}</p>
    </main>
    <footer><div class="row">
      <button class="btn" id="hand" ${pool.length ? '' : 'disabled'}>${icon('hand')}เลือกคำเอง</button>
      <button class="btn pri" id="go" ${n < 4 ? 'disabled' : ''}>${icon('check')}สุ่ม ${n} คำ</button></div></footer>`);
    on('#fresh', () => { pick.fresh = !pick.fresh; createView(); });
    on('#hand', () => nav(() => handView(pool, label)));
    on('#mix', () => { allOn ? pick.cats.clear() : VOCAB_CATS.forEach((c) => pick.cats.add(c.id)); createView(); });
    on('[data-cat]', (e) => { const c = e.currentTarget.dataset.cat; pick.cats.has(c) ? pick.cats.delete(c) : pick.cats.add(c); createView(); });
    on('[data-src]', (e) => { const k = e.currentTarget.dataset.src; pick.srcs.has(k) ? pick.srcs.delete(k) : pick.srcs.add(k); createView(); });
    on('[data-n]', (e) => { pick.count = +e.currentTarget.dataset.n; createView(); });
    on('#go', () => {
      const words = shuffle(pool).slice(0, n).map((x) => x.w);
      const s = newSession(label, words);
      nav(() => sessionView(s.id), true);
    });
  }

  // ---------- เลือกคำเอง: แตะคำเพื่อเลือก ค้นหาได้ ----------
  function handView(pool, label) {
    const sel = new Set();
    render(`
    ${topbar('<div class="title">เลือกคำเอง</div>')}
    <main>
      <input type="text" id="q" placeholder="ค้นหาคำ / คำแปล" autocomplete="off" style="font-family:inherit;margin-bottom:.5rem">
      <ul class="wl">${pool.map((x) => `<li data-w="${esc(x.w)}" role="checkbox" aria-checked="false" tabindex="0" style="cursor:pointer">
        <span class="tick">${icon('check')}</span>
        <div class="wd"><span class="w">${esc(x.w)}</span> <span class="p">${x.pos}</span><div class="th">${esc(x.th)}</div></div></li>`).join('')}</ul>
    </main>
    <footer><button class="btn pri" id="mk" disabled>${icon('check')}สร้าง session (0 คำ)</button></footer>`);
    const mk = $('mk');
    const toggle = (li) => {
      const w = li.dataset.w, on = !sel.has(w);
      on ? sel.add(w) : sel.delete(w);
      li.setAttribute('aria-checked', on);
      mk.disabled = !sel.size; mk.lastChild.textContent = `สร้าง session (${sel.size} คำ)`;
    };
    root.querySelectorAll('[data-w]').forEach((li) => {
      li.addEventListener('click', () => toggle(li));
      li.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(li); } });
    });
    $('q').addEventListener('input', (e) => {
      const t = e.target.value.trim().toLowerCase();
      root.querySelectorAll('[data-w]').forEach((li) => { li.hidden = t && !li.textContent.toLowerCase().includes(t); });
    });
    on('#mk', () => {
      const s = newSession(`${label} (เลือกเอง)`, pool.map((x) => x.w).filter((w) => sel.has(w)));
      nav(() => sessionView(s.id), true);
    });
  }

  // ---------- หน้า session ----------
  function sessionView(id) {
    const s = findS(id);
    if (!s) return back();
    const t = totals(s);
    const wrong = stillWrong(s);
    const sc = (w) => s.stats[w] || { r: 0, x: 0 };
    const sorted = s.words.slice().sort((a, b) => (sc(b).x - sc(a).x) || (sc(a).r - sc(b).r));
    const last = s.rounds[s.rounds.length - 1];
    render(`
    ${topbar(`<div class="title">${esc(s.name)}</div>`, `<button class="ib" id="del" aria-label="ลบ session">${icon('trash')}</button>`)}
    <main>
      <div class="stats">
        <div class="stat"><b>${s.rounds.length}</b><span>รอบที่เล่น</span></div>
        <div class="stat"><b style="color:var(--ok)">${t.pct === null ? '–' : t.pct + '%'}</b><span>ถูก ${t.r}/${t.r + t.x} ครั้ง</span></div>
        <div class="stat"><b>${last ? `${last.right}/${last.n}` : '–'}</b><span>รอบล่าสุด</span></div>
      </div>
      <div class="h2">คำในชุด · ผิดบ่อยอยู่บนสุด</div>
      <ul class="wl">${sorted.map((w) => {
        const x = BY.get(w), st = s.stats[w];
        if (!x) return '';
        return `<li><div class="wd"><span class="w">${esc(x.w)}</span> <span class="p">${x.pos}</span><div class="th">${esc(x.th)}</div></div>
          <span class="sc">${st ? `<span class="r">✓ ${st.r}</span><br><span class="x">✗ ${st.x}</span>` : '<span class="p">ยังไม่เล่น</span>'}</span></li>`;
      }).join('')}</ul>
    </main>
    <footer>
      <div class="seg">${[['en', 'อังกฤษ → ไทย'], ['th', 'ไทย → อังกฤษ'], ['mix', 'สลับ']].map(([k, l]) => `<button data-dir="${k}" aria-pressed="${db.dir === k}">${l}</button>`).join('')}</div>
      ${wrong.length ? `<button class="btn bad" id="wrong">${icon('target')}ฝึกเฉพาะคำที่ยังผิด (${wrong.length})</button>` : ''}
      <div class="row"><button class="btn" id="flash">${icon('cards')}Flash card</button><button class="btn pri" id="quiz">${icon('quiz')}Quiz</button></div>
    </footer>`);
    on('#del', () => { if (confirm('ลบ session นี้และสถิติของมัน?')) { db.sessions = db.sessions.filter((x) => x !== s); save(); back(); } });
    on('[data-dir]', (e) => { db.dir = e.currentTarget.dataset.dir; save(); sessionView(id); });
    on('#flash', () => nav(() => flashView(id, s.words)));
    on('#quiz', () => (s.words.length < 2 ? toast('Quiz ต้องมีอย่างน้อย 2 คำในชุด') : nav(() => quizView(id, s.words))));
    on('#wrong', () => nav(() => quizView(id, wrong)));
  }

  function finishRound(s, mode, n, right, missed, words) {
    s.rounds.push({ t: Date.now(), mode, n, right });
    s.used = Date.now();
    save();
    nav(() => summaryView(s.id, mode, n, right, missed, words), true);
  }
  // ปุ่มฟังเสียงอยู่ล่าง/กลางจอให้นิ้วโป้งถึง แถบบนเลยมีแค่ปุ่มออก (เว้นที่ขวาให้ตัวหนังสืออยู่กลาง)
  const playBar = (sub) => topbar(`<div class="sub">${sub}</div>`, '<span style="width:2.9rem"></span>', 'x');
  const sayBtn = `<button class="ib" id="say" aria-label="ฟังเสียง" style="flex:none">${icon('vol')}</button>`;

  // ---------- Flash card ----------
  function flashView(id, words) {
    const s = findS(id);
    const queue = shuffle(words);
    const done = new Set(), missed = [];
    let right = 0, cur = null, flipped = false, dir = 'en';

    function next() {
      if (!queue.length) return finishRound(s, 'flash', words.length, right, missed, words);
      cur = BY.get(queue.shift()); flipped = false; dir = dirOf();
      draw();
    }
    function face() {
      const en = `<div class="big">${esc(cur.w)}</div><div class="meta">${posTag(cur)}${badge(cur)}</div>`;
      const th = `<div class="th-big">${esc(cur.th)}</div>`;
      if (flipped) return `${en}<div style="height:1px;width:60%;background:var(--line);margin:1.1rem 0"></div>${th}`; // ด้านหลังโชว์ทั้งคำและคำแปล
      return dir === 'en' ? en : th;
    }
    function draw() {
      render(`
      ${playBar(`จำได้ ${right} · เหลือ ${queue.length + 1} ใบ`)}
      <div class="progress"><i style="width:${Math.round((100 * done.size) / words.length)}%"></i></div>
      <div class="stage"><div class="flash ${flipped ? 'back' : ''}" id="card" role="button" aria-label="แตะเพื่อพลิกการ์ด">
        <span class="stamp yes">จำได้</span><span class="stamp no">ยังไม่ได้</span>
        ${face()}<div class="hint">${flipped ? 'ปัดขวา = จำได้ · ปัดซ้าย = ยังไม่ได้' : 'แตะเพื่อพลิก'}</div></div></div>
      <footer><div class="row">
        <button class="btn bad" id="no">${icon('x')}ยังไม่ได้</button>
        ${sayBtn.replace('flex:none', 'flex:none;height:3.5rem')}
        <button class="btn ok" id="yes">${icon('check')}จำได้</button></div></footer>`);
      on('#say', () => speak(cur.w));
      on('#no', () => answer(false));
      on('#yes', () => answer(true));
      swipe($('card'));
    }
    function answer(ok) {
      if (!done.has(cur.w)) {
        done.add(cur.w); record(s, cur.w, ok);
        if (ok) right++; else missed.push(cur.w);
      }
      if (!ok) { queue.push(cur.w); buzz(40); } // ยังไม่ได้ → วนกลับมาท้ายกองจนกว่าจะจำได้
      next();
    }
    function swipe(card) {
      let x0 = null, dx = 0;
      card.addEventListener('pointerdown', (e) => { x0 = e.clientX; dx = 0; card.setPointerCapture(e.pointerId); card.style.transition = 'none'; });
      card.addEventListener('pointermove', (e) => {
        if (x0 === null) return;
        dx = e.clientX - x0;
        card.style.transform = `translateX(${dx}px) rotate(${dx / 25}deg)`;
        card.classList.toggle('go-r', dx > 60); card.classList.toggle('go-l', dx < -60);
      });
      card.addEventListener('pointerup', () => {
        card.style.transition = 'transform .15s'; card.style.transform = '';
        const d = dx; x0 = null;
        if (Math.abs(d) > 80) return answer(d > 0);
        if (Math.abs(d) < 8) { flipped = !flipped; draw(); }
      });
      card.addEventListener('pointercancel', () => { x0 = null; card.style.transform = ''; });
    }
    next();
  }

  // ---------- Quiz ----------
  function quizView(id, words) {
    const s = findS(id);
    const list = shuffle(words);
    const pool = s.words.map((w) => BY.get(w)).filter(Boolean); // ตัวเลือกมาจากคำใน session เท่านั้น (ฝึกเฉพาะคำที่ผิดก็ยังใช้ทั้ง session)
    const missed = [];
    let i = 0, right = 0, locked = false;

    function draw() {
      if (i >= list.length) return finishRound(s, 'quiz', list.length, right, missed, words);
      const t = BY.get(list[i]);
      const dir = dirOf();
      // มีประโยคเติมคำ → ใช้ประโยค ไม่มีค่อยถามคำแปลแบบเดิม
      // สุ่มมา 5 ประโยค เอาอันที่ตัวลวงใน vsent.js อยู่ใน session มากสุด (ตัวลวงที่ตรวจแล้วว่าไม่กำกวม)
      const hit = (q) => q.d.filter((w) => s.words.includes(w)).length;
      const q = shuffle(SENT.get(t.w) || []).slice(0, 5).sort((a, b) => hit(b) - hit(a))[0];
      const ch = makeChoices(t, pool, Math.random, q?.d);
      const label = (x) => (q || dir !== 'en' ? `${esc(x.w)} <span class="p muted" style="font-size:.85rem">(${x.pos})</span>` : esc(x.th));
      const ask = q
        ? `<div class="sent">${esc(q.s).replace('___', '<span class="blank">______</span>')}</div><div class="muted" style="font-size:.9rem">เลือกคำที่เติมในช่องว่าง</div>`
        : dir === 'en' ? `<div class="big">${esc(t.w)}</div><div class="meta" style="display:flex;gap:.4rem">${posTag(t)}${badge(t)}</div>${sayBtn}` : `<div class="th-big">${esc(t.th)}</div><div class="muted" style="font-size:.9rem">เลือกคำภาษาอังกฤษ</div>`;
      locked = false;
      render(`
      ${playBar(`ข้อ ${i + 1}/${list.length} · ถูก ${right}`)}
      <div class="progress"><i style="width:${Math.round((100 * i) / list.length)}%"></i></div>
      <div class="prompt">
        ${ask}
      </div>
      <footer><div class="opts">${ch.map((x, k) => `<button class="opt" data-k="${k}"><span class="bub">${k + 1}</span><span>${label(x)}</span></button>`).join('')}</div></footer>`);
      on('#say', () => speak(t.w));
      on('[data-k]', (e) => {
        if (locked) return;
        locked = true;
        const picked = ch[+e.currentTarget.dataset.k];
        const ok = picked === t;
        record(s, t.w, ok);
        if (ok) right++; else { missed.push(t.w); buzz([60, 50, 60]); }
        root.querySelectorAll('[data-k]').forEach((b) => {
          const x = ch[+b.dataset.k];
          if (x === t) b.classList.add('ok');
          else if (x === picked) b.classList.add('bad');
        });
        const blank = root.querySelector('.blank');
        if (blank) { blank.textContent = t.w; blank.classList.add(ok ? 'ok' : 'bad'); }
        if (ok) return setTimeout(() => { i++; draw(); }, q ? 1000 : 550);
        // ตอบผิด: รอให้อ่านเฉลยก่อน แตะตรงไหนก็ได้เพื่อไปต่อ (ปุ่มใสคลุมจอ หายเองเมื่อวาดหน้าใหม่)
        if (q) root.querySelectorAll('[data-k]').forEach((b) => b.lastElementChild.insertAdjacentHTML('beforeend', ` <span class="muted" style="font-size:.85rem">= ${esc(ch[+b.dataset.k].th)}</span>`));
        root.querySelector('.prompt').insertAdjacentHTML('beforeend', `<div class="muted" style="font-size:.9rem">${esc(t.w)} = ${esc(t.th)}<br>แตะตรงไหนก็ได้เพื่อไปข้อต่อไป</div>`);
        root.insertAdjacentHTML('beforeend', '<button class="tapnext" aria-label="ไปข้อต่อไป"></button>');
        root.querySelector('.tapnext').onclick = () => { i++; draw(); };
      });
    }
    draw();
  }

  // ---------- สรุปรอบ ----------
  function summaryView(id, mode, n, right, missed, words) {
    const pct = Math.round((100 * right) / n);
    render(`
    ${topbar(`<div class="title">${mode === 'quiz' ? 'จบ Quiz' : 'จบ Flash card'}</div>`)}
    <main>
      <div class="big-score" style="color:${pct >= 70 ? 'var(--ok)' : 'var(--ink)'}">${right}/${n}</div>
      <p class="center muted">${pct}% ${mode === 'flash' ? '· นับเฉพาะครั้งแรกที่เจอแต่ละคำ' : ''}<br><b style="color:var(--ink)">${pct >= 90 ? 'เยี่ยมมาก' : pct >= 70 ? 'ดีขึ้นเรื่อยๆ' : 'ทวนอีกรอบ เดี๋ยวก็จำได้'}</b></p>
      ${missed.length ? `<div class="h2">คำที่ผิดรอบนี้</div><ul class="wl">${missed.map((w) => { const x = BY.get(w); return `<li><div class="wd"><span class="w">${esc(x.w)}</span> <span class="p">${x.pos}</span><div class="th">${esc(x.th)}</div></div></li>`; }).join('')}</ul>` : ''}
    </main>
    <footer>
      ${missed.length ? `<button class="btn bad" id="again-wrong">${icon('target')}ทำเฉพาะคำที่ผิด (${missed.length})</button>` : ''}
      <div class="row"><button class="btn" id="again">${icon('again')}เล่นอีกรอบ</button><button class="btn pri" id="done">${icon('check')}เสร็จ</button></div>
    </footer>`);
    const view = mode === 'quiz' ? quizView : flashView;
    on('#done', back);
    on('#again', () => nav(() => view(id, words), true));
    on('#again-wrong', () => nav(() => view(id, missed), true));
  }

  return {
    home,
    mark(w, ok) { const r = (db.words[w] = db.words[w] || { r: 0, x: 0 }); ok ? r.r++ : r.x++; r.last = ok ? 1 : 0; save(); }, // จาก Text completion
    last: () => db.sessions.slice().sort((a, b) => (b.used || b.created) - (a.used || a.created))[0] || null,
    open(id) { nav(home); nav(() => sessionView(id)); }, // กองหน้า: หน้าแรก → ศัพท์ → session ปุ่มย้อนกลับจึงถอยได้ทีละขั้น
    summary() {
      const t = db.sessions.reduce((a, s) => { const x = totals(s); return { r: a.r + x.r, x: a.x + x.x }; }, { r: 0, x: 0 });
      return db.sessions.length ? `${db.sessions.length} session · ถูก ${t.r + t.x ? Math.round((100 * t.r) / (t.r + t.x)) : 0}%` : `${ALL.length} คำ · ${VOCAB_CATS.length} หมวด · Flash card + Quiz`;
    },
    report() {
      if (!db.sessions.length) return '';
      const lines = ['TGAT1 ศัพท์'];
      for (const s of db.sessions) {
        const t = totals(s), last = s.rounds[s.rounds.length - 1];
        const top = s.words.filter((w) => s.stats[w]?.x).sort((a, b) => s.stats[b].x - s.stats[a].x).slice(0, 10);
        lines.push(`- ${s.name}: เล่น ${s.rounds.length} รอบ, ถูก ${t.pct ?? '-'}% (${t.r}/${t.r + t.x})` +
          (last ? `, รอบล่าสุด ${last.right}/${last.n} (${last.mode})` : '') +
          (top.length ? `\n  ผิดบ่อย: ${top.map((w) => `${w} (${BY.get(w)?.pos || ''} ✗${s.stats[w].x})`).join(', ')}` : ''));
      }
      return lines.join('\n');
    },
  };
})();
