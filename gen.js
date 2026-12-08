// ตัวสร้างโจทย์ — เพิ่มวิชาใหม่ได้โดยเพิ่ม entry ใน SUBJECTS (ต้องมี name และ make(rng, level) → {seq, hide, answer, choices, rule, tip})
(function () {
  const rngFrom = (seed) => () => { // mulberry32: ชุดเดิม seed เดิม ได้โจทย์เดิม
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
  const sgn = (r) => (r() < 0.5 ? -1 : 1);
  const fmt = (n) => (n < 0 ? '−' + Math.abs(n).toLocaleString('en-US') : n.toLocaleString('en-US'));
  const sgnTxt = (c) => (c < 0 ? `− ${-c}` : `+ ${c}`);
  const diffs = (s) => s.slice(1).map((v, i) => v - s[i]);
  const isPrime = (n) => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
  const primesFrom = (p, n, dir) => { const out = []; while (out.length < n) { if (isPrime(p)) out.push(p); p += dir; } return out; };
  const iterate = (a, n, f) => { const s = [a]; while (s.length < n) s.push(f(s[s.length - 1], s.length, s)); return s; };

  // แต่ละแพทเทิร์น: lv = 1 ง่าย / 2 กลาง / 3 ยาก, make คืน {seq, rule, tip, traps(h)} — traps = คำตอบผิดที่คนมักเลือก
  const FAMILIES = [
    { id: 'arith', lv: 1, make(r) {
      const d = sgn(r) * ri(r, 3, 19), seq = iterate(ri(r, -20, 60), 6, (x) => x + d);
      return { seq, rule: `บวก ${fmt(d)} ทุกตัว`, tip: 'ผลต่างเท่ากันทุกคู่', traps: (h) => [seq[h] + 1, seq[h] - 1, seq[h] + 2 * d] };
    } },
    { id: 'geo', lv: 1, make(r) {
      const k = pick(r, [2, 3, 4]), seq = iterate(ri(r, 1, 12), k === 4 ? 5 : 6, (x) => x * k);
      return { seq, rule: `คูณ ${k} ทุกตัว`, tip: 'ตัวหลังหารตัวหน้าลงตัวเท่ากัน', traps: (h) => [seq[h] + seq[h > 0 ? h - 1 : 1], seq[h] * k] };
    } },
    { id: 'diff-up', lv: 1, make(r) {
      const st = ri(r, 1, 4), d0 = ri(r, 1, 8), seq = iterate(ri(r, 1, 30), 6, (x, i) => x + d0 + st * (i - 1));
      return { seq, rule: `ผลต่าง ${diffs(seq).join(', ')} (เพิ่มทีละ ${st})`, tip: 'ดูผลต่างชั้นที่ 2', traps: (h) => [seq[h] - st, seq[h] + st] };
    } },
    { id: 'square', lv: 1, make(r) {
      const s = ri(r, 1, 12), c = ri(r, -6, 6), seq = Array.from({ length: 6 }, (_, i) => (s + i) ** 2 + c);
      return { seq, rule: c ? `กำลังสองของ ${s}, ${s + 1}, … แล้ว ${sgnTxt(c)}` : `กำลังสองของ ${s}, ${s + 1}, …`, tip: 'จำกำลังสอง 1–20 ให้ขึ้นใจ', traps: (h) => [seq[h] - c, seq[h] + 1, (s + h + 1) ** 2 + c] };
    } },
    { id: 'mul-add', lv: 2, make(r) {
      const k = pick(r, [2, 3]), c = pick(r, [-3, -2, -1, 1, 2, 3, 5]), seq = iterate(ri(r, 1, 6), 6, (x) => k * x + c);
      return { seq, rule: `คูณ ${k} แล้ว ${sgnTxt(c)}`, tip: 'ผลต่างเพิ่มเป็นเท่าตัว → ลองคูณแล้วบวกค่าคงที่', traps: (h) => [k * seq[Math.max(h - 1, 0)], seq[h] - c, seq[h] + c] };
    } },
    { id: 'neg-geo', lv: 2, make(r) {
      const k = -pick(r, [2, 3, 4, 5, 6]), seq = iterate(sgn(r) * ri(r, 1, 7), 5, (x) => x * k);
      return { seq, rule: `คูณ ${fmt(k)} ทุกตัว`, tip: 'เครื่องหมายสลับ + − + − → คูณด้วยค่าลบ', traps: (h) => [-seq[h], seq[h] + seq[h - 1]] };
    } },
    { id: 'diff-down', lv: 2, make(r) {
      const st = pick(r, [1, 2]), d0 = ri(r, 9, 16), dir = sgn(r), seq = iterate(ri(r, 5, 120), 6, (x, i) => x + dir * (d0 - st * (i - 1)));
      return { seq, rule: `ผลต่าง ${diffs(seq).map(fmt).join(', ')} (ลดลงทีละ ${st})`, tip: 'ใช้คู่ที่รู้ทั้งสองตัวหาผลต่าง แล้วไล่ย้อน', traps: (h) => [seq[h] + dir * st, seq[h] - dir * st] };
    } },
    { id: 'fib', lv: 2, make(r) {
      const seq = iterate(ri(r, 1, 9), 7, (x, i, s) => (i === 1 ? ri(r, 2, 9) : s[i - 1] + s[i - 2]));
      return { seq, rule: 'ตัวถัดไป = ผลบวกของสองตัวก่อนหน้า', tip: 'ผลต่างกลายเป็นตัวในอนุกรมเอง', traps: (h) => [seq[h] + 1, seq[h] - 1, seq[h] + 2] };
    } },
    { id: 'alt2', lv: 2, make(r) {
      const k1 = pick(r, [2, 3]), d2 = ri(r, 2, 9), a = ri(r, 2, 9), b = ri(r, 1, 20);
      const useMul = r() < 0.5, k2 = pick(r, [2, 3]);
      const seq = Array.from({ length: 8 }, (_, i) => (i % 2 === 0 ? a * k1 ** (i / 2) : useMul ? b * k2 ** ((i - 1) / 2) : b + d2 * ((i - 1) / 2)));
      return { seq, rule: `สองชุดสลับกัน: ตำแหน่งคี่ คูณ ${k1} / ตำแหน่งคู่ ${useMul ? 'คูณ ' + k2 : 'บวก ' + d2}`, tip: 'ขึ้นๆ ลงๆ ไม่เป็นระบบ → แยกตำแหน่งคี่/คู่', traps: (h) => [seq[h - 1] * 2, seq[h - 1] + (seq[h - 1] - (seq[h - 2] ?? 0))] };
    } },
    { id: 'cube', lv: 2, make(r) {
      const s = ri(r, -3, 1), c = ri(r, -5, 5), seq = Array.from({ length: 6 }, (_, i) => (s + i) ** 3 + c);
      return { seq, rule: c ? `กำลังสามของ ${fmt(s)}, ${fmt(s + 1)}, … แล้ว ${sgnTxt(c)}` : `กำลังสามของ ${fmt(s)}, ${fmt(s + 1)}, …`, tip: 'ค่าเล็กๆ ช่วง −8, −1, 0, 1, 8 คือกำลังสาม', traps: (h) => [seq[h] - c, (s + h) ** 2 + c] };
    } },
    { id: 'rev-mul', lv: 2, make(r) {
      const k = pick(r, [2, 3]), c = pick(r, [1, 2, 3, 4]), up = iterate(ri(r, 1, 4), 6, (x) => k * x + c), seq = up.reverse();
      return { seq, rule: `ลบ ${c} แล้วหาร ${k}`, tip: 'ตัวหลังเกือบเป็น 1/k ของตัวหน้า → ดูว่าเศษเกินมาเท่าไร', traps: (h) => [Math.round(seq[h - 1] / k), seq[h] + 1, seq[h] - 1] };
    } },
    { id: 'alt-ops', lv: 3, make(r) {
      const a = ri(r, 2, 9), k = pick(r, [2, 3]), plusFirst = r() < 0.5;
      const seq = iterate(ri(r, 1, 9), 7, (x, i) => ((i % 2 === 1) === plusFirst ? x + a : x * k));
      return { seq, rule: `สลับ ${plusFirst ? `+${a}, ×${k}` : `×${k}, +${a}`}`, tip: 'ผลต่างเล็ก-ใหญ่สลับกัน → สองการดำเนินการสลับ', traps: (h) => [seq[h - 1] * k, seq[h - 1] + a] };
    } },
    { id: 'diff-geo', lv: 3, make(r) {
      const k = pick(r, [2, 3]), d0 = ri(r, 1, 5), seq = iterate(ri(r, -10, 30), 6, (x, i) => x + d0 * k ** (i - 1));
      return { seq, rule: `ผลต่าง ${diffs(seq).join(', ')} (คูณ ${k})`, tip: 'ผลต่างไม่คงที่ → เช็กว่าผลต่างคูณกันไหม', traps: (h) => [seq[h] - d0 * k ** (h - 1) + d0 * k ** (h - 2) * 2] };
    } },
    { id: 'diff-sq', lv: 3, make(r) {
      const s = ri(r, 1, 4), seq = iterate(ri(r, -5, 20), 6, (x, i) => x + (s + i - 1) ** 2);
      return { seq, rule: `ผลต่าง ${diffs(seq).join(', ')} (กำลังสอง)`, tip: 'ผลต่าง 1, 4, 9, 16 หรือ 4, 9, 16 → กำลังสอง', traps: (h) => [seq[h] + 1, seq[h] - 2 * (s + h - 1) + 1] };
    } },
    { id: 'primes', lv: 3, make(r) {
      const dir = sgn(r), seq = primesFrom(dir > 0 ? ri(r, 11, 60) : ri(r, 70, 140), 6, dir);
      return { seq, rule: `จำนวนเฉพาะเรียง${dir > 0 ? 'ขึ้น' : 'ลง'}`, tip: 'ระวังเลขคี่ที่ดูเหมือนจำนวนเฉพาะ: 51, 57, 87, 91, 119, 133', traps: (h) => [seq[h] + 2 * dir, seq[h] - 2 * dir, seq[h] + 4] };
    } },
    { id: 'trib', lv: 3, make(r) {
      const seq = iterate(ri(r, 0, 3), 7, (x, i, s) => (i < 3 ? ri(r, 1, 5) : s[i - 1] + s[i - 2] + s[i - 3]));
      return { seq, rule: 'ตัวถัดไป = ผลบวกของสามตัวก่อนหน้า', tip: 'บวกสองตัวแล้วไม่พอ → ลองสามตัว', traps: (h) => [seq[h - 1] + seq[h - 2], seq[h] + 1] };
    } },
    { id: 'n-n1', lv: 3, make(r) {
      const s = ri(r, 1, 14), seq = Array.from({ length: 6 }, (_, i) => (s + i) * (s + i + 1));
      return { seq, rule: `n × (n + 1) เมื่อ n = ${s}, ${s + 1}, …`, tip: 'ผลต่างเป็นเลขคู่ที่เพิ่มทีละ 2', traps: (h) => [(s + h) ** 2, seq[h] + 2] };
    } },
    { id: 'prime-sq', lv: 3, make(r) {
      const o = ri(r, 0, 9), p = primesFrom(2, o + 4, 1).slice(o), q = [1, 2, 3, 4].map((i) => (i + o) ** 2);
      const seq = Array.from({ length: 8 }, (_, i) => (i % 2 === 0 ? p[i / 2] : q[(i - 1) / 2]));
      return { seq, rule: `ตำแหน่งคี่ = จำนวนเฉพาะ ${p.join(', ')} / ตำแหน่งคู่ = กำลังสอง ${q.join(', ')}`, tip: 'แยกตำแหน่งคี่/คู่ แล้วดูว่าแต่ละชุดคือเลขกลุ่มไหน', traps: (h) => [seq[h] + 1, seq[h] - 1, seq[h] + 2] };
    } },
    { id: 'zigzag', lv: 3, make(r) {
      const a = ri(r, 5, 15), b = ri(r, 2, a - 2), seq = iterate(ri(r, 1, 40), 7, (x, i) => (i % 2 ? x + a : x - b));
      return { seq, rule: `สลับ +${a}, −${b}`, tip: 'ขึ้นลงสลับ → ดูผลต่างสองค่าสลับกัน', traps: (h) => [seq[h] + a + b, seq[h] - a - b, seq[h] + 1] };
    } },
    { id: 'digit-sum', lv: 3, make(r) {
      const ds = (x) => [...String(x)].reduce((a, c) => a + +c, 0), seq = iterate(ri(r, 10, 99), 6, (x) => x + ds(x));
      return { seq, rule: 'ตัวถัดไป = ตัวเดิม + ผลบวกเลขโดดของตัวเดิม', tip: 'ผลต่างไม่มีแพทเทิร์น → ลองดูที่เลขโดด', traps: (h) => [seq[h] + 1, seq[h] - 1, seq[h - 1] + (seq[h - 1] - seq[h - 2])] };
    } },
    { id: 'rev-sq', lv: 3, make(r) {
      const s = pick(r, [4, 11, 12, 13, 14]), rev = (x) => +[...String(x)].reverse().join(''); // เลี่ยง 10², 20² เพราะกลับหลังแล้วศูนย์หาย
      const seq = Array.from({ length: 6 }, (_, i) => rev((s + i) ** 2));
      return { seq, rule: `กำลังสองของ ${s}, ${s + 1}, … เขียนกลับหลัง`, tip: 'เลขดูคุ้นแต่สลับหลัก → ลองกลับหลังดู', traps: (h) => [(s + h) ** 2, seq[h] + 9, seq[h] - 9] };
    } },
  ];
  // กลุ่มในโหมดซ้อมมือ: "ออกสอบบ่อย" = แพทเทิร์นที่พบในแนวข้อสอบจริง TGAT2 ปี 66–69 (ดู แนวข้อสอบ-TGAT.md)
  const GROUPS = {
    common: ['arith', 'geo', 'diff-up', 'diff-down', 'mul-add', 'neg-geo', 'rev-mul', 'fib', 'alt2', 'square', 'cube'],
    weird: ['alt-ops', 'diff-geo', 'diff-sq', 'zigzag', 'trib', 'n-n1', 'primes', 'prime-sq', 'digit-sum', 'rev-sq'],
  };

  // ตรวจว่า ตัวลวง ทำให้อนุกรมเข้ากฎง่ายๆ (ผลต่างคงที่ / ผลต่างชั้นสองคงที่ / อัตราส่วนคงที่) หรือไม่ ถ้าใช่ = โจทย์กำกวม
  const same = (a) => a.every((v) => v === a[0]);
  const simple = (s) => same(diffs(s)) || same(diffs(diffs(s))) || (s.every((v) => v !== 0) && same(s.slice(1).map((v, i) => v / s[i])));

  function makeSeries(rng, level, avoid, fams) { // fams = เลือกเฉพาะแพทเทิร์น (โหมดซ้อมมือ)
    for (let tries = 0; tries < 200; tries++) {
      const pool = fams ? FAMILIES.filter((f) => fams.includes(f.id)) : FAMILIES.filter((f) => (level === 0 ? true : level === 1 ? f.lv === 1 || (f.lv === 2 && rng() < 0.3) : level === 2 ? f.lv === 2 || (f.lv !== 2 && rng() < 0.25) : f.lv >= 2 && (f.lv === 3 || rng() < 0.4)));
      const fam = pick(rng, pool), q = fam.make(rng), s = q.seq;
      const cap = level === 1 ? 2000 : 30000;
      if (!s.every(Number.isInteger) || s.some((v) => Math.abs(v) > cap)) continue;
      if (s.slice(1).some((v, i) => v === s[i])) continue; // ตัวติดกันซ้ำ เช่น 1,1,1,1 หรือ 2,4,4,8,8 → ตีความได้หลายแบบ
      const n = s.length, effLv = level || fam.lv;
      const hide = effLv === 1 ? n - 1 : effLv === 2 ? (rng() < 0.6 ? n - 1 : ri(rng, 2, n - 2)) : ri(rng, 2, n - 1);
      if (avoid && avoid.has(fam.id + ':' + s.join(',') + ':' + hide) && tries < 150) continue; // ไม่ให้ซ้ำข้อที่เคยทำ
      const ans = s[hide], d = s[hide] - s[hide - 1];
      const cands = [...q.traps(hide), ans + d, ans - d, -ans, ans + 1, ans - 1, ans + 2, ans - 2, ans + 10, ans - 10]
        .map(Math.round).filter((v, i, a) => Number.isFinite(v) && v !== ans && a.indexOf(v) === i)
        .filter((v) => !simple(s.map((x, i) => (i === hide ? v : x))));
      if (cands.length < 4) continue;
      const wrong = [];
      cands.slice(0, 3).forEach((v) => wrong.push(v)); // traps ของแพทเทิร์นมาก่อน
      const rest = cands.slice(3);
      while (wrong.length < 4) wrong.push(rest.splice(Math.floor(rng() * rest.length), 1)[0]);
      const choices = [ans, ...wrong].sort((a, b) => a - b); // ข้อสอบจริงเรียงตัวเลือกจากน้อยไปมาก
      return { family: fam.id, lv: fam.lv, seq: s, hide, answer: choices.indexOf(ans), choices, rule: q.rule, tip: q.tip, key: fam.id + ':' + s.join(',') + ':' + hide };
    }
    throw new Error('สร้างโจทย์ไม่สำเร็จ');
  }

  const SUBJECTS = {
    'tgat2-series': { name: 'TGAT2 · อนุกรมตัวเลข', secPerQ: 45, make: makeSeries },
  };

  const FAMILY_NAMES = {
    arith: 'บวกเท่ากัน', geo: 'คูณเท่ากัน', 'diff-up': 'ผลต่างเพิ่มคงที่', square: 'กำลังสอง', 'mul-add': 'คูณแล้วบวก',
    'neg-geo': 'คูณค่าลบ', 'diff-down': 'ผลต่างลดลง', fib: 'บวกสองตัวก่อน', alt2: 'สองชุดสลับ', cube: 'กำลังสาม',
    'rev-mul': 'ลบแล้วหาร', 'alt-ops': 'สลับ + กับ ×', 'diff-geo': 'ผลต่างคูณ', 'diff-sq': 'ผลต่างกำลังสอง',
    primes: 'จำนวนเฉพาะ', trib: 'บวกสามตัวก่อน', 'n-n1': 'n × (n+1)', 'prime-sq': 'จำนวนเฉพาะสลับกำลังสอง', zigzag: 'ขึ้นลงสลับ',
    'digit-sum': 'บวกผลรวมเลขโดด', 'rev-sq': 'กำลังสองกลับหลัง',
  };

  globalThis.QuizGen = { SUBJECTS, FAMILIES, FAMILY_NAMES, GROUPS, rngFrom, fmt, simple };
})();
