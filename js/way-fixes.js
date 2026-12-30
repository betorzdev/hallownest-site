(()=>{"use strict";const c=globalThis.HK||(globalThis.HK={}),d={needs:{},seen:{}},t=n=>JSON.stringify(n);function $(n){const i=(e,s)=>Object.keys(e||{}).sort().map(o=>`      ${t(o)}: ${s(e[o])},`),a=i(n.needs,e=>`{ ${Object.keys(e).sort().map(s=>`${t(s)}: ${t(e[s])}`).join(", ")} }`),r=(e,s)=>`    ${e}: {
${s.map(o=>o+`
`).join("")}    },
`;return`  const FIXES = {
${r("needs",a)}${r("seen",i(n.seen,()=>"true"))}  };`}c.wayFixes={FIXES:d,format:$},typeof module<"u"&&module.exports&&(module.exports=c.wayFixes)})();
