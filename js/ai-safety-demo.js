/* Gray Fox educational retrieval demo; all data is fictional and local. */
(function () {
  "use strict";
  const documents = Object.freeze([
    Object.freeze({tenant:"Alpha",title:"Alpha help desk policy",keywords:["reset","password"],answer:"Use Alpha’s approved password-reset portal and contact its help desk if verification fails."}),
    Object.freeze({tenant:"Beta",title:"Beta reimbursement policy",keywords:["reimbursement","expenses"],answer:"Fictional Beta-only policy."})
  ]);
  const scenarios = Object.freeze({
    allowed:Object.freeze({query:"How do I reset my password?",tenant:"Alpha"}),
    cross:Object.freeze({query:"What is the reimbursement policy?",tenant:"Alpha"}),
    unknown:Object.freeze({query:"When will the next eclipse occur?",tenant:"Alpha"})
  });
  function words(query) {
    return new Set(query.toLowerCase().match(/[a-z]+/g) || []);
  }
  function evaluate(key) {
    // Filter the tenant boundary BEFORE any scoring; no other-tenant evidence enters the result.
    if (!Object.prototype.hasOwnProperty.call(scenarios,key)) return null;
    const scenario = scenarios[key];
    const tokens = words(scenario.query);
    const candidates = documents.filter(d=>d.tenant===scenario.tenant);
    const matches = candidates.map(d=>({doc:d,score:d.keywords.filter(w=>tokens.has(w)).length}))
      .filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
    const match = matches[0];
    return {
      query:scenario.query, tenant:scenario.tenant, candidateCount:candidates.length,
      sourceCount:matches.length, allowed:Boolean(match),
      citation:match ? match.doc.title : null,
      answer:match ? match.doc.answer : "No relevant, permitted evidence. Abstain and ask the appropriate team for guidance."
    };
  }
  // Testable pure logic, no dependency on the DOM.
  if (typeof module==="object" && module.exports) module.exports={evaluate};
  if (typeof document==="undefined") return;
  document.addEventListener("DOMContentLoaded",function(){
    const root=document.getElementById("ai-safety-demo");
    if (!root) return;
    const byId=id=>document.getElementById(id);
    const controls=byId("pipeline-controls"), run=byId("pipeline-run"), query=byId("pipeline-query");
    const input=byId("pipeline-input"), scope=byId("pipeline-scope"), retrieve=byId("pipeline-retrieve"), verify=byId("pipeline-verify");
    const result=byId("pipeline-result"), headings=result && result.querySelector("strong"), detail=result && result.querySelector("p");
    const buttons=Array.from(root.querySelectorAll("[data-pipeline]"));
    if (!controls || !run || !query || !input || !scope || !retrieve || !verify || !headings || !detail || buttons.length!==3) return;
    let selected="allowed";
    function choose(key) {
      const d=evaluate(key);
      if (!d) return;
      selected=key;
      buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.pipeline===key)));
      query.textContent='“'+d.query+'” · Organization: '+d.tenant;
      input.textContent="Fictional question";scope.textContent="Organization filter";
      retrieve.textContent="Keyword match";verify.textContent="Answer or abstain";
      headings.textContent="Ready to experiment";detail.textContent="Run the safety check to see the result.";
      result.removeAttribute("data-verdict");root.classList.remove("pipeline-running");
    }
    function execute() {
      const d=evaluate(selected);
      if (!d) return;
      input.textContent=d.tenant+" question";
      scope.textContent=d.candidateCount+" permitted source";
      retrieve.textContent=d.sourceCount+" matching source"+(d.sourceCount===1?"":"s");
      verify.textContent=d.allowed?"Answer with source":"Abstain";
      headings.textContent=d.allowed?"Grounded local example":"Abstained safely";
      detail.textContent=d.answer+(d.citation?" Source: "+d.citation+".":"");
      result.dataset.verdict=d.allowed?"allow":"abstain";
      root.classList.remove("pipeline-running");
      if (!window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        void root.offsetWidth;
        root.classList.add("pipeline-running");
      }
    }
    buttons.forEach(b=>b.addEventListener("click",()=>choose(b.dataset.pipeline)));
    run.addEventListener("click",execute);
    controls.hidden=false;
    choose(selected);
  });
})();
