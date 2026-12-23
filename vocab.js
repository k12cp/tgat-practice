const Vocab=(()=>{const{parse:ss,shuffle:j,makeChoices:ts}=VocabCore,y=ss(VOCAB_CATS),ns=VocabCore.parseSent(VSENT),x=new Map(y.map(t=>[t.w,t])),es=Object.fromEntries(VOCAB_CATS.map(t=>[t.id,t])),{SRC_LABEL:H}=VocabCore,Q="tgat-vocab-v1",g=$("vocab");let r=store.get(Q,null);(!r||!Array.isArray(r.sessions))&&(r={sessions:[],words:{},dir:"en"}),r.words=r.words||{};const L=()=>store.set(Q,r),_=t=>r.sessions.find(s=>s.id===t);function F(t,s,n){for(const a of[t.stats,r.words]){const c=a[s]=a[s]||{r:0,x:0};n?c.r++:c.x++,c.last=n?1:0}practiced()}function q(t){let s=0,n=0;for(const a of Object.values(t.stats))s+=a.r,n+=a.x;return{r:s,x:n,pct:s+n?Math.round(100*s/(s+n)):null}}const W=t=>t.words.filter(s=>t.stats[s]&&t.stats[s].last===0);function X(t){if(!("speechSynthesis"in window))return toast("เครื่องนี้ไม่รองรับเสียงอ่าน");speechSynthesis.cancel();const s=new SpeechSynthesisUtterance(t);s.lang="en-US",s.rate=.9,speechSynthesis.speak(s)}const G=t=>navigator.vibrate?.(t),N=()=>r.dir==="mix"?Math.random()<.5?"en":"th":r.dir,as=t=>new Date(t).toLocaleDateString("th-TH",{day:"numeric",month:"short"}),R=t=>`<span class="badge ${t.src}">${H[t.src]}</span>`,U=t=>`<span class="pos">${t.pos}</span>`;function k(t){showOnly("vocab"),g.innerHTML=t,g.querySelector("main")?.scrollTo(0,0)}const l=(t,s)=>g.querySelectorAll(t).forEach(n=>n.addEventListener("click",s)),S=(t,s="",n="back")=>`<div class="topbar"><button class="ib" data-back aria-label="${n==="x"?"ออก":"กลับ"}">${icon(n)}</button>${t}${s}</div>`;function Y(){const t=r.sessions.slice().sort((n,a)=>(a.used||a.created)-(n.used||n.created)),s=Object.entries(r.words).filter(([n,a])=>a.x>0&&x.has(n));k(`
    ${S('<div class="title">คลังศัพท์ TGAT1</div>')}
    <main>
      <div class="stats">
        <div class="stat"><b>${y.length}</b><span>คำในคลัง</span></div>
        <div class="stat"><b>${Object.keys(r.words).length}</b><span>คำที่เคยฝึก</span></div>
        <div class="stat"><b>${s.length}</b><span>คำที่เคยผิด</span></div>
      </div>
      <div class="h2">Session ของฉัน</div>
      ${t.length?t.map(n=>{const a=q(n),c=W(n).length;return`<button class="sess" data-id="${n.id}"><div class="t">${esc(n.name)}</div>
          <div class="m">${n.words.length} คำ · เล่น ${n.rounds.length} รอบ${a.pct!==null?` · ถูก ${a.pct}%`:""}${c?` · <span style="color:var(--bad)">ยังผิด ${c} คำ</span>`:""}</div>
          ${a.pct!==null?`<div class="meter"><i style="width:${a.pct}%"></i></div>`:""}</button>`}).join(""):`<div class="empty">${icon("cards")}<div>ยังไม่มี session<br>สร้างชุดคำแรกจากปุ่มด้านล่าง</div></div>`}
    </main>
    <footer>
      ${s.length>=4?`<button class="btn bad" id="fromWrong">${icon("target")}สร้างจากคำที่ผิดบ่อย (${Math.min(30,s.length)})</button>`:""}
      <button class="btn pri" id="new">${icon("plus")}สร้าง session ใหม่</button>
    </footer>`),l("[data-id]",n=>{const a=n.currentTarget.dataset.id;nav(()=>C(a))}),l("#new",()=>nav(A)),l("#fromWrong",()=>{const n=s.sort((c,e)=>e[1].x-e[1].r-(c[1].x-c[1].r)).slice(0,30).map(([c])=>c),a=O("คำที่ผิดบ่อย",n);nav(()=>C(a.id))})}function O(t,s){const n={id:Date.now().toString(36),name:`${t} · ${s.length} คำ · ${as(Date.now())}`,created:Date.now(),words:s,rounds:[],stats:{}};return r.sessions.push(n),L(),n}const d={cats:new Set(VOCAB_CATS.map(t=>t.id)),srcs:new Set(["e","m","s"]),count:20,fresh:!1};function A(){const t=new Set(r.sessions.flatMap(e=>e.words)),s=y.filter(e=>d.cats.has(e.cat)&&d.srcs.has(e.src)&&!(d.fresh&&t.has(e.w))),n=d.count===0?s.length:Math.min(d.count,s.length),a=d.cats.size===VOCAB_CATS.length,c=a?"ผสม":[...d.cats].map(e=>es[e].name.split(" ")[0]).join("+");k(`
    ${S('<div class="title">สร้าง session</div>')}
    <main>
      <div class="h2">หมวด</div>
      <div class="chips">
        <button class="chip" id="mix" aria-pressed="${a}">ผสมทุกหมวด<span class="n">${y.length}</span></button>
        ${VOCAB_CATS.map(e=>`<button class="chip" data-cat="${e.id}" aria-pressed="${d.cats.has(e.id)}">${e.name}<span class="n">${y.filter(i=>i.cat===e.id).length}</span></button>`).join("")}
      </div>
      <div class="h2">ที่มาของคำ</div>
      <div class="chips">
        ${Object.entries(H).map(([e,i])=>`<button class="chip" data-src="${e}" aria-pressed="${d.srcs.has(e)}"><span class="badge ${e}">${i}</span></button>`).join("")}
      </div>
      <div class="h2">คำที่ใช้</div>
      <div class="chips">
        <button class="chip" id="fresh" aria-pressed="${d.fresh}">เฉพาะคำที่ยังไม่เคยอยู่ใน session<span class="n">${y.length-t.size}</span></button>
      </div>
      <div class="h2">จำนวนคำ (สุ่ม)</div>
      <div class="seg">${[10,20,30,50,0].map(e=>`<button data-n="${e}" aria-pressed="${d.count===e}">${e||"ทั้งหมด"}</button>`).join("")}</div>
      <p class="muted center" style="font-size:.9rem">${d.cats.size?`มีคำให้เลือก ${s.length} คำ`:"เลือกอย่างน้อย 1 หมวด"}</p>
    </main>
    <footer><div class="row">
      <button class="btn" id="hand" ${s.length?"":"disabled"}>${icon("hand")}เลือกคำเอง</button>
      <button class="btn pri" id="go" ${n<4?"disabled":""}>${icon("check")}สุ่ม ${n} คำ</button></div></footer>`),l("#fresh",()=>{d.fresh=!d.fresh,A()}),l("#hand",()=>nav(()=>is(s,c))),l("#mix",()=>{a?d.cats.clear():VOCAB_CATS.forEach(e=>d.cats.add(e.id)),A()}),l("[data-cat]",e=>{const i=e.currentTarget.dataset.cat;d.cats.has(i)?d.cats.delete(i):d.cats.add(i),A()}),l("[data-src]",e=>{const i=e.currentTarget.dataset.src;d.srcs.has(i)?d.srcs.delete(i):d.srcs.add(i),A()}),l("[data-n]",e=>{d.count=+e.currentTarget.dataset.n,A()}),l("#go",()=>{const e=j(s).slice(0,n).map(o=>o.w),i=O(c,e);nav(()=>C(i.id),!0)})}function is(t,s){const n=new Set;k(`
    ${S('<div class="title">เลือกคำเอง</div>')}
    <main>
      <input type="text" id="q" placeholder="ค้นหาคำ / คำแปล" autocomplete="off" style="font-family:inherit;margin-bottom:.5rem">
      <ul class="wl">${t.map(e=>`<li data-w="${esc(e.w)}" role="checkbox" aria-checked="false" tabindex="0" style="cursor:pointer">
        <span class="tick">${icon("check")}</span>
        <div class="wd"><span class="w">${esc(e.w)}</span> <span class="p">${e.pos}</span><div class="th">${esc(e.th)}</div></div></li>`).join("")}</ul>
    </main>
    <footer><button class="btn pri" id="mk" disabled>${icon("check")}สร้าง session (0 คำ)</button></footer>`);const a=$("mk"),c=e=>{const i=e.dataset.w,o=!n.has(i);o?n.add(i):n.delete(i),e.setAttribute("aria-checked",o),a.disabled=!n.size,a.lastChild.textContent=`สร้าง session (${n.size} คำ)`};g.querySelectorAll("[data-w]").forEach(e=>{e.addEventListener("click",()=>c(e)),e.addEventListener("keydown",i=>{(i.key===" "||i.key==="Enter")&&(i.preventDefault(),c(e))})}),$("q").addEventListener("input",e=>{const i=e.target.value.trim().toLowerCase();g.querySelectorAll("[data-w]").forEach(o=>{o.hidden=i&&!o.textContent.toLowerCase().includes(i)})}),l("#mk",()=>{const e=O(`${s} (เลือกเอง)`,t.map(i=>i.w).filter(i=>n.has(i)));nav(()=>C(e.id),!0)})}function C(t){const s=_(t);if(!s)return back();const n=q(s),a=W(s),c=o=>s.stats[o]||{r:0,x:0},e=s.words.slice().sort((o,u)=>c(u).x-c(o).x||c(o).r-c(u).r),i=s.rounds[s.rounds.length-1];k(`
    ${S(`<div class="title">${esc(s.name)}</div>`,`<button class="ib" id="del" aria-label="ลบ session">${icon("trash")}</button>`)}
    <main>
      <div class="stats">
        <div class="stat"><b>${s.rounds.length}</b><span>รอบที่เล่น</span></div>
        <div class="stat"><b style="color:var(--ok)">${n.pct===null?"–":n.pct+"%"}</b><span>ถูก ${n.r}/${n.r+n.x} ครั้ง</span></div>
        <div class="stat"><b>${i?`${i.right}/${i.n}`:"–"}</b><span>รอบล่าสุด</span></div>
      </div>
      <div class="h2">คำในชุด · ผิดบ่อยอยู่บนสุด</div>
      <ul class="wl">${e.map(o=>{const u=x.get(o),f=s.stats[o];return u?`<li><div class="wd"><span class="w">${esc(u.w)}</span> <span class="p">${u.pos}</span><div class="th">${esc(u.th)}</div></div>
          <span class="sc">${f?`<span class="r">✓ ${f.r}</span><br><span class="x">✗ ${f.x}</span>`:'<span class="p">ยังไม่เล่น</span>'}</span></li>`:""}).join("")}</ul>
    </main>
    <footer>
      <div class="seg">${[["en","อังกฤษ → ไทย"],["th","ไทย → อังกฤษ"],["mix","สลับ"]].map(([o,u])=>`<button data-dir="${o}" aria-pressed="${r.dir===o}">${u}</button>`).join("")}</div>
      ${a.length?`<button class="btn bad" id="wrong">${icon("target")}ฝึกเฉพาะคำที่ยังผิด (${a.length})</button>`:""}
      <div class="row"><button class="btn" id="flash">${icon("cards")}Flash card</button><button class="btn pri" id="quiz">${icon("quiz")}Quiz</button></div>
    </footer>`),l("#del",()=>{confirm("ลบ session นี้และสถิติของมัน?")&&(r.sessions=r.sessions.filter(o=>o!==s),L(),back())}),l("[data-dir]",o=>{r.dir=o.currentTarget.dataset.dir,L(),C(t)}),l("#flash",()=>nav(()=>J(t,s.words))),l("#quiz",()=>s.words.length<2?toast("Quiz ต้องมีอย่างน้อย 2 คำในชุด"):nav(()=>B(t,s.words))),l("#wrong",()=>nav(()=>B(t,a)))}function K(t,s,n,a,c,e){t.rounds.push({t:Date.now(),mode:s,n,right:a}),t.used=Date.now(),L(),nav(()=>os(t.id,s,n,a,c,e),!0)}const P=t=>S(`<div class="sub">${t}</div>`,'<span style="width:2.9rem"></span>',"x"),I=`<button class="ib" id="say" aria-label="ฟังเสียง" style="flex:none">${icon("vol")}</button>`;function J(t,s){const n=_(t),a=j(s),c=new Set,e=[];let i=0,o=null,u=!1,f="en";function h(){if(!a.length)return K(n,"flash",s.length,i,e,s);o=x.get(a.shift()),u=!1,f=N(),E()}function V(){const p=`<div class="big">${esc(o.w)}</div><div class="meta">${U(o)}${R(o)}</div>`,w=`<div class="th-big">${esc(o.th)}</div>`;return u?`${p}<div style="height:1px;width:60%;background:var(--line);margin:1.1rem 0"></div>${w}`:f==="en"?p:w}function E(){k(`
      ${P(`จำได้ ${i} · เหลือ ${a.length+1} ใบ`)}
      <div class="progress"><i style="width:${Math.round(100*c.size/s.length)}%"></i></div>
      <div class="stage"><div class="flash ${u?"back":""}" id="card" role="button" aria-label="แตะเพื่อพลิกการ์ด">
        <span class="stamp yes">จำได้</span><span class="stamp no">ยังไม่ได้</span>
        ${V()}<div class="hint">${u?"ปัดขวา = จำได้ · ปัดซ้าย = ยังไม่ได้":"แตะเพื่อพลิก"}</div></div></div>
      <footer><div class="row">
        <button class="btn bad" id="no">${icon("x")}ยังไม่ได้</button>
        ${I.replace("flex:none","flex:none;height:3.5rem")}
        <button class="btn ok" id="yes">${icon("check")}จำได้</button></div></footer>`),l("#say",()=>X(o.w)),l("#no",()=>m(!1)),l("#yes",()=>m(!0)),T($("card"))}function m(p){c.has(o.w)||(c.add(o.w),F(n,o.w,p),p?i++:e.push(o.w)),p||(a.push(o.w),G(40)),h()}function T(p){let w=null,v=0;p.addEventListener("pointerdown",b=>{w=b.clientX,v=0,p.setPointerCapture(b.pointerId),p.style.transition="none"}),p.addEventListener("pointermove",b=>{w!==null&&(v=b.clientX-w,p.style.transform=`translateX(${v}px) rotate(${v/25}deg)`,p.classList.toggle("go-r",v>60),p.classList.toggle("go-l",v<-60))}),p.addEventListener("pointerup",()=>{p.style.transition="transform .15s",p.style.transform="";const b=v;if(w=null,Math.abs(b)>80)return m(b>0);Math.abs(b)<8&&(u=!u,E())}),p.addEventListener("pointercancel",()=>{w=null,p.style.transform=""})}h()}function B(t,s){const n=_(t),a=j(s),c=n.words.map(h=>x.get(h)).filter(Boolean),e=[];let i=0,o=0,u=!1;function f(){if(i>=a.length)return K(n,"quiz",a.length,o,e,s);const h=x.get(a[i]),V=N(),E=v=>v.d.filter(b=>n.words.includes(b)).length,m=j(ns.get(h.w)||[]).slice(0,5).sort((v,b)=>E(b)-E(v))[0],T=ts(h,c,Math.random,m?.d),p=v=>m||V!=="en"?`${esc(v.w)} <span class="p muted" style="font-size:.85rem">(${v.pos})</span>`:esc(v.th),w=m?`<div class="sent">${esc(m.s).replace("___",'<span class="blank">______</span>')}</div><div class="muted" style="font-size:.9rem">เลือกคำที่เติมในช่องว่าง</div>`:V==="en"?`<div class="big">${esc(h.w)}</div><div class="meta" style="display:flex;gap:.4rem">${U(h)}${R(h)}</div>${I}`:`<div class="th-big">${esc(h.th)}</div><div class="muted" style="font-size:.9rem">เลือกคำภาษาอังกฤษ</div>`;u=!1,k(`
      ${P(`ข้อ ${i+1}/${a.length} · ถูก ${o}`)}
      <div class="progress"><i style="width:${Math.round(100*i/a.length)}%"></i></div>
      <div class="prompt">
        ${w}
      </div>
      <footer><div class="opts">${T.map((v,b)=>`<button class="opt" data-k="${b}"><span class="bub">${b+1}</span><span>${p(v)}</span></button>`).join("")}</div></footer>`),l("#say",()=>X(h.w)),l("[data-k]",v=>{if(u)return;u=!0;const b=T[+v.currentTarget.dataset.k],M=b===h;F(n,h.w,M),M?o++:(e.push(h.w),G([60,50,60])),g.querySelectorAll("[data-k]").forEach(z=>{const Z=T[+z.dataset.k];Z===h?z.classList.add("ok"):Z===b&&z.classList.add("bad")});const D=g.querySelector(".blank");if(D&&(D.textContent=h.w,D.classList.add(M?"ok":"bad")),M)return setTimeout(()=>{i++,f()},m?1e3:550);m&&g.querySelectorAll("[data-k]").forEach(z=>z.lastElementChild.insertAdjacentHTML("beforeend",` <span class="muted" style="font-size:.85rem">= ${esc(T[+z.dataset.k].th)}</span>`)),g.querySelector(".prompt").insertAdjacentHTML("beforeend",`<div class="muted" style="font-size:.9rem">${esc(h.w)} = ${esc(h.th)}<br>แตะตรงไหนก็ได้เพื่อไปข้อต่อไป</div>`),g.insertAdjacentHTML("beforeend",'<button class="tapnext" aria-label="ไปข้อต่อไป"></button>'),g.querySelector(".tapnext").onclick=()=>{i++,f()}})}f()}function os(t,s,n,a,c,e){const i=Math.round(100*a/n);k(`
    ${S(`<div class="title">${s==="quiz"?"จบ Quiz":"จบ Flash card"}</div>`)}
    <main>
      <div class="big-score" style="color:${i>=70?"var(--ok)":"var(--ink)"}">${a}/${n}</div>
      <p class="center muted">${i}% ${s==="flash"?"· นับเฉพาะครั้งแรกที่เจอแต่ละคำ":""}<br><b style="color:var(--ink)">${i>=90?"เยี่ยมมาก":i>=70?"ดีขึ้นเรื่อยๆ":"ทวนอีกรอบ เดี๋ยวก็จำได้"}</b></p>
      ${c.length?`<div class="h2">คำที่ผิดรอบนี้</div><ul class="wl">${c.map(u=>{const f=x.get(u);return`<li><div class="wd"><span class="w">${esc(f.w)}</span> <span class="p">${f.pos}</span><div class="th">${esc(f.th)}</div></div></li>`}).join("")}</ul>`:""}
    </main>
    <footer>
      ${c.length?`<button class="btn bad" id="again-wrong">${icon("target")}ทำเฉพาะคำที่ผิด (${c.length})</button>`:""}
      <div class="row"><button class="btn" id="again">${icon("again")}เล่นอีกรอบ</button><button class="btn pri" id="done">${icon("check")}เสร็จ</button></div>
    </footer>`);const o=s==="quiz"?B:J;l("#done",back),l("#again",()=>nav(()=>o(t,e),!0)),l("#again-wrong",()=>nav(()=>o(t,c),!0))}return{home:Y,mark(t,s){const n=r.words[t]=r.words[t]||{r:0,x:0};s?n.r++:n.x++,n.last=s?1:0,L()},last:()=>r.sessions.slice().sort((t,s)=>(s.used||s.created)-(t.used||t.created))[0]||null,open(t){nav(Y),nav(()=>C(t))},summary(){const t=r.sessions.reduce((s,n)=>{const a=q(n);return{r:s.r+a.r,x:s.x+a.x}},{r:0,x:0});return r.sessions.length?`${r.sessions.length} session · ถูก ${t.r+t.x?Math.round(100*t.r/(t.r+t.x)):0}%`:`${y.length} คำ · ${VOCAB_CATS.length} หมวด · Flash card + Quiz`},report(){if(!r.sessions.length)return"";const t=["TGAT1 ศัพท์"];for(const s of r.sessions){const n=q(s),a=s.rounds[s.rounds.length-1],c=s.words.filter(e=>s.stats[e]?.x).sort((e,i)=>s.stats[i].x-s.stats[e].x).slice(0,10);t.push(`- ${s.name}: เล่น ${s.rounds.length} รอบ, ถูก ${n.pct??"-"}% (${n.r}/${n.r+n.x})`+(a?`, รอบล่าสุด ${a.right}/${a.n} (${a.mode})`:"")+(c.length?`
  ผิดบ่อย: ${c.map(e=>`${e} (${x.get(e)?.pos||""} ✗${s.stats[e].x})`).join(", ")}`:""))}return t.join(`
`)}}})();
