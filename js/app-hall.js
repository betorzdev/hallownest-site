(()=>{"use strict";const C=globalThis.HK,J=C.foes,o=C.hall,i=C.app,{t:a,pick:H,KEY:Q,el:u,NT:P,esc:s,load:sl,save:nl,prefs:h,savePrefs:q,brackets:il,corners:ol,chevron:rl,rule:hl,fight:cl,fs:dl,alive:X,hallFight:ul,foe:Z,phasesOf:fl,totalHp:bl,fightReset:V,jrNarrow:Y,enduranceOf:pl,fightEndHtml:ll,fightSumHtml:tl,wonNote:$l,dealtOf:gl,arenaHtml:ml,render:k,underNav:R,navTo:D,actions:z}=i;i.marks={};const kl=()=>{try{i.marks=o.normalizeMarks(JSON.parse(sl(Q.hall)||"{}"))}catch{i.marks={}}S=null},K=()=>nl(Q.hall,Object.keys(i.marks).length?JSON.stringify(i.marks):null),b={at:"diffAt",asra:"diffAs",radiant:"diffRa"};let M=!1;i.hallTablet=!1;let v="",U=!1,S=null;const vl=l=>["Godhome","Pantheon of Hallownest"].includes(l.zone&&l.zone.en),Sl='<svg class="ped-lever" viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d="M3 15h12M9 15L5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="5" cy="5" r="1.9" fill="currentColor"/></svg>',F=(l,t)=>(i.marks[l]||[]).includes(t),G=l=>Array.isArray(i.progress.statues)&&!i.progress.statues.includes(l)&&!o.DIFFS.some(t=>F(l,t));let f=null,E=null,O="";const al=(l,t)=>f&&f.id===l&&f.d===t?f.on?" is-inking":" is-out":"",L=(l,t,e="")=>`<img class="hall-badge m-${l} ${t?"is-on":""}${e}" src="assets/hall/badge-${l}.png" alt="" width="20" height="20">`,_=l=>H(J.FOE_BY_ID[l.id].name),Fl=l=>l.of?o.STATUE_BY_ID[l.of]:o.STATUES.find(t=>t.of===l.id)||null;function Tl(l){return`<div class="fight-body hall">${il}${l}${ul()?Hl():Il()}</div>`}function Il(){const l=o.STATUES.length,t=o.idolTier(i.marks),e=Object.fromEntries(o.DIFFS.map(n=>[n,o.STATUES.filter(g=>F(g.id,n)).length])),r=o.DIFFS.map(n=>{const g=e[n],m=v===n;return`<li class="hall-count${f&&f.d===n?" is-flash":""}"><button type="button" class="hall-count-btn ${m?"is-on":""}" data-act="hallFilter" data-value="${n}"
        aria-pressed="${m}" title="${s(a("hallFilterBtn",{diff:a(b[n])}))}">${L(n,g>0)}
        <span class="hall-count-num"><b>${i.NF[0].format(g)}</b><i class="u">/${l}</i></span>
        <span class="hall-count-lbl">${s(a(b[n]))}</span></button></li>`}).join(""),c=v?`<p class="hall-filter-note" role="status">${s(a(e[v]===0?"hallFilterNone":e[v]===1?"hallFilterOnOne":"hallFilterOn",{won:i.NF[0].format(e[v]),diff:a(b[v]),left:i.NF[0].format(l-e[v])}))}</p>`:"",$=n=>{const g="hall-bulk-"+(n?"set":"unset");return`<div class="hall-bulk-row" role="group" aria-labelledby="${g}">
        <span class="lbl" id="${g}">${s(a(n?"hallBulkSet":"hallBulkUnset"))}</span>
        ${o.DIFFS.map(m=>{const x=a(n?"hallBulkSetDiff":"hallBulkUnsetDiff",{n:l,diff:a(b[m])});return`<button type="button" class="btn hall-bulk-btn" data-act="hallMarkAll" data-value="${m}" data-on="${n?1:0}"
          aria-label="${s(x)}" title="${s(x+" · "+a("hallBulkRule"))}"
          ${(n?e[m]<l:e[m]>0)?"":"disabled"}>${L(m,n)}</button>`}).join("")}
      </div>`},T=S?`<p class="hall-bulk-done"><span role="status">${s(a((S.on?"hallBulkDoneSet":"hallBulkDoneUnset")+(S.n===1?"One":""),{diff:a(b[S.d]),n:i.NF[0].format(S.n)}))}</span>
      <button type="button" class="btn hall-undo" data-act="hallUndo">${s(a("hallUndo"))}</button></p>`:"",I=!!i.saveLock(),N=I?"":`<button type="button" class="text-btn bulk-toggle hall-bulk-toggle" data-act="hallBulk" aria-expanded="${U}"
        aria-controls="hall-bulk" title="${s(a("hallBulkHint",{n:l}))}">${s(a("hallBulk"))}${rl(U)}</button>`,y=U&&!I?`<div class="hall-bulk" id="hall-bulk">${$(!0)}${$(!1)}${T}</div>`:"",B=f&&f.tier!==t?t?" is-lit":" is-out":"",j=`<header class="hall-idol ${t?"":"is-off"}${B}">
      <div class="hall-idol-id">
        <span class="hall-idol-art"><img src="assets/hall/idol-${t||"at"}.png" alt=""></span>
        <div>
          <h3>${s(a("hallIdol"))}</h3>
          <p class="hall-idol-note">${s(t?a("hallIdolOn",{n:l,diff:a(b[t])}):a("hallIdolOff",{n:l}))}</p>
        </div>
      </div>
      <ul class="hall-counts" aria-label="${s(a("hallCountTitle"))}">${r}</ul>
      <div class="hall-idol-acts">
        ${N}
        ${Bl()}
      </div>
    </header>
    ${c}${y}`,p=n=>{const g=n.id===h.hallId,m=o.DIFFS.filter(A=>F(n.id,A)).map(A=>a(b[A])),x=G(n.id),Ml=_(n)+" · "+(x?a("hallLockedShort"):m.length?m.join(", "):a("hallNoMarks")),W=!!v&&F(n.id,v),El=E!==null&&!!E&&F(n.id,E),Ol=E===null||W===El?"":W?"is-dimming":"is-waking",Nl=f&&f.id===n.id&&f.on?"is-marked":"",jl=n.via==="dream"?'<img class="ped-dream" src="assets/abilities/dream1.png" alt="">':n.via==="lever"?Sl:"";return`<button type="button" class="ped-btn ${n.via==="dream"?"is-dream":""} ${g?"is-on":""} ${W?"is-dim":""} ${x?"is-locked":""} ${Ol} ${Nl}"
        data-act="hallPick" data-id="${n.id}" aria-pressed="${g}" tabindex="${g?0:-1}" title="${s(Ml)}">
        <span class="ped-niche"><img src="assets/hall/${o.artOf(n)}.png" alt="" loading="lazy">${jl}</span>
        <span class="ped-name"${P}>${s(n.short?H(n.short):_(n))}</span>
        <span class="ped-marks" aria-hidden="true">${o.DIFFS.map(A=>L(A,F(n.id,A),al(n.id,A))).join("")}</span>
        <span class="sr-only">${s(m.length?m.join(", "):a("hallNoMarks"))}${n.via?" · "+s(a(n.via==="dream"?"hallViaDream":"hallViaLever")):""}</span>
      </button>`},d=[...o.PEDESTALS].reverse().find(n=>n.length===2),w=o.PEDESTALS.map(n=>n.length===1||n===d?n.map(g=>`<div class="ped">${p(g)}</div>`).join(""):`<div class="ped ped-pair" title="${s(a(n[1].via==="dream"?"hallViaDream":"hallViaLever"))}">${n.map(p).join("")}</div>`).join("");return`${j}
      ${i.hallTablet?Al():`<div class="hall-room ${M?"is-reading":""}${O==="close"?" is-fresh":""}">
        <div class="hall-floor">
          <div class="hall-grid" role="group" aria-label="${s(a("fightTabHall"))}">${w}</div>
          <p class="hall-rules">${s(a("hallRules"))}</p>
        </div>
        <article class="hall-plaque jr-page" aria-live="polite">${yl()}</article>
      </div>`}`}function yl(){const l=o.STATUE_BY_ID[h.hallId],t=J.FOE_BY_ID[l.id],e=Fl(l),r=l.via||e&&e.via,c=dl().stats["nail.damage"].value,$=Object.fromEntries(o.DIFFS.map(d=>[d,{total:bl(t,d),...pl(t,d)}])),T=!!i.saveLock(),I=o.DIFFS.map(d=>{const w=$[d],n=F(l.id,d);return`<tr class="${n?"is-won":""}">
        <th scope="row"><button type="button" class="hall-mark" data-act="hallMark" data-value="${d}" aria-pressed="${n}" ${T?"disabled":""}
          title="${s(T?a(b[d]):a(n?"hallMarkUnset":"hallMarkSet",{diff:a(b[d])}))}"><span class="hall-socket">${L(d,!0,al(l.id,d))}</span>${s(a(b[d]))}</button></th>
        <td>${i.NF[0].format(w.total)}</td>
        <td>${i.NF[0].format(Math.ceil(w.total/c))}</td>
        <td>${i.NF[0].format(w.n)}</td>
      </tr>`}).join(""),N=t.pool?1:fl(t,"at").length,y=$.at.worstHit,B=$.asra.worstHit,j=[G(l.id)?a("hallLocked"):"",N>1?a("hallNotePhases",{n:N}):"",a("hallNoteHits",{n:i.NF[0].format(c)}),a(y===1?"hallNoteSurviveOne":"hallNoteSurvive",{at:y,asra:B})].filter(Boolean).join(" "),p=`<table class="hall-table${T?" is-held":""}">
        <thead><tr>
          <th scope="col">${s(a("hallColGame"))}</th>
          <th scope="col">${s(a("jrHp"))}</th>
          <th scope="col">${s(a("hallColHits"))}</th>
          <th scope="col">${s(a("hallColSurvive"))}</th>
        </tr></thead>
        <tbody>${I}</tbody>
      </table>
      <p class="hall-mark-hint">${s(a(T?"hallMarkHeld":"hallMarkHint"))}</p>
      <p class="hall-notes">${s(j)}</p>
      <p class="hall-arena"><b>${s(a("hallArena"))}</b> ${s(l.arena?H(l.arena):a(vl(t)?"hallArenaPantheon":"hallArenaSame"))}</p>
      <div class="hall-go-row" role="group" aria-labelledby="hall-go-lbl">
        <span class="lbl" id="hall-go-lbl">${s(a("hallFightLbl"))}</span>
        ${o.DIFFS.map(d=>`<button type="button" class="btn btn-primary hall-go" data-act="hallFight" data-value="${d}">${s(a(b[d]))}</button>`).join("")}
      </div>`;return`${ol}
      <button type="button" class="btn jr-back" data-act="hallList">‹ ${s(a("fightTabHall"))}</button>
      <div class="hall-art${f&&f.id===l.id&&f.on?" is-marked":""}"><img src="assets/hall/${o.artOf(l)}.png" alt=""></div>
      <h3 class="jr-title"${P}>${s(H(t.name))}</h3>
      <p class="hall-title"${P}>${s(H(l.title))}</p>
      ${hl}
      ${e?`<button type="button" class="btn hall-other" data-act="hallPick" data-id="${e.id}">${s(a(r==="dream"?"hallDream":"hallLever",{name:_(e)}))}</button>`:""}
      ${p}`}function wl(l,t){const e=[...u.fight.querySelectorAll(".ped-btn")],r=e.indexOf(t);if(r<0)return;let c=r;if(l==="Home")c=0;else if(l==="End")c=e.length-1;else if(l==="ArrowLeft")c=Math.max(0,r-1);else if(l==="ArrowRight")c=Math.min(e.length-1,r+1);else{const T=e.map(p=>p.getBoundingClientRect()),I=T[r],N=(I.left+I.right)/2,y=[...new Set(T.map(p=>Math.round(p.top)))].sort((p,d)=>p-d),B=y.indexOf(Math.round(I.top))+(l==="ArrowUp"?-1:1);if(B<0||B>=y.length)return;let j=1/0;T.forEach((p,d)=>{if(Math.round(p.top)!==y[B])return;const w=Math.abs((p.left+p.right)/2-N);w<j&&(j=w,c=d)})}if(c===r)return;h.hallId=e[c].dataset.id,q(),k();const $=u.fight.querySelector(`.ped-btn[data-id="${h.hallId}"]`);$&&$.focus()}const Dl='<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 1.5 L3.5 6 L8 10.5"/></svg>';function Bl(){return`<button type="button" class="hall-tablet-btn hall-mini" data-act="tablet" aria-pressed="${i.hallTablet}"
        title="${s(a("hallTabletHint"))}">
        <img class="mini-orn" src="assets/hall/tablet-hdr.png" alt="" width="862" height="111">
        <span class="mini-lbl">${s(a("hallTablet"))}</span>
        <img class="mini-orn is-ftr" src="assets/hall/tablet-ftr.png" alt="" width="520" height="70">
      </button>`}function Al(){const l=(t,e)=>{const r=o.STATUE_BY_ID[t],c=o.tabletMark(i.marks,t),$=c?`<img class="tablet-mark m-${c}" src="assets/hall/badge-${c}.png" alt="" width="36" height="36">`:'<span class="tablet-mark is-empty"></span>';return`<li class="tablet-row" style="--i:${e}">${$}<span class="tablet-name"${P}>${s(r.tablet?H(r.tablet):_(r))}</span><span class="sr-only"> · ${s(a(c?b[c]:"hallNoMarks"))}</span></li>`};return`<section class="tablet${O==="open"?" is-fresh":""}" aria-labelledby="tablet-title">
      <div class="tablet-bar"><button type="button" class="tablet-back" data-act="tabletClose">${Dl}${s(a("hallStatues"))}</button></div>
      <div class="tablet-page">
        <img class="tablet-hdr" src="assets/hall/tablet-hdr.png" alt="" width="862" height="111">
        <h3 class="tablet-title" id="tablet-title" tabindex="-1">${s(a("fightTabHall"))}</h3>
        <ol class="tablet-list">${o.TABLET.map(l).join("")}</ol>
        <img class="tablet-ftr" src="assets/hall/tablet-ftr.png" alt="" width="520" height="70">
      </div>
    </section>`}function Hl(){const l=o.STATUE_BY_ID[h.hallId],t=h.hallDiff,e=`<button type="button" class="btn btn-primary" data-act="fightReset">${s(a("runAgain"))}</button>
      <button type="button" class="btn" data-act="hallBack">‹ ${s(a("hallBack"))}</button>`,r=cl.over&&X()?ll({won:!0,cls:"hall-done",title:a("fightWon"),acts:e,note:$l(Z()),sum:tl()}):X()?"":ll({won:!1,cls:"hall-done",title:a("fightDead"),note:a("hallDied",gl(Z())),sum:tl(),acts:e});return`<div class="run-head hall-head">
        <h3>${s(_(l))}</h3>
        <span class="fighter-phase hall-diff">${L(t,F(l.id,t))}${s(a(b[t]))}</span>
        <span class="hall-head-acts">
          <button type="button" class="btn" data-act="fightReset" title="${s(a("fightResetHint"))}">${s(a("fightReset"))}</button>
          <button type="button" class="btn" data-act="hallBack">‹ ${s(a("hallBack"))}</button>
        </span>
      </div>
      ${ml(r)}`}const el=()=>M&&Y.matches;i.navParts.hall={get:()=>({id:h.hallDiff||el()?h.hallId:"",diff:h.hallDiff,tablet:i.hallTablet,reading:el()}),set(l){const t=o.STATUE_BY_ID[l.id]?l.id:h.hallId,e=o.DIFFS.includes(l.diff)?l.diff:"",r=e!==h.hallDiff||e&&t!==h.hallId;h.hallId=t,h.hallDiff=e,i.hallTablet=!!l.tablet,Y.matches&&(M=!!l.reading),q(),r&&V()}},i.edits("hallMark","hallMarkAll","hallUndo"),Object.assign(z,{hallPick(l){const t=l.dataset.id;if(!o.STATUE_BY_ID[t])return;h.hallId=t,M=!0,i.hallTablet=!1,q(),D(!1),k();const e=u.fight.querySelector(".hall-plaque");if(Y.matches)e&&R(e)&&e.scrollIntoView({block:"start"});else{const r=u.fight.querySelector(`.ped-btn[data-id="${t}"]`);r&&r.focus()}},hallList(){M=!1,D(!0),k();const l=u.fight.querySelector(`.ped-btn[data-id="${h.hallId}"]`);l&&(l.scrollIntoView({block:"nearest"}),l.focus())},hallFight(l){const t=l.dataset.value;if(!o.DIFFS.includes(t))return;i.track("hall-fight",{boss:h.hallId,diff:t}),h.hallDiff=t,i.hallTablet=!1,q(),V(),D(!1),k(),R(u.fight)&&u.fight.scrollIntoView({block:"start"});const e=u.fight.querySelector('.hall-head [data-act="hallBack"]');e&&e.focus({preventScroll:!0})},hallMark(l){const t=l.dataset.value,e=o.idolTier(i.marks);G(h.hallId)&&(i.progress=C.progress.normalize({...i.progress,statues:[...i.progress.statues,h.hallId]}),i.saveProgress()),i.marks=o.toggleMark(i.marks,h.hallId,t),S=null,K(),f={id:h.hallId,d:t,on:F(h.hallId,t),tier:e},k(),f=null;const r=u.fight.querySelector(`.hall-mark[data-value="${t}"]`);r&&r.focus({preventScroll:!0})},hallBulk(){U=!U,k();const l=u.fight.querySelector('[data-act="hallBulk"]');l&&l.focus({preventScroll:!0})},hallMarkAll(l){const t=l.dataset.value,e=l.dataset.on==="1";if(!o.DIFFS.includes(t))return;const r=o.STATUES.filter($=>F($.id,t)!==e).length;if(!r)return;S={prev:i.marks,d:t,on:e,n:r},i.marks=o.markAll(i.marks,t,e),K(),k();const c=u.fight.querySelector('[data-act="hallUndo"]');c&&c.focus({preventScroll:!0})},hallUndo(){if(!S)return;const{prev:l,d:t,on:e}=S;i.marks=l,S=null,K(),k();const r=u.fight.querySelector(`[data-act="hallMarkAll"][data-value="${t}"][data-on="${e?1:0}"]`);r&&r.focus({preventScroll:!0})},tablet(){i.hallTablet?z.tabletClose():z.tabletOpen()},tabletOpen(){i.hallTablet=!0,M=!1,O="open",D(!1),k(),O="";const l=u.fight.querySelector(".tablet"),t=u.fight.querySelector(".tablet-title");if(!l)return;const e=l.getBoundingClientRect(),r=e.height<=innerHeight-u.nav.offsetHeight;(R(l)||e.bottom>innerHeight)&&l.scrollIntoView({block:r?"nearest":"start"}),t.focus({preventScroll:!0})},tabletClose(){i.hallTablet=!1,O="close",D(!0),k(),O="";const l=u.fight.querySelector(".hall-tablet-btn");l&&l.focus()},hallFilter(l){const t=l.dataset.value;E=i.hallTablet?null:v,v=v===t||!o.DIFFS.includes(t)?"":t,i.hallTablet=!1,D(!0),k(),E=null;const e=u.fight.querySelector(`.hall-count-btn[data-value="${t}"]`);e&&e.focus({preventScroll:!0})},hallBack(){h.hallDiff="",q(),V(),D(!0),k();const l=u.fight.querySelector(".hall-plaque");l&&R(l)&&l.scrollIntoView({block:"start"})}}),Object.assign(i,{loadMarks:kl,DIFF_KEY:b,renderHall:Tl,hallMove:wl})})();
