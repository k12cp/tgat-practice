// streak = ฝึกติดกันกี่วัน (นับตามวันในเครื่อง) · เก็บเป็น { last: 'YYYY-MM-DD', count, best }
(function () {
  const key = (d) => d.toLocaleDateString('en-CA'); // YYYY-MM-DD เวลาท้องถิ่น
  const prev = (k) => { const d = new Date(k + 'T12:00'); d.setDate(d.getDate() - 1); return key(d); };
  function mark(st, today) {
    if (st && st.last === today) return st;
    const count = st && st.last === prev(today) ? st.count + 1 : 1;
    return { last: today, count, best: Math.max(st?.best || 0, count) };
  }
  // ยังไม่ได้ฝึกวันนี้แต่ฝึกเมื่อวาน = streak ยังไม่ขาด
  const current = (st, today) => (st && (st.last === today || st.last === prev(today)) ? st.count : 0);
  globalThis.Streak = { key, prev, mark, current };
})();
