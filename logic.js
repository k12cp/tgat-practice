// TGAT2 เหตุผล · สรุปความ — ข้อสรุปถูกต้องตามเหตุผลไหม (2 ปุ่ม ใช้มือเดียวได้) · โจทย์จาก logic-gen.js
// ใช้ $, nav, back, esc, icon, store, practiced, showOnly, toast จาก index.html · วาดลง #vocab
const Logic = (() => {
  const KEY = 'tgat-logic-v1', N = 10, LIMIT = 45; // สนามจริง TGAT2 ≈ 45 วินาที/ข้อ
  const MODE = { learn: 'ฝึก', exam: 'จับเวลา' };
  const KINDS = { all: 'ทุกแบบ', ...LogicGen.KINDS };
  const root = $('vocab');
  const db = store.get(KEY, null) || { k: {}, hist: [], miss: [] }; // k[แบบ] = [ถูก, ทำ]
  const save = () => store.set(KEY, db);
  let mode = 'learn', kind = 'all';
  const pct = (k) => { const [r, n] = db.k[k] || [0, 0]; return n ? Math.round((100 * r) / n) : null; };
  const total = () => Object.values(db.k).reduce((a, [r, n]) => [a[0] + r, a[1] + n], [0, 0]);
  const date = () => new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
  const render = (html) => { showOnly('vocab'); root.innerHTML = html; };
  const on = (sel, fn) => root.querySelectorAll(sel).forEach((el) => el.addEventListener('click', fn));
  const topbar = (title, ic = 'back') => `<div class="topbar"><button class="ib" data-back aria-label="${ic === 'x' ? 'ออก' : 'กลับ'}">${icon(ic)}</button>${title}</div>`;
  const ANS = ['ข้อสรุปถูกต้อง', 'ข้อสรุปไม่ถูกต้อง'];
  const body = (q) => `<ol class="lg-prem">${q.prem.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>
    <div class="label">ข้อสรุป</div><p class="lg-concl">${esc(q.concl)}</p>`;

  function home() {
    render(`${topbar('<div class="title">สรุปความ</div>')}
    <main>
      <p class="muted" style="margin:.2rem 0 0">อ่านข้อความ แล้วตัดสินว่าข้อสรุป<b>ถูกต้องตามเหตุผล</b>ไหม · ใช้แค่ข้อความที่ให้ ห้ามใช้ความรู้นอกโจทย์ · สุ่มใหม่ได้ไม่จำกัด</p>
      <div class="h2">โหมด</div>
      <div class="seg">
        <button data-m="learn" aria-pressed="${mode === 'learn'}">ฝึก<br><small>เฉลยทันที · ${N} ข้อ</small></button>
        <button data-m="exam" aria-pressed="${mode === 'exam'}">จับเวลา<br><small>${LIMIT} วิ/ข้อ · เฉลยตอนจบ</small></button>
      </div>
      <div class="h2">แบบโจทย์</div>
      ${Object.entries(KINDS).map(([k, t]) => { const p = k === 'all' ? null : pct(k); return `
      <button class="sess" data-k="${k}">
        <div class="t">${t}</div>
        <div class="m">${{ all: 'สุ่มคละ 3 แบบ', ord: 'มากกว่า/น้อยกว่า · ใครมากที่สุด', cat: 'ทุกตัว · บางตัว · ไม่มีตัวใด', cond: 'ย้อนกลับได้ไหม · ข้อตรงข้าม' }[k]}${p === null ? '' : ` · ถูก ${p}%`}</div>
        ${k === 'all' ? '' : `<div class="meter"><i style="width:${p ?? 0}%"></i></div>`}
      </button>`; }).join('')}
      ${db.hist.length ? `<div class="h2">ล่าสุด</div><ul class="wl">${db.hist.slice(0, 5).map((h) => `<li><div class="wd">${MODE[h.m]} · ${KINDS[h.k]}<div class="th">${h.date} · เฉลี่ย ${h.s} วิ/ข้อ</div></div><span class="sc">${h.r}/${h.n}</span></li>`).join('')}</ul>` : ''}
    </main>`);
    on('[data-m]', (e) => { mode = e.currentTarget.dataset.m; home(); });
    on('[data-k]', (e) => { kind = e.currentTarget.dataset.k; nav(() => play(Array.from({ length: N }, () => LogicGen.make(kind)))); });
  }

  function play(qs) {
    const m = mode, k0 = kind, got = [], secs = [];
    let i = 0, t0, tick;
    const record = (p) => {
      const q = qs[i], ok = p === q.ok, c = (db.k[q.k] ||= [0, 0]);
      c[1]++; if (ok) c[0]++;
      if (!ok) db.miss = [{ t: `${q.prem.join(' / ')} ⇒ ${q.concl}`, a: q.ok, p }, ...db.miss].slice(0, 20);
      got[i] = p; secs[i] = Math.round((Date.now() - t0) / 1000);
      save(); practiced();
      return ok;
    };
    function show() {
      clearInterval(tick);
      if (i >= qs.length) return finish();
      const q = qs[i];
      render(`${topbar(`<div class="sub">${MODE[m]} · ข้อ ${i + 1}/${qs.length}${m === 'exam' ? ` · <span id="lgT">${LIMIT}</span> วิ` : ''}</div><span style="width:2.9rem"></span>`, 'x')}
        <div class="progress"><i style="width:${Math.round((100 * i) / qs.length)}%"></i></div>
        <main>${body(q)}<div id="fb"></div></main>
        <footer><div class="opts">${ANS.map((a, j) => `<button class="opt" data-a="${j}"><span class="bub">${j + 1}</span><span>${a}</span></button>`).join('')}</div></footer>`);
      t0 = Date.now();
      if (m === 'exam') tick = setInterval(() => {
        const left = LIMIT - Math.floor((Date.now() - t0) / 1000);
        if (!$('lgT') || root.hidden) return clearInterval(tick); // ออกจากหน้าไปแล้ว
        $('lgT').textContent = Math.max(0, left);
        if (left <= 0) { record(null); i++; show(); } // หมดเวลา = นับผิด แบบสนามจริงที่ต้องข้าม
      }, 250);
      let done = false;
      on('[data-a]', (e) => {
        if (done) return; done = true;
        const p = e.currentTarget.dataset.a === '0', ok = record(p);
        if (m === 'exam') { i++; return show(); }
        root.querySelectorAll('[data-a]').forEach((b) => { const v = b.dataset.a === '0'; if (v === q.ok) b.classList.add('ok'); else if (v === p) b.classList.add('bad'); });
        if (!ok) navigator.vibrate?.([60, 50, 60]);
        $('fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}" style="margin-top:1rem"><b>${ok ? 'ถูก' : 'ผิด'} · ${ANS[q.ok ? 0 : 1]}</b><span>${esc(q.why)}</span><span class="tip">แตะตรงไหนก็ได้เพื่อไปต่อ</span></div>`;
        root.insertAdjacentHTML('beforeend', '<button class="tapnext" aria-label="ไปข้อต่อไป"></button>');
        root.querySelector('.tapnext').onclick = () => { i++; show(); };
      });
    }
    function finish() {
      const r = qs.filter((q, j) => got[j] === q.ok).length, s = Math.round(secs.reduce((a, b) => a + b, 0) / qs.length);
      db.hist = [{ m, k: k0, r, n: qs.length, s, date: date() }, ...db.hist].slice(0, 50);
      save();
      const miss = qs.map((q, j) => [q, got[j]]).filter(([q, p]) => p !== q.ok);
      nav(() => result(r, s, miss), true);
    }
    function result(r, s, miss) {
      render(`${topbar('<div class="title">จบชุด</div>')}
        <main>
          <p class="muted center" style="margin:.4rem 0 0">${MODE[m]} · ${KINDS[k0]}</p>
          <div class="big-score" style="color:${r / qs.length >= 0.7 ? 'var(--ok)' : 'var(--ink)'}">${r}/${qs.length}</div>
          <p class="center muted">เฉลี่ย ${s} วิ/ข้อ ${s <= LIMIT ? '· ทันเวลาสนามจริง' : `· ช้ากว่าสนามจริง (${LIMIT} วิ)`}</p>
          ${miss.length ? `<div class="h2">ข้อที่ผิด</div>${miss.map(([q, p]) => `<div class="gstep">${body(q)}
            <div class="fb bad"><b>${ANS[q.ok ? 0 : 1]}${p === null ? ' · หมดเวลา' : ''}</b><span>${esc(q.why)}</span></div></div>`).join('')}` : '<p class="center muted">ถูกหมดทุกข้อ</p>'}
        </main>
        <footer><div class="row"><button class="btn" id="done">${icon('check')}เสร็จ</button><button class="btn pri" id="again">${icon('again')}ชุดใหม่</button></div></footer>`);
      on('#done', back);
      on('#again', () => { mode = m; kind = k0; nav(() => play(Array.from({ length: N }, () => LogicGen.make(k0))), true); });
    }
    show();
  }

  return {
    home,
    summary: () => { const [r, n] = total(); return n ? `ทำแล้ว ${n} ข้อ · ถูก ${Math.round((100 * r) / n)}%` : 'สุ่มไม่จำกัด · ตอบ 2 ปุ่ม เหมาะกับบนรถ'; },
    report() {
      if (!db.hist.length) return '';
      return `TGAT2 เหตุผล · สรุปความ: ${db.hist.length} ชุด\n` +
        Object.entries(LogicGen.KINDS).map(([k, t]) => `- ${t}: ${pct(k) ?? '–'}% (${(db.k[k] || [0, 0])[1]} ข้อ)`).join('\n') +
        '\nชุดล่าสุด:\n' + db.hist.slice(0, 10).map((h) => `- ${h.date} ${MODE[h.m]} ${KINDS[h.k]}: ${h.r}/${h.n} · ${h.s} วิ/ข้อ`).join('\n') +
        (db.miss.length ? '\nข้อที่ผิดล่าสุด:\n' + db.miss.slice(0, 8).map((x) => `- ${x.t} · เฉลย ${x.a ? 'ถูก' : 'ไม่ถูก'} ตอบ ${x.p === null ? 'หมดเวลา' : x.p ? 'ถูก' : 'ไม่ถูก'}`).join('\n') : '');
    },
  };
})();
