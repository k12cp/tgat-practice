// TGAT1 Long conversation — บทสนทนา 5 ช่อง ช่องละ 4 ตัวเลือก · ชุดละ 2 บท (= 10 ข้อแบบสนามจริง) · คลัง lcbank.js
// ใช้ $, nav, back, esc, icon, store, practiced, showOnly จาก index.html · วาดลง #vocab
const LongConv = (() => {
  const { shuffle } = VocabCore;
  const KEY = 'tgat-lc-v1', PER = 2;
  const MODE = { learn: 'ฝึก', test: 'วัดความรู้' };
  const root = $('vocab');
  const db = store.get(KEY, null) || { d: {}, hist: [], miss: [] }; // d[สถานการณ์] = [ช่องที่ถูก, ช่องที่เจอ]
  const save = () => store.set(KEY, db);
  let mode = 'learn';
  const stat = (x) => db.d[x.t] || [0, 0];
  const pct = () => { let r = 0, n = 0; for (const x of LC) { const [a, b] = stat(x); r += a; n += b; } return n ? Math.round((100 * r) / n) : null; };
  const date = () => new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
  const render = (html) => { showOnly('vocab'); root.innerHTML = html; };
  const on = (sel, fn) => root.querySelectorAll(sel).forEach((el) => el.addEventListener('click', fn));
  const topbar = (title, ic = 'back') => `<div class="topbar"><button class="ib" data-back aria-label="${ic === 'x' ? 'ออก' : 'กลับ'}">${icon(ic)}</button>${title}</div>`;
  // บทที่ยังไม่เคยเจอก่อน แล้วบทที่ถูกน้อยสุด
  const pick = (only) => shuffle(LC.filter((x) => !only || db.miss.includes(x.t)))
    .sort((a, b) => stat(a)[1] - stat(b)[1] || stat(a)[0] / (stat(a)[1] || 1) - stat(b)[0] / (stat(b)[1] || 1)).slice(0, PER);

  // วาดบทสนทนา: got[i] = ตัวเลือกที่ตอบช่อง i · cur = ช่องที่กำลังถาม · reveal = ระบายถูก/ผิด
  function dialogue(x, got, cur, reveal) {
    let i = -1;
    const blank = () => {
      i++;
      const a = x.b[i].o[0];
      if (got[i] === undefined) return `<span class="blank${i === cur ? ' cur' : ''}"><i>${i + 1}</i>&ensp;&ensp;&ensp;&ensp;</span>`;
      if (!reveal) return `<span class="blank pick"><i>${i + 1}</i>${esc(got[i])}</span>`;
      return `<span class="blank ${got[i] === a ? 'ok' : 'bad'}"><i>${i + 1}</i>${esc(a)}</span>`;
    };
    return `<div class="label" style="margin-top:.4rem">Situation</div><p class="lc-sit">${esc(x.t)}</p>` +
      x.l.map((s) => { const c = s.indexOf(': '); return `<p class="lc-line"><b>${esc(s.slice(0, c))}</b>${esc(s.slice(c + 2)).split('___').reduce((acc, part) => acc + blank() + part)}</p>`; }).join('');
  }
  const explain = (b, p) => `<div class="fb ${p === b.o[0] ? 'ok' : 'bad'}" style="margin-top:1rem"><b>${esc(b.r)}</b>${p === b.o[0] ? '' : `<span class="tip">ตอบ "${esc(p)}": ${esc(b.w[b.o.indexOf(p) - 1])}</span>`}</div>`;

  function home() {
    const seen = LC.filter((x) => stat(x)[1]).length, p = pct();
    render(`${topbar('<div class="title">Long conversation</div>')}
    <main>
      <p class="muted" style="margin:.2rem 0 0">สนามจริง 2 บท × 5 ข้อ · ช่องเป็น idiom / คำเชื่อม / ประโยคตอบโต้ทั้งประโยค · เบาะแสมักอยู่ใน<b>บรรทัดหลังช่อง</b> · แต่งใหม่ ไม่ใช่ข้อสอบจริง</p>
      <div class="h2">โหมด</div>
      <div class="seg">
        <button data-m="learn" aria-pressed="${mode === 'learn'}">ฝึก<br><small>เฉลยทีละช่อง</small></button>
        <button data-m="test" aria-pressed="${mode === 'test'}">วัดความรู้<br><small>เฉลยตอนจบ</small></button>
      </div>
      <div class="h2">เริ่ม</div>
      <button class="sess" data-go="all"><div class="t">ชุดใหม่ ${PER} บท</div><div class="m">บทที่ยังไม่เคยเจอก่อน · เจอแล้ว ${seen}/${LC.length} บท${p === null ? '' : ` · ถูก ${p}%`}</div><div class="meter"><i style="width:${(100 * seen) / LC.length}%"></i></div></button>
      <button class="sess" data-go="miss"${db.miss.length ? '' : ' disabled'}><div class="t">ทวนบทที่เคยผิด</div><div class="m">${db.miss.length ? `${db.miss.length} บท` : 'ยังไม่มี'}</div></button>
      ${db.hist.length ? `<div class="h2">ล่าสุด</div><ul class="wl">${db.hist.slice(0, 5).map((h) => `<li><div class="wd">${MODE[h.m]}<div class="th">${h.date}</div></div><span class="sc">${h.r}/${h.n}</span></li>`).join('')}</ul>` : ''}
    </main>`);
    on('[data-m]', (e) => { mode = e.currentTarget.dataset.m; home(); });
    on('[data-go]', (e) => nav(() => play(pick(e.currentTarget.dataset.go === 'miss'))));
  }

  function play(ds) {
    const m = mode, order = ds.map((x) => x.b.map((b) => shuffle(b.o))), got = ds.map(() => []);
    const total = ds.length * 5;
    let d = 0, k = 0;
    function show() {
      if (k >= 5) { k = 0; d++; }
      if (d >= ds.length) return finish();
      const x = ds[d], n = d * 5 + k;
      render(`${topbar(`<div class="sub">${MODE[m]} · บท ${d + 1}/${ds.length} · ข้อ ${n + 1}/${total}</div><span style="width:2.9rem"></span>`, 'x')}
        <div class="progress"><i style="width:${Math.round((100 * n) / total)}%"></i></div>
        <main>${dialogue(x, got[d], k, m === 'learn')}<div id="fb"></div></main>
        <footer><div class="opts">${order[d][k].map((o, j) => `<button class="opt" data-j="${j}"><span class="bub">${j + 1}</span><span>${esc(o)}</span></button>`).join('')}</div></footer>`);
      root.querySelector('.blank.cur')?.scrollIntoView({ block: 'center' });
      let done = false;
      on('[data-j]', (e) => {
        if (done) return; done = true;
        const b = x.b[k], p = order[d][k][+e.currentTarget.dataset.j], ok = p === b.o[0], c = (db.d[x.t] ||= [0, 0]);
        c[1]++; if (ok) c[0]++;
        got[d][k] = p; save(); practiced();
        if (m === 'test') { k++; return show(); }
        root.querySelectorAll('[data-j]').forEach((el) => { const o = order[d][k][+el.dataset.j]; if (o === b.o[0]) el.classList.add('ok'); else if (o === p) el.classList.add('bad'); });
        if (!ok) navigator.vibrate?.([60, 50, 60]);
        root.querySelector('main').innerHTML = dialogue(x, got[d], -1, true) + '<div id="fb"></div>';
        $('fb').innerHTML = explain(b, p) + '<p class="tip muted" style="font-size:.88rem">แตะตรงไหนก็ได้เพื่อไปต่อ</p>';
        $('fb').scrollIntoView({ block: 'end' });
        root.insertAdjacentHTML('beforeend', '<button class="tapnext" aria-label="ไปข้อต่อไป"></button>');
        root.querySelector('.tapnext').onclick = () => { k++; show(); };
      });
    }
    function finish() {
      let r = 0;
      ds.forEach((x, i) => {
        const bad = x.b.some((b, j) => got[i][j] !== b.o[0]);
        r += x.b.filter((b, j) => got[i][j] === b.o[0]).length;
        db.miss = bad ? [x.t, ...db.miss.filter((t) => t !== x.t)] : db.miss.filter((t) => t !== x.t); // ถูกหมดทั้งบทแล้วออกจากกองทวน
      });
      db.hist = [{ m, r, n: total, date: date() }, ...db.hist].slice(0, 50);
      save();
      nav(() => result(r), true);
    }
    function result(r) {
      render(`${topbar('<div class="title">จบชุด</div>')}
      <main>
        <p class="muted center" style="margin:.4rem 0 0">${MODE[m]}</p>
        <div class="big-score" style="color:${r / total >= 0.7 ? 'var(--ok)' : 'var(--ink)'}">${r}/${total}</div>
        ${ds.map((x, i) => {
          const miss = x.b.map((b, j) => [b, got[i][j], j]).filter(([b, p]) => p !== b.o[0]);
          return `<div class="gstep">${dialogue(x, got[i], -1, true)}${miss.map(([b, p, j]) => `<p style="margin:.8rem 0 0">ช่อง ${j + 1} เฉลย: <b>${esc(b.o[0])}</b></p>${explain(b, p)}`).join('')}</div>`;
        }).join('')}
      </main>
      <footer><div class="row"><button class="btn" id="done">${icon('check')}เสร็จ</button><button class="btn pri" id="again">${icon('again')}ชุดใหม่</button></div></footer>`);
      on('#done', back);
      on('#again', () => { mode = m; nav(() => play(pick(false)), true); });
    }
    show();
  }

  return {
    home,
    summary: () => (db.hist.length ? `ทำแล้ว ${db.hist.length} ชุด · ถูก ${pct()}%` : `${LC.length} บท · idiom + คำเชื่อม + ประโยคตอบโต้`),
    report() {
      if (!db.hist.length) return '';
      return `TGAT1 Long conversation: ${db.hist.length} ชุด · ถูก ${pct()}%\nชุดล่าสุด:\n` +
        db.hist.slice(0, 10).map((h) => `- ${h.date} ${MODE[h.m]}: ${h.r}/${h.n}`).join('\n') +
        (db.miss.length ? '\nบทที่ยังผิดอยู่:\n' + db.miss.slice(0, 10).map((t) => `- ${t}`).join('\n') : '');
    },
  };
})();
