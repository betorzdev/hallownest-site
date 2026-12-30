(()=>{"use strict";const P=globalThis.HK,o=P.data,X=P.engine,b=P.codec,k=P.progress,s=P.app,{t:i,pick:r,el:R,SPELL_KEYS:J,ART_KEYS:Z,ART_STAT:ss,NT:f,esc:n,fmtStatRich:I,spellArt:_,badgeText:ts,compute:as,commit:N,brackets:es,screenHead:ns,QUICK_PER_ROW:U,QUICK_SLOTS:M,render:j,actions:ls,isMaxOwned:os,saveOwned:is,isOwned:cs,isBroken:rs,charmArt:ds,setOwned:x,justFound:K,setProgress:C,prefs:ps}=s,y=t=>s.was?t(s.was.state):t(s.state),S=(t,a)=>t&&!a?" is-lit":!t&&a?" is-out":"",H=t=>k.has(s.progress,t),W=t=>s.was&&s.was.progress?k.has(s.was.progress,t):H(t),E=t=>k.count(s.progress,t),Y=t=>s.was&&s.was.progress?k.count(s.was.progress,t):E(t);function $s(t,a,e){const l=X.diff(t,a).slice(0,2);return l.length?'<span class="preview">'+(e?`<i>${n(i(e))}:</i> `:"")+l.map(p=>`<b class="${p.good===!1?"bad":""}">${n(ts(p))}</b>`).join(", ")+"</span>":'<span class="preview"></span>'}const us=(t,a)=>t?$s(s.sheet,as(t),a):"";function B(t,a,e,l,d,p,u,v,c=""){const $=y(w=>w[t]),h=Array.from({length:l},(w,A)=>{const m=A+1,g=m<=a,O=m<=e,q=g?m-1:m,T=S(g,m<=$),D=T?` style="--i:${g?m-$-1:$-m}"`:"";return`<button type="button" class="piece${g?" is-on":""}${O?" is-base":""}${T}"${D} data-act="setv" data-key="${t}" data-value="${q}"
        ${O?"disabled":""} aria-pressed="${g}" aria-label="${n(i("pieceOf",{what:d,n:m,max:l}))}" title="${n(i("pieceOf",{what:d,n:m,max:l}))}">${u(g)}</button>`}).join("");return`<div class="field">
      <div class="field-row">
        <span class="field-text"><span class="field-name">${n(d)}</span><span class="field-note">${n(p)}</span></span>
        <span class="field-num">${a}<i class="u">/${l}</i></span>${c}
      </div>
      <div class="pieces is-${t}" role="group" aria-label="${n(d)}" style="--n:${l}">${h}</div>
      ${a<l&&!s.saveLock()?us(v,"ifOneMore"):""}
    </div>`}const ms=()=>`<img src="${o.art("hud","mask")}" alt="">`,gs=()=>`<img src="${o.art("hud","vessel")}" alt="">`,bs=t=>`<i class="notch ${t?"is-used":"is-free"}"></i>`;function F(t,a,e,l,d="seg"){return`<span class="lvlpick" role="group" aria-label="${n(l)}">${e.map((p,u)=>`<button type="button" class="lvl${u===a?" is-on":""}${p.art?s.darkCls(p.art):" is-none"}"
        data-act="${d}" data-key="${t}" data-value="${u}" aria-pressed="${u===a}" title="${n(p.title)}" aria-label="${n(p.title)}">
        ${p.art?`<img src="${p.art}" alt="">`:'<span aria-hidden="true">—</span>'}</button>`).join("")}</span>`}function hs(){const t=o.NAILS[s.state.nail],a=o.NAILS.map(e=>{const l=s.state.nail===e.level;return`<button type="button" class="nailpick${l?" is-on":""}${S(l,y(d=>d.nail)===e.level)}" data-act="seg" data-key="nail" data-value="${e.level}" aria-pressed="${l}" aria-label="${n(r(e)+", "+e.damage)}" title="${n(r(e))}">
        <span class="nailpick-art"><img src="${o.art("nails",e.level)}" alt="" width="80" height="360"></span>
        <span class="nailpick-num">${e.damage}</span>
      </button>`}).join("");return`<section class="block is-nail gear-hero">
      <h3 class="block-head">${n(i("theNail"))}${s.mapPinHtml("c112:nail:nail",i("theNail"),"is-head")}</h3>
      <div class="nailpicks">${a}</div>
      <p class="gh-caption"${f}>${n(r(t))}</p>
    </section>`}function vs(){const t=Z.map(a=>{const e=!!s.state.arts[a];return s.pinned(`<button type="button" class="gplate${e?" is-on":""}${S(e,y(l=>!!l.arts[a]))}" data-act="art" data-key="${a}" aria-pressed="${e}" title="${n(o.ARTS[a].en)}">
        <span class="gplate-art${s.darkCls(o.art("arts",a))}"><img src="${o.art("arts",a)}" alt=""></span>
        <span class="gplate-name"${f}>${n(r(o.ARTS[a]))}</span>
        <span class="gplate-val${e?"":" is-none"}">${e?I(s.sheet.stats[ss[a]]):n(i("notLearned"))}</span>
      </button>`,"c112:arts:"+a,r(o.ARTS[a]))}).join("");return`<section class="block is-arts"><h3 class="block-head">${n(i("arts"))}</h3><div class="gplates">${t}</div></section>`}function ks(){const t=J.map(a=>{const e=o.SPELLS[a],l=s.state.spells[a],d=h=>s.state.charms.includes(h),p=[{title:i("notLearned")},{art:_(a,1,d),title:r(e.levels[1])},{art:_(a,2,d),title:r(e.levels[2])}],u=y(h=>h.spells[a]),v=l&&u&&l!==u?" is-lit":S(!!l,!!u),c=_(a,l,d),$=`<div class="gplate${l?" is-on":""}${v}">
        <span class="gplate-art${s.darkCls(c)}"><img src="${c}" alt=""></span>
        <span class="gplate-name"${f}>${n(r(l?e.levels[l]:e.slot))}</span>
        <span class="gplate-val${l?"":" is-none"}">${l?I(s.sheet.stats["spell."+a]):n(i("notLearned"))}</span>
        ${F("spells."+a,l,p,r(e.slot))}
      </div>`;return s.pinned($,"c112:spells:"+a,r(e.slot))}).join("");return`<section class="block is-spells"><h3 class="block-head">${n(i("spells"))}</h3><div class="gplates">${t}</div></section>`}function ws(){const t=(m,g,O,q)=>`<span class="lvlpick is-dots" role="group" aria-label="${n(q)}">${O.map((T,D)=>{const L=D+(T.from||0),V=y(Ps=>Ps[m]),Ls=L<=g&&L>V?` is-lit" style="--i:${L-V-1}`:"";return`<button type="button" class="sd-dot${L<=g?"":" is-off"}${Ls}" data-act="seg" data-key="${m}" data-value="${L}" aria-pressed="${L===g}"
        title="${n(T.title)}" aria-label="${n(T.title)}" ${T.off?"disabled":""}><i class="notch${L<=g?" is-used":" is-free"}"></i><small>${T.text}</small></button>`}).join("")}</span>`,a=o.ABILITIES,e=s.state.dream?H("dream-awakened")?2:1:0,l=y(m=>m.dream)?W("dream-awakened")?2:1:0,d=e===2?a.awoken:a.dream,p=`<div class="gplate${e?" is-on":""}${e&&l&&e!==l?" is-lit":S(!!e,!!l)}">
        <span class="gplate-art${s.darkCls(o.art("abilities",d.art))}"><img src="${o.art("abilities",d.art)}" alt=""></span>
        <span class="gplate-name"${f}>${n(r(d))}</span>
        <span class="gplate-val${e?"":" is-none"}">${e?I(s.sheet.stats["soul.dreamNail"]):n(i("notFound"))}</span>
        ${F("dream",e,[{title:i("notFound")},{art:o.art("abilities",a.dream.art),title:r(a.dream)},{art:o.art("abilities",a.awoken.art),title:r(a.awoken)}],r(a.dream),"dreamLevel")}
      </div>`,u=a.cloaks[s.state.cloak],v=y(m=>m.cloak),c=o.art("abilities",(u||a.cloaks[1]).art),$=`<div class="gplate${u?" is-on":""}${u&&v&&u!==a.cloaks[v]?" is-lit":S(!!u,!!v)}">
        <span class="gplate-art${s.darkCls(c)}"><img src="${c}" alt=""></span>
        <span class="gplate-name"${f}>${n(r(u||a.cloaks[1]))}</span>
        <span class="gplate-val${u?"":" is-none"}">${u?I(s.sheet.stats["move.dashCooldown"]):n(i("notFound"))}</span>
        ${F("cloak",s.state.cloak,[{title:i("notFound")},{art:o.art("abilities",a.cloaks[1].art),title:r(a.cloaks[1])},{art:o.art("abilities",a.cloaks[2].art),title:r(a.cloaks[2])}],i("cloakLbl"))}
      </div>`,h=o.PETS.grimmchildByPhase[s.state.grimm],w=cs("grimmchild")?`<div class="gplate is-on">
        <span class="gplate-art${s.darkCls(o.art("effects","grimmchild"))}"><img src="${o.art("effects","grimmchild")}" alt=""></span>
        <span class="gplate-name"${f}>${n(r(o.CHARM_BY_ID.grimmchild))}</span>
        <span class="gplate-val${h?"":" is-none"}">${n(h?String(h):i("grimmNoAttack"))}</span>
        ${t("grimm",s.state.grimm,["I","II","III","IV"].map((m,g)=>({text:m,from:1,off:g===3&&!s.state.dream,title:g===3&&!s.state.dream?i("grimmNeedsDream"):i("grimmPhase",{n:g+1})})),r(o.CHARM_BY_ID.grimmchild))}
      </div>`:"",A=[s.pinned(p,"c112:dreamNail:dream-nail",r(a.dream)),s.pinned($,"cloak",i("cloakLbl")),w&&s.pinned(w,"c112:grimm:grimmchild",r(o.CHARM_BY_ID.grimmchild))].join("");return`<section class="block is-abilities"><h3 class="block-head">${n(i("abilities"))}</h3><div class="gplates">${A}</div></section>`}function Q(t){const a=H(t.id),e=o.KEY_ITEMS.includes(t)?"key:"+t.id:"c112:equipment:"+t.id;return s.pinned(`<button type="button" class="gplate${a?" is-on":""}${S(a,W(t.id))}" data-act="progToggle" data-id="${t.id}" aria-pressed="${a}" title="${n(t.en)}">
        <span class="gplate-art${s.darkCls(o.art("items",t.id))}"><img src="${o.art("items",t.id)}" alt=""></span>
        <span class="gplate-name"${f}>${n(r(t))}</span>
        <span class="gplate-val is-none">${a?"":n(i("notFound"))}</span>
      </button>`,e,r(t))}function fs(){const t=o.EQUIPMENT.filter(a=>H(a.id)).length;return`<section class="block is-equipment"><h3 class="block-head">${n(i("equipmentTitle"))}<span class="block-note">${t}/${o.EQUIPMENT.length}</span></h3>
      <div class="gplates">${o.EQUIPMENT.map(Q).join("")}</div></section>`}function Ss(t){const a=E(t.id),e=k.COUNTS[t.id][1],l=r(t),d=a>Y(t.id)?" is-lit":"",p=t.id==="geo"&&E("bank")?`<span class="gcount-note">${n(i("bankNote",{geo:s.NF[0].format(E("bank"))}))}</span>`:"",u=!!s.saveLock();return s.pinned(`<div class="gplate is-count${a?" is-on":""}${d}">
        <span class="gplate-art${s.darkCls(o.art("items",t.id))}"><img src="${o.art("items",t.id)}" alt=""></span>
        <span class="gplate-name"${f}>${n(l)}</span>
        <span class="gcount">
          <span class="stepper">
            ${u?"":`<button type="button" class="icon-btn step" data-act="progStep" data-id="${t.id}" data-value="-1" ${a?"":"disabled"} aria-label="${n(i("countLess",{what:l}))}" title="${n(i("countLess",{what:l}))}">−</button>`}
            <input type="number" class="step-count${String(e).length>3?" is-wide":""}" data-change="progInput" data-id="${t.id}" value="${a}" min="0" max="${e}" step="1" inputmode="numeric" aria-label="${n(l)}">
            ${u?"":`<button type="button" class="icon-btn step" data-act="progStep" data-id="${t.id}" data-value="1" ${a<e?"":"disabled"} aria-label="${n(i("countMore",{what:l}))}" title="${n(i("countMore",{what:l}))}">+</button>`}
          </span>${p}
        </span>
      </div>`,"collect:"+t.id,l)}function As(){const t=o.CARRIED.reduce((e,l)=>e+(l.sell||0)*E(l.id),0),a=t?`<span class="block-note">${n(i("relicsWorth",{geo:s.NF[0].format(t)}))}</span>`:"";return`<section class="block is-items"><h3 class="block-head">${n(i("itemsTitle"))}${a}</h3>
      <div class="gplates">${o.KEY_ITEMS.map(Q).join("")}</div>
      <div class="gplates is-counts">${o.CARRIED.map(Ss).join("")}</div></section>`}function G(t,a,e,l,d){const p=E(t),u=Y(t),v=Array.from({length:e},(c,$)=>{const h=$+1,w=h<=p,A=S(w,h<=u),m=i("pieceOf",{what:r(a),n:h,max:e+1});return`<button type="button" class="piece is-shard${w?" is-on":""}${A}" data-act="progCount" data-id="${t}" data-value="${w?h-1:h}"
        aria-pressed="${w}" aria-label="${n(m)}" title="${n(m)}"><img src="${o.art("hud",l)}" alt=""></button>`}).join("");return`<div class="field is-shards">
      <div class="field-row">
        <span class="field-text"><span class="field-name"${f}>${n(r(a))}</span><span class="field-note">${n(d)}</span></span>
        <span class="field-num">${p}<i class="u">/${e+1}</i></span>
      </div>
      <div class="pieces is-${t}" role="group" aria-label="${n(r(a))}" style="--n:${e}">${v}</div>
    </div>`}function Ts(){const t=c=>s.isOwned(c)||rs(c),a=M.filter(c=>c.some($=>t($.id))).length,e=c=>{const $=t(c.id);return`<button type="button" class="qc${$?"":" is-missing"}${s.darkCls(`assets/charms/${c.id}.png`)}${K(c.id)?" is-new":""}" data-act="own" data-id="${c.id}" aria-pressed="${$}" title="${n(r(c)+($?"":" · "+i("notFound")))}">
        <img src="assets/charms/${c.id}.png" alt="${n(r(c))}" loading="lazy">
      </button>`},l=c=>{const $=c.find(g=>t(g.id))||null,h=$===c[0]?c[1].id:$?"":c[0].id,w=$||c[0],A=$?r($):`${r(c[0])} / ${r(c[1])} · ${i("notFound")}`,m=c.map(g=>`<span class="qc-pip${g===$?" is-on":""}"></span>`).join("");return`<button type="button" class="qc qc-dual${$?"":" is-missing"}${$&&K($.id)?" is-new":""}" data-act="ownPick" data-value="${w.group}" data-token="${h}" aria-label="${n(A)}" title="${n(A)}">
        <img src="${ds(w.id)}" alt="" loading="lazy">
        <span class="qc-pips" aria-hidden="true">${m}</span>
      </button>`},d=c=>c.length===1?e(c[0]):l(c);let p="";for(let c=0;c<M.length;c+=U)p+=`<div class="qrow">${M.slice(c,c+U).map(d).join("")}</div>`;const u=M.length,v=s.saveLock()?"":`<span class="own-all">
          <button type="button" class="text-btn" data-act="ownAll" data-value="1" ${os()?"disabled":""}>${n(i("ownAll"))}</button>
          <span class="presets-sep" aria-hidden="true">·</span>
          <button type="button" class="text-btn" data-act="ownAll" data-value="0" ${s.owned.length?"":"disabled"}>${n(i("ownNone"))}</button>
        </span>`;return`<section class="block quick quick-owned is-owned"><h3 class="block-head">${n(i("ownedTitle"))}<span class="block-note">${a}/${u}</span>${v}</h3>
      <div class="quick-grid">${p}</div>
    </section>`}function Ns(){return`<section class="block is-body"><h3 class="block-head">${n(i("body"))}</h3>
      ${B("masks",s.state.masks,o.HEALTH.baseMasks,o.HEALTH.maxMasks,i("masksField"),i("masksNote"),ms,s.state.masks<o.HEALTH.maxMasks?b.set(s.state,"masks",s.state.masks+1):null,s.mapPinHtml("collect:mask-shard",r(o.SHARDS)))}
      ${s.state.masks<o.HEALTH.maxMasks?G("shards",o.SHARDS,3,"mask-shard",i("shardsNote")):""}
      ${B("vessels",s.state.vessels,0,o.SOUL.maxVessels,i("vesselsField"),i("vesselsNote"),gs,s.state.vessels<o.SOUL.maxVessels?b.set(s.state,"vessels",s.state.vessels+1):null,s.mapPinHtml("collect:vessel-fragment",r(o.FRAGMENTS)))}
      ${s.state.vessels<o.SOUL.maxVessels?G("fragments",o.FRAGMENTS,2,"vessel-frag",i("fragmentsNote")):""}
      ${B("notches",s.state.notches,o.CHARM_NOTCHES.base,o.CHARM_NOTCHES.max,i("notchesField"),i("notchesNote"),bs,s.state.notches<o.CHARM_NOTCHES.max?b.set(s.state,"notches",s.state.notches+1):null,s.mapPinHtml("collect:charm-notch",i("notchesField")))}
    </section>`}function ys(){if(ps.view!=="inventory")return;const t=!!s.saveLock(),a=t?"":`<div class="presets">
      <span class="lbl">${n(i("presetsLbl"))}</span>
      <button type="button" class="text-btn" data-act="preset" data-value="base" title="${n(i("presetBaseHint"))}">${n(i("presetBase"))}</button>
      <span class="presets-sep" aria-hidden="true">·</span>
      <button type="button" class="text-btn" data-act="preset" data-value="max" title="${n(i("presetMaxHint"))}">${n(i("presetMax"))}</button>
    </div>`;if(R.gear.innerHTML=`<div class="gear-body${t?" is-held":""}">${es}
      ${ns(n(i("navGame")),a)}
      <div class="gear-col">${hs()}${vs()}${ks()}${ws()}${fs()}</div>
      <div class="gear-col">${Ns()}${Ts()}${As()}</div>
    </div>`,t)for(const e of R.gear.querySelectorAll("button:not(.map-pin, .way-btn), input"))e.disabled=!0}const Es=[...o.EQUIPMENT,...o.KEY_ITEMS].map(t=>t.id).concat(["dream-awakened"]);R.gear.addEventListener("change",t=>{const a=t.target.closest('[data-change="progInput"]');if(a){if(s.saveLock()){s.toast(s.saveLock()),j();return}C(k.setCount(s.progress,a.dataset.id,Number(a.value)))}}),s.edits("step","setv","seg","own","ownPick","ownAll","dreamLevel","progToggle","progCount","progStep","art","hp","preset"),Object.assign(ls,{step(t){const a=t.dataset.key,e=Number(t.dataset.delta);N(b.set(s.state,a,s.state[a]+e))},setv(t){const a=t.dataset.key,e=s.state.charms,l=b.set(s.state,a,Number(t.dataset.value)),d=e.filter(p=>!l.charms.includes(p));N(l)&&d.length&&s.toast(i(d.length===1?"notchesTrimmedOne":"notchesTrimmed",{n:l.notches,charms:d.map(p=>r(o.CHARM_BY_ID[p])).join(", ")}))},seg(t){const a=t.dataset.key;N(b.set(s.state,a,Number(t.dataset.value)))},own(t){const a=t.dataset.id;x(s.owned.includes(a)?s.owned.filter(e=>e!==a):[...s.owned,a])},ownPick(t){x(b.ownSet(s.owned,t.dataset.value,t.dataset.token||null))},ownAll(t){x(t.dataset.value==="1"?b.OWN_MAX:[])},dreamLevel(t){const a=Number(t.dataset.value),e=k.toggle(s.progress,"dream-awakened",a===2);if(s.state.dream===a>0){C(e);return}if(!s.paidMarks({progress:e}))return;const l=s.progress;s.progress=e,s.was={state:s.state,owned:s.owned,progress:l},N(b.set(s.state,"dream",a>0))?s.saveProgress():(s.progress=l,s.was=null,j()),s.was=null},progToggle(t){C(k.toggle(s.progress,t.dataset.id))},progCount(t){C(k.setCount(s.progress,t.dataset.id,Number(t.dataset.value)))},progStep(t){const a=t.dataset.id;C(k.setCount(s.progress,a,E(a)+Number(t.dataset.value)))},art(t){const a=t.dataset.key;N(b.set(s.state,"arts."+a,!s.state.arts[a]))},hp(t){const a=Number(t.dataset.value);N(b.set(s.state,"hp",a))},preset(t){z(t.dataset.value==="max")}});function z(t,a=l=>l,e=null){let l=a(Es.reduce((c,$)=>k.toggle(c,$,t),s.progress));t||(l=k.COUNT_LIST.reduce((c,$)=>k.setCount(c,$,0),l));const d={owned:t?b.OWN_MAX:[],progress:l};if(e?!s.hjBulk(...e,d):!s.paidMarks(d))return;const p=t?b.normalize({...b.PRESETS.max,charms:s.state.charms,hp:s.state.hp}):b.normalize(b.PRESETS.base),u=s.owned,v=s.progress;s.was={state:s.state,owned:u,progress:v},s.owned=t?b.OWN_MAX.slice():[],s.progress=l,N(p)?(is(),s.saveProgress()):(s.owned=u,s.progress=v,s.was=null,j())}Object.assign(s,{renderGear:ys,startFrom:z})})();
