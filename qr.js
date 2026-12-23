const QResp=(()=>{const{shuffle:w}=VocabCore,Q="tgat-qr-v1",h=10,b={learn:"ฝึก",test:"วัดความรู้"},O={qr:"เลือกคำตอบที่เหมาะสม",rq:"คำตอบนี้ตอบคำถามข้อไหน"},m=$("vocab"),n=store.get(Q,null)||{q:{},hist:[],miss:[]},R=()=>store.set(Q,n);let v="learn";const c=s=>n.q[s.s]||[0,0],g=()=>{let s=0,t=0;for(const e of QR){const[p,o]=c(e);s+=p,t+=o}return t?Math.round(100*s/t):null},D=()=>new Date().toLocaleDateString("th-TH",{day:"numeric",month:"short"}),f=s=>{showOnly("vocab"),m.innerHTML=s},u=(s,t)=>m.querySelectorAll(s).forEach(e=>e.addEventListener("click",t)),y=(s,t="back")=>`<div class="topbar"><button class="ib" data-back aria-label="${t==="x"?"ออก":"กลับ"}">${icon(t)}</button>${s}</div>`,T=s=>w(QR.filter(t=>!s||n.miss.includes(t.s))).sort((t,e)=>c(t)[1]-c(e)[1]||c(t)[0]/(c(t)[1]||1)-c(e)[0]/(c(e)[1]||1)).slice(0,h),L=s=>`<div class="label">${O[s.t]}</div><p class="lg-concl">${esc(s.s)}</p>`,E=(s,t)=>`<div class="fb ${t===s.o[0]?"ok":"bad"}" style="margin-top:1rem"><b>${esc(s.r)}</b>${t===s.o[0]?"":`<span class="tip">ตอบ "${esc(t)}": ${esc(s.w[s.o.indexOf(t)-1])}</span>`}</div>`;function M(){const s=QR.filter(e=>c(e)[1]).length,t=g();f(`${y('<div class="title">Question–Response</div>')}
    <main>
      <p class="muted" style="margin:.2rem 0 0">สนามจริง 10 ข้อ · มีทั้งให้คำถามเลือกคำตอบ และ<b>ให้คำตอบเลือกคำถาม</b> · กับดัก: ตัวเลือกที่ใช้คำซ้ำกับโจทย์ / แปลสำนวนตรงตัว · แต่งใหม่ ไม่ใช่ข้อสอบจริง</p>
      <div class="h2">โหมด</div>
      <div class="seg">
        <button data-m="learn" aria-pressed="${v==="learn"}">ฝึก<br><small>เฉลยทันที · ${h} ข้อ</small></button>
        <button data-m="test" aria-pressed="${v==="test"}">วัดความรู้<br><small>เฉลยตอนจบ · ${h} ข้อ</small></button>
      </div>
      <div class="h2">เริ่ม</div>
      <button class="sess" data-go="all"><div class="t">ชุดใหม่</div><div class="m">ข้อที่ยังไม่เคยเจอก่อน · เจอแล้ว ${s}/${QR.length} ข้อ${t===null?"":` · ถูก ${t}%`}</div><div class="meter"><i style="width:${100*s/QR.length}%"></i></div></button>
      <button class="sess" data-go="miss"${n.miss.length?"":" disabled"}><div class="t">ทวนข้อที่เคยผิด</div><div class="m">${n.miss.length?`${n.miss.length} ข้อ`:"ยังไม่มี"}</div></button>
      ${n.hist.length?`<div class="h2">ล่าสุด</div><ul class="wl">${n.hist.slice(0,5).map(e=>`<li><div class="wd">${b[e.m]}<div class="th">${e.date}</div></div><span class="sc">${e.r}/${e.n}</span></li>`).join("")}</ul>`:""}
    </main>`),u("[data-m]",e=>{v=e.currentTarget.dataset.m,M()}),u("[data-go]",e=>nav(()=>S(T(e.currentTarget.dataset.go==="miss"))))}function S(s){const t=v,e=s.map(a=>w(a.o)),p=[];let o=0;function k(){if(o>=s.length)return K();const a=s[o];f(`${y(`<div class="sub">${b[t]} · ข้อ ${o+1}/${s.length}</div><span style="width:2.9rem"></span>`,"x")}
        <div class="progress"><i style="width:${Math.round(100*o/s.length)}%"></i></div>
        <main>${L(a)}<div id="fb"></div></main>
        <footer><div class="opts">${e[o].map((i,l)=>`<button class="opt" data-j="${l}"><span class="bub">${l+1}</span><span>${esc(i)}</span></button>`).join("")}</div></footer>`);let r=!1;u("[data-j]",i=>{if(r)return;r=!0;const l=e[o][+i.currentTarget.dataset.j],j=l===a.o[0],A=n.q[a.s]||=[0,0];if(A[1]++,j&&A[0]++,n.miss=j?n.miss.filter(d=>d!==a.s):[a.s,...n.miss.filter(d=>d!==a.s)],p[o]=l,R(),practiced(),t==="test")return o++,k();m.querySelectorAll("[data-j]").forEach(d=>{const H=e[o][+d.dataset.j];H===a.o[0]?d.classList.add("ok"):H===l&&d.classList.add("bad")}),j||navigator.vibrate?.([60,50,60]),$("fb").innerHTML=E(a,l)+'<p class="tip muted" style="font-size:.88rem">แตะตรงไหนก็ได้เพื่อไปต่อ</p>',m.insertAdjacentHTML("beforeend",'<button class="tapnext" aria-label="ไปข้อต่อไป"></button>'),m.querySelector(".tapnext").onclick=()=>{o++,k()}})}function K(){const a=s.filter((r,i)=>p[i]===r.o[0]).length;n.hist=[{m:t,r:a,n:s.length,date:D()},...n.hist].slice(0,50),R(),nav(()=>z(a),!0)}function z(a){const r=s.map((i,l)=>[i,p[l]]).filter(([i,l])=>l!==i.o[0]);f(`${y('<div class="title">จบชุด</div>')}
      <main>
        <p class="muted center" style="margin:.4rem 0 0">${b[t]}</p>
        <div class="big-score" style="color:${a/s.length>=.7?"var(--ok)":"var(--ink)"}">${a}/${s.length}</div>
        ${r.length?`<div class="h2">ข้อที่ผิด</div>${r.map(([i,l])=>`<div class="gstep">${L(i)}<p style="margin:0">เฉลย: <b>${esc(i.o[0])}</b></p>${E(i,l)}</div>`).join("")}`:'<p class="center muted">ถูกหมดทุกข้อ</p>'}
      </main>
      <footer><div class="row"><button class="btn" id="done">${icon("check")}เสร็จ</button><button class="btn pri" id="again">${icon("again")}ชุดใหม่</button></div></footer>`),u("#done",back),u("#again",()=>{v=t,nav(()=>S(T(!1)),!0)})}k()}return{home:M,summary:()=>n.hist.length?`ทำแล้ว ${n.hist.length} ชุด · ถูก ${g()}%`:`${QR.length} ข้อ · สำนวนพูด + กับดักคำซ้ำ`,report(){if(!n.hist.length)return"";const s=Object.fromEntries(QR.map(t=>[t.s,t]));return`TGAT1 Question–Response: ${n.hist.length} ชุด · ถูก ${g()}%
ชุดล่าสุด:
`+n.hist.slice(0,10).map(t=>`- ${t.date} ${b[t.m]}: ${t.r}/${t.n}`).join(`
`)+(n.miss.length?`
ข้อที่ยังผิดอยู่:
`+n.miss.slice(0,10).map(t=>`- ${t} → ${s[t]?.o[0]??"?"}`).join(`
`):"")}}})();
