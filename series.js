// TGAT2 อนุกรมตัวเลข — ใช้ตัวสร้างโจทย์จาก gen.js (QuizGen) · ใช้ $, store, nav, back, showOnly จาก index.html
const Series = (() => {
  const G = QuizGen;
  const LV = { 0: 'สุ่ม', 1: 'ง่าย', 2: 'กลาง', 3: 'ยาก', drill: 'ซ้อมมือ' };
  const TITLES = { setup: 'อนุกรมตัวเลข', drill: 'ซ้อมมือ · เลือกแพทเทิร์น', quiz: 'อนุกรมตัวเลข', result: 'ผลลัพธ์' };
  const subj = G.SUBJECTS['tgat2-series'];
  let S = null, tick = null;
  const val = (name) => document.querySelector(`input[name=${name}]:checked`).value;
  const mmss = (sec) => { const a = Math.abs(sec); return (sec < 0 ? '+' : '') + String(Math.floor(a / 60)).padStart(2, '0') + ':' + String(a % 60).padStart(2, '0'); };
  const seqHtml = (q) => q.seq.map((v, i) => (i === q.hide ? '<b class="hole">?</b>' : `<b>${G.fmt(v)}</b>`)).join('');

  function show(id) {
    showOnly('series');
    ['setup', 'drill', 'quiz', 'result'].forEach((s) => ($(s).hidden = s !== id));
    $('seriesTitle').textContent = TITLES[id];
    if (id !== 'quiz') { clearInterval(tick); setDraw(false); }
    if (id === 'setup') renderHist();
  }

  // โหมดทด: เก็บเส้นเป็นรายการ ให้ undo/redo/ลบ ได้ และวาดใหม่ทั้งหมดเมื่อการ์ดเปลี่ยนขนาด
  // shortcut: จุดเก็บเป็น px ของการ์ด ถ้าซูม/หมุนจอระหว่างทด รอยจะไม่ตรงตำแหน่งเดิม — ถ้าเป็นปัญหาค่อยเก็บเป็นสัดส่วน
  const pad = $('pad'), ctx = pad.getContext('2d'), ink = { strokes: [], redo: [] };
  let drawing = false, pen = '--pen1', cur = null;
  function setDraw(on) {
    drawing = on;
    $('quiz').classList.toggle('drawing', on);
    $('drawBtn').setAttribute('aria-pressed', on);
    $('drawLbl').textContent = on ? 'เลิกทด' : 'ทด';
    $('drawTools').hidden = !on;
  }
  function redraw() {
    const r = window.devicePixelRatio || 1, w = pad.offsetWidth, h = pad.offsetHeight;
    if (pad.width !== Math.round(w * r) || pad.height !== Math.round(h * r)) { pad.width = Math.round(w * r); pad.height = Math.round(h * r); }
    ctx.setTransform(r, 0, 0, r, 0, 0); ctx.clearRect(0, 0, w, h);
    const css = getComputedStyle(document.documentElement);
    ink.strokes.forEach((s) => { // ยางลบเป็นเส้นหนึ่งที่ "เจาะ" รอยเดิมออก จึง undo/redo ได้เหมือนเส้นปกติ
      const er = s.pen === 'erase';
      ctx.globalCompositeOperation = er ? 'destination-out' : 'source-over';
      ctx.strokeStyle = er ? '#000' : css.getPropertyValue(s.pen); ctx.lineWidth = er ? 18 : 2.5; ctx.lineCap = ctx.lineJoin = 'round';
      ctx.beginPath(); s.p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); if (s.p.length === 1) ctx.lineTo(s.p[0][0] + 0.1, s.p[0][1]); ctx.stroke();
    });
    $('undo').disabled = !ink.strokes.length; $('redo').disabled = !ink.redo.length;
  }
  const at = (e) => { const b = pad.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  pad.addEventListener('pointerdown', (e) => { if (!drawing) return; pad.setPointerCapture(e.pointerId); cur = { pen, p: [at(e)] }; ink.strokes.push(cur); ink.redo = []; redraw(); });
  pad.addEventListener('pointermove', (e) => { if (!cur) return; cur.p.push(at(e)); redraw(); });
  ['pointerup', 'pointercancel'].forEach((t) => pad.addEventListener(t, () => (cur = null)));
  new ResizeObserver(redraw).observe($('quiz'));
  $('drawBtn').onclick = () => setDraw(!drawing);
  $('drawTools').addEventListener('click', (e) => {
    const sw = e.target.closest('.swatch');
    if (sw) { pen = sw.dataset.pen; document.querySelectorAll('.swatch').forEach((b) => b.setAttribute('aria-pressed', b === sw)); }
  });
  const undo = () => { if (ink.strokes.length) { ink.redo.push(ink.strokes.pop()); redraw(); } };
  const redo = () => { if (ink.redo.length) { ink.strokes.push(ink.redo.pop()); redraw(); } };
  $('undo').onclick = undo; $('redo').onclick = redo;

  function start(seedOverride, replace) {
    const seed = seedOverride ?? (parseInt($('seed').value, 10) || Math.floor(Math.random() * 90000) + 10000);
    const level = +val('lv'), n = +val('n'), rng = G.rngFrom(seed);
    const done = new Set(store.get('done', []));
    const qs = [];
    for (let i = 0; i < n; i++) { const q = subj.make(rng, level, done); done.add(q.key); qs.push(q); }
    S = { seed, level, n, mode: val('mode'), qs, i: 0, picks: [], spent: 0, since: Date.now(), limit: n * subj.secPerQ };
    $('seed').value = '';
    nav(() => show('quiz'), replace); render();
    clearInterval(tick); tick = setInterval(updTimer, 1000); updTimer();
  }
  // ซ้อมมือ: รายการแพทเทิร์นพร้อมตัวอย่าง (seed คงที่ ตัวอย่างจึงไม่เปลี่ยนทุกครั้งที่เปิด)
  for (const grp of ['common', 'weird']) {
    $('pats-' + grp).innerHTML = G.GROUPS[grp].map((id) => {
      const q = subj.make(G.rngFrom(7), 0, null, [id]);
      return `<label class="pat"><input type="checkbox" value="${id}"><span><b>${G.FAMILY_NAMES[id]}</b><code>${q.seq.map((v, i) => (i === q.hide ? '?' : G.fmt(v))).join(', ')}</code></span></label>`;
    }).join('');
  }
  const picked = () => [...document.querySelectorAll('.pat input:checked')].map((c) => c.value);
  const updDrill = () => { const n = picked().length; $('drillStart').disabled = !n; $('drillStart').textContent = n ? `เริ่มซ้อม (${n} แพทเทิร์น)` : 'เลือกแพทเทิร์นก่อน'; };
  $('drill').addEventListener('change', updDrill);
  $('drill').addEventListener('click', (e) => {
    const g = e.target.closest('[data-all]')?.dataset.all; if (!g) return;
    const boxes = [...document.querySelectorAll(`#pats-${g} input`)], all = boxes.every((b) => b.checked);
    boxes.forEach((b) => (b.checked = !all)); updDrill();
  });
  function startDrill(fams, replace) {
    const rng = G.rngFrom(Date.now() % 1e9), done = new Set(store.get('done', []));
    S = { mode: 'drill', level: 'drill', fams, rng, done, qs: [subj.make(rng, 0, done, fams)], i: 0, picks: [], spent: 0, since: Date.now(), limit: 0 };
    nav(() => show('quiz'), replace); render();
    clearInterval(tick); // ไม่จับเวลา
  }

  // เวลา = เวลาที่สะสม + ช่วงที่กำลังเดิน; โหมดฝึกจะหยุดเวลาตอนดูเฉลย
  const elapsed = () => Math.round((S.spent + (S.since ? Date.now() - S.since : 0)) / 1000);
  const pause = () => { if (S.since) { S.spent += Date.now() - S.since; S.since = null; } $('timer').classList.add('paused'); updTimer(); };
  const resume = () => { if (!S.since) S.since = Date.now(); $('timer').classList.remove('paused'); };
  function updTimer() { const left = S.limit - elapsed(); $('timer').textContent = (S.since ? '' : 'หยุด ') + mmss(left); $('timer').classList.toggle('over', left < 0); }

  function render() {
    const q = S.qs[S.i];
    const drill = S.mode === 'drill';
    const right = S.picks.filter((p, i) => p === S.qs[i].answer).length;
    $('qNo').textContent = drill ? `ข้อ ${S.i + 1} · ถูก ${right}/${S.i}` : `ข้อ ${S.i + 1}/${S.n}`;
    $('qTag').textContent = drill ? 'ซ้อมมือ · ไม่จับเวลา' : `ชุด #${S.seed}`;
    $('timer').hidden = drill; $('prog').parentElement.hidden = drill;
    if (!drill) $('prog').style.width = (S.i / S.n) * 100 + '%';
    $('seq').innerHTML = seqHtml(q);
    $('choices').innerHTML = q.choices.map((c, j) => `<button class="choice" data-j="${j}"><span class="bub">${j + 1}</span><span class="val">${G.fmt(c)}</span></button>`).join('');
    $('fb').hidden = true; $('next').hidden = true;
    setDraw(false); ink.strokes = []; ink.redo = []; redraw(); // รอยทดหายเมื่อขึ้นข้อใหม่เท่านั้น
    resume(); updTimer();
    window.scrollTo(0, 0); // ข้อใหม่เริ่มที่โจทย์เสมอ
  }

  function pick(j) {
    const q = S.qs[S.i];
    if (S.picks[S.i] !== undefined || drawing) return;
    S.picks[S.i] = j;
    practiced();
    const btns = [...$('choices').children];
    btns.forEach((b) => (b.disabled = true));
    btns[j].classList.add('picked');
    if (S.mode === 'exam') return setTimeout(next, 180);
    btns[q.answer].classList.add('right');
    const ok = j === q.answer;
    if (!ok) { btns[j].classList.add('wrong'); navigator.vibrate?.([60, 50, 60]); }
    $('fb').className = 'fb ' + (ok ? 'ok' : 'bad');
    $('fb').innerHTML = `<strong>${ok ? 'ถูก' : 'ผิด — คำตอบคือ ' + G.fmt(q.choices[q.answer])}</strong><span>${q.rule}</span><span class="tip">ทางลัด: ${q.tip}</span>`;
    pause();
    $('fb').hidden = false; $('next').hidden = false; $('next').textContent = S.i === S.n - 1 ? 'ดูผล' : 'ข้อถัดไป';
  }
  function next() {
    if (S.mode === 'drill') { const q = subj.make(S.rng, 0, S.done, S.fams); S.done.add(q.key); S.qs.push(q); S.i++; return render(); }
    if (S.i < S.n - 1) { S.i++; render(); } else finish();
  }

  function finish() {
    clearInterval(tick);
    setDraw(false);
    const drill = S.mode === 'drill';
    if (drill) { S.qs = S.qs.filter((_, i) => S.picks[i] !== undefined); S.picks = S.picks.filter((p) => p !== undefined); S.n = S.qs.length; } // ซ้อมมือนับเฉพาะข้อที่ตอบ
    if (drill && !S.n) return back();
    const used = elapsed();
    const answered = S.picks.filter((p) => p !== undefined).length;
    const wrong = S.qs.map((q, i) => ({ q, p: S.picks[i] })).filter((x) => x.p !== x.q.answer);
    const score = S.n - wrong.length;
    const byFam = {};
    wrong.forEach(({ q }) => (byFam[q.family] = (byFam[q.family] || 0) + 1));
    const weak = Object.entries(byFam).sort((a, b) => b[1] - a[1]);

    const done = store.get('done', []); S.qs.forEach((q) => done.push(q.key)); store.set('done', done.slice(-3000));
    const hist = store.get('hist', []); hist.unshift({ d: new Date().toLocaleDateString('th-TH'), s: score, n: S.n, lv: S.level, t: used, seed: S.seed }); store.set('hist', hist.slice(0, 30));

    $('rTitle').textContent = drill ? 'ผลซ้อมมือ' : `ผลชุด #${S.seed}`;
    $('rScore').textContent = `${score}/${S.n}`;
    $('rStats').innerHTML = (drill
      ? [['โหมด', 'ซ้อมมือ'], ['ถูก', Math.round((score / S.n) * 100) + '%'], ['แพทเทิร์นที่เลือก', S.fams.length + ' แบบ']]
      : [['ระดับ', LV[S.level]], ['เวลาที่ใช้', mmss(used)], ['เป้าสนามจริง', mmss(S.limit)], ['เฉลี่ยต่อข้อ', (answered ? Math.round(used / answered) : 0) + ' วิ']]
    ).map(([k, v]) => `<div><span class="label">${k}</span><b>${v}</b></div>`).join('');
    $('rWeak').innerHTML = weak.length ? `<div class="label" style="margin-bottom:.4rem">แพทเทิร์นที่พลาด</div><div class="chips">${weak.map(([f, c]) => `<span class="pill">${G.FAMILY_NAMES[f]} ×${c}</span>`).join('')}</div>` : '<strong style="color:var(--ok)">ถูกหมดทุกข้อ</strong>';
    $('rList').hidden = !wrong.length;
    $('rList').innerHTML = wrong.map(({ q, p }) => `<div class="item"><div class="label">ข้อ ${S.qs.indexOf(q) + 1} · ${G.FAMILY_NAMES[q.family]}</div><div class="seq">${seqHtml(q)}</div>
      <div>${p === undefined ? 'ไม่ได้ตอบ' : 'ตอบ ' + G.fmt(q.choices[p])} · เฉลย <strong>${G.fmt(q.choices[q.answer])}</strong></div><div>${q.rule}</div><div class="tip kbd">ทางลัด: ${q.tip}</div></div>`).join('');
    $('copyBox').value = `${subj.name} | ${drill ? 'ซ้อมมือ: ' + S.fams.map((f) => G.FAMILY_NAMES[f]).join(', ') : `ระดับ ${LV[S.level]} | ชุด #${S.seed}`} | ${score}/${S.n} | ${drill ? 'ไม่จับเวลา' : `เวลา ${mmss(used)} (เป้า ${mmss(S.limit)})`} | พลาด: ${weak.map(([f, c]) => G.FAMILY_NAMES[f] + '×' + c).join(', ') || 'ไม่มี'}`;
    $('copyBox').hidden = true;
    nav(() => show('result'), true);
  }

  const histLine = (x) => `${x.d} · ${LV[x.lv]}${x.seed ? ' · ชุด #' + x.seed : ''}`;
  function renderHist() {
    const h = store.get('hist', []).slice(0, 5);
    $('histBox').hidden = !h.length;
    $('hist').innerHTML = h.map((x) => `<li><span>${histLine(x)}</span><span>${x.s}/${x.n}${x.lv === 'drill' ? '' : ' · ' + mmss(x.t)}</span></li>`).join('');
  }

  $('start').onclick = () => start();
  $('again').onclick = () => (S?.mode === 'drill' ? startDrill(S.fams, true) : start(undefined, true));
  $('toDrill').onclick = () => nav(() => show('drill'));
  $('drillStart').onclick = () => startDrill(picked());
  $('quit').onclick = () => { if (S) finish(); };
  $('next').onclick = next;
  $('choices').onclick = (e) => { const b = e.target.closest('.choice'); if (b) pick(+b.dataset.j); };
  $('copy').onclick = async () => {
    try { await navigator.clipboard.writeText($('copyBox').value); toast('คัดลอกแล้ว ไปวางในแชทได้เลย'); }
    catch { $('copyBox').hidden = false; $('copyBox').select(); toast('คัดลอกจากกล่องด้านล่างแทน'); }
  };
  document.addEventListener('keydown', (e) => {
    if ($('series').hidden || $('quiz').hidden || e.target.tagName === 'INPUT') return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
    else if (e.key >= '1' && e.key <= '5') pick(+e.key - 1);
    else if (e.key === 'Enter' && !$('next').hidden) { e.preventDefault(); next(); }
  });

  return {
    setup: () => show('setup'),
    summary() {
      const h = store.get('hist', []);
      return h.length ? `ทำไป ${h.length} ชุด · ล่าสุด ${h[0].s}/${h[0].n}` : `${G.GROUPS.common.length + G.GROUPS.weird.length} แพทเทิร์น · จับเวลาแบบสนามจริง`;
    },
    report() {
      const h = store.get('hist', []).slice(0, 5);
      return h.length ? `TGAT2 อนุกรม (5 ครั้งล่าสุด)\n${h.map((x) => `- ${histLine(x)}: ${x.s}/${x.n}${x.lv === 'drill' ? '' : ` เวลา ${mmss(x.t)}`}`).join('\n')}` : '';
    },
  };
})();
