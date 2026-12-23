const Grammar=(()=>{const{shuffle:I}=VocabCore,K="tgat-gram-v1",V={learn:8,test:10},k=["ผสมทุกด่าน","ช่องนี้เป็น V. แท้ไหม","หลังคำนี้ใช้รูปไหน","ช่องนี้เป็นคำชนิดไหน","คำเชื่อมและ clause","บุพบทเฉพาะคำ"],st=["สุ่มจากทุกด่าน","นับ V. แท้ · tense · passive · ประธานกริยา","บุพบท + V-ing · used to · make/let · กริยาคู่","noun / adj / adv · -ing/-ed · much/many","although/despite · who/which/what · parallel","interested in · depend on · famous for"],A={learn:"แบบฝึกหัด",test:"วัดความรู้"},b=$("vocab"),c=store.get(K,null)||{q:{},hist:[],miss:[]};c.intro||={};const D=()=>store.set(K,c);let v="learn";const _=t=>t.replace(/\{[svo]:([^}]*)\}/g,"$1"),U='<span class="blank cur">&ensp;&ensp;&ensp;&ensp;</span>',Y=t=>esc(_(t.s)).replace("___",U),N=(t,s)=>esc(t.s).replace(/\{([svo]):([^}]*)\}/g,'<span class="g-$1">$2</span>').replace("___",s),q='<p class="muted" style="font-size:.82rem;margin:0"><span class="g-s">ประธาน</span> · <span class="g-v">V. แท้</span> · <span class="g-o">กรรม</span></p>',z=t=>c.q[_(t.s)]||[0,0],W=t=>GRAMMAR.filter(s=>!t||s.d===t),B=t=>{let s=0,n=0;for(const r of t){const[e,a]=z(r);s+=e,n+=a}return n?Math.round(100*s/n):null},at=()=>new Date().toLocaleDateString("th-TH",{day:"numeric",month:"short"});function h(t){showOnly("vocab"),b.innerHTML=t}const d=(t,s)=>b.querySelectorAll(t).forEach(n=>n.addEventListener("click",s)),g=(t,s="",n="back")=>`<div class="topbar"><button class="ib" data-back aria-label="${n==="x"?"ออก":"กลับ"}">${icon(n)}</button>${t}${s}</div>`;function x(){h(`
    ${g('<div class="title">Grammar</div>')}
    <main>
      <p class="muted" style="margin:.2rem 0 0">ประโยคสั้นเติมคำ 4 ตัวเลือก · แต่งใหม่ ไม่ใช่ข้อสอบจริง</p>
      <div class="h2">โหมด</div>
      <div class="seg">
        <button data-m="learn" aria-pressed="${v==="learn"}">แบบฝึกหัด<br><small>ไล่ขั้นคิดก่อนตอบ · ${V.learn} ข้อ</small></button>
        <button data-m="test" aria-pressed="${v==="test"}">วัดความรู้<br><small>ไม่ใบ้ เฉลยตอนจบ · ${V.test} ข้อ</small></button>
      </div>
      <div class="h2">เลือกหมวด</div>
      ${E.map(([t,s],n)=>`<button class="sess" data-t="${n}"><div class="t">${t}</div><div class="m">${s}</div></button>`).join("")}
      ${c.hist.length?`<div class="h2">ล่าสุด</div><ul class="wl">${c.hist.slice(0,5).map(t=>`<li><div class="wd">${A[t.m]} · ${k[t.d]}<div class="th">${t.date}</div></div><span class="sc">${t.r}/${t.n}</span></li>`).join("")}</ul>`:""}
    </main>`),d("[data-m]",t=>{v=t.currentTarget.dataset.m,x()}),d("[data-t]",t=>{const s=+t.currentTarget.dataset.t;nav(()=>et(s))})}const C=GRAMMAR_INTRO,E=[["ต้องเก็บ","ง่าย หรือ ออกเยอะ"],["ควรเก็บ","ปานกลาง หรือ เจอบ้างแต่ไม่เยอะ"],["เก็บไว้ก็ดี","ยาก หรือ ไม่ค่อยเจอ"]],F=async()=>C;async function et(t){h(`${g(`<div class="title">${E[t][0]}</div>`)}<main><p class="muted">กำลังโหลด…</p></main>`);let s;try{s=(await F()).split(/^## /m).find(e=>e.startsWith("ลำดับความสำคัญ")).split(/^### /m)[t+1]}catch{return toast("โหลดหมวดไม่ได้")}const n=[...s.matchAll(/^\|([^|\n]*)\|([^|\n]*)\|([^|\n]*)\|/gm)].filter(e=>/^\s*(\d|ไม่มี)/.test(e[2])).map(e=>({name:e[1].trim().replace(/\*\*/g,""),loc:e[2].trim(),why:e[3].trim(),d:+(e[2].match(/^\s*(\d)/)||[0,0])[1]})),r=[...new Set(n.map(e=>e.d).filter(Boolean))].sort();h(`
    ${g(`<div class="title">${E[t][0]} · ${E[t][1]}</div>`)}
    <main>
      <div class="h2">บทเรียน · ${n.length} บท</div>
      ${n.map((e,a)=>`
      <button class="sess" data-c="${a}"${e.d?"":" disabled"}>
        <div class="t">${a+1}. ${esc(e.name)}</div>
        <div class="m">${e.d?`ด่าน ${esc(e.loc)}`:"ยังไม่มีในแอป"} · ${y(e.why)}</div>
      </button>`).join("")}
      <div class="h2">ฝึกด่านที่อยู่ในหมวดนี้ · ${A[v]}</div>
      ${r.map(e=>{const a=B(W(e));return`
      <button class="sess" data-d="${e}">
        <div class="t">${e}. ${k[e]}</div>
        <div class="m">${st[e]} · ${W(e).length} ข้อ${a===null?"":` · ถูก ${a}%`}</div>
        <div class="meter"><i style="width:${a??0}%"></i></div>
      </button>`}).join("")}
    </main>`),d("[data-c]",e=>{const a=n[+e.currentTarget.dataset.c];nav(()=>nt(a))}),d("[data-d]",e=>{const a=+e.currentTarget.dataset.d;nav(()=>v==="learn"&&!c.intro[a]?J(a):O(a,G(a)))})}function nt(t){const s=(C.split(/^## /m).find(u=>u.startsWith(`ด่าน ${t.d} `))||"").split(/^### /m).slice(1),n=t.loc.slice(1),r=n.match(/แบบ (\S)/),e=n.match(/ขั้น (\d)(?:–(\d))?/),a=r?[`แบบ ${r[1]}`]:n.includes("ข้อยกเว้น")?["ข้อยกเว้น"]:e?Array.from({length:(e[2]||e[1])-e[1]+1},(u,S)=>`ขั้นที่ ${+e[1]+S} `):null,l=t.name.split(/ [(+/→]/)[0].toLowerCase(),o=a?s.filter(u=>a.some(S=>u.startsWith(S))):s.filter(u=>u.toLowerCase().includes(l));let L=P((o.length?o:s).map(u=>"### "+u).join(`
`));o.length&&(L=L.replaceAll("<details>","<details open>")),h(`${g(`<div class="title">${esc(t.name)}</div>`)}
    <main>
      <p class="muted" style="font-size:.85rem">ด่าน ${esc(t.loc)} · ${k[t.d]} · ${y(t.why)}</p>
      <div class="doc">${L}</div>
      <button class="sess" data-i="${t.d}"><div class="t">อ่านคำนำด่าน ${t.d} ทั้งหมด</div><div class="m">วิธีคิด · ตัดตัวเลือก · ตัวอย่าง · กับดัก</div></button>
    </main>
    <footer><button class="btn pri" id="go">${icon("play")}ฝึกด่าน ${t.d} · ${A[v]}</button></footer>`),d("[data-i]",()=>nav(()=>J(t.d))),d("#go",()=>nav(()=>O(t.d,G(t.d))))}async function J(t){h(`${g('<div class="title">คำนำ</div>')}<main class="doc"><p class="muted">กำลังโหลด…</p></main>`);try{await F()}catch{return toast("โหลดคำนำไม่ได้")}const s=C.split(/^## /m).find(n=>n.startsWith(t?`ด่าน ${t} `:"ลำดับความสำคัญ"))||"";t&&(c.intro[t]=!0,D()),h(`${g(`<div class="title">${t?`ด่าน ${t} · ${k[t]}`:"ควรเก็บอะไรก่อน"}</div>`)}
    <main class="doc">${P(s.slice(s.indexOf(`
`)))}</main>
    ${t?`<footer><button class="btn pri" id="go">${icon("play")}เริ่มแบบฝึกหัดด่าน ${t}</button></footer>`:""}`),d("#go",()=>{v="learn",nav(()=>O(t,G(t)),!0)})}const y=t=>esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\*(.+?)\*/g,"<i>$1</i>").replace(/`(.+?)`/g,"<code>$1</code>");function P(t){const s=[];let n="";const r=()=>{n&&s.push(n),n=""};for(const e of t.split(`
`)){const a=e.trim(),l=a.match(/^(-|(\d+)\.) (.*)/);if(a.startsWith("|")){if(/^[|\s:-]+$/.test(a))continue;n!=="</table></div>"&&(r(),s.push('<div class="tbl"><table>'),n="</table></div>"),s.push(`<tr>${a.slice(1,-1).split("|").map(o=>`<td>${y(o.trim())}</td>`).join("")}</tr>`)}else if(l&&e.startsWith(" ")&&n)s.push(`<li class="sub">${y(l[3])}</li>`);else if(l){const o=l[2]?"ol":"ul";n!==`</${o}>`&&(r(),s.push(`<${o}>`),n=`</${o}>`),s.push(`<li${l[2]?` value="${l[2]}"`:""}>${y(l[3])}</li>`)}else r(),a.startsWith("### ")?s.push(`${s.some(o=>o.startsWith("<details"))?"</div></details>":""}<details${s.length?"":" open"}><summary>${y(a.slice(4))}</summary><div>`):a.startsWith("> ")?s.push(`<blockquote>${y(a.slice(2))}</blockquote>`):a&&a!=="---"&&s.push(`<p>${y(a)}</p>`)}return r(),s.some(e=>e.startsWith("<details"))&&s.push("</div></details>"),s.join("")}const G=t=>I(W(t)).sort((s,n)=>z(s)[1]-z(n)[1]).slice(0,V[v]);function O(t,s){const n=v,r=s.map(i=>I(i.o)),e=[];let a=0;function l(i,p){const m=p===i.o[0],j=c.q[_(i.s)]||=[0,0];return j[1]++,m&&j[0]++,m||(c.miss=[{s:_(i.s).replace("___",`[${i.o[0]}]`),p,d:i.d},...c.miss].slice(0,30)),e[a]=p,D(),practiced(),m}const o=()=>`${g(`<div class="sub">${A[n]} · ข้อ ${a+1}/${s.length}</div>`,'<span style="width:2.9rem"></span>',"x")}
      <div class="progress"><i style="width:${Math.round(100*a/s.length)}%"></i></div>`,L=(i=new Set)=>`<div class="opts">${r[a].map((p,m)=>`<button class="opt${i.has(s[a].o.indexOf(p))?" cut":""}" data-j="${m}"><span class="bub">${m+1}</span><span>${esc(p)}</span></button>`).join("")}</div>`;function u(){if(a>=s.length)return Q();h(`${o()}<main><p class="gq">${Y(s[a])}</p></main><footer>${L()}</footer>`),d("[data-j]",i=>{l(s[a],r[a][+i.currentTarget.dataset.j]),a++,u()})}function S(){if(a>=s.length)return Q();const i=s[a],p=[],m=new Set;let j=!1,X=!1;function Z(){const H=p.length,tt=H>=i.st.length;h(`${o()}
        <main>
          <p class="gq">${j?N(i,U):Y(i)}</p>${j?q:""}
          ${i.st.map(([R,f,w,M],T)=>T<H?`<div class="gstep done">${esc(R)}: <b class="${p[T]?"r":"x"}">${esc([f,w][M])}</b></div>`:T===H?`<div class="gstep"><div class="label">ขั้น ${T+1}/${i.st.length} · ${esc(R)}</div><div class="row"><button class="btn sm" data-s="0">${esc(f)}</button><button class="btn sm" data-s="1">${esc(w)}</button></div></div>`:"").join("")}
          ${tt?'<p class="muted" id="pickHint" style="font-size:.88rem">เลือกคำตอบด้านล่าง</p>':""}
          <div id="fb"></div>
        </main>
        <footer>${L(m)}</footer>`),d("[data-s]",R=>{const f=i.st[H],w=+R.currentTarget.dataset.s===f[3];w||(j=!0,navigator.vibrate?.(60)),p.push(w),f[4].forEach(M=>m.add(M)),Z()}),d("[data-j]",R=>{if(X)return;if(!tt)return toast("ตอบขั้นคิดข้างบนให้ครบก่อน");X=!0;const f=r[a][+R.currentTarget.dataset.j],w=l(i,f);b.querySelectorAll("[data-j]").forEach(M=>{const T=r[a][+M.dataset.j];T===i.o[0]?M.classList.add("ok"):T===f&&M.classList.add("bad")}),w||navigator.vibrate?.([60,50,60]),b.querySelector(".gq").innerHTML=N(i,`<span class="blank ${w?"ok":"bad"}">${esc(i.o[0])}</span>`),j||b.querySelector(".gq").insertAdjacentHTML("afterend",q),$("pickHint").remove(),$("fb").innerHTML=it(i,f),b.querySelector("main").scrollTop=0,b.insertAdjacentHTML("beforeend",'<button class="tapnext" aria-label="ไปข้อต่อไป"></button>'),b.querySelector(".tapnext").onclick=()=>{a++,S()}})}Z()}function Q(){const i=s.filter((p,m)=>e[m]===p.o[0]).length;c.hist=[{m:n,d:t,r:i,n:s.length,date:at()},...c.hist].slice(0,50),D(),nav(()=>lt(t,n,s,e,i),!0)}n==="test"?u():S()}const it=(t,s)=>`<div class="fb ${s===t.o[0]?"ok":"bad"}" style="margin-top:.8rem">
    <b>${esc(t.r)}</b>
    ${s===t.o[0]?"":`<span class="tip">ตอบ ${esc(s)}: ${esc(t.w[t.o.indexOf(s)-1])}</span>`}
    <span class="tip">แตะตรงไหนก็ได้เพื่อไปต่อ</span></div>`;function lt(t,s,n,r,e){const a=n.map((l,o)=>[l,r[o]]).filter(([l,o])=>o!==l.o[0]);h(`
    ${g('<div class="title">จบชุด</div>')}
    <main>
      <p class="muted center" style="margin:.4rem 0 0">${A[s]} · ${k[t]}</p>
      <div class="big-score" style="color:${e/n.length>=.7?"var(--ok)":"var(--ink)"}">${e}/${n.length}</div>
      ${a.length?`<div class="h2">ข้อที่ผิด</div>${q}${a.map(([l,o])=>`
        <div class="gstep"><p class="gq" style="margin:0">${N(l,`<span class="blank ok">${esc(l.o[0])}</span>`)}</p>
        <div class="fb bad"><b>${esc(l.r)}</b><span class="tip">ตอบ ${esc(o)}: ${esc(l.w[l.o.indexOf(o)-1])}</span></div></div>`).join("")}`:'<p class="center muted">ถูกหมดทุกข้อ</p>'}
    </main>
    <footer><div class="row"><button class="btn" id="done">${icon("check")}เสร็จ</button><button class="btn pri" id="again">${icon("again")}ชุดใหม่</button></div></footer>`),d("#done",back),d("#again",()=>{v=s,nav(()=>O(t,G(t)),!0)})}return{home:x,summary:()=>c.hist.length?`ทำแล้ว ${c.hist.length} ชุด · ถูก ${B(GRAMMAR)}%`:`${GRAMMAR.length} ข้อ · ประโยคสั้นเติมคำ`,report(){return c.hist.length?`TGAT1 Grammar (ประโยคสั้นเติมคำ): ${c.hist.length} ชุด
`+[1,2,3,4,5].map(t=>`- ด่าน ${t} ${k[t]}: ${B(W(t))??"–"}%`).join(`
`)+`
ชุดล่าสุด:
`+c.hist.slice(0,10).map(t=>`- ${t.date} ${A[t.m]} ${k[t.d]}: ${t.r}/${t.n}`).join(`
`)+(c.miss.length?`
ข้อที่ผิดล่าสุด:
`+c.miss.slice(0,10).map(t=>`- ${t.s} · ตอบ ${t.p}`).join(`
`):""):""}}})();
