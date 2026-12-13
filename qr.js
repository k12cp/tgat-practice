// TGAT1 Question–Response — เลือกคำตอบ/คำถามที่เข้ากัน 4 ตัวเลือก · คลังโจทย์ qrbank.js
// ใช้ $, nav, back, esc, icon, store, practiced, showOnly จาก index.html · วาดลง #vocab
const QResp = (() => {
  const { shuffle } = VocabCore;
  const KEY = 'tgat-qr-v1', N = 10;
  const MODE = { learn: 'ฝึก', test: 'วัดความรู้' };
  const ASK = { qr: 'เลือกคำตอบที่เหมาะสม', rq: 'คำตอบนี้ตอบคำถามข้อไหน' };
  const root = $('vocab');
  const db = store.get(KEY, null) || { q: {}, hist: [], miss: [] }; // q[โจทย์] = [ถูก, ครั้งที่เจอ]
  const save = () => store.set(KEY, db);
  let mode = 'learn';
  const stat = (x) => db.q[x.s] || [0, 0];
  const pct = () => { let r = 0, n = 0; for (const x of QR) { const [a, b] = stat(x); r += a; n += b; } return n ? Math.round((100 * r) / n) : null; };
  const date = () => new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
  const render = (html) => { showOnly('vocab'); root.innerHTML = html; };
  const on = (sel, fn) => root.querySelectorAll(sel).forEach((el) => el.addEventListener('click', fn));
  const topbar = (title, ic = 'back') => `<div class="topbar"><button class="ib" data-back aria-label="${ic === 'x' ? 'ออก' : 'กลับ'}">${icon(ic)}</button>${title}</div>`;
  // ข้อที่ยังไม่เคยเจอก่อน แล้วข้อที่ถูกน้อยสุด
  const pick = (only) => shuffle(QR.filter((x) => !only || db.miss.includes(x.s)))
    .sort((a, b) => stat(a)[1] - stat(b)[1] || stat(a)[0] / (stat(a)[1] || 1) - stat(b)[0] / (stat(b)[1] || 1)).slice(0, N);
  const prompt = (x) => `<div class="label">${ASK[x.t]}</div><p class="lg-concl">${esc(x.s)}</p>`;
  const explain = (x, p) => `<div class="fb ${p === x.o[0] ? 'ok' : 'bad'}" style="margin-top:1rem"><b>${esc(x.r)}</b>${p === x.o[0] ? '' : `<span class="tip">ตอบ "${esc(p)}": ${esc(x.w[x.o.indexOf(p) - 1])}</span>`}</div>`;

  function home() {
    const seen = QR.filter((x) => stat(x)[1]).length, p = pct();
    render(`${topbar('<div class="title">Question–Response</div>')}
    <main>
      <p class="muted" style="margin:.2rem 0 0">สนามจริง 10 ข้อ · มีทั้งให้คำถามเลือกคำตอบ และ<b>ให้คำตอบเลือกคำถาม</b> · กับดัก: ตัวเลือกที่ใช้คำซ้ำกับโจทย์ / แปลสำนวนตรงตัว · แต่งใหม่ ไม่ใช่ข้อสอบจริง</p>
      <div class="h2">โหมด</div>
      <div class="seg">
        <button data-m="learn" aria-pressed="${mode === 'learn'}">ฝึก<br><small>เฉลยทันที · ${N} ข้อ</small></button>
        <button data-m="test" aria-pressed="${mode === 'test'}">วัดความรู้<br><small>เฉลยตอนจบ · ${N} ข้อ</small></button>
      </div>
      <div class="h2">เริ่ม</div>
      <button class="sess" data-go="all"><div class="t">ชุดใหม่</div><div class="m">ข้อที่ยังไม่เคยเจอก่อน · เจอแล้ว ${seen}/${QR.length} ข้อ${p === null ? '' : ` · ถูก ${p}%`}</div><div class="meter"><i style="width:${(100 * seen) / QR.length}%"></i></div></button>
      <button class="sess" data-go="miss"${db.miss.length ? '' : ' disabled'}><div class="t">ทวนข้อที่เคยผิด</div><div class="m">${db.miss.length ? `${db.miss.length} ข้อ` : 'ยังไม่มี'}</div></button>
      ${db.hist.length ? `<div class="h2">ล่าสุด</div><ul class="wl">${db.hist.slice(0, 5).map((h) => `<li><div class="wd">${MODE[h.m]}<div class="th">${h.date}</div></div><span class="sc">${h.r}/${h.n}</span></li>`).join('')}</ul>` : ''}
    </main>`);
    on('[data-m]', (e) => { mode = e.currentTarget.dataset.m; home(); });
    on('[data-go]', (e) => nav(() => play(pick(e.currentTarget.dataset.go === 'miss'))));
  }

  function play(qs) {
    const m = mode, order = qs.map((x) => shuffle(x.o)), got = [];
    let k = 0;
    function show() {
      if (k >= qs.length) return finish();
      const x = qs[k];
      render(`${topbar(`<div class="sub">${MODE[m]} · ข้อ ${k + 1}/${qs.length}</div><span style="width:2.9rem"></span>`, 'x')}
        <div class="progress"><i style="width:${Math.round((100 * k) / qs.length)}%"></i></div>
        <main>${prompt(x)}<div id="fb"></div></main>
        <footer><div class="opts">${order[k].map((o, j) => `<button class="opt" data-j="${j}"><span class="bub">${j + 1}</span><span>${esc(o)}</span></button>`).join('')}</div></footer>`);
      let done = false;
      on('[data-j]', (e) => {
        if (done) return; done = true;
        const p = order[k][+e.currentTarget.dataset.j], ok = p === x.o[0], c = (db.q[x.s] ||= [0, 0]);
        c[1]++; if (ok) c[0]++;
        db.miss = ok ? db.miss.filter((s) => s !== x.s) : [x.s, ...db.miss.filter((s) => s !== x.s)]; // ตอบถูกแล้วออกจากกองทวน
        got[k] = p; save(); practiced();
        if (m === 'test') { k++; return show(); }
        root.querySelectorAll('[data-j]').forEach((b) => { const o = order[k][+b.dataset.j]; if (o === x.o[0]) b.classList.add('ok'); else if (o === p) b.classList.add('bad'); });
        if (!ok) navigator.vibrate?.([60, 50, 60]);
        $('fb').innerHTML = explain(x, p) + '<p class="tip muted" style="font-size:.88rem">แตะตรงไหนก็ได้เพื่อไปต่อ</p>';
        root.insertAdjacentHTML('beforeend', '<button class="tapnext" aria-label="ไปข้อต่อไป"></button>');
        root.querySelector('.tapnext').onclick = () => { k++; show(); };
      });
    }
    function finish() {
      const r = qs.filter((x, i) => got[i] === x.o[0]).length;
      db.hist = [{ m, r, n: qs.length, date: date() }, ...db.hist].slice(0, 50);
      save();
      nav(() => result(r), true);
    }
    function result(r) {
      const miss = qs.map((x, i) => [x, got[i]]).filter(([x, p]) => p !== x.o[0]);
      render(`${topbar('<div class="title">จบชุด</div>')}
      <main>
        <p class="muted center" style="margin:.4rem 0 0">${MODE[m]}</p>
        <div class="big-score" style="color:${r / qs.length >= 0.7 ? 'var(--ok)' : 'var(--ink)'}">${r}/${qs.length}</div>
        ${miss.length ? `<div class="h2">ข้อที่ผิด</div>${miss.map(([x, p]) => `<div class="gstep">${prompt(x)}<p style="margin:0">เฉลย: <b>${esc(x.o[0])}</b></p>${explain(x, p)}</div>`).join('')}` : '<p class="center muted">ถูกหมดทุกข้อ</p>'}
      </main>
      <footer><div class="row"><button class="btn" id="done">${icon('check')}เสร็จ</button><button class="btn pri" id="again">${icon('again')}ชุดใหม่</button></div></footer>`);
      on('#done', back);
      on('#again', () => { mode = m; nav(() => play(pick(false)), true); });
    }
    show();
  }

  return {
    home,
    summary: () => (db.hist.length ? `ทำแล้ว ${db.hist.length} ชุด · ถูก ${pct()}%` : `${QR.length} ข้อ · สำนวนพูด + กับดักคำซ้ำ`),
    report() {
      if (!db.hist.length) return '';
      const byS = Object.fromEntries(QR.map((x) => [x.s, x]));
      return `TGAT1 Question–Response: ${db.hist.length} ชุด · ถูก ${pct()}%\nชุดล่าสุด:\n` +
        db.hist.slice(0, 10).map((h) => `- ${h.date} ${MODE[h.m]}: ${h.r}/${h.n}`).join('\n') +
        (db.miss.length ? '\nข้อที่ยังผิดอยู่:\n' + db.miss.slice(0, 10).map((s) => `- ${s} → ${byS[s]?.o[0] ?? '?'}`).join('\n') : '');
    },
  };
})();
