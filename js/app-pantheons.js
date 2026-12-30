(()=>{"use strict";const O=globalThis.HK,D=O.data,nn=O.engine,B=O.foes,l=O.pantheons,P=O.progress,e=O.app,{t:s,pick:$,KEY:E,NT:F,esc:o,load:z,save:J,prefs:d,savePrefs:R,bindAllFx:tn,brackets:C,fight:T,runRooms:w,runRoom:sn,runFight:en,foe:on,fightReset:G,fightEndHtml:an,fightSumHtml:ln,wonNote:rn,arenaHtml:cn,render:f,navTo:A,actions:dn}=e;let r=l.normalizeDoor(null);const pn=()=>{try{r=l.normalizeDoor(JSON.parse(z(E.door)||"null"))}catch{r=l.normalizeDoor(null)}};e.doorNow=()=>r;const un=()=>J(E.door,l.doorEmpty(r)?null:JSON.stringify(r)),v=l.BINDS,x=()=>J(E.run,e.run?JSON.stringify(e.run):null);function mn(){try{const n=JSON.parse(z(E.run)||"null");if(!n||!l.PANTHEON_BY_ID[n.pantheon])return null;const t=l.PANTHEON_BY_ID[n.pantheon].rooms,a=Number.isInteger(n.room)&&n.room>=0&&n.room<t.length?n.room:0;return{pantheon:n.pantheon,room:a,bindings:Object.fromEntries(v.map(p=>[p,!!(n.bindings||{})[p]]))}}catch{return null}}function k(n=0){const t={...d.bindings};e.run={pantheon:d.pantheon,room:n,bindings:t},e.runSheet=nn.compute(e.state,d.lang,{bindings:t}),K()}function K(){en()?G():(T.over=!1,T.started=!1,T.log=[]),x()}function M(){e.run=null,e.runSheet=null,x(),G()}e.navParts.pantheon={get:()=>e.run?e.run.pantheon:"",set(n){if(!n){e.run&&M();return}l.PANTHEON_BY_ID[n]&&(!e.run||e.run.pantheon!==n)&&(d.pantheon=n,k())}};function W(n){!e.run||n<0||n>=w().length||(e.run.room=n,K())}const j=n=>P.has(e.progress,"pantheon-"+n)||!!r.done[n],q=()=>l.PANTHEONS.map(n=>n.id).filter(j);function hn(n){if(j(n))return null;const t=l.lockOf(n,{completed:q(),statues:e.progress.statues,voidHeart:e.isOwned("voidheart")});return r.unlocked?r.unlocked.includes(n)?null:t||{godhome:!1,bosses:[],pantheons:[],voidHeart:!1}:t}const Q=n=>$(B.FOE_BY_ID[n].name),U=n=>[...n.godhome?[s("navGodhome")]:[],...n.pantheons.map(t=>$(l.PANTHEON_BY_ID[t].name)),...n.voidHeart?[$(D.CHARM_BY_ID.voidheart)]:[],...n.bosses.length>3?[s("runBosses",{n:n.bosses.length})]:n.bosses.map(Q)].join(", ");function $n(n){const t=!!e.saveLock(),a=t?"disabled":"",p=l.doorNotches(r),u=l.cocoonOf(r),m=`<div class="pt-sum">
        <div class="pt-stat"><b>${q().length}/${l.PANTHEONS.length}</b><span>${o(s("fightTabPantheon"))}</span></div>
        <div class="pt-stat"><b>${p}/${l.DOOR_NOTCHES}</b><span>${o(s("bindingsLabel"))}</span></div>
        <div class="pt-stat"><span class="door-seeds">${u?'<img src="assets/hud/mask-lb.png" alt="">'.repeat(u):"<b>0</b>"}</span><span>${o(s("ptCocoon"))}</span></div>
      </div>`,_=`<div class="pl-row pl-head" aria-hidden="true"><span>${o(s("pantheonPick"))}</span>
        ${v.map(i=>`<span><img src="assets/pantheon/bind-${i}.png" alt="" title="${o(s("bind_"+i))}" width="18" height="18"></span>`).join("")}
        <span>×4</span></div>`,g=l.PANTHEONS.map(i=>{const h=i.id,H=$(i.name),Dn=B.FOE_BY_ID[i.rooms[i.rooms.length-1].foe],I=r.done[h]||[],Y=r.all.includes(h),X=j(h),N=hn(h),L=d.pantheonOpen===h,En=X?"done":N?"locked":"ready",Tn=s(X?"runWon":N?"ptLocked":"ptOpen")+(N&&U(N)?" · "+s("ptNeeds",{list:U(N)}):""),S=y&&y.pid===h?y:null,Bn=(b,Pn)=>`<button type="button" class="pl-cell pl-bind ${I.includes(b)?"is-on":""}${S&&!S.all&&S.k===b&&I.includes(b)?" is-lit":""}${e.darkCls(`assets/pantheon/bind-${b}.png`)}" style="--i:${Pn}" data-act="doorBind" data-value="${h}:${b}"
          aria-pressed="${I.includes(b)}" title="${o(s("bind_"+b))}" ${a}><img src="assets/pantheon/bind-${b}.png" alt="${o(s("bind_"+b))}" width="26" height="26"></button>`,Z=`<div class="pl-row is-${En}${Y?" is-all":""}${S&&S.all?" is-sealing":""}${L?" is-expanded":""}" role="group" aria-label="${o(H)}">
          <button type="button" class="pl-open-btn" data-act="pantheonOpen" data-value="${h}" aria-expanded="${L}">
            <img class="pl-art" src="${D.art("enemies",Dn.id)}" alt="" loading="lazy">
            <span class="pl-name"><b${F}>${o(H)}</b><span class="pl-state">${o(Tn)}</span></span>
          </button>
          ${v.map(Bn).join("")}
          <button type="button" class="pl-cell pl-x4 ${Y?"is-on":""}" data-act="doorBind" data-value="${h}:all" aria-pressed="${Y}" title="${o(s("doorAllTip"))}" ${a}>×4</button>
        </div>`;return L?Z+gn(i,N):Z}).join("");return`<div class="fight-body">${C}${n}
      <div class="block-head">${o(s("pgmG_mine"))}<span class="quick-hint">${o(s(t?"ptHeld":"ptHint"))}</span></div>
      ${m}
      <div class="pl">${_}${g}</div>
      <div class="block-head">${o(s("cocoonLabel"))}</div>
      ${fn()}
    </div>`}function gn(n,t){const a=new Set(t?t.bosses:[]),p=V(n.rooms,(c,m)=>({state:n.rooms[c].type==="fight"&&a.has(n.rooms[c].foe)?"is-locked":"is-preview",act:"runStartAt",title:s("runStartAtTip",{room:m})})," is-preview"),u=v.map(c=>{const m=!!d.bindings[c];return`<button type="button" class="bind ${m?"is-on":""}" data-act="bindToggle" data-value="${c}" aria-pressed="${m}" title="${o(s("bindNote_"+c))}">
        <img class="bind-art" src="assets/pantheon/bind-${c}.png" alt="" width="40" height="40">
        <span class="bind-name">${o(s("bind_"+c))}</span>
      </button>`}).join("");return`<div class="pl-open">${p}
        <div class="pl-open-foot">
          <div class="pl-sim">
            <div class="binds pl-binds ${v.every(c=>d.bindings[c])?"is-all":""}" role="group" aria-label="${o(s("bindingsLabel"))}">${u}</div>
            <button type="button" class="btn" data-act="runStart" data-value="${n.id}">${o(s("ptSimulate"))}</button>
          </div>
          <span class="pl-state">${o(On(n.rooms))}${a.size?" · "+o(s("ptNotBeaten",{list:[...a].map(Q).join(", ")})):""}</span>
        </div>
      </div>`}function bn(n){return e.run?`<div class="fight-body">${C}${n}${Nn()}${_n()}${Hn()}</div>`:$n(n)}let y=null;function fn(){const n=l.doorNotches(r),t=l.DOOR_NOTCHES,a=l.cocoonOf(r),u=(l.doorOpen(r)?s("doorOpenLine",{n,max:t}):s(l.DOOR_OPEN-n===1?"doorShutOne":"doorShut",{n,max:t,left:l.DOOR_OPEN-n}))+(a?" "+s("doorSeeds",{n:a}):""),c='<img src="assets/hud/mask-lb.png" alt="">',m=l.DOOR_STEPS.map(([g,i])=>`<span class="door-step${n>=g?" is-on":""}" style="grid-column:${g}">${c.repeat(i)}</span>`).join(""),_=Array.from({length:t},(g,i)=>`<i class="dn${i<n?" is-lit":""}${l.DOOR_STEPS.some(([h])=>h===i+1)?" is-major":""}" style="grid-column:${i+1}"></i>`).join("");return`<div class="door" role="img" aria-label="${o(u)}" title="${o(s("doorHelp"))}">
        <div class="door-track">${m}${_}</div>
        <span class="door-n"><b>${n}</b>/${t}</span>
      </div>`}const vn=n=>n.filter(t=>t.type==="fight").length,On=n=>s("runRooms",{n:n.length})+" · "+s("runBosses",{n:vn(n)});function Nn(){const n=l.PANTHEON_BY_ID[e.run.pantheon],t=v.filter(a=>e.run.bindings[a]);return`<div class="run-head">
      <h3${F}>${o($(n.name))}</h3>
      <span class="run-stats">
        <span class="run-stat">${o(s("runRoom",{n:e.run.room+1,total:n.rooms.length}))}</span>
      </span>
      ${t.length?`<span class="run-binds ${t.length===v.length?"is-all":""}">${t.map(a=>`<img src="assets/pantheon/bind-${a}.png" alt="${o(s("bind_"+a))}" title="${o(s("bind_"+a))}" width="24" height="24">`).join("")}</span>`:""}
      <button type="button" class="btn" data-act="runExit">${o(s("runExit"))}</button>
    </div>`}function yn(n,t){let a,p;if(n.type==="fight"){const u=B.FOE_BY_ID[n.foe];a=D.art("enemies",u.id),p=$(u.name)+(n.count?" ×"+n.count:"")}else n.type==="rest"?(a="assets/pantheon/bench.png",p=s("restTitle")):(a="assets/pantheon/godseeker.png",p=s("godseeker")+(n.who?" ("+$(n.who)+")":""));return{img:a,text:t+1+". "+p+(n.note?" · "+$(n.note):"")}}function V(n,t,a=""){const p=n.length-1,u=n.map((c,m)=>{const{img:_,text:g}=yn(c,m),i=t(m,g),H=`${i.state==="is-current"?`<img class="tl-you" src="${D.art("hud","knight")}" alt="">`:""}<span class="tl-medal"><img class="tl-art" src="${_}" alt="" loading="lazy"></span>
        <span class="tl-n">${m+1}</span>
        ${c.count?`<span class="tl-count">×${c.count}</span>`:""}
        <span class="sr-only">${o(i.sr||g)}</span>`;return`<li class="tl tl-${c.type} ${i.state}${m===p?" is-final":""}" ${i.state==="is-current"?'aria-current="step"':""}>
        <span class="tl-thread" aria-hidden="true"></span>
        ${i.act?`<button type="button" class="tl-go" data-act="${i.act}" data-value="${m}" title="${o(i.title)}">${H}</button>`:`<span class="tl-go" title="${o(g)}">${H}</span>`}
      </li>`}).join("");return`<ol class="timeline${a}" aria-label="${o(s("runTimeline"))}">${u}</ol>`}function _n(){return V(w(),(n,t)=>n===e.run.room?{state:"is-current",act:"",title:t}:{state:"is-preview",act:"runJump",title:s("runJumpTo",{room:t})})}function Hn(){const n=sn(),a=e.run.room+1>=w().length?"":`<button type="button" class="btn btn-primary" data-act="runNext">${o(s(n.type==="fight"?"runNext":"restGo"))}</button>`;if(n.type!=="fight"){const u=n.type==="rest",c=u?s("restTitle"):s("godseeker")+(n.who?" · "+$(n.who):"");return`<div class="pt-room">
          <img class="pt-room-art" src="assets/pantheon/${u?"bench":"godseeker"}.png" alt="" loading="lazy">
          <span class="pt-room-name">${o(c)}</span>
          ${a}
        </div>`}const p=T.over&&a?an({won:!0,cls:"room-done",title:s("runWonRoom"),note:rn(on()),sum:ln(),acts:a}):"";return`${n.note?`<p class="foecard-note is-warn">${o($(n.note))}</p>`:""}${cn(p)}`}e.edits("doorBind");const Sn=n=>{P.has(e.progress,"pantheon-"+n)||(e.progress=P.toggle(e.progress,"pantheon-"+n,!0),e.saveProgress())};Object.assign(dn,{bindToggle(n){const t=n.dataset.value;d.bindings[t]=!d.bindings[t],R(),f(),d.bindings[t]&&v.every(a=>d.bindings[a])&&tn()},doorBind(n){const[t,a]=n.dataset.value.split(":"),p=r.all.includes(t),u=a==="all"?l.toggleAll(r,t):l.toggleBind(r,t,a);e.paidMarks({door:u})&&(r=u,y={pid:t,k:a,all:!p&&r.all.includes(t)},r.done[t]&&Sn(t),un(),f(),y=null)},pantheonOpen(n){const t=n.dataset.value;d.pantheonOpen=d.pantheonOpen===t?"":t,d.pantheonOpen&&(d.pantheon=t),R(),f()},runStart(n){n.dataset.value&&l.PANTHEON_BY_ID[n.dataset.value]&&(d.pantheon=n.dataset.value,R()),k(),e.track("pantheon-run",{pantheon:d.pantheon}),f(),A(!1)},runStartAt(n){k(Number(n.dataset.value)||0),e.track("pantheon-run",{pantheon:d.pantheon}),f(),A(!1)},runExit(){M(),f(),A(!0)},runNext(){W(e.run.room+1),f()},runJump(n){W(Number(n.dataset.value)),f()}}),Object.assign(e,{loadDoor:pn,saveRun:x,loadRun:mn,renderPantheon:bn})})();
