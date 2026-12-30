(()=>{"use strict";const C=globalThis.HK,J=C.foes,o=C.hall,e=C.app,{t:a,pick:M,KEY:Q,el:u,NT:P,esc:n,load:sl,save:nl,prefs:h,savePrefs:q,brackets:il,corners:ol,chevron:rl,rule:hl,fight:cl,fs:dl,alive:X,hallFight:ul,foe:Z,phasesOf:fl,totalHp:bl,fightReset:V,jrNarrow:Y,enduranceOf:pl,fightEndHtml:ll,fightSumHtml:tl,wonNote:gl,dealtOf:$l,arenaHtml:ml,render:k,underNav:R,navTo:D,actions:z}=e;e.marks={};const kl=()=>{try{e.marks=o.normalizeMarks(JSON.parse(sl(Q.hall)||"{}"))}catch{e.marks={}}S=null},K=()=>nl(Q.hall,Object.keys(e.marks).length?JSON.stringify(e.marks):null),b={at:"diffAt",asra:"diffAs",radiant:"diffRa"};let H=!1;e.hallTablet=!1;let v="",U=!1,S=null;const vl=l=>["Godhome","Pantheon of Hallownest"].includes(l.zone&&l.zone.en),Sl='<svg class="ped-lever" viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d="M3 15h12M9 15L5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="5" cy="5" r="1.9" fill="currentColor"/></svg>',F=(l,t)=>(e.marks[l]||[]).includes(t),G=l=>Array.isArray(e.progress.statues)&&!e.progress.statues.includes(l)&&!o.DIFFS.some(t=>F(l,t));let f=null,E=null,O="";const al=(l,t)=>f&&f.id===l&&f.d===t?f.on?" is-inking":" is-out":"",L=(l,t,s="")=>`<img class="hall-badge m-${l} ${t?"is-on":""}${s}" src="assets/hall/badge-${l}.png" alt="" width="20" height="20">`,_=l=>M(J.FOE_BY_ID[l.id].name),Fl=l=>l.of?o.STATUE_BY_ID[l.of]:o.STATUES.find(t=>t.of===l.id)||null;function Il(l){return`<div class="fight-body hall">${il}${l}${ul()?Ml():Tl()}</div>`}function Tl(){const l=o.STATUES.length,t=o.idolTier(e.marks),s=Object.fromEntries(o.DIFFS.map(i=>[i,o.STATUES.filter($=>F($.id,i)).length])),r=o.DIFFS.map(i=>{const $=s[i],m=v===i;return`<li class="hall-count${f&&f.d===i?" is-flash":""}"><button type="button" class="hall-count-btn ${m?"is-on":""}" data-act="hallFilter" data-value="${i}"
        aria-pressed="${m}" title="${n(a("hallFilterBtn",{diff:a(b[i])}))}">${L(i,$>0)}
        <span class="hall-count-num"><b>${e.NF[0].format($)}</b><i class="u">/${l}</i></span>
        <span class="hall-count-lbl">${n(a(b[i]))}</span></button></li>`}).join(""),c=v?`<p class="hall-filter-note" role="status">${n(a(s[v]===0?"hallFilterNone":s[v]===1?"hallFilterOnOne":"hallFilterOn",{won:e.NF[0].format(s[v]),diff:a(b[v]),left:e.NF[0].format(l-s[v])}))}</p>`:"",g=i=>{const $="hall-bulk-"+(i?"set":"unset");return`<div class="hall-bulk-row" role="group" aria-labelledby="${$}">
        <span class="lbl" id="${$}">${n(a(i?"hallBulkSet":"hallBulkUnset"))}</span>
        ${o.DIFFS.map(m=>{const x=a(i?"hallBulkSetDiff":"hallBulkUnsetDiff",{n:l,diff:a(b[m])});return`<button type="button" class="btn hall-bulk-btn" data-act="hallMarkAll" data-value="${m}" data-on="${i?1:0}"
          aria-label="${n(x)}" title="${n(x+" · "+a("hallBulkRule"))}"
          ${(i?s[m]<l:s[m]>0)?"":"disabled"}>${L(m,i)}</button>`}).join("")}
      </div>`},I=S?`<p class="hall-bulk-done"><span role="status">${n(a((S.on?"hallBulkDoneSet":"hallBulkDoneUnset")+(S.n===1?"One":""),{diff:a(b[S.d]),n:e.NF[0].format(S.n)}))}</span>
      <button type="button" class="btn hall-undo" data-act="hallUndo">${n(a("hallUndo"))}</button></p>`:"",T=!!e.saveLock(),N=T?"":`<button type="button" class="text-btn bulk-toggle hall-bulk-toggle" data-act="hallBulk" aria-expanded="${U}"
        aria-controls="hall-bulk" title="${n(a("hallBulkHint",{n:l}))}">${n(a("hallBulk"))}${rl(U)}</button>`,y=U&&!T?`<div class="hall-bulk" id="hall-bulk">${g(!0)}${g(!1)}${I}</div>`:"",B=f&&f.tier!==t?t?" is-lit":" is-out":"",j=`<header class="hall-idol ${t?"":"is-off"}${B}">
      <div class="hall-idol-id">
        <span class="hall-idol-art"><img src="assets/hall/idol-${t||"at"}.png" alt=""></span>
        <div>
          <h3>${n(a("hallIdol"))}</h3>
          <p class="hall-idol-note">${n(t?a("hallIdolOn",{n:l,diff:a(b[t])}):a("hallIdolOff",{n:l}))}</p>
        </div>
      </div>
      <ul class="hall-counts" aria-label="${n(a("hallCountTitle"))}">${r}</ul>
      <div class="hall-idol-acts">
        ${N}
        ${Bl()}
      </div>
    </header>
    ${c}${y}`,p=i=>{const $=i.id===h.hallId,m=o.DIFFS.filter(A=>F(i.id,A)).map(A=>a(b[A])),x=G(i.id),Hl=_(i)+" · "+(x?a("hallLockedShort"):m.length?m.join(", "):a("hallNoMarks")),W=!!v&&F(i.id,v),El=E!==null&&!!E&&F(i.id,E),Ol=E===null||W===El?"":W?"is-dimming":"is-waking",Nl=f&&f.id===i.id&&f.on?"is-marked":"",jl=i.via==="dream"?'<img class="ped-dream" src="assets/abilities/dream1.png" alt="">':i.via==="lever"?Sl:"";return`<button type="button" class="ped-btn ${i.via==="dream"?"is-dream":""} ${$?"is-on":""} ${W?"is-dim":""} ${x?"is-locked":""} ${Ol} ${Nl}"
        data-act="hallPick" data-id="${i.id}" aria-pressed="${$}" tabindex="${$?0:-1}" title="${n(Hl)}">
        <span class="ped-niche"><img src="assets/hall/${o.artOf(i)}.png" alt="" loading="lazy">${jl}</span>
        <span class="ped-name"${P}>${n(i.short?M(i.short):_(i))}</span>
        <span class="ped-marks" aria-hidden="true">${o.DIFFS.map(A=>L(A,F(i.id,A),al(i.id,A))).join("")}</span>
        <span class="sr-only">${n(m.length?m.join(", "):a("hallNoMarks"))}${i.via?" · "+n(a(i.via==="dream"?"hallViaDream":"hallViaLever")):""}</span>
      </button>`},d=[...o.PEDESTALS].reverse().find(i=>i.length===2),w=o.PEDESTALS.map(i=>i.length===1||i===d?i.map($=>`<div class="ped">${p($)}</div>`).join(""):`<div class="ped ped-pair" title="${n(a(i[1].via==="dream"?"hallViaDream":"hallViaLever"))}">${i.map(p).join("")}</div>`).join("");return`${j}
      ${e.hallTablet?Al():`<div class="hall-room ${H?"is-reading":""}${O==="close"?" is-fresh":""}">
        <div class="hall-floor">
          <div class="hall-grid" role="group" aria-label="${n(a("fightTabHall"))}">${w}</div>
          <p class="hall-rules">${n(a("hallRules"))}</p>
        </div>
        <article class="hall-plaque jr-page" aria-live="polite">${yl()}</article>
      </div>`}`}function yl(){const l=o.STATUE_BY_ID[h.hallId],t=J.FOE_BY_ID[l.id],s=Fl(l),r=l.via||s&&s.via,c=dl().stats["nail.damage"].value,g=Object.fromEntries(o.DIFFS.map(d=>[d,{total:bl(t,d),...pl(t,d)}])),I=!!e.saveLock(),T=o.DIFFS.map(d=>{const w=g[d],i=F(l.id,d);return`<tr class="${i?"is-won":""}">
        <th scope="row"><button type="button" class="hall-mark" data-act="hallMark" data-value="${d}" aria-pressed="${i}" ${I?"disabled":""}
          title="${n(I?a(b[d]):a(i?"hallMarkUnset":"hallMarkSet",{diff:a(b[d])}))}"><span class="hall-socket">${L(d,!0,al(l.id,d))}</span>${n(a(b[d]))}</button></th>
        <td>${e.NF[0].format(w.total)}</td>
        <td>${e.NF[0].format(Math.ceil(w.total/c))}</td>
        <td>${e.NF[0].format(w.n)}</td>
      </tr>`}).join(""),N=t.pool?1:fl(t,"at").length,y=g.at.worstHit,B=g.asra.worstHit,j=[G(l.id)?a("hallLocked"):"",N>1?a("hallNotePhases",{n:N}):"",a("hallNoteHits",{n:e.NF[0].format(c)}),a(y===1?"hallNoteSurviveOne":"hallNoteSurvive",{at:y,asra:B})].filter(Boolean).join(" "),p=`<table class="hall-table${I?" is-held":""}">
        <thead><tr>
          <th scope="col">${n(a("hallColGame"))}</th>
          <th scope="col">${n(a("jrHp"))}</th>
          <th scope="col">${n(a("hallColHits"))}</th>
          <th scope="col">${n(a("hallColSurvive"))}</th>
        </tr></thead>
        <tbody>${T}</tbody>
      </table>
      <p class="hall-mark-hint">${n(a(I?"hallMarkHeld":"hallMarkHint"))}</p>
      <p class="hall-notes">${n(j)}</p>
      <p class="hall-arena"><b>${n(a("hallArena"))}</b> ${n(l.arena?M(l.arena):a(vl(t)?"hallArenaPantheon":"hallArenaSame"))}</p>
      <div class="hall-go-row" role="group" aria-labelledby="hall-go-lbl">
        <span class="lbl" id="hall-go-lbl">${n(a("hallFightLbl"))}</span>
        ${o.DIFFS.map(d=>`<button type="button" class="btn btn-primary hall-go" data-act="hallFight" data-value="${d}">${n(a(b[d]))}</button>`).join("")}
      </div>`;return`${ol}
      <button type="button" class="btn jr-back" data-act="hallList">‹ ${n(a("fightTabHall"))}</button>
      <div class="hall-art${f&&f.id===l.id&&f.on?" is-marked":""}"><img src="assets/hall/${o.artOf(l)}.png" alt=""></div>
      <h3 class="jr-title"${P}>${n(M(t.name))}</h3>
      <p class="hall-title"${P}>${n(M(l.title))}</p>
      ${hl}
      ${s?`<button type="button" class="btn hall-other" data-act="hallPick" data-id="${s.id}">${n(a(r==="dream"?"hallDream":"hallLever",{name:_(s)}))}</button>`:""}
      ${p}`}function wl(l,t){const s=[...u.fight.querySelectorAll(".ped-btn")],r=s.indexOf(t);if(r<0)return;let c=r;if(l==="Home")c=0;else if(l==="End")c=s.length-1;else if(l==="ArrowLeft")c=Math.max(0,r-1);else if(l==="ArrowRight")c=Math.min(s.length-1,r+1);else{const I=s.map(p=>p.getBoundingClientRect()),T=I[r],N=(T.left+T.right)/2,y=[...new Set(I.map(p=>Math.round(p.top)))].sort((p,d)=>p-d),B=y.indexOf(Math.round(T.top))+(l==="ArrowUp"?-1:1);if(B<0||B>=y.length)return;let j=1/0;I.forEach((p,d)=>{if(Math.round(p.top)!==y[B])return;const w=Math.abs((p.left+p.right)/2-N);w<j&&(j=w,c=d)})}if(c===r)return;h.hallId=s[c].dataset.id,q(),k();const g=u.fight.querySelector(`.ped-btn[data-id="${h.hallId}"]`);g&&g.focus()}const Dl='<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 1.5 L3.5 6 L8 10.5"/></svg>';function Bl(){return`<button type="button" class="hall-tablet-btn hall-mini" data-act="tablet" aria-pressed="${e.hallTablet}"
        title="${n(a("hallTabletHint"))}">
        <img class="mini-orn" src="assets/hall/tablet-hdr.png" alt="" width="862" height="111">
        <span class="mini-lbl">${n(a("hallTablet"))}</span>
        <img class="mini-orn is-ftr" src="assets/hall/tablet-ftr.png" alt="" width="520" height="70">
      </button>`}function Al(){const l=(t,s)=>{const r=o.STATUE_BY_ID[t],c=o.tabletMark(e.marks,t),g=c?`<img class="tablet-mark m-${c}" src="assets/hall/badge-${c}.png" alt="" width="36" height="36">`:'<span class="tablet-mark is-empty"></span>';return`<li class="tablet-row" style="--i:${s}">${g}<span class="tablet-name"${P}>${n(r.tablet?M(r.tablet):_(r))}</span><span class="sr-only"> · ${n(a(c?b[c]:"hallNoMarks"))}</span></li>`};return`<section class="tablet${O==="open"?" is-fresh":""}" aria-labelledby="tablet-title">
      <div class="tablet-bar"><button type="button" class="tablet-back" data-act="tabletClose">${Dl}${n(a("hallStatues"))}</button></div>
      <div class="tablet-page">
        <img class="tablet-hdr" src="assets/hall/tablet-hdr.png" alt="" width="862" height="111">
        <h3 class="tablet-title" id="tablet-title" tabindex="-1">${n(a("fightTabHall"))}</h3>
        <ol class="tablet-list">${o.TABLET.map(l).join("")}</ol>
        <img class="tablet-ftr" src="assets/hall/tablet-ftr.png" alt="" width="520" height="70">
      </div>
    </section>`}function Ml(){const l=o.STATUE_BY_ID[h.hallId],t=h.hallDiff,s=`<button type="button" class="btn btn-primary" data-act="fightReset">${n(a("runAgain"))}</button>
      <button type="button" class="btn" data-act="hallBack">‹ ${n(a("hallBack"))}</button>`,r=cl.over&&X()?ll({won:!0,cls:"hall-done",title:a("fightWon"),acts:s,note:gl(Z()),sum:tl()}):X()?"":ll({won:!1,cls:"hall-done",title:a("fightDead"),note:a("hallDied",$l(Z())),sum:tl(),acts:s});return`<div class="run-head hall-head">
        <h3>${n(_(l))}</h3>
        <span class="fighter-phase hall-diff">${L(t,F(l.id,t))}${n(a(b[t]))}</span>
        <span class="hall-head-acts">
          <button type="button" class="btn" data-act="fightReset" title="${n(a("fightResetHint"))}">${n(a("fightReset"))}</button>
          <button type="button" class="btn" data-act="hallBack">‹ ${n(a("hallBack"))}</button>
        </span>
      </div>
      ${ml(r)}`}const el=()=>H&&Y.matches;e.navParts.hall={get:()=>({id:h.hallDiff||el()?h.hallId:"",diff:h.hallDiff,tablet:e.hallTablet,reading:el()}),set(l){const t=o.STATUE_BY_ID[l.id]?l.id:h.hallId,s=o.DIFFS.includes(l.diff)?l.diff:"",r=s!==h.hallDiff||s&&t!==h.hallId;h.hallId=t,h.hallDiff=s,e.hallTablet=!!l.tablet,Y.matches&&(H=!!l.reading),q(),r&&V()}},e.edits("hallMark","hallMarkAll","hallUndo"),Object.assign(z,{hallPick(l){const t=l.dataset.id;if(!o.STATUE_BY_ID[t])return;h.hallId=t,H=!0,e.hallTablet=!1,q(),D(!1),k();const s=u.fight.querySelector(".hall-plaque");if(Y.matches)s&&R(s)&&s.scrollIntoView({block:"start"});else{const r=u.fight.querySelector(`.ped-btn[data-id="${t}"]`);r&&r.focus()}},hallList(){H=!1,D(!0),k();const l=u.fight.querySelector(`.ped-btn[data-id="${h.hallId}"]`);l&&(l.scrollIntoView({block:"nearest"}),l.focus())},hallFight(l){const t=l.dataset.value;if(!o.DIFFS.includes(t))return;e.track("hall-fight",{boss:h.hallId,diff:t}),h.hallDiff=t,e.hallTablet=!1,q(),V(),D(!1),k(),R(u.fight)&&u.fight.scrollIntoView({block:"start"});const s=u.fight.querySelector('.hall-head [data-act="hallBack"]');s&&s.focus({preventScroll:!0})},hallMark(l){const t=l.dataset.value,s=o.idolTier(e.marks);if(!e.paidMarks({hall:o.toggleMark(e.marks,h.hallId,t)}))return;G(h.hallId)&&(e.progress=C.progress.normalize({...e.progress,statues:[...e.progress.statues,h.hallId]}),e.saveProgress()),e.marks=o.toggleMark(e.marks,h.hallId,t),S=null,K(),f={id:h.hallId,d:t,on:F(h.hallId,t),tier:s},k(),f=null;const r=u.fight.querySelector(`.hall-mark[data-value="${t}"]`);r&&r.focus({preventScroll:!0})},hallBulk(){U=!U,k();const l=u.fight.querySelector('[data-act="hallBulk"]');l&&l.focus({preventScroll:!0})},hallMarkAll(l){const t=l.dataset.value,s=l.dataset.on==="1";if(!o.DIFFS.includes(t))return;const r=o.STATUES.filter(g=>F(g.id,t)!==s).length;if(!r||!e.paidMarks({hall:o.markAll(e.marks,t,s)}))return;S={prev:e.marks,d:t,on:s,n:r},e.marks=o.markAll(e.marks,t,s),K(),k();const c=u.fight.querySelector('[data-act="hallUndo"]');c&&c.focus({preventScroll:!0})},hallUndo(){if(!S)return;const{prev:l,d:t,on:s}=S;e.marks=l,S=null,K(),k();const r=u.fight.querySelector(`[data-act="hallMarkAll"][data-value="${t}"][data-on="${s?1:0}"]`);r&&r.focus({preventScroll:!0})},tablet(){e.hallTablet?z.tabletClose():z.tabletOpen()},tabletOpen(){e.hallTablet=!0,H=!1,O="open",D(!1),k(),O="";const l=u.fight.querySelector(".tablet"),t=u.fight.querySelector(".tablet-title");if(!l)return;const s=l.getBoundingClientRect(),r=s.height<=innerHeight-u.nav.offsetHeight;(R(l)||s.bottom>innerHeight)&&l.scrollIntoView({block:r?"nearest":"start"}),t.focus({preventScroll:!0})},tabletClose(){e.hallTablet=!1,O="close",D(!0),k(),O="";const l=u.fight.querySelector(".hall-tablet-btn");l&&l.focus()},hallFilter(l){const t=l.dataset.value;E=e.hallTablet?null:v,v=v===t||!o.DIFFS.includes(t)?"":t,e.hallTablet=!1,D(!0),k(),E=null;const s=u.fight.querySelector(`.hall-count-btn[data-value="${t}"]`);s&&s.focus({preventScroll:!0})},hallBack(){h.hallDiff="",q(),V(),D(!0),k();const l=u.fight.querySelector(".hall-plaque");l&&R(l)&&l.scrollIntoView({block:"start"})}}),Object.assign(e,{loadMarks:kl,DIFF_KEY:b,renderHall:Il,hallMove:wl})})();
