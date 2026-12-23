// TGAT1 Text completion — บทความเติมคำ · ใช้ $, nav, back, esc, icon, store, practiced จาก index.html · วาดลง #vocab
const TextComp = (() => {
  const { shuffle, parsePassage, parse, SRC_LABEL } = VocabCore;
  const BY = new Map(parse(VOCAB_CATS).map((x) => [x.w.toLowerCase(), x]));
  const PER_ROUND = 8; // สนามจริง 7–8 ช่องต่อบทความ
  const KEY = 'tgat-tc-v1';
  const root = $('vocab');
  const db = store.get(KEY, null) || { seen: {}, hist: [] }; // seen[ชื่อบทความ] = เลขช่องที่เคยเจอ
  db.gs ||= {}; // gs[ด่าน] = [ถูก, ทั้งหมด] ของช่อง grammar
  const MODES = { v: 'คำศัพท์', g: 'Grammar', mix: 'ผสม' };
  const LV = ['', 'V. แท้', 'หลังคำนี้ใช้รูปไหน', 'ชนิดคำ', 'คำเชื่อม clause', 'บุพบทเฉพาะคำ']; // ตรงกับด่านใน Grammar
  const save = () => store.set(KEY, db);
  const word = (o) => BY.get(o.toLowerCase());

  function render(html) { showOnly('vocab'); root.innerHTML = html; }
  const on = (sel, fn) => root.querySelectorAll(sel).forEach((el) => el.addEventListener('click', fn));
  const topbar = (title, right = '', ic = 'back') =>
    `<div class="topbar"><button class="ib" data-back aria-label="${ic === 'x' ? 'ออก' : 'กลับ'}">${icon(ic)}</button>${title}${right}</div>`;
  const pct = (h) => { const r = h.reduce((a, x) => a + x.r, 0), n = h.reduce((a, x) => a + x.n, 0); return n ? Math.round((100 * r) / n) : null; };

  // ตัวกรองเหมือนตอนสร้าง session ในคลังศัพท์: ช่องจะถูกถามเมื่อคำตอบอยู่ในหมวด/ที่มาที่เลือก
  const pick = { mode: 'v', cats: new Set(VOCAB_CATS.map((c) => c.id)), srcs: new Set(Object.keys(SRC_LABEL)), lv: new Set([1, 2, 3, 4, 5]) };
  const PS = PASSAGES.map((p) => ({ p, parts: parsePassage(p.s) }));
  const blanksOf = (parts) => parts.flatMap((x, i) => (typeof x === 'string' ? [] : [i]));
  const eligible = ({ parts }) => blanksOf(parts).filter((i) => {
    const b = parts[i];
    if (b.g) return pick.mode !== 'v' && pick.lv.has(b.g);
    if (pick.mode === 'g') return false;
    const w = word(b.opts[0]); return pick.cats.has(w.cat) && pick.srcs.has(w.src);
  });

  // เลือกบทความที่ยังมีช่อง (ตามตัวกรอง) ไม่เคยเจอมากที่สุด แล้วเลือกช่องที่ยังไม่เคยเจอก่อน → วนครบทุกช่องก่อนจะเจอซ้ำ
  function pickRound() {
    const all = PS.map(({ p, parts }) => {
      const idx = eligible({ parts }), seen = new Set(db.seen[p.t] || []);
      return { p, parts, idx, fresh: idx.filter((i) => !seen.has(i)), old: idx.filter((i) => seen.has(i)) };
    }).filter((x) => x.idx.length);
    const best = Math.max(...all.map((x) => x.fresh.length));
    const c = shuffle(all.filter((x) => x.fresh.length === best))[0];
    if (!c.fresh.length) { c.fresh = c.old; c.old = []; db.seen[c.p.t] = db.seen[c.p.t].filter((i) => !c.idx.includes(i)); } // ช่องตามตัวกรองครบแล้ว เริ่มวนใหม่
    const asked = [...shuffle(c.fresh), ...shuffle(c.old)].slice(0, PER_ROUND).sort((a, b) => a - b);
    return { t: c.p.t, parts: c.parts, asked, m: pick.mode };
  }

  function setup() {
    const h = db.hist;
    const allOn = pick.cats.size === VOCAB_CATS.length;
    const perCat = {}, perLv = {};
    for (const { parts } of PS) for (const i of blanksOf(parts)) {
      const b = parts[i];
      if (b.g) { perLv[b.g] = (perLv[b.g] || 0) + 1; continue; }
      const w = word(b.opts[0]); if (pick.srcs.has(w.src)) perCat[w.cat] = (perCat[w.cat] || 0) + 1;
    }
    const gRate = (d) => { const [r, n] = db.gs[d] || [0, 0]; return n ? ` · ถูก ${Math.round((100 * r) / n)}%` : ''; };
    const counts = PS.map(eligible).map((x) => x.length), n = counts.reduce((a, b) => a + b, 0), np = counts.filter(Boolean).length;
    render(`
    ${topbar('<div class="title">Text completion</div>')}
    <main>
      <p class="muted" style="margin:.2rem 0 0">บทความสั้นแนวข้อสอบ TGAT1 เติมสูงสุด ${PER_ROUND} ช่อง ช่องละ 4 ตัวเลือก · บทความแต่งใหม่ ไม่ใช่ข้อสอบจริง</p>
      <div class="h2">ประเภทช่อง</div>
      <div class="seg">${Object.entries(MODES).map(([k, l]) => `<button data-mode="${k}" aria-pressed="${pick.mode === k}">${l}</button>`).join('')}</div>
      ${pick.mode === 'v' ? '' : `<div class="h2">ด่าน Grammar · ตัวเลขคือจำนวนช่อง</div>
      <div class="chips">${[1, 2, 3, 4, 5].map((d) => `<button class="chip" data-lv="${d}" aria-pressed="${pick.lv.has(d)}">${d}. ${LV[d]}<span class="n">${perLv[d] || 0}${gRate(d)}</span></button>`).join('')}</div>`}
      ${pick.mode === 'g' ? '' : `<div class="h2">หมวดคำศัพท์ · ตัวเลขคือจำนวนช่อง</div>
      <div class="chips">
        <button class="chip" id="mix" aria-pressed="${allOn}">ผสมทุกหมวด</button>
        ${VOCAB_CATS.map((c) => `<button class="chip" data-cat="${c.id}" aria-pressed="${pick.cats.has(c.id)}">${c.name}<span class="n">${perCat[c.id] || 0}</span></button>`).join('')}
      </div>
      <div class="h2">ที่มาของคำ</div>
      <div class="chips">${Object.entries(SRC_LABEL).map(([k, l]) => `<button class="chip" data-src="${k}" aria-pressed="${pick.srcs.has(k)}"><span class="badge ${k}">${l}</span></button>`).join('')}</div>`}
      <p class="muted center" style="font-size:.9rem">${n ? `มี ${n} ช่อง ใน ${np} บทความ` : 'ไม่มีช่องตามตัวกรองนี้ เลือกหมวด/ที่มาเพิ่ม'}</p>
      <div class="stats" style="margin-top:1rem">
        <div class="stat"><b>${h.length}</b><span>ชุดที่ทำ</span></div>
        <div class="stat"><b>${pct(h) ?? '–'}${pct(h) === null ? '' : '%'}</b><span>ถูกรวม</span></div>
        <div class="stat"><b>${Object.values(db.seen).reduce((a, s) => a + s.length, 0)}</b><span>ช่องที่เคยเจอ</span></div>
      </div>
      ${h.length ? `<div class="h2">ล่าสุด</div><ul class="wl">${h.slice(0, 5).map((x) => `<li><div class="wd">${esc(x.t)}<div class="th">${x.d}</div></div><span class="sc">${x.r}/${x.n}</span></li>`).join('')}</ul>` : ''}
    </main>
    <footer><button class="btn pri" id="go" ${n ? '' : 'disabled'}>${icon('play')}เริ่มบทความ</button></footer>`);
    on('[data-mode]', (e) => { pick.mode = e.currentTarget.dataset.mode; setup(); });
    on('[data-lv]', (e) => { const d = +e.currentTarget.dataset.lv; pick.lv.has(d) ? pick.lv.delete(d) : pick.lv.add(d); setup(); });
    on('#mix', () => { allOn ? pick.cats.clear() : VOCAB_CATS.forEach((c) => pick.cats.add(c.id)); setup(); });
    on('[data-cat]', (e) => { const c = e.currentTarget.dataset.cat; pick.cats.has(c) ? pick.cats.delete(c) : pick.cats.add(c); setup(); });
    on('[data-src]', (e) => { const k = e.currentTarget.dataset.src; pick.srcs.has(k) ? pick.srcs.delete(k) : pick.srcs.add(k); setup(); });
    on('#go', () => nav(() => play(pickRound())));
  }

  function play(round) {
    const { t, parts, asked } = round;
    const opts = Object.fromEntries(asked.map((i) => [i, shuffle(parts[i].opts)])); // สุ่มลำดับครั้งเดียวต่อรอบ
    const got = {}; // เลขช่อง → ตัวเลือกที่ตอบ
    let k = 0, locked = false;

    const text = () => parts.map((x, i) => {
      if (typeof x === 'string') return esc(x);
      const a = x.opts[0];
      if (!asked.includes(i)) return esc(a); // ช่องที่ไม่ได้ถาม เติมคำให้เลย
      const n = asked.indexOf(i) + 1;
      if (i in got) return `<span class="blank ${got[i] === a ? 'ok' : 'bad'}"><i>${n}</i>${esc(a)}</span>`;
      return `<span class="blank${i === asked[k] ? ' cur' : ''}"><i>${n}</i>&ensp;&ensp;&ensp;&ensp;</span>`;
    }).join('');

    function draw() {
      if (k >= asked.length) return finish();
      const i = asked[k];
      locked = false;
      render(`
      ${topbar(`<div class="sub">ช่อง ${k + 1}/${asked.length} · ถูก ${Object.entries(got).filter(([j, o]) => o === parts[j].opts[0]).length}</div>`, '<span style="width:2.9rem"></span>', 'x')}
      <div class="progress"><i style="width:${Math.round((100 * k) / asked.length)}%"></i></div>
      <main><h2 class="tc-title">${esc(t)}</h2><p class="passage">${text()}</p></main>
      <footer><div class="opts">${opts[i].map((o, j) => `<button class="opt" data-j="${j}"><span class="bub">${j + 1}</span><span>${esc(o)}</span></button>`).join('')}</div></footer>`);
      root.querySelector('.blank.cur')?.scrollIntoView({ block: 'center' });
      on('[data-j]', (e) => {
        if (locked) return;
        locked = true;
        const b = parts[i], pick = opts[i][+e.currentTarget.dataset.j], a = b.opts[0], ok = pick === a;
        got[i] = pick;
        if (b.g) { const s = (db.gs[b.g] ||= [0, 0]); s[0] += ok; s[1]++; }
        else Vocab.mark(word(a).w, ok); // นับเข้าสถิติคำของคลังศัพท์ด้วย → ไปโผล่ใน "คำที่เคยผิด"
        practiced();
        root.querySelectorAll('[data-j]').forEach((b) => {
          const o = opts[i][+b.dataset.j];
          if (o === a) b.classList.add('ok'); else if (o === pick) b.classList.add('bad');
        });
        root.querySelector('.passage').innerHTML = text();
        if (ok) return setTimeout(() => { k++; draw(); }, 650);
        navigator.vibrate?.([60, 50, 60]);
        // เฉลยไว้เหนือตัวเลือก (อยู่ในจอเสมอ) ไม่เลื่อนบทความหนีช่องที่เพิ่งตอบ
        root.querySelector('footer').insertAdjacentHTML('afterbegin', `<p class="muted" style="font-size:.9rem;margin:0">${b.g ? `<b>${esc(a)}</b> · ${esc(b.why)}` : `${esc(a)} = ${esc(word(a).th)} · ${esc(pick)} = ${esc(word(pick).th)}`}<br>แตะตรงไหนก็ได้เพื่อไปช่องต่อไป</p>`);
        root.insertAdjacentHTML('beforeend', '<button class="tapnext" aria-label="ไปช่องต่อไป"></button>');
        root.querySelector('.tapnext').onclick = () => { k++; draw(); };
      });
    }

    function finish() {
      const r = asked.filter((i) => got[i] === parts[i].opts[0]).length;
      db.seen[t] = [...new Set([...(db.seen[t] || []), ...asked])];
      db.hist.unshift({ t, r, n: asked.length, m: round.m, d: new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'short' }) });
      db.hist = db.hist.slice(0, 50);
      save();
      nav(() => result(round, got, r), true);
    }
    draw();
  }

  function result(round, got, r) {
    const { t, parts, asked } = round;
    const miss = asked.filter((i) => got[i] !== parts[i].opts[0]);
    render(`
    ${topbar('<div class="title">จบบทความ</div>')}
    <main>
      <div class="big-score" style="color:${r / asked.length >= 0.7 ? 'var(--ok)' : 'var(--ink)'}">${r}/${asked.length}</div>
      ${miss.length ? `<div class="h2">ช่องที่ผิด</div><ul class="wl">${miss.map((i) => {
        const b = parts[i];
        if (b.g) return `<li><div class="wd"><span class="w">${esc(b.opts[0])}</span> <span class="p">ด่าน ${b.g}</span><div class="th">${esc(b.why)} · ตอบ ${esc(got[i])}</div></div></li>`;
        const a = word(b.opts[0]), p = word(got[i]); return `<li><div class="wd"><span class="w">${esc(a.w)}</span> <span class="p">${a.pos}</span><div class="th">${esc(a.th)} · ตอบ ${esc(p.w)} = ${esc(p.th)}</div></div></li>`;
      }).join('')}</ul>` : ''}
      <div class="h2">${esc(t)}</div>
      <p class="passage">${parts.map((x, i) => typeof x === 'string' ? esc(x) : asked.includes(i) ? `<span class="blank ${got[i] === x.opts[0] ? 'ok' : 'bad'}"><i>${asked.indexOf(i) + 1}</i>${esc(x.opts[0])}</span>` : esc(x.opts[0])).join('')}</p>
    </main>
    <footer><div class="row"><button class="btn" id="done">${icon('check')}เสร็จ</button><button class="btn pri" id="again">${icon('again')}บทความต่อไป</button></div></footer>`);
    on('#done', back);
    on('#again', () => nav(() => play(pickRound()), true));
  }

  return {
    setup,
    summary: () => (db.hist.length ? `ทำแล้ว ${db.hist.length} บทความ · ถูก ${pct(db.hist)}%` : `${PASSAGES.length} บทความ · คำศัพท์ Grammar ผสม`),
    report() {
      if (!db.hist.length) return '';
      const gl = [1, 2, 3, 4, 5].filter((d) => db.gs[d]).map((d) => `ด่าน ${d} ${LV[d]} ${db.gs[d][0]}/${db.gs[d][1]}`);
      return `TGAT1 Text completion: ${db.hist.length} บทความ, ถูก ${pct(db.hist)}%\n` +
        (gl.length ? `ช่อง Grammar: ${gl.join(', ')}\n` : '') +
        db.hist.slice(0, 10).map((x) => `- ${x.d} [${MODES[x.m || 'v']}] ${x.t}: ${x.r}/${x.n}`).join('\n');
    },
  };
})();
