const Logic=(()=>{const M="tgat-logic-v1",v={learn:"ฝึก",exam:"จับเวลา"},p={all:"ทุกแบบ",...LogicGen.KINDS},d=$("vocab"),s=store.get(M,null)||{k:{},hist:[],miss:[]},w=()=>store.set(M,s);let u="learn",b="all";const j=t=>{const[a,e]=s.k[t]||[0,0];return e?Math.round(100*a/e):null},G=()=>Object.values(s.k).reduce((t,[a,e])=>[t[0]+a,t[1]+e],[0,0]),O=()=>new Date().toLocaleDateString("th-TH",{day:"numeric",month:"short"}),h=t=>{showOnly("vocab"),d.innerHTML=t},m=(t,a)=>d.querySelectorAll(t).forEach(e=>e.addEventListener("click",a)),f=(t,a="back")=>`<div class="topbar"><button class="ib" data-back aria-label="${a==="x"?"ออก":"กลับ"}">${icon(a)}</button>${t}</div>`,k=["ข้อสรุปถูกต้อง","ข้อสรุปไม่ถูกต้อง"],x=t=>`<ol class="lg-prem">${t.prem.map(a=>`<li>${esc(a)}</li>`).join("")}</ol>
    <div class="label">ข้อสรุป</div><p class="lg-concl">${esc(t.concl)}</p>`;function D(){h(`${f('<div class="title">สรุปความ</div>')}
    <main>
      <p class="muted" style="margin:.2rem 0 0">อ่านข้อความ แล้วตัดสินว่าข้อสรุป<b>ถูกต้องตามเหตุผล</b>ไหม · ใช้แค่ข้อความที่ให้ ห้ามใช้ความรู้นอกโจทย์ · สุ่มใหม่ได้ไม่จำกัด</p>
      <div class="h2">โหมด</div>
      <div class="seg">
        <button data-m="learn" aria-pressed="${u==="learn"}">ฝึก<br><small>เฉลยทันที · 10 ข้อ</small></button>
        <button data-m="exam" aria-pressed="${u==="exam"}">จับเวลา<br><small>45 วิ/ข้อ · เฉลยตอนจบ</small></button>
      </div>
      <div class="h2">แบบโจทย์</div>
      ${Object.entries(p).map(([t,a])=>{const e=t==="all"?null:j(t);return`
      <button class="sess" data-k="${t}">
        <div class="t">${a}</div>
        <div class="m">${{all:"สุ่มคละ 3 แบบ",ord:"มากกว่า/น้อยกว่า · ใครมากที่สุด",cat:"ทุกตัว · บางตัว · ไม่มีตัวใด",cond:"ย้อนกลับได้ไหม · ข้อตรงข้าม"}[t]}${e===null?"":` · ถูก ${e}%`}</div>
        ${t==="all"?"":`<div class="meter"><i style="width:${e??0}%"></i></div>`}
      </button>`}).join("")}
      ${s.hist.length?`<div class="h2">ล่าสุด</div><ul class="wl">${s.hist.slice(0,5).map(t=>`<li><div class="wd">${v[t.m]} · ${p[t.k]}<div class="th">${t.date} · เฉลี่ย ${t.s} วิ/ข้อ</div></div><span class="sc">${t.r}/${t.n}</span></li>`).join("")}</ul>`:""}
    </main>`),m("[data-m]",t=>{u=t.currentTarget.dataset.m,D()}),m("[data-k]",t=>{b=t.currentTarget.dataset.k,nav(()=>N(Array.from({length:10},()=>LogicGen.make(b))))})}function N(t){const a=u,e=b,y=[],S=[];let r=0,I,L;const A=l=>{const o=t[r],i=l===o.ok,n=s.k[o.k]||=[0,0];return n[1]++,i&&n[0]++,i||(s.miss=[{t:`${o.prem.join(" / ")} ⇒ ${o.concl}`,a:o.ok,p:l},...s.miss].slice(0,20)),y[r]=l,S[r]=Math.round((Date.now()-I)/1e3),w(),practiced(),i};function g(){if(clearInterval(L),r>=t.length)return H();const l=t[r];h(`${f(`<div class="sub">${v[a]} · ข้อ ${r+1}/${t.length}${a==="exam"?' · <span id="lgT">45</span> วิ':""}</div><span style="width:2.9rem"></span>`,"x")}
        <div class="progress"><i style="width:${Math.round(100*r/t.length)}%"></i></div>
        <main>${x(l)}<div id="fb"></div></main>
        <footer><div class="opts">${k.map((i,n)=>`<button class="opt" data-a="${n}"><span class="bub">${n+1}</span><span>${i}</span></button>`).join("")}</div></footer>`),I=Date.now(),a==="exam"&&(L=setInterval(()=>{const i=45-Math.floor((Date.now()-I)/1e3);if(!$("lgT")||d.hidden)return clearInterval(L);$("lgT").textContent=Math.max(0,i),i<=0&&(A(null),r++,g())},250));let o=!1;m("[data-a]",i=>{if(o)return;o=!0;const n=i.currentTarget.dataset.a==="0",c=A(n);if(a==="exam")return r++,g();d.querySelectorAll("[data-a]").forEach(T=>{const E=T.dataset.a==="0";E===l.ok?T.classList.add("ok"):E===n&&T.classList.add("bad")}),c||navigator.vibrate?.([60,50,60]),$("fb").innerHTML=`<div class="fb ${c?"ok":"bad"}" style="margin-top:1rem"><b>${c?"ถูก":"ผิด"} · ${k[l.ok?0:1]}</b><span>${esc(l.why)}</span><span class="tip">แตะตรงไหนก็ได้เพื่อไปต่อ</span></div>`,d.insertAdjacentHTML("beforeend",'<button class="tapnext" aria-label="ไปข้อต่อไป"></button>'),d.querySelector(".tapnext").onclick=()=>{r++,g()}})}function H(){const l=t.filter((n,c)=>y[c]===n.ok).length,o=Math.round(S.reduce((n,c)=>n+c,0)/t.length);s.hist=[{m:a,k:e,r:l,n:t.length,s:o,date:O()},...s.hist].slice(0,50),w();const i=t.map((n,c)=>[n,y[c]]).filter(([n,c])=>c!==n.ok);nav(()=>K(l,o,i),!0)}function K(l,o,i){h(`${f('<div class="title">จบชุด</div>')}
        <main>
          <p class="muted center" style="margin:.4rem 0 0">${v[a]} · ${p[e]}</p>
          <div class="big-score" style="color:${l/t.length>=.7?"var(--ok)":"var(--ink)"}">${l}/${t.length}</div>
          <p class="center muted">เฉลี่ย ${o} วิ/ข้อ ${o<=45?"· ทันเวลาสนามจริง":"· ช้ากว่าสนามจริง (45 วิ)"}</p>
          ${i.length?`<div class="h2">ข้อที่ผิด</div>${i.map(([n,c])=>`<div class="gstep">${x(n)}
            <div class="fb bad"><b>${k[n.ok?0:1]}${c===null?" · หมดเวลา":""}</b><span>${esc(n.why)}</span></div></div>`).join("")}`:'<p class="center muted">ถูกหมดทุกข้อ</p>'}
        </main>
        <footer><div class="row"><button class="btn" id="done">${icon("check")}เสร็จ</button><button class="btn pri" id="again">${icon("again")}ชุดใหม่</button></div></footer>`),m("#done",back),m("#again",()=>{u=a,b=e,nav(()=>N(Array.from({length:10},()=>LogicGen.make(e))),!0)})}g()}return{home:D,summary:()=>{const[t,a]=G();return a?`ทำแล้ว ${a} ข้อ · ถูก ${Math.round(100*t/a)}%`:"สุ่มไม่จำกัด · ตอบ 2 ปุ่ม เหมาะกับบนรถ"},report(){return s.hist.length?`TGAT2 เหตุผล · สรุปความ: ${s.hist.length} ชุด
`+Object.entries(LogicGen.KINDS).map(([t,a])=>`- ${a}: ${j(t)??"–"}% (${(s.k[t]||[0,0])[1]} ข้อ)`).join(`
`)+`
ชุดล่าสุด:
`+s.hist.slice(0,10).map(t=>`- ${t.date} ${v[t.m]} ${p[t.k]}: ${t.r}/${t.n} · ${t.s} วิ/ข้อ`).join(`
`)+(s.miss.length?`
ข้อที่ผิดล่าสุด:
`+s.miss.slice(0,8).map(t=>`- ${t.t} · เฉลย ${t.a?"ถูก":"ไม่ถูก"} ตอบ ${t.p===null?"หมดเวลา":t.p?"ถูก":"ไม่ถูก"}`).join(`
`):""):""}}})();
