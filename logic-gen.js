// TGAT2 เหตุผล · สรุปความ — สุ่มโจทย์ "ข้อสรุปถูกต้องตามเหตุผลไหม" · แก้แล้วรัน node app/logic.test.js
// 3 แบบ: ord = เรียงลำดับ (มากกว่า/น้อยกว่า) · cat = ทุก/บาง/ไม่มี · cond = ถ้า…แล้ว
// ทุกข้อเก็บรูปทางตรรกะ (f) ไว้ให้เทสต์ไล่ทุกกรณีว่าเฉลยถูกจริง
globalThis.LogicGen = (() => {
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const KINDS = { ord: 'เรียงลำดับ', cat: 'ทุก / บาง / ไม่มี', cond: 'ถ้า…แล้ว' };

  // ---------- เรียงลำดับ ----------
  const NAMES = ['ต้น', 'ฝ้าย', 'บอส', 'มายด์', 'ปิง', 'น้ำ', 'เจ', 'ฟ้า', 'แทน', 'ทราย'];
  const ATTR = [
    ['อายุมากกว่า', 'อายุน้อยกว่า', 'อายุมากที่สุด', 'อายุน้อยที่สุด'],
    ['สูงกว่า', 'เตี้ยกว่า', 'สูงที่สุด', 'เตี้ยที่สุด'],
    ['ได้คะแนนมากกว่า', 'ได้คะแนนน้อยกว่า', 'ได้คะแนนมากที่สุด', 'ได้คะแนนน้อยที่สุด'],
    ['มาถึงก่อน', 'มาถึงหลัง', 'มาถึงเป็นคนแรก', 'มาถึงเป็นคนสุดท้าย'],
    ['วิ่งเร็วกว่า', 'วิ่งช้ากว่า', 'วิ่งเร็วที่สุด', 'วิ่งช้าที่สุด'],
  ];
  // ปิดแบบถ่ายทอด: c[i][j] = รู้แน่ว่า i มากกว่า j
  function closure(n, edges) {
    const c = Array.from({ length: n }, () => Array(n).fill(false));
    for (const [a, b] of edges) c[a][b] = true;
    for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (c[i][k] && c[k][j]) c[i][j] = true;
    return c;
  }
  function path(n, edges, a, b) { // ทางเชื่อม a > … > b ผ่านข้อความ (BFS)
    const prev = { [a]: -1 }, q = [a];
    while (q.length) { const x = q.shift(); if (x === b) break; for (const [u, v] of edges) if (u === x && !(v in prev)) { prev[v] = x; q.push(v); } }
    const p = []; for (let x = b; x !== -1; x = prev[x]) p.unshift(x); return p;
  }
  function ord() {
    const n = pick([3, 4, 4, 5]), who = shuffle(NAMES).slice(0, n), at = pick(ATTR);
    // who[i] อยู่อันดับ i (0 = มากสุด) · ข้อความ = คู่ติดกัน i > i+1 ทุกคู่ แล้ว (70%) ตัดออก 1 คู่ แทนด้วยคู่ข้ามกลุ่ม
    // → ทุกคนถูกพูดถึง และมีทั้งคู่ที่ไล่ได้กับคู่ที่สรุปไม่ได้
    const pairs = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pairs.push([i, j]);
    const edges = pairs.filter(([i, j]) => j === i + 1);
    if (Math.random() < 0.7) {
      const [[k]] = edges.splice(Math.floor(Math.random() * edges.length), 1);
      const cross = pairs.filter(([i, j]) => i <= k && j > k && !(i === k && j === k + 1));
      if (cross.length) edges.push(pick(cross)); else edges.push([k, k + 1]);
    }
    const want = Math.random() < 0.5; // คุมให้ถูก/ไม่ถูกพอๆ กัน
    const c = closure(n, edges);
    const prem = shuffle(edges).map(([a, b]) => (Math.random() < 0.5 ? `${who[a]}${at[0]}${who[b]}` : `${who[b]}${at[1]}${who[a]}`));
    let concl, ok, why;
    const top = Math.random() < 0.5, best = (x) => [...Array(n).keys()].every((y) => y === x || (top ? c[x][y] : c[y][x]));
    if (Math.random() < 0.3 && (!want || [...Array(n).keys()].some(best))) { // แบบ "มากที่สุด / น้อยที่สุด"
      const xs = shuffle([...Array(n).keys()]), x = xs.find((x) => best(x) === want) ?? xs[0];
      ok = best(x);
      concl = `${who[x]}${at[top ? 2 : 3]}`;
      const loose = [...Array(n).keys()].filter((y) => y !== x && !(top ? c[x][y] : c[y][x]));
      const beat = loose.find((y) => (top ? c[y][x] : c[x][y])); // มีคนที่ชนะ x แน่ๆ → ผิดแน่นอน
      why = ok ? `ไล่จากข้อความ: ${[...Array(n).keys()].filter((y) => y !== x).map((y) => (top ? path(n, edges, x, y) : path(n, edges, y, x)).map((i) => who[i]).join(" > ")).join(" · ")} (> = ${at[0]})`
        : beat !== undefined ? `ผิดแน่นอน: ไล่จากข้อความได้ ${(top ? path(n, edges, beat, x) : path(n, edges, x, beat)).map((i) => who[i]).join(' > ')} (> = ${at[0]})`
        : `ยังเทียบ ${who[x]} กับ ${loose.map((y) => who[y]).join(", ")} ไม่ได้จากข้อความ → สรุปไม่ได้ว่า${who[x]}${at[top ? 2 : 3]}`;
      return { k: 'ord', prem, concl, ok, why, f: { n, edges, x, top } };
    }
    // แบบเทียบ 2 คน: ไม่เอาคู่ที่บอกตรงๆ (ง่ายไป) · ข้อสรุป x มากกว่า y
    const direct = new Set(edges.map(([a, b]) => `${a},${b}`));
    const cand = shuffle(pairs.filter(([a, b]) => !direct.has(`${a},${b}`))).map(([a, b]) => (Math.random() < 0.5 ? [a, b] : [b, a]));
    const all = shuffle(pairs.flatMap(([a, b]) => [[a, b], [b, a]])); // สำรอง: คู่ที่บอกตรงๆ (ฝึกอ่านกลับด้าน)
    const [x, y] = [...cand, ...all].find(([x, y]) => c[x][y] === want);
    const say = Math.random() < 0.5 ? `${who[x]}${at[0]}${who[y]}` : `${who[y]}${at[1]}${who[x]}`;
    ok = c[x][y];
    why = c[x][y] ? `ไล่จากข้อความ: ${path(n, edges, x, y).map((i) => who[i]).join(' > ')} (> = ${at[0]})`
      : c[y][x] ? `กลับด้าน! ไล่จากข้อความได้ ${path(n, edges, y, x).map((i) => who[i]).join(' > ')} (> = ${at[0]})`
      : `ไล่จากข้อความไม่ได้ว่า ${who[x]} กับ ${who[y]} ใคร${at[0]} → เป็นได้ทั้งสองแบบ สรุปไม่ได้`;
    return { k: 'ord', prem, concl: say, ok, why, f: { n, edges, x, y } };
  }

  // ---------- ทุก / บาง / ไม่มี ----------
  const DOM = [
    { d: 'แมวในบ้านนี้', c: 'ตัว', a: ['ส้มโอ', 'ข้าวปั้น', 'มะลิ'], p: [['มีหางสั้น', 'ไม่มีหางสั้น'], ['ใส่ปลอกคอสีฟ้า', 'ไม่ได้ใส่ปลอกคอสีฟ้า'], ['ชอบนอนบนโซฟา', 'ไม่ชอบนอนบนโซฟา'], ['กินปลาทู', 'ไม่กินปลาทู']] },
    { d: 'นักเรียนห้อง 6/2', c: 'คน', a: ['ปิง', 'มายด์', 'ต้นข้าว'], p: [['เป็นนักกีฬา', 'ไม่ได้เป็นนักกีฬา'], ['ตื่นก่อน 6 โมง', 'ไม่ได้ตื่นก่อน 6 โมง'], ['ใส่แว่น', 'ไม่ได้ใส่แว่น'], ['ชอบคณิตศาสตร์', 'ไม่ชอบคณิตศาสตร์']] },
    { d: 'รถในลานจอดนี้', c: 'คัน', a: ['รถของครูแอน', 'รถของลุงชัย'], p: [['เป็นรถไฟฟ้า', 'ไม่ได้เป็นรถไฟฟ้า'], ['มีสติกเกอร์จอด', 'ไม่มีสติกเกอร์จอด'], ['เป็นสีขาว', 'ไม่ได้เป็นสีขาว'], ['จอดค้างคืน', 'ไม่ได้จอดค้างคืน']] },
    { d: 'หนังสือบนชั้นนี้', c: 'เล่ม', a: ['หนังสือของฝ้าย', 'หนังสือปกแดง'], p: [['เป็นนิยาย', 'ไม่ได้เป็นนิยาย'], ['มีลายเซ็นผู้เขียน', 'ไม่มีลายเซ็นผู้เขียน'], ['หนาเกิน 300 หน้า', 'หนาไม่เกิน 300 หน้า'], ['ถูกยืมไปแล้ว', 'ยังไม่ถูกยืม']] },
  ];
  // รูปตรรกะ: [t, Y, Z] t = all / some / none / someNot / is / isnt (ตัวแปร 0,1,2 = Y,Z,W)
  const CAT = [
    [[['all', 0, 1], ['is', 0]], ['is', 1], true, 'ทุกตัวที่เป็น Y เป็น Z · a เป็น Y → a เป็น Z แน่นอน'],
    [[['all', 0, 1], ['is', 1]], ['is', 0], false, 'กับดักย้อนกลับ: Y ทุกตัวเป็น Z ไม่ได้แปลว่า Z ทุกตัวเป็น Y · a เป็น Z แต่อาจไม่ใช่ Y'],
    [[['all', 0, 1], ['isnt', 0]], ['isnt', 1], false, 'a ไม่ใช่ Y ก็ยังอาจเป็น Z ได้ (กฎพูดถึงแค่ตัวที่เป็น Y)'],
    [[['all', 0, 1], ['isnt', 1]], ['isnt', 0], true, 'ถ้า a เป็น Y ต้องเป็น Z · แต่ a ไม่ใช่ Z → a ไม่ใช่ Y แน่นอน'],
    [[['all', 0, 1], ['all', 1, 2]], ['all', 0, 2], true, 'Y ⊂ Z ⊂ W → Y ⊂ W (ต่อโซ่ได้)'],
    [[['all', 0, 1], ['all', 1, 2]], ['all', 2, 0], false, 'Y ⊂ Z ⊂ W แต่ W อาจมีตัวที่ไม่ใช่ Y (กลับด้านไม่ได้)'],
    [[['some', 0, 1], ['all', 1, 2]], ['some', 0, 2], true, 'มี Y บางตัวที่เป็น Z และ Z ทุกตัวเป็น W → Y ตัวนั้นเป็น W ด้วย'],
    [[['all', 0, 1], ['some', 1, 2]], ['some', 0, 2], false, 'Z บางตัวที่เป็น W อาจไม่ใช่ตัวที่เป็น Y เลย'],
    [[['none', 0, 1], ['is', 0]], ['isnt', 1], true, 'Y ทุกตัวไม่เป็น Z · a เป็น Y → a ไม่เป็น Z'],
    [[['some', 0, 1]], ['someNot', 0, 1], false, '"บางตัว" แปลว่ามีอย่างน้อย 1 ตัว อาจเป็นทุกตัวก็ได้ → สรุปว่ามีตัวที่ไม่เป็นไม่ได้'],
    [[['none', 0, 1], ['all', 2, 0]], ['none', 2, 1], true, 'W ⊂ Y และ Y กับ Z ไม่ทับกันเลย → W กับ Z ก็ไม่ทับกัน'],
    [[['some', 0, 1]], ['some', 1, 0], true, 'Y บางตัวเป็น Z = มีตัวที่เป็นทั้ง Y และ Z → Z บางตัวก็เป็น Y'],
  ];
  function catText(s, D, P, a) {
    const [t, i, j] = s, y = P[i], z = P[j];
    return {
      all: () => `${D.d}ที่${y[0]}ทุก${D.c}${z[0]}`,
      some: () => `${D.d}ที่${y[0]}บาง${D.c}${z[0]}`,
      none: () => `ไม่มี${D.d}ที่${y[0]}${D.c}ใด${z[0]}`,
      someNot: () => `${D.d}ที่${y[0]}บาง${D.c}${z[1]}`,
      is: () => `${a}${y[0]}`,
      isnt: () => `${a}${y[1]}`,
    }[t]();
  }
  function cat() {
    const T = pick(CAT), D = pick(DOM), P = shuffle(D.p).slice(0, 3), a = pick(D.a);
    const prem = T[0].map((s) => catText(s, D, P, a));
    if (T[0].some((s) => s[0] === 'is' || s[0] === 'isnt')) prem.unshift(`${a}เป็น${D.d}`);
    const nm = ['Y', 'Z', 'W'].map((v, i) => `${v} = ${P[i][0]}`).slice(0, Math.max(...T[0].flat().filter((x) => typeof x === 'number'), ...T[1].filter((x) => typeof x === 'number')) + 1);
    return { k: 'cat', prem, concl: catText(T[1], D, P, a), ok: T[2], why: `${T[3].replace(/\ba\b/g, a).replaceAll('ทุกตัว', `ทุก${D.c}`).replaceAll('บางตัว', `บาง${D.c}`)} (${nm.join(', ')})`, f: { prem: T[0], concl: T[1] } };
  }

  // ---------- ถ้า…แล้ว ----------
  const CHAIN = [
    [['ฝนตก', 'ฝนไม่ตก'], ['ถนนเปียก', 'ถนนไม่เปียก'], ['รถติด', 'รถไม่ติด'], ['ต้นมาสาย', 'ต้นไม่มาสาย']],
    [['ไฟดับ', 'ไฟไม่ดับ'], ['แอร์หยุดทำงาน', 'แอร์ยังทำงาน'], ['ห้องเรียนร้อน', 'ห้องเรียนไม่ร้อน'], ['นักเรียนง่วง', 'นักเรียนไม่ง่วง']],
    [['ร้านกาแฟเปิด', 'ร้านกาแฟไม่เปิด'], ['ฝ้ายซื้อลาเต้', 'ฝ้ายไม่ได้ซื้อลาเต้'], ['ฝ้ายตาสว่าง', 'ฝ้ายไม่ตาสว่าง'], ['ฝ้ายอ่านหนังสือจบบท', 'ฝ้ายอ่านหนังสือไม่จบบท']],
    [['มีสอบย่อย', 'ไม่มีสอบย่อย'], ['บอสทบทวนบทเรียน', 'บอสไม่ทบทวนบทเรียน'], ['บอสนอนดึก', 'บอสไม่นอนดึก'], ['บอสตื่นสาย', 'บอสไม่ตื่นสาย']],
  ];
  // ลิเทอรัล [ตัวแปร 0/1/2 = P/Q/R, จริงไหม] · if = [if, L1, L2] · fact = [fact, L]
  const L = (v, t = true) => [v, t];
  const COND = [
    [[['if', L(0), L(1)], ['fact', L(0)]], ['fact', L(1)], true, 'ถ้า P แล้ว Q · P เกิด → Q เกิดแน่นอน'],
    [[['if', L(0), L(1)], ['fact', L(0, false)]], ['fact', L(1, false)], false, 'กับดัก: P ไม่เกิด Q ก็ยังอาจเกิดจากเหตุอื่นได้'],
    [[['if', L(0), L(1)], ['fact', L(1)]], ['fact', L(0)], false, 'กับดักย้อนกลับ: Q เกิด ไม่ได้แปลว่า P เกิด (Q อาจมีเหตุอื่น)'],
    [[['if', L(0), L(1)], ['fact', L(1, false)]], ['fact', L(0, false)], true, 'ถ้า P เกิด Q ต้องเกิด · แต่ Q ไม่เกิด → P ไม่เกิดแน่นอน'],
    [[['if', L(0), L(1)], ['if', L(1), L(2)]], ['if', L(0), L(2)], true, 'P → Q → R ต่อโซ่ได้ → P → R'],
    [[['if', L(0), L(1)], ['if', L(1), L(2)]], ['if', L(2), L(0)], false, 'P → Q → R ย้อนกลับเป็น R → P ไม่ได้'],
    [[['if', L(0), L(1)], ['if', L(1), L(2)], ['fact', L(2, false)]], ['fact', L(0, false)], true, 'R ไม่เกิด → Q ไม่เกิด → P ไม่เกิด (ไล่ย้อนด้วยข้อตรงข้าม)'],
    [[['if', L(0), L(1)]], ['if', L(1), L(0)], false, 'กลับหน้า-หลังเฉยๆ ไม่ได้ (converse)'],
    [[['if', L(0), L(1)]], ['if', L(1, false), L(0, false)], true, 'ถ้า P แล้ว Q = ถ้าไม่ Q แล้วไม่ P (contrapositive ใช้ได้เสมอ)'],
    [[['if', L(0), L(1)]], ['if', L(0, false), L(1, false)], false, 'ใส่ "ไม่" ทั้งสองฝั่งโดยไม่สลับ ใช้ไม่ได้ (inverse)'],
  ];
  function cond() {
    const T = pick(COND), C = pick(CHAIN), s = Math.floor(Math.random() * (C.length - 2)), ev = C.slice(s, s + 3);
    const lit = ([v, t]) => ev[v][t ? 0 : 1];
    const text = (x) => (x[0] === 'if' ? `ถ้า${lit(x[1])} แล้ว${lit(x[2])}` : `วันนี้${lit(x[1])}`);
    const nm = ['P', 'Q', 'R'].map((v, i) => `${v} = ${ev[i][0]}`).slice(0, T[0].length > 1 && T[0][1][0] === 'if' ? 3 : 2);
    return { k: 'cond', prem: T[0].map(text), concl: text(T[1]), ok: T[2], why: `${T[3]} (${nm.join(', ')})`, f: { prem: T[0], concl: T[1] } };
  }

  const GEN = { ord, cat, cond };
  const make = (kind) => GEN[kind === 'all' ? pick(['ord', 'ord', 'cat', 'cond']) : kind]();
  return { KINDS, make, closure, CAT, COND };
})();
