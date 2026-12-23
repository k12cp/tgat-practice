// ฟังก์ชันล้วน (ไม่แตะ DOM) ใช้ทั้งในแอปและใน test.js
(function () {
  const POS = ['n.', 'v.', 'adj.', 'adv.', 'conj.', 'prep.', 'phr.v.', 'phr.', 'idiom'];
  const SRC = { e: '📕', m: '📘', s: '📗' };
  const SRC_LABEL = { e: 'TGAT 66/67', m: 'หลายสถาบัน', s: 'มาตรฐาน' };

  function parse(cats) {
    const out = [];
    for (const c of cats) {
      for (const line of c.data.trim().split('\n')) {
        const [w, pos, th, src, g] = line.split('|').map((s) => (s || '').trim());
        out.push({ w, pos, th, src, g, cat: c.id });
      }
    }
    return out;
  }

  function shuffle(a, rng = Math.random) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // b ใช้เป็นตัวลวงของ a ได้ไหม: ต้องไม่ใช่คำเดียวกัน คำแปลไม่ซ้ำ และไม่อยู่กลุ่มคำเหมือนเดียวกัน
  function canDistract(a, b) {
    return a.w !== b.w && a.th !== b.th && !(a.g && a.g === b.g);
  }

  // 4 ตัวเลือก: เลือกตัวลวงชนิดคำเดียวกันในหมวดเดียวกันก่อน (ยากเหมือนข้อสอบ) แล้วค่อยขยายออก
  // first = ตัวลวงที่อยากได้ก่อน (ที่เขียนคู่กับประโยค) · คลังเล็กไม่พอ → ยอมให้ตัวลวงเหมือนกันเอง ถ้ายังไม่พอก็ได้น้อยกว่า 4 ข้อ
  function makeChoices(target, all, rng = Math.random, first = []) {
    const pool = shuffle(all.filter((x) => canDistract(target, x)), rng);
    const tiers = [
      pool.filter((x) => first.includes(x.w)),
      pool.filter((x) => x.pos === target.pos && x.cat === target.cat),
      pool.filter((x) => x.pos === target.pos),
      pool,
    ];
    const picks = [];
    for (const ok of [canDistract, (p, x) => p !== x]) for (const x of tiers.flat()) {
      if (picks.length === 3) break;
      if (picks.every((p) => ok(p, x))) picks.push(x);
    }
    return shuffle([target, ...picks], rng);
  }

  // บทความ text completion: "ข้อความ [คำตอบ|ลวง|ลวง|ลวง] ข้อความ" → parts สลับ ข้อความ/ช่อง ({ opts } ตัวแรกคือคำตอบ)
  // ช่อง grammar: [g<ด่าน>:คำตอบ|ลวง|ลวง|ลวง~เหตุผลภาษาไทย] → { opts, g: ด่าน 1–5, why } · ช่องคำศัพท์ g = 0
  const parsePassage = (s) => s.split(/\[([^\]]+)\]/).map((x, i) => {
    if (!(i % 2)) return x;
    const m = x.match(/^g(\d):([^~]*)~(.*)$/);
    return m ? { opts: m[2].split('|'), g: +m[1], why: m[3] } : { opts: x.split('|'), g: 0 };
  });

  // ประโยค quiz: 'คำ|ประโยค ___|ลวง|ลวง|ลวง' (คำเดียวมีได้หลายบรรทัด) → Map คำ → [{ s, d: [ลวง] }]
  const parseSent = (text) => {
    const m = new Map();
    for (const l of text.trim().split('\n')) { const [w, s, ...d] = l.split('|').map((x) => x.trim()); if (!m.has(w)) m.set(w, []); m.get(w).push({ s, d }); }
    return m;
  };

  globalThis.VocabCore = { POS, SRC, SRC_LABEL, parse, shuffle, canDistract, makeChoices, parsePassage, parseSent };
})();
