// TGAT1 Grammar — ประโยคสั้นเติมคำ · แบบฝึกหัด (ไล่ขั้นคิดก่อนตอบ + เฉลยทันที) / วัดความรู้ (ไม่ใบ้ เฉลยตอนจบ)
// ใช้ $, nav, back, esc, icon, store, practiced, showOnly จาก index.html · วาดลง #vocab
const Grammar = (() => {
  const { shuffle } = VocabCore;
  const KEY = 'tgat-gram-v1';
  const ROUND = { learn: 8, test: 10 };
  const LV = ['ผสมทุกด่าน', 'ช่องนี้เป็น V. แท้ไหม', 'หลังคำนี้ใช้รูปไหน', 'ช่องนี้เป็นคำชนิดไหน', 'คำเชื่อมและ clause', 'บุพบทเฉพาะคำ'];
  const SUB = ['สุ่มจากทุกด่าน', 'นับ V. แท้ · tense · passive · ประธานกริยา', 'บุพบท + V-ing · used to · make/let · กริยาคู่', 'noun / adj / adv · -ing/-ed · much/many', 'although/despite · who/which/what · parallel', 'interested in · depend on · famous for'];
  const MODE = { learn: 'แบบฝึกหัด', test: 'วัดความรู้' };
  const root = $('vocab');
  const db = store.get(KEY, null) || { q: {}, hist: [], miss: [] }; // q[ประโยค] = [ถูก, ครั้งที่เจอ]
  db.intro ||= {}; // ด่านที่เคยเปิดคำนำแล้ว
  const save = () => store.set(KEY, db);
  let mode = 'learn';

  const plain = (s) => s.replace(/\{[svo]:([^}]*)\}/g, '$1');
  const BLANK = '<span class="blank cur">&ensp;&ensp;&ensp;&ensp;</span>';
  const question = (x) => esc(plain(x.s)).replace('___', BLANK);
  const colour = (x, fill) => esc(x.s).replace(/\{([svo]):([^}]*)\}/g, '<span class="g-$1">$2</span>').replace('___', fill);
  const LEGEND = '<p class="muted" style="font-size:.82rem;margin:0"><span class="g-s">ประธาน</span> · <span class="g-v">V. แท้</span> · <span class="g-o">กรรม</span></p>';
  const stat = (x) => db.q[plain(x.s)] || [0, 0];
  const inLv = (d) => GRAMMAR.filter((x) => !d || x.d === d);
  const pctOf = (xs) => { let r = 0, n = 0; for (const x of xs) { const [a, b] = stat(x); r += a; n += b; } return n ? Math.round((100 * r) / n) : null; };
  const date = () => new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });

  function render(html) { showOnly('vocab'); root.innerHTML = html; }
  const on = (sel, fn) => root.querySelectorAll(sel).forEach((el) => el.addEventListener('click', fn));
  const topbar = (title, right = '', ic = 'back') =>
    `<div class="topbar"><button class="ib" data-back aria-label="${ic === 'x' ? 'ออก' : 'กลับ'}">${icon(ic)}</button>${title}${right}</div>`;

  function home() {
    render(`
    ${topbar('<div class="title">Grammar</div>')}
    <main>
      <p class="muted" style="margin:.2rem 0 0">ประโยคสั้นเติมคำ 4 ตัวเลือก · แต่งใหม่ ไม่ใช่ข้อสอบจริง</p>
      <div class="h2">โหมด</div>
      <div class="seg">
        <button data-m="learn" aria-pressed="${mode === 'learn'}">แบบฝึกหัด<br><small>ไล่ขั้นคิดก่อนตอบ · ${ROUND.learn} ข้อ</small></button>
        <button data-m="test" aria-pressed="${mode === 'test'}">วัดความรู้<br><small>ไม่ใบ้ เฉลยตอนจบ · ${ROUND.test} ข้อ</small></button>
      </div>
      <div class="h2">เลือกหมวด</div>
      ${TIERS.map(([t, m], i) => `<button class="sess" data-t="${i}"><div class="t">${t}</div><div class="m">${m}</div></button>`).join('')}
      ${db.hist.length ? `<div class="h2">ล่าสุด</div><ul class="wl">${db.hist.slice(0, 5).map((h) => `<li><div class="wd">${MODE[h.m]} · ${LV[h.d]}<div class="th">${h.date}</div></div><span class="sc">${h.r}/${h.n}</span></li>`).join('')}</ul>` : ''}
    </main>`);
    on('[data-m]', (e) => { mode = e.currentTarget.dataset.m; home(); });
    on('[data-t]', (e) => { const i = +e.currentTarget.dataset.t; nav(() => tier(i)); });
  }

  // หมวดความสำคัญ = หัวข้อ ### ลำดับที่ i ในส่วน "ลำดับความสำคัญ" ของ grammar-intro.js · ด่านที่โชว์ = เลขในคอลัมน์ "อยู่ด่าน" ของตาราง
  const introMd = GRAMMAR_INTRO;
  const TIERS = [['ต้องเก็บ', 'ง่าย หรือ ออกเยอะ'], ['ควรเก็บ', 'ปานกลาง หรือ เจอบ้างแต่ไม่เยอะ'], ['เก็บไว้ก็ดี', 'ยาก หรือ ไม่ค่อยเจอ']];
  const loadMd = async () => introMd;
  // บท = แถวในตารางของหมวด: | หัวข้อ | อยู่ด่าน | ทำไม | · d=0 คือยังไม่มีในแอป
  async function tier(i) {
    render(`${topbar(`<div class="title">${TIERS[i][0]}</div>`)}<main><p class="muted">กำลังโหลด…</p></main>`);
    let text;
    try { text = (await loadMd()).split(/^## /m).find((x) => x.startsWith('ลำดับความสำคัญ')).split(/^### /m)[i + 1]; } catch { return toast('โหลดหมวดไม่ได้'); }
    const chs = [...text.matchAll(/^\|([^|\n]*)\|([^|\n]*)\|([^|\n]*)\|/gm)]
      .filter((r) => /^\s*(\d|ไม่มี)/.test(r[2]))
      .map((r) => ({ name: r[1].trim().replace(/\*\*/g, ''), loc: r[2].trim(), why: r[3].trim(), d: +(r[2].match(/^\s*(\d)/) || [0, 0])[1] }));
    const ds = [...new Set(chs.map((c) => c.d).filter(Boolean))].sort();
    render(`
    ${topbar(`<div class="title">${TIERS[i][0]} · ${TIERS[i][1]}</div>`)}
    <main>
      <div class="h2">บทเรียน · ${chs.length} บท</div>
      ${chs.map((c, k) => `
      <button class="sess" data-c="${k}"${c.d ? '' : ' disabled'}>
        <div class="t">${k + 1}. ${esc(c.name)}</div>
        <div class="m">${c.d ? `ด่าน ${esc(c.loc)}` : 'ยังไม่มีในแอป'} · ${inl(c.why)}</div>
      </button>`).join('')}
      <div class="h2">ฝึกด่านที่อยู่ในหมวดนี้ · ${MODE[mode]}</div>
      ${ds.map((d) => { const p = pctOf(inLv(d)); return `
      <button class="sess" data-d="${d}">
        <div class="t">${d}. ${LV[d]}</div>
        <div class="m">${SUB[d]} · ${inLv(d).length} ข้อ${p === null ? '' : ` · ถูก ${p}%`}</div>
        <div class="meter"><i style="width:${p ?? 0}%"></i></div>
      </button>`; }).join('')}
    </main>`);
    on('[data-c]', (e) => { const c = chs[+e.currentTarget.dataset.c]; nav(() => chapter(c)); });
    on('[data-d]', (e) => { const d = +e.currentTarget.dataset.d; nav(() => (mode === 'learn' && !db.intro[d] ? intro(d) : play(d, pick(d)))); });
  }

  // เนื้อหาบท = หัวข้อ ### ในคำนำด่าน d ที่คอลัมน์ "อยู่ด่าน" ชี้ (ขั้น 1–2 / แบบ ก / ข้อยกเว้น)
  function chapter(c) {
    const parts = (introMd.split(/^## /m).find((x) => x.startsWith(`ด่าน ${c.d} `)) || '').split(/^### /m).slice(1);
    const rest = c.loc.slice(1), g = rest.match(/แบบ (\S)/), s = rest.match(/ขั้น (\d)(?:–(\d))?/);
    const keys = g ? [`แบบ ${g[1]}`] : rest.includes('ข้อยกเว้น') ? ['ข้อยกเว้น'] : s ? Array.from({ length: (s[2] || s[1]) - s[1] + 1 }, (_, j) => `ขั้นที่ ${+s[1] + j} `) : null;
    // ไม่ระบุขั้น → เอาหัวข้อย่อยที่มีคำแรกของชื่อบท (เช่น parallel, used to) · ไม่เจอเลย = ทั้งด่าน
    const kw = c.name.split(/ [(+/→]/)[0].toLowerCase();
    const sel = keys ? parts.filter((p) => keys.some((k) => p.startsWith(k))) : parts.filter((p) => p.toLowerCase().includes(kw));
    let body = md((sel.length ? sel : parts).map((p) => '### ' + p).join('\n'));
    if (sel.length) body = body.replaceAll('<details>', '<details open>');
    render(`${topbar(`<div class="title">${esc(c.name)}</div>`)}
    <main>
      <p class="muted" style="font-size:.85rem">ด่าน ${esc(c.loc)} · ${LV[c.d]} · ${inl(c.why)}</p>
      <div class="doc">${body}</div>
      <button class="sess" data-i="${c.d}"><div class="t">อ่านคำนำด่าน ${c.d} ทั้งหมด</div><div class="m">วิธีคิด · ตัดตัวเลือก · ตัวอย่าง · กับดัก</div></button>
    </main>
    <footer><button class="btn pri" id="go">${icon('play')}ฝึกด่าน ${c.d} · ${MODE[mode]}</button></footer>`);
    on('[data-i]', () => nav(() => intro(c.d)));
    on('#go', () => nav(() => play(c.d, pick(c.d))));
  }

  // คำนำมาจาก grammar-intro.js (ไฟล์เดียวกับที่ผู้ใช้ตรวจ) · แบ่งตามหัวข้อ "## " → d=0 ลำดับความสำคัญ, d=1–5 ด่าน
  async function intro(d) {
    render(`${topbar('<div class="title">คำนำ</div>')}<main class="doc"><p class="muted">กำลังโหลด…</p></main>`);
    try { await loadMd(); } catch { return toast('โหลดคำนำไม่ได้'); }
    const sec = introMd.split(/^## /m).find((x) => x.startsWith(d ? `ด่าน ${d} ` : 'ลำดับความสำคัญ')) || '';
    if (d) { db.intro[d] = true; save(); }
    render(`${topbar(`<div class="title">${d ? `ด่าน ${d} · ${LV[d]}` : 'ควรเก็บอะไรก่อน'}</div>`)}
    <main class="doc">${md(sec.slice(sec.indexOf('\n')))}</main>
    ${d ? `<footer><button class="btn pri" id="go">${icon('play')}เริ่มแบบฝึกหัดด่าน ${d}</button></footer>` : ''}`);
    on('#go', () => { mode = 'learn'; nav(() => play(d, pick(d)), true); });
  }

  const inl = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/`(.+?)`/g, '<code>$1</code>');
  // markdown แบบย่อ: ### หัวข้อ, **หนา**, *เอียง*, ตาราง |, - และ 1. (บรรทัดย่อหน้า = ข้อย่อย), > , ---
  function md(src) {
    const out = [];
    let open = '';
    const close = () => { if (open) out.push(open); open = ''; };
    for (const line of src.split('\n')) {
      const t = line.trim(), m = t.match(/^(-|(\d+)\.) (.*)/);
      if (t.startsWith('|')) {
        if (/^[|\s:-]+$/.test(t)) continue;
        if (open !== '</table></div>') { close(); out.push('<div class="tbl"><table>'); open = '</table></div>'; }
        out.push(`<tr>${t.slice(1, -1).split('|').map((c) => `<td>${inl(c.trim())}</td>`).join('')}</tr>`);
      } else if (m && line.startsWith(' ') && open) out.push(`<li class="sub">${inl(m[3])}</li>`);
      else if (m) {
        const tag = m[2] ? 'ol' : 'ul';
        if (open !== `</${tag}>`) { close(); out.push(`<${tag}>`); open = `</${tag}>`; }
        out.push(`<li${m[2] ? ` value="${m[2]}"` : ''}>${inl(m[3])}</li>`);
      } else {
        close();
        // หัวข้อ ### = กดยุบ/ขยายได้ (details) · หัวข้อแรกเปิดไว้
        if (t.startsWith('### ')) out.push(`${out.some((x) => x.startsWith('<details')) ? '</div></details>' : ''}<details${out.length ? '' : ' open'}><summary>${inl(t.slice(4))}</summary><div>`);
        else if (t.startsWith('> ')) out.push(`<blockquote>${inl(t.slice(2))}</blockquote>`);
        else if (t && t !== '---') out.push(`<p>${inl(t)}</p>`);
      }
    }
    close();
    if (out.some((x) => x.startsWith('<details'))) out.push('</div></details>');
    return out.join('');
  }

  // ข้อที่เจอน้อยที่สุดมาก่อน (สุ่มในกลุ่มที่เจอเท่ากัน) → วนครบทุกข้อก่อนจะเจอซ้ำ
  const pick = (d) => shuffle(inLv(d)).sort((a, b) => stat(a)[1] - stat(b)[1]).slice(0, ROUND[mode]);

  function play(d, qs) {
    const m = mode;
    const order = qs.map((x) => shuffle(x.o));
    const got = [];
    let k = 0;

    function record(x, p) {
      const ok = p === x.o[0], c = (db.q[plain(x.s)] ||= [0, 0]);
      c[1]++; if (ok) c[0]++;
      if (!ok) db.miss = [{ s: plain(x.s).replace('___', `[${x.o[0]}]`), p, d: x.d }, ...db.miss].slice(0, 30);
      got[k] = p;
      save(); practiced();
      return ok;
    }
    const head = () => `${topbar(`<div class="sub">${MODE[m]} · ข้อ ${k + 1}/${qs.length}</div>`, '<span style="width:2.9rem"></span>', 'x')}
      <div class="progress"><i style="width:${Math.round((100 * k) / qs.length)}%"></i></div>`;
    const opts = (cut = new Set()) => `<div class="opts">${order[k].map((o, j) => `<button class="opt${cut.has(qs[k].o.indexOf(o)) ? ' cut' : ''}" data-j="${j}"><span class="bub">${j + 1}</span><span>${esc(o)}</span></button>`).join('')}</div>`;

    // วัดความรู้: เห็นแค่ประโยคกับตัวเลือก ตอบแล้วไปข้อต่อไปเลย
    function test() {
      if (k >= qs.length) return finish();
      render(`${head()}<main><p class="gq">${question(qs[k])}</p></main><footer>${opts()}</footer>`);
      on('[data-j]', (e) => { record(qs[k], order[k][+e.currentTarget.dataset.j]); k++; test(); });
    }

    // แบบฝึกหัด: ต้องตอบขั้นคิดครบก่อน ตัวเลือกที่ขัดกับแต่ละขั้นจะจางลง
    function learn() {
      if (k >= qs.length) return finish();
      const x = qs[k], log = [], cut = new Set();
      let shown = false, done = false;
      function draw() {
        const step = log.length, ready = step >= x.st.length;
        render(`${head()}
        <main>
          <p class="gq">${shown ? colour(x, BLANK) : question(x)}</p>${shown ? LEGEND : ''}
          ${x.st.map(([q, a, b, ans], i) => i < step
            ? `<div class="gstep done">${esc(q)}: <b class="${log[i] ? 'r' : 'x'}">${esc([a, b][ans])}</b></div>`
            : i === step ? `<div class="gstep"><div class="label">ขั้น ${i + 1}/${x.st.length} · ${esc(q)}</div><div class="row"><button class="btn sm" data-s="0">${esc(a)}</button><button class="btn sm" data-s="1">${esc(b)}</button></div></div>` : '').join('')}
          ${ready ? '<p class="muted" id="pickHint" style="font-size:.88rem">เลือกคำตอบด้านล่าง</p>' : ''}
          <div id="fb"></div>
        </main>
        <footer>${opts(cut)}</footer>`);
        on('[data-s]', (e) => {
          const s = x.st[step], ok = +e.currentTarget.dataset.s === s[3];
          if (!ok) { shown = true; navigator.vibrate?.(60); } // ตอบขั้นผิด → เปิดสีโครงประโยคให้ดูก่อนตอบ
          log.push(ok); s[4].forEach((i) => cut.add(i)); draw();
        });
        on('[data-j]', (e) => {
          if (done) return;
          if (!ready) return toast('ตอบขั้นคิดข้างบนให้ครบก่อน');
          done = true;
          const p = order[k][+e.currentTarget.dataset.j], ok = record(x, p);
          root.querySelectorAll('[data-j]').forEach((b) => { const o = order[k][+b.dataset.j]; if (o === x.o[0]) b.classList.add('ok'); else if (o === p) b.classList.add('bad'); });
          if (!ok) navigator.vibrate?.([60, 50, 60]);
          root.querySelector('.gq').innerHTML = colour(x, `<span class="blank ${ok ? 'ok' : 'bad'}">${esc(x.o[0])}</span>`);
          if (!shown) root.querySelector('.gq').insertAdjacentHTML('afterend', LEGEND);
          $('pickHint').remove();
          $('fb').innerHTML = explain(x, p);
          root.querySelector('main').scrollTop = 0;
          root.insertAdjacentHTML('beforeend', '<button class="tapnext" aria-label="ไปข้อต่อไป"></button>');
          root.querySelector('.tapnext').onclick = () => { k++; learn(); };
        });
      }
      draw();
    }

    function finish() {
      const r = qs.filter((x, i) => got[i] === x.o[0]).length;
      db.hist = [{ m, d, r, n: qs.length, date: date() }, ...db.hist].slice(0, 50);
      save();
      nav(() => result(d, m, qs, got, r), true);
    }
    m === 'test' ? test() : learn();
  }

  const explain = (x, p) => `<div class="fb ${p === x.o[0] ? 'ok' : 'bad'}" style="margin-top:.8rem">
    <b>${esc(x.r)}</b>
    ${p === x.o[0] ? '' : `<span class="tip">ตอบ ${esc(p)}: ${esc(x.w[x.o.indexOf(p) - 1])}</span>`}
    <span class="tip">แตะตรงไหนก็ได้เพื่อไปต่อ</span></div>`;

  function result(d, m, qs, got, r) {
    const miss = qs.map((x, i) => [x, got[i]]).filter(([x, p]) => p !== x.o[0]);
    render(`
    ${topbar('<div class="title">จบชุด</div>')}
    <main>
      <p class="muted center" style="margin:.4rem 0 0">${MODE[m]} · ${LV[d]}</p>
      <div class="big-score" style="color:${r / qs.length >= 0.7 ? 'var(--ok)' : 'var(--ink)'}">${r}/${qs.length}</div>
      ${miss.length ? `<div class="h2">ข้อที่ผิด</div>${LEGEND}${miss.map(([x, p]) => `
        <div class="gstep"><p class="gq" style="margin:0">${colour(x, `<span class="blank ok">${esc(x.o[0])}</span>`)}</p>
        <div class="fb bad"><b>${esc(x.r)}</b><span class="tip">ตอบ ${esc(p)}: ${esc(x.w[x.o.indexOf(p) - 1])}</span></div></div>`).join('')}` : '<p class="center muted">ถูกหมดทุกข้อ</p>'}
    </main>
    <footer><div class="row"><button class="btn" id="done">${icon('check')}เสร็จ</button><button class="btn pri" id="again">${icon('again')}ชุดใหม่</button></div></footer>`);
    on('#done', back);
    on('#again', () => { mode = m; nav(() => play(d, pick(d)), true); });
  }

  return {
    home,
    summary: () => (db.hist.length ? `ทำแล้ว ${db.hist.length} ชุด · ถูก ${pctOf(GRAMMAR)}%` : `${GRAMMAR.length} ข้อ · ประโยคสั้นเติมคำ`),
    report() {
      if (!db.hist.length) return '';
      return `TGAT1 Grammar (ประโยคสั้นเติมคำ): ${db.hist.length} ชุด\n` +
        [1, 2, 3, 4, 5].map((d) => `- ด่าน ${d} ${LV[d]}: ${pctOf(inLv(d)) ?? '–'}%`).join('\n') +
        '\nชุดล่าสุด:\n' + db.hist.slice(0, 10).map((h) => `- ${h.date} ${MODE[h.m]} ${LV[h.d]}: ${h.r}/${h.n}`).join('\n') +
        (db.miss.length ? '\nข้อที่ผิดล่าสุด:\n' + db.miss.slice(0, 10).map((x) => `- ${x.s} · ตอบ ${x.p}`).join('\n') : '');
    },
  };
})();
