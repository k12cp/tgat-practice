// ตรวจคะแนน TGAT — กระดาษคำตอบ: ฝนเฉลย + ฝนคำตอบ แล้วตรวจ · ข้อที่ไม่มีเฉลยไม่นับ (ตรวจชุดย่อยได้)
// ใช้ $, nav, back, esc, icon, store, practiced, showOnly, toast จาก index.html · วาดลง #vocab
const Grade = (() => {
  const KEY = 'tgat-grade-v1';
  const PARTS = {
    t1: { name: 'TGAT1 อังกฤษ', n: 60, k: 4, secs: [['Speaking', 1, 30], ['Reading', 31, 60]] },
    t2: { name: 'TGAT2 เหตุผล', n: 80, k: 5, secs: [['ภาษา', 1, 20], ['ตัวเลข', 21, 40], ['มิติ', 41, 60], ['เหตุผล', 61, 80]] },
    t3: { name: 'TGAT3 สมรรถนะ', n: 60, k: 4, secs: [['คุณค่า', 1, 15], ['แก้ปัญหา', 16, 30], ['อารมณ์', 31, 45], ['พลเมือง', 46, 60]] },
  };
  const root = $('vocab');
  const db = store.get(KEY, null) || { sheets: {}, hist: [] };
  const save = () => store.set(KEY, db);
  const sheet = (p) => (db.sheets[p] ||= { id: Date.now(), key: [], ans: [] });
  const date = () => new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
  const fmt = (x) => String(Math.round(x * 100) / 100);
  const filled = (a, n) => a.slice(0, n).filter(Boolean).length;
  const render = (html) => { showOnly('vocab'); root.innerHTML = html; };
  const on = (sel, fn) => root.querySelectorAll(sel).forEach((el) => el.addEventListener('click', fn));
  const topbar = (title) => `<div class="topbar"><button class="ib" data-back aria-label="กลับ">${icon('back')}</button>${title}</div>`;

  // ตรวจ: นับเฉพาะข้อที่มีเฉลย · ไม่ตอบ = ผิด (ไม่มีติดลบ)
  function score(p, s) {
    const P = PARTS[p], items = [];
    for (let i = 0; i < P.n; i++) if (s.key[i]) items.push({ i: i + 1, k: s.key[i], a: s.ans[i] || 0, ok: s.ans[i] === s.key[i] });
    const r = items.filter((x) => x.ok).length;
    const secs = P.secs.map(([name, a, b]) => { const xs = items.filter((x) => x.i >= a && x.i <= b); return { name, r: xs.filter((x) => x.ok).length, n: xs.length }; });
    return { r, n: items.length, pct: items.length ? (100 * r) / items.length : 0, secs, wrong: items.filter((x) => !x.ok) };
  }

  function home() {
    render(`${topbar('<div class="title">ตรวจคะแนน TGAT</div>')}
    <main>
      <p class="muted" style="margin:.2rem 0 0">ฝนเฉลยกับคำตอบลงกระดาษในแอป แล้วกดตรวจ · ข้อที่ไม่ใส่เฉลยจะไม่นับ จึงตรวจชุดย่อย (เช่น 20 ข้อแรก) ได้</p>
      <div class="h2">เลือกพาร์ต</div>
      ${Object.entries(PARTS).map(([p, P]) => { const s = sheet(p); return `<button class="sess" data-p="${p}"><div class="t">${P.name}</div><div class="m">${P.n} ข้อ · ${P.k} ตัวเลือก · เฉลย ${filled(s.key, P.n)} · ตอบ ${filled(s.ans, P.n)}</div></button>`; }).join('')}
      ${db.hist.length ? `<div class="h2">ผลล่าสุด</div><ul class="wl">${db.hist.slice(0, 8).map((h) => `<li><div class="wd">${PARTS[h.p].name}<div class="th">${h.date} · ถูก ${h.r}/${h.n}</div></div><span class="sc">${fmt(h.pct)}</span></li>`).join('')}</ul>` : ''}
    </main>`);
    on('[data-p]', (e) => nav(() => edit(e.currentTarget.dataset.p)));
  }

  let mode = 'ans'; // 'key' = ฝนเฉลย, 'ans' = ฝนคำตอบ
  function edit(p) {
    const P = PARTS[p], s = sheet(p);
    const row = (i) => `<div class="gr-row" data-i="${i}"><span class="gr-n">${i + 1}</span>${Array.from({ length: P.k }, (_, j) => `<button class="gr-b" data-j="${j + 1}" aria-label="ข้อ ${i + 1} ตัวเลือก ${j + 1}">${j + 1}</button>`).join('')}</div>`;
    render(`${topbar(`<div class="title">${P.name}</div><span class="sub" id="grCount"></span><button class="ib" id="grClear" aria-label="ล้าง">${icon('trash')}</button>`)}
    <main>
      <div class="field" style="margin-bottom:.8rem">
        <label class="label" for="grType" id="grTypeLbl"></label>
        <div class="row" style="align-items:stretch"><input type="text" id="grType" inputmode="numeric" autocomplete="off" placeholder="เช่น 2413 3121 … (ข้ามข้อด้วย - หรือ 0)" style="flex:3"><button class="btn sm" id="grFill" style="flex:1">ใส่</button></div>
      </div>
      <div id="grSheet" class="gr-sheet">${P.secs.map(([name, a, b]) => `<div class="h2">${name} · ข้อ ${a}–${b}</div>${Array.from({ length: b - a + 1 }, (_, x) => row(a - 1 + x)).join('')}`).join('')}</div>
    </main>
    <footer>
      <div class="seg" role="group" aria-label="กำลังฝน"><button data-m="ans">ฝนคำตอบ</button><button data-m="key">ฝนเฉลย</button></div>
      <button class="btn pri" id="grCheck">${icon('check')}ตรวจคะแนน</button>
    </footer>`);
    const sh = $('grSheet');
    function paint() {
      const arr = s[mode];
      sh.className = 'gr-sheet ' + mode;
      sh.querySelectorAll('.gr-row').forEach((r) => { const v = arr[+r.dataset.i] || 0; r.querySelectorAll('.gr-b').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.j === v)); });
      root.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.m === mode));
      $('grCount').textContent = `เฉลย ${filled(s.key, P.n)} · ตอบ ${filled(s.ans, P.n)}`;
      $('grTypeLbl').textContent = `พิมพ์${mode === 'key' ? 'เฉลย' : 'คำตอบ'}รวดเดียว (เริ่มข้อ 1)`;
      $('grCheck').disabled = !filled(s.key, P.n);
    }
    sh.addEventListener('click', (e) => {
      const b = e.target.closest('.gr-b'); if (!b) return;
      const i = +b.closest('.gr-row').dataset.i, j = +b.dataset.j, arr = s[mode];
      arr[i] = arr[i] === j ? 0 : j; // แตะซ้ำ = ลบ
      save(); paint();
    });
    on('[data-m]', (e) => { mode = e.currentTarget.dataset.m; paint(); });
    on('#grFill', () => {
      const t = $('grType').value.replace(/\s/g, '');
      if (!t) return;
      const arr = s[mode];
      [...t].slice(0, P.n).forEach((c, i) => { const v = +c; arr[i] = v >= 1 && v <= P.k ? v : 0; });
      $('grType').value = ''; save(); paint();
      toast(`ใส่${mode === 'key' ? 'เฉลย' : 'คำตอบ'} ${Math.min(t.length, P.n)} ข้อแล้ว`);
    });
    on('#grClear', () => {
      const what = mode === 'key' ? 'เฉลย' : 'คำตอบ';
      if (!confirm(`ล้าง${what}ทั้งหมดของ ${P.name}?`)) return;
      s[mode] = []; if (mode === 'ans') s.id = Date.now(); // ล้างคำตอบ = เริ่มรอบใหม่ ผลไม่ทับรอบเดิม
      save(); paint();
    });
    on('#grCheck', () => {
      const res = score(p, s);
      // ตรวจซ้ำรอบเดิม (แก้แล้วกดใหม่) = แทนผลเดิม ไม่เพิ่มแถว
      const h = { p, sid: s.id, date: date(), r: res.r, n: res.n, pct: res.pct, wrong: res.wrong.map((x) => x.i) };
      db.hist = [h, ...db.hist.filter((x) => !(x.p === p && x.sid === s.id))].slice(0, 50);
      save(); practiced();
      nav(() => result(p, res));
    });
    paint();
  }

  function result(p, res) {
    const P = PARTS[p], s = sheet(p);
    render(`${topbar(`<div class="title">ผลตรวจ ${P.name}</div>`)}
    <main>
      <div class="big-score" style="color:${res.pct >= 70 ? 'var(--ok)' : 'var(--ink)'}">${fmt(res.pct)}</div>
      <p class="muted center" style="margin:0">คะแนนเทียบเต็ม 100 · ถูก ${res.r} จาก ${res.n} ข้อ${res.n < P.n ? ` (ตรวจ ${res.n}/${P.n} ข้อ)` : ''}</p>
      <div class="stats" style="margin-top:1.2rem;grid-template-columns:repeat(${res.secs.length},1fr)">${res.secs.map((x) => `<div class="stat"><b>${x.n ? `${x.r}/${x.n}` : '–'}</b><span>${x.name}</span></div>`).join('')}</div>
      ${p === 't3' ? '<p class="tip muted" style="font-size:.85rem">TGAT3 ตรวจแบบ 1 ข้อ 1 คำตอบ — ข้อเลือกหลายตัว (0.25/ตัว) หรือคะแนนลดหลั่นให้ปรับเองตามเฉลย</p>' : ''}
      <div class="h2">ข้อที่ผิด / ไม่ได้ตอบ (${res.wrong.length})</div>
      ${res.wrong.length ? `<ul class="wl">${res.wrong.map((x) => `<li><span class="gr-x" aria-hidden="true">${icon('x')}</span><div class="wd">ข้อ <b class="gr-mono">${x.i}</b></div><span class="sc">${x.a ? `ตอบ ${x.a}` : 'ไม่ได้ตอบ'} · เฉลย <b style="color:var(--ok)">${x.k}</b></span></li>`).join('')}</ul>` : '<p class="center muted">ถูกหมดทุกข้อ</p>'}
    </main>
    <footer><div class="row"><button class="btn" id="grEdit">${icon('back')}กลับไปแก้</button><button class="btn pri" id="grNew">${icon('again')}รอบใหม่</button></div></footer>`);
    on('#grEdit', back);
    on('#grNew', () => {
      if (!confirm('ล้างคำตอบ (เก็บเฉลยไว้) แล้วเริ่มรอบใหม่?')) return;
      s.ans = []; s.id = Date.now(); save(); mode = 'ans';
      nav(() => edit(p), true);
    });
  }

  return {
    home,
    summary: () => (db.hist.length ? `ตรวจแล้ว ${db.hist.length} รอบ · ล่าสุด ${PARTS[db.hist[0].p].name} ${fmt(db.hist[0].pct)}` : 'ฝนเฉลย + คำตอบ แล้วตรวจให้'),
    report() {
      if (!db.hist.length) return '';
      return 'ตรวจคะแนน TGAT (กระดาษคำตอบ):\n' + db.hist.slice(0, 10).map((h) => `- ${h.date} ${PARTS[h.p].name}: ${fmt(h.pct)}/100 (ถูก ${h.r}/${h.n})${h.wrong.length ? ` ผิดข้อ ${h.wrong.join(', ')}` : ''}`).join('\n');
    },
    _score: score, // ให้ไฟล์ทดสอบเรียก
  };
})();
if (typeof module !== 'undefined') module.exports = Grade;
