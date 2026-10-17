
/* Mavenu structured data graph: one canonical, page-aware JSON-LD graph per indexable page. */
(()=>{'use strict';
  const oldSchemaNodes=Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
  oldSchemaNodes.forEach(node=>node.remove());
  const robotsNode=document.querySelector('meta[name="robots"]');
  const robotsValue=robotsNode?(robotsNode.content||robotsNode.getAttribute('content')||''):'';
  if(/\bnoindex\b/i.test(robotsValue))return;

  const canonicalNode=document.querySelector('link[rel="canonical"]');
  let canonicalUrl;
  try{canonicalUrl=new URL(canonicalNode?canonicalNode.href:location.href);}catch(e){return;}
  canonicalUrl.hash='';
  canonicalUrl.search='';
  const pageUrl=canonicalUrl.href;
  const siteUrl=canonicalUrl.origin;
  const path=canonicalUrl.pathname==='/'?'/':(canonicalUrl.pathname.endsWith('/')?canonicalUrl.pathname:canonicalUrl.pathname+'/');
  const orgId=siteUrl+'/#organization';
  const websiteId=siteUrl+'/#website';
  const pageId=pageUrl+'#webpage';
  const cleanText=value=>(value||'').replace(/\s+/g,' ').trim();
  const descriptionNode=document.querySelector('meta[name="description"]');
  const pageDescription=descriptionNode?cleanText(descriptionNode.content):'';
  const orgDescription='Managed AI revenue operations for home-service companies.';
  const labels={
    '/':'Home','/about/':'About Mavenu','/contact/':'Contact Mavenu','/how-it-works/':'How It Works',
    '/faq/':'Frequently Asked Questions','/solutions/':'Solutions','/industries/':'Industries',
    '/resources/':'Resources & Tools','/revenue-opportunity/':'Revenue Opportunity Calculator',
    '/workflow-demo/':'Workflow Demo','/revenue-review/':'Revenue Review','/start/':'Start Here',
    '/service-packages/':'Service Packages','/proposal-request/':'Request a Scoped Proposal',
    '/privacy/':'Privacy Policy','/terms/':'Terms of Use','/pilot/':'Focused Pilot',
    '/managed-service/':'Managed Service','/enterprise-review/':'Enterprise Review',
    '/multi-location/':'Multi-Location Operations','/revenue-playbook/':'Revenue Playbook',
    '/standards/':'Operating Standards','/readiness/':'Readiness','/implementation/':'Implementation',
    '/measurement/':'Measurement','/engagement/':'Engagement','/data-practices/':'Data & AI Practices',
    '/proof-methodology/':'Proof Methodology','/client-readiness/':'Client Readiness',
    '/integration-readiness/':'Integration Readiness','/service-commitments/':'Service Commitments',
    '/scope-builder/':'Scope Builder','/pilot-economics/':'Pilot Economics',
    '/deployment-plan/':'Deployment Plan','/decision-brief/':'Decision Brief',
    '/pilot-scorecard/':'Pilot Scorecard','/procurement/':'Procurement',
    '/implementation-roles/':'Implementation Roles','/expansion-decision/':'Expansion Decision',
    '/transition-plan/':'Transition Plan','/rollout-planner/':'Rollout Planner',
    '/portfolio-governance/':'Portfolio Governance','/operations-health/':'Operations Health',
    '/data-lifecycle/':'Data Lifecycle','/review-prep/':'Review Preparation',
    '/sales-handoff/':'Sales Handoff','/sow-builder/':'Statement of Work Builder',
    '/inquiry-guide/':'Inquiry Guide','/industries/hvac/':'HVAC',
    '/industries/plumbing/':'Plumbing','/industries/electrical/':'Electrical',
    '/industries/roofing/':'Roofing','/industries/restoration/':'Restoration',
    '/solutions/ai-receptionist/':'AI Receptionist','/solutions/missed-call-recovery/':'Missed-Call Recovery',
    '/solutions/lead-qualification-booking/':'Lead Qualification & Booking',
    '/solutions/estimate-recovery/':'Estimate Recovery',
    '/solutions/customer-reactivation/':'Customer Reactivation'
  };
  const labelForPath=p=>{
    if(labels[p])return labels[p];
    const specials={ai:'AI',hvac:'HVAC',sow:'SOW',crm:'CRM',faq:'FAQ',url:'URL',roi:'ROI'};
    const parts=p.split('/').filter(Boolean);
    const slug=parts[parts.length-1]||'Home';
    return slug.split('-').map(word=>specials[word]||word.charAt(0).toUpperCase()+word.slice(1)).join(' ');
  };
  const serviceConfig={
    '/solutions/ai-receptionist/':{name:'AI Receptionist for Home Services',serviceType:'AI receptionist and inbound call handling'},
    '/solutions/missed-call-recovery/':{name:'Missed-Call Recovery',serviceType:'Missed-call recovery and customer follow-up'},
    '/solutions/lead-qualification-booking/':{name:'Lead Qualification & Booking',serviceType:'Lead qualification and appointment booking'},
    '/solutions/estimate-recovery/':{name:'Estimate Recovery',serviceType:'Estimate follow-up and recovery'},
    '/solutions/customer-reactivation/':{name:'Customer Reactivation',serviceType:'Customer reactivation and retention'},
    '/industries/hvac/':{name:'AI Revenue Operations for HVAC Companies',serviceType:'AI revenue operations for HVAC companies'},
    '/industries/plumbing/':{name:'AI Revenue Operations for Plumbing Companies',serviceType:'AI revenue operations for plumbing companies'},
    '/industries/electrical/':{name:'AI Revenue Operations for Electrical Contractors',serviceType:'AI revenue operations for electrical contractors'},
    '/industries/roofing/':{name:'AI Revenue Operations for Roofing Companies',serviceType:'AI revenue operations for roofing companies'},
    '/industries/restoration/':{name:'AI Revenue Operations for Restoration Companies',serviceType:'AI revenue operations for restoration companies'},
    '/revenue-review/':{name:'AI Revenue Operations Review',serviceType:'Revenue operations review and opportunity assessment'},
    '/pilot/':{name:'AI Revenue Operations Pilot',serviceType:'Managed AI revenue operations pilot'},
    '/managed-service/':{name:'Managed AI Revenue Operations',serviceType:'Managed AI revenue operations service'},
    '/enterprise-review/':{name:'Enterprise AI Revenue Operations Review',serviceType:'Enterprise revenue operations assessment'},
    '/multi-location/':{name:'Multi-Location AI Revenue Operations',serviceType:'Multi-location revenue operations planning and rollout'}
  };
  const collectionPaths=['/solutions/','/industries/','/resources/','/service-packages/'];
  const isCollection=collectionPaths.includes(path);
  const isFaq=path==='/faq/';
  const faqQuestions=isFaq?Array.from(document.querySelectorAll('main details')).map(details=>{
    const summary=details.querySelector('summary');
    if(!summary)return null;
    const qNode=summary.cloneNode(true);
    qNode.querySelectorAll('[aria-hidden="true"]').forEach(node=>node.remove());
    const question=cleanText(qNode.textContent).replace(/[+＋]\s*$/,'').trim();
    const answerNode=details.cloneNode(true);
    answerNode.querySelectorAll('summary').forEach(node=>node.remove());
    const answer=cleanText(answerNode.textContent);
    return question&&answer?{'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}:null;
  }).filter(Boolean):[];

  const organization={
    '@type':'Organization','@id':orgId,'name':'Mavenu Ltd. Co.','legalName':'Mavenu Ltd. Co.',
    'alternateName':'Mavenu','url':siteUrl+'/',
    'logo':{'@type':'ImageObject','@id':siteUrl+'/#logo','url':siteUrl+'/assets/logo.svg','contentUrl':siteUrl+'/assets/logo.svg'},
    'image':siteUrl+'/assets/social-card.svg','description':orgDescription,
    'founder':{'@id':siteUrl+'/cecilio-benn-mercado/#person'}
  };
  const founder={
    '@type':'Person','@id':siteUrl+'/cecilio-benn-mercado/#person','name':'Cecilio Benn-Mercado',
    'jobTitle':'Founder','url':siteUrl+'/cecilio-benn-mercado/','worksFor':{'@id':orgId}
  };
  const website={
    '@type':'WebSite','@id':websiteId,'url':siteUrl+'/','name':'Mavenu',
    'alternateName':'Mavenu Ltd. Co.','publisher':{'@id':orgId},'inLanguage':'en-US'
  };
  let pageType='WebPage';
  if(path==='/about/')pageType='AboutPage';
  else if(path==='/contact/')pageType='ContactPage';
  else if(isFaq&&faqQuestions.length)pageType='FAQPage';
  else if(isCollection)pageType='CollectionPage';

  const page={
    '@type':pageType,'@id':pageId,'url':pageUrl,'name':cleanText(document.title)||labelForPath(path),
    'isPartOf':{'@id':websiteId},'publisher':{'@id':orgId},'about':{'@id':orgId},'inLanguage':'en-US'
  };
  if(pageDescription)page.description=pageDescription;
  if(path==='/'||path==='/about/'||path==='/contact/')page.mainEntity={'@id':orgId};
  if(pageType==='FAQPage')page.mainEntity=faqQuestions;

  const graph=[organization,founder,website,page];
  const service=serviceConfig[path];
  if(service){
    const serviceNode={
      '@type':'Service','@id':pageUrl+'#service','name':service.name,'url':pageUrl,
      'serviceType':service.serviceType,'provider':{'@id':orgId},
      'mainEntityOfPage':{'@id':pageId}
    };
    if(pageDescription)serviceNode.description=pageDescription;
    page.mainEntity={'@id':pageUrl+'#service'};
    graph.push(serviceNode);
  }

  const appConfig={
    '/revenue-opportunity/':{name:'Mavenu Revenue Opportunity Calculator',applicationCategory:'BusinessApplication'},
    '/workflow-demo/':{name:'Mavenu Workflow Explorer',applicationCategory:'BusinessApplication'}
  };
  if(appConfig[path]){
    const app=appConfig[path];
    page.mainEntity={'@id':pageUrl+'#application'};
    const appNode={
      '@type':'WebApplication','@id':pageUrl+'#application','name':app.name,'url':pageUrl,
      'applicationCategory':app.applicationCategory,'operatingSystem':'Any',
      'publisher':{'@id':orgId},'mainEntityOfPage':{'@id':pageId}
    };
    if(pageDescription)appNode.description=pageDescription;
    graph.push(appNode);
  }

  const collectionPrefix=path==='/solutions/'?'/solutions/':(path==='/industries/'?'/industries/':null);
  if(collectionPrefix){
    const seen=new Set();
    const items=[];
    Array.from(document.querySelectorAll('main a[href]')).forEach(anchor=>{
      try{
        const target=new URL(anchor.href,location.origin);
        if(target.origin!==siteUrl||!target.pathname.startsWith(collectionPrefix)||target.pathname===path)return;
        const itemPath=target.pathname.endsWith('/')?target.pathname:target.pathname+'/';
        if(seen.has(itemPath))return;
        const card=anchor.closest('.solution-card, .industry-card, article, li');
        const heading=(card&&card.querySelector('h2,h3,h4'))||anchor.querySelector('h2,h3,h4');
        const name=cleanText(heading?heading.textContent:anchor.textContent);
        if(!name||name.length<2)return;
        seen.add(itemPath);
        items.push({'@type':'ListItem','position':items.length+1,'item':{'@type':'WebPage','@id':siteUrl+itemPath+'#webpage','url':siteUrl+itemPath,'name':name}});
      }catch(e){}
    });
    if(items.length){
      const itemListId=pageUrl+'#itemlist';
      graph.push({'@type':'ItemList','@id':itemListId,'name':labelForPath(path),'itemListOrder':'https://schema.org/ItemListUnordered','numberOfItems':items.length,'itemListElement':items});
      page.mainEntity={'@id':itemListId};
    }
  }

  if(path!=='/'){
    const segments=path.split('/').filter(Boolean);
    const crumbs=[{'@type':'ListItem','position':1,'name':'Home','item':siteUrl+'/'}];
    segments.forEach((segment,index)=>{
      const crumbPath='/'+segments.slice(0,index+1).join('/')+'/';
      crumbs.push({'@type':'ListItem','position':crumbs.length+1,'name':labelForPath(crumbPath),'item':siteUrl+crumbPath});
    });
    graph.push({'@type':'BreadcrumbList','@id':pageUrl+'#breadcrumb','itemListElement':crumbs});
  }

  const script=document.createElement('script');
  script.type='application/ld+json';
  script.dataset.mavenuSchema='true';
  script.textContent=JSON.stringify({'@context':'https://schema.org','@graph':graph});
  document.head.appendChild(script);
})();


(()=>{
  const toggle=document.querySelector('.nav-toggle');
  const nav=document.querySelector('#site-nav');
  if(toggle&&nav){
    toggle.addEventListener('click',()=>{const expanded=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!expanded));nav.classList.toggle('is-open',!expanded)});
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{toggle.setAttribute('aria-expanded','false');nav.classList.remove('is-open')}));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle.setAttribute('aria-expanded','false');nav.classList.remove('is-open')}});
  }
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
})();

(()=>{const form=document.getElementById('opportunity-model');if(!form)return;const fmt=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});const num=id=>{const v=Number(document.getElementById(id).value);return Number.isFinite(v)?Math.max(0,v):0};const rate=id=>Math.min(100,num(id))/100;function update(){const missed=Math.min(100000,num('missed')),calls=missed*rate('recover')*rate('close'),callMoney=calls*Math.min(1000000,num('ticket'));const est=Math.min(100000,num('estimates'))*rate('incremental'),estMoney=est*Math.min(10000000,num('estvalue'));document.getElementById('calls-total').textContent=fmt.format(callMoney);document.getElementById('estimates-total').textContent=fmt.format(estMoney);document.getElementById('jobs-total').textContent=(calls+est).toLocaleString('en-US',{maximumFractionDigits:1});document.getElementById('model-total').textContent=fmt.format(callMoney+estMoney)}form.addEventListener('input',update);form.addEventListener('reset',()=>setTimeout(update,0));update()})();


// v4: browser-only readiness self-assessment. Never submit answers or store them.
(()=>{const form=document.getElementById('readiness-form');if(!form)return;
 const result=document.getElementById('readiness-results');const title=document.getElementById('readiness-title');const copy=document.getElementById('readiness-copy');const list=document.getElementById('readiness-gaps');
 const labels=['Lead capture','Response-time measurement','Booking rules','Customer records','Estimate visibility','Communications permissions','Human escalation','Performance ownership'];
 form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;
 const points=labels.map((_,i)=>Number(form.querySelector(`input[name="q${i+1}"]:checked`).value));const score=points.reduce((a,b)=>a+b,0);
 if(score>=13){title.textContent='Your operations have a documented starting point.';copy.textContent='Review integration fit, data quality, and exception handling before deployment.';}
 else if(score>=8){title.textContent='Focus on the missing operating rules first.';copy.textContent='A focused pilot may be practical after prerequisites and ownership are clarified.';}
 else{title.textContent='Build the operating foundation before automation.';copy.textContent='Start with intake, scheduling, records, consent, and a named escalation owner.';}
 list.replaceChildren();points.forEach((p,i)=>{if(p<2){const li=document.createElement('li');li.textContent=labels[i]+(p===0?' — not yet established':' — needs formalization');list.append(li);}});
 if(!list.children.length){const li=document.createElement('li');li.textContent='Maintain written ownership, testing, and ongoing monitoring.';list.append(li);}
 result.hidden=false;result.focus();});
 form.addEventListener('reset',()=>{result.hidden=true;list.replaceChildren();});
 document.getElementById('readiness-print')?.addEventListener('click',()=>window.print());
})();

// v4: capture limited campaign attribution only on voluntarily submitted inquiry forms.
(()=>{const params=new URLSearchParams(location.search);const allowed=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
 document.querySelectorAll('form[data-netlify="true"]').forEach(form=>{
  for(const name of allowed){const input=form.querySelector(`[data-source-field="${name}"]`);if(input)input.value=(params.get(name)||'').slice(0,160);}
  const landing=form.querySelector('[data-source-field="landing_page"]');if(landing)landing.value=location.pathname.slice(0,160);
 });
})();

// v5: educational workflow explorer; entirely local, no AI calls or telemetry.
(()=>{const buttons=[...document.querySelectorAll('[data-scenario]')];if(!buttons.length)return;
const data={
 missed:{title:'Missed-call recovery',intro:'An eligible caller cannot reach the front desk.',steps:['Missed inbound call is recorded.','Opt-out and contact rules are checked.','Approved follow-up message is sent.','Customer response is qualified.','Eligible next step is booked or escalated.','CRM and attribution records are updated.'],note:'Actual execution depends on client permissions and platform configuration.'},
 estimate:{title:'Open-estimate follow-up',intro:'A proposal is eligible for follow-up but has not been accepted.',steps:['Open estimate is identified and eligibility verified.','Existing purchase, DNC, and human-ownership conditions are checked.','Client-approved follow-up is sent at the configured interval.','Responses and objections are categorized.','Interested customer is routed to a salesperson.','Outcome and attribution evidence are recorded.'],note:'No discount, financing, warranty, or contractual commitment is invented by AI.'},
 reception:{title:'After-hours inquiry',intro:'A new customer calls outside staffed business hours.',steps:['AI receptionist identifies the business and states its role as applicable.','Service type, address, urgency, and contact details are collected.','Approved knowledge is used for routine questions.','Urgent/safety cases follow the client’s configured escalation policy.','Eligible appointment is offered only against approved availability.','A record and next-step notification are created.'],note:'This illustration does not provide emergency diagnosis or guarantee dispatch.'}};
const title=document.getElementById('scenario-title'),intro=document.getElementById('scenario-intro'),steps=document.getElementById('scenario-steps'),note=document.getElementById('scenario-note');
buttons.forEach(button=>button.addEventListener('click',()=>{const d=data[button.dataset.scenario];if(!d)return;buttons.forEach(b=>{const active=b===button;b.setAttribute('aria-pressed',String(active));b.classList.toggle('button-blue',active);b.classList.toggle('button-outline',!active)});title.textContent=d.title;intro.textContent=d.intro;steps.replaceChildren(...d.steps.map(t=>{let li=document.createElement('li');li.textContent=t;return li}));note.textContent=d.note;}));
})();

// v7: local, privacy-preserving pilot brief. No requests, localStorage, or cookies.
(()=>{const form=document.getElementById('pilot-scope-form');if(!form)return;const get=id=>document.getElementById(id).value.trim();const out=document.getElementById('scope-output');function p(parent,label,value){const el=document.createElement('p');const b=document.createElement('strong');b.textContent=label+': ';el.append(b,document.createTextNode(value||'To be confirmed'));parent.append(el)}form.addEventListener('submit',e=>{e.preventDefault();out.replaceChildren();let h=document.createElement('h2');h.textContent='Initial pilot brief';out.append(h);p(out,'Pilot workflow',get('scope-module'));p(out,'Source-of-truth system',get('scope-system'));p(out,'Eligible monthly opportunities',get('scope-volume'));p(out,'Primary outcome',get('scope-goal'));p(out,'Human escalation owner',get('scope-owner'));p(out,'Constraints',get('scope-notes'));let caveat=document.createElement('p');caveat.className='microcopy';caveat.textContent='Before any deployment: confirm consent, eligible cohort, access, baseline, QA, change control, pricing, data ownership and written approvals. This worksheet is not a contract or ROI projection.';out.append(caveat);out.focus()});form.addEventListener('reset',()=>{out.replaceChildren();const t=document.createElement('h2');t.textContent='Define a focused starting point.';out.append(t)});document.getElementById('scope-print')?.addEventListener('click',()=>window.print());})();

// v8: scenario economics; values are illustrative, never fetched, sent, or saved.
(()=>{const form=document.getElementById('pilot-economics-form');if(!form)return;const out=document.getElementById('pilot-economics-output'),fmt=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n),add=(label,value)=>{const p=document.createElement('p'),strong=document.createElement('strong');strong.textContent=label+': ';p.append(strong,document.createTextNode(value));out.append(p)};function calc(){const g=id=>Number(document.getElementById(id).value),v=['econ-opp','econ-lift','econ-ticket','econ-margin','econ-fee','econ-usage','econ-setup','econ-months'].map(g);if(v.some(n=>!Number.isFinite(n)||n<0)||v[1]>100||v[3]>100||v[7]<1){out.textContent='Enter valid nonnegative assumptions, percentages from 0 to 100, and a horizon of at least one month.';return}const [opp,lift,ticket,margin,fee,usage,setup,months]=v,closed=opp*lift/100,sales=closed*ticket,profit=sales*margin/100,monthly=fee+usage,net=months*(profit-monthly)-setup,breakEven=(ticket*margin/100)>0?monthly/(ticket*margin/100):null;out.replaceChildren();let h=document.createElement('h2');h.textContent='Illustrative pilot economics';out.append(h);add('Modeled incremental closed sales / month',closed.toFixed(2));add('Modeled incremental revenue / month',fmt(sales));add('Modeled incremental gross profit / month',fmt(profit));add('Monthly program cost',fmt(monthly));add('Evaluation-period net contribution after fees and setup',fmt(net));add('Incremental closed sales / month to cover recurring costs',breakEven===null?'Not calculable with zero margin or ticket':breakEven.toFixed(2));add('Evaluation horizon',months+' month(s)');let p=document.createElement('p');p.className='microcopy';p.textContent='Revenue is not profit. This is a hypothetical model, not a quote, actual customer performance, or causal attribution. Setup cost is included once; other incremental costs outside entered usage are excluded. Verify results against actual operating records.';out.append(p)}form.addEventListener('submit',e=>{e.preventDefault();calc();out.focus()});form.addEventListener('reset',()=>setTimeout(calc,0));document.getElementById('pilot-economics-print')?.addEventListener('click',()=>window.print());calc()})();
// v8: ephemeral pilot decision brief. No network, localStorage or cookies.
(()=>{const form=document.getElementById('decision-brief-form');if(!form)return;const out=document.getElementById('decision-brief-output'),get=id=>document.getElementById(id).value.trim();function item(label,value){const p=document.createElement('p'),b=document.createElement('strong');b.textContent=label+': ';p.append(b,document.createTextNode(value||'To be confirmed'));out.append(p)}form.addEventListener('submit',e=>{e.preventDefault();out.replaceChildren();const h=document.createElement('h2');h.textContent='Preliminary pilot decision brief';out.append(h);[['Workflow','db-workflow'],['Client decision owner','db-owner'],['System of record','db-system'],['Baseline and evidence source','db-baseline'],['Primary success measure','db-success'],['Human escalation owner','db-escalation'],['Approvals and constraints','db-permissions'],['Decision criterion','db-decision']].forEach(([l,id])=>item(l,get(id)));const p=document.createElement('p');p.className='microcopy';p.textContent='Next gates: authorized system access; contact/communications basis; signed scope; test plan and approval; rollback; operating review; verified revenue methodology. Not a contract or quote.';out.append(p);out.focus()});form.addEventListener('reset',()=>{out.replaceChildren();let h=document.createElement('h2');h.textContent='Start with clarity.';out.append(h)});document.getElementById('decision-brief-print')?.addEventListener('click',()=>window.print())})();

// v9: pilot scorecard is local-only: no network, cookies, or storage.
(()=>{const form=document.getElementById('pilot-scorecard-form');if(!form)return;const out=document.getElementById('pilot-scorecard-output'),get=id=>document.getElementById(id).value.trim(),num=id=>Number(get(id)),money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);function line(k,v){const p=document.createElement('p'),b=document.createElement('strong');b.textContent=k+': ';p.append(b,document.createTextNode(v));out.append(p)}function reset(){out.replaceChildren();const h=document.createElement('h2');h.textContent='Enter the two cohorts.';out.append(h)}form.addEventListener('submit',e=>{e.preventDefault();const ids=['sc-base-eligible','sc-base-sold','sc-pilot-eligible','sc-pilot-sold','sc-ticket','sc-margin','sc-program'];const v=ids.map(num);if(ids.some(id=>!get(id))||v.some(n=>!Number.isFinite(n)||n<0)||v[0]<1||v[2]<1||v[5]>100||v[1]>v[0]||v[3]>v[2]||v.slice(0,4).some(n=>!Number.isInteger(n))){out.textContent='Use positive eligible counts, nonnegative whole closed-sale counts not exceeding eligible counts, and a gross margin of 0–100%.';out.focus();return}const [be,bs,pe,ps,ticket,margin,cost]=v;const b=bs/be,p=ps/pe,pp=(p-b)*100,expected=pe*b,difference=ps-expected,gross=difference*ticket*margin/100,net=gross-cost;out.replaceChildren();const h=document.createElement('h2');h.textContent='Pilot results scorecard';out.append(h);line('Business / pilot',get('sc-business')||'Not specified');line('Baseline period',get('sc-baseline-period')||'Not specified');line('Pilot period',get('sc-pilot-period')||'Not specified');line('Source of truth',get('sc-source')||'Not specified');line('Baseline conversion',(100*b).toFixed(1)+'% ('+bs+'/'+be+')');line('Pilot conversion',(100*p).toFixed(1)+'% ('+ps+'/'+pe+')');line('Observed change', (pp>=0?'+':'')+pp.toFixed(1)+' percentage points');line('Difference versus baseline-rate expectation',difference.toFixed(2)+' closed sales');line('Modeled gross-profit difference',money(gross));line('Modeled net after entered program cost',money(net));line('Other operational changes',get('sc-confound')||'Not documented');const q=document.createElement('p');q.className='microcopy';q.textContent='This compares cohorts with potentially different composition. The modeled difference assumes the baseline conversion rate would have applied to the pilot cohort, but does not establish causation. Check seasonality, lead quality, marketing, capacity, collections, and incremental costs before a contract or expansion decision.';out.append(q);out.focus()});form.addEventListener('reset',()=>setTimeout(reset,0));document.getElementById('pilot-scorecard-print')?.addEventListener('click',()=>window.print())})();

// v10 pilot expansion record — local browser only; no telemetry or persistence.
(()=>{const f=document.getElementById('v10-decision-form');if(!f)return;const out=document.getElementById('v10-decision-result');const g=id=>document.getElementById(id).value.trim();const row=(k,v)=>{const p=document.createElement('p'),b=document.createElement('strong');b.textContent=k+': ';p.append(b,document.createTextNode(v||'Not supplied'));out.append(p)};f.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;const blocked=g('v10-ops')==='fail'||g('v10-compliance')==='fail',pending=g('v10-compliance')==='pending'||g('v10-ops')==='conditional',quality=g('v10-evidence')!=='verified'||g('v10-economics')==='uncertain'||g('v10-outcome')==='unknown';let flag='No automatic blocker detected — owner sign-off still required.';if(blocked)flag='NO-GO: unresolved critical operational or permission issue.';else if(pending)flag='HOLD: complete control and operational review before expansion.';else if(quality)flag='EVIDENCE GATE: verify outcomes and costs before an expansion decision.';else if(g('v10-economics')==='negative')flag='ECONOMICS GATE: available economics do not support expansion.';else if(g('v10-outcome')==='negative')flag='OUTCOME GATE: observed pilot outcome declined.';out.replaceChildren();const h=document.createElement('h2');h.textContent='Pilot expansion decision record';out.append(h);row('Business / pilot',g('v10-business'));row('Workflow',g('v10-workflow'));row('Evidence',f.querySelector('#v10-evidence').selectedOptions[0].text);row('Outcome',f.querySelector('#v10-outcome').selectedOptions[0].text);row('Economics',f.querySelector('#v10-economics').selectedOptions[0].text);row('Reliability',f.querySelector('#v10-ops').selectedOptions[0].text);row('Permissions',f.querySelector('#v10-compliance').selectedOptions[0].text);row('Proposed decision',g('v10-decision'));row('Decision owner',g('v10-owner'));row('Review date',g('v10-reviewdate'));row('Next action / acceptance',g('v10-next'));const p=document.createElement('p'),b=document.createElement('strong');b.textContent='Automated gate flag: ';p.append(b,document.createTextNode(flag));out.append(p);if(g('v10-decision')==='Expand'&&(blocked||pending||quality||g('v10-economics')==='negative'||g('v10-outcome')==='negative')){const p=document.createElement('p');p.textContent='CONFLICT: proposed expansion does not match recorded gates; resolve and document authorization before launch.';out.append(p)}const note=document.createElement('p');note.className='microcopy';note.textContent='Draft decision aid only. Final authorization requires the client’s accountable business, security/compliance and operations owners under signed terms.';out.append(note);out.focus()});f.addEventListener('reset',()=>setTimeout(()=>{out.replaceChildren();const h=document.createElement('h2');h.textContent='Set the gate.';out.append(h)},0));document.getElementById('v10-decision-print')?.addEventListener('click',()=>window.print())})();

// v11: local-only multi-location planner. No fetch, persistence, or telemetry.
(()=>{const f=document.getElementById('v11-rollout-form');if(!f)return;const out=document.getElementById('v11-rollout-output');const g=id=>document.getElementById(id).value.trim();function row(k,v){const p=document.createElement('p'),b=document.createElement('strong');b.textContent=k+': ';p.append(b,document.createTextNode(String(v||'Not specified')));out.append(p)}f.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;const total=Number(g('rl-locations')),ready=Number(g('rl-ready')),wave=Number(g('rl-wave'));if(![total,ready,wave].every(Number.isSafeInteger)||total<1||total>10000||ready<0||ready>total||wave<1||wave>10000){out.textContent='Enter whole counts. Ready locations must not exceed total locations; wave size must be positive.';out.focus();return}const hold=g('rl-evidence')!=='verified'||g('rl-consent')!=='approved'||g('rl-ops')!=='pass';out.replaceChildren();const h=document.createElement('h2');h.textContent='Preliminary rollout brief';out.append(h);row('Portfolio',g('rl-name'));row('Workflow',g('rl-workflow'));row('Total candidate locations',total);row('Ready locations',ready);row('Not yet ready',total-ready);row('Maximum wave size',wave);row('Illustrative waves for ready locations',ready===0?0:Math.ceil(ready/wave));row('Reference evidence',document.getElementById('rl-evidence').selectedOptions[0].text);row('Permissions',document.getElementById('rl-consent').selectedOptions[0].text);row('Operational readiness',document.getElementById('rl-ops').selectedOptions[0].text);row('Accountable owner',g('rl-owner'));row('Wave review criterion',g('rl-gate'));row('Readiness flag',hold?'HOLD — clear reference evidence, permissions and operations gates first.':'No automatic gate blocker recorded; branch-by-branch acceptance and sign-off still required.');const p=document.createElement('p');p.className='microcopy';p.textContent='The wave calculation does not estimate duration, budget, staffing or realized ROI. This record is not a contract, compliance review or launch approval. No form values were transmitted.';out.append(p);out.focus()});f.addEventListener('reset',()=>setTimeout(()=>{out.replaceChildren();const h=document.createElement('h2');h.textContent='Plan the first wave.';out.append(h)},0));document.getElementById('v11-rollout-print')?.addEventListener('click',()=>window.print())})();

/* v12 browser-only control assessment: no localStorage, no network requests. */
(function(){'use strict';const form=document.getElementById('v12-health-form');if(!form)return;const btn=document.getElementById('v12-health-evaluate'),box=document.getElementById('v12-health-result');const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));btn.addEventListener('click',()=>{const checks=Array.from(form.querySelectorAll('select[data-control]'));let verified=0,open=0,unreviewed=0,na=0,naMissing=0;let items=checks.map((el,i)=>{const status=el.value,note=document.getElementById('v12-note'+(i+1)).value.trim();if(status==='ready')verified++;else if(status==='open')open++;else if(status==='na'){na++;if(!note)naMissing++;}else unreviewed++;return {name:el.dataset.control,status:status||'unreviewed',note};});const status=unreviewed||naMissing?'Incomplete review':open?'Open remediation required':'Recorded: no open controls reported';const org=document.getElementById('v12-client').value.trim(),owner=document.getElementById('v12-owner').value.trim();box.innerHTML='<p class="eyebrow">LOCAL REVIEW RECORD · '+escape(new Date().toLocaleDateString())+'</p><h3>'+escape(status)+'</h3><p><b>Organization:</b> '+escape(org||'Not entered')+' · <b>Owner:</b> '+escape(owner||'Not entered')+'</p><p>Verified: '+verified+' · Open: '+open+' · Not reviewed: '+unreviewed+' · N/A: '+na+' · N/A rationale missing: '+naMissing+'</p><ol class="v12-list">'+items.map(x=>'<li><b>'+escape(x.name)+'</b> — '+escape(x.status)+(x.note?'<br>'+escape(x.note):'')+'</li>').join('')+'</ol><p class="v12-disclaimer">Self-reported worksheet only; independent QA, legal review and production approval remain separate.</p><button type="button" class="button button-blue" id="v12-health-print">Print / save PDF</button>';box.hidden=false;document.getElementById('v12-health-print').addEventListener('click',()=>window.print());box.scrollIntoView({behavior:'smooth',block:'start'});});form.addEventListener('reset',()=>{box.hidden=true;box.innerHTML='';});})();


/* v13 scope brief: browser only, no network, cookies, storage or automatic approval. */
(()=>{const f=document.getElementById('v13-sow-form');if(!f)return;const out=document.getElementById('v13-sow-output');const val=id=>(document.getElementById(id)?.value||'').trim();f.addEventListener('submit',e=>{e.preventDefault();const loc=Math.max(1,Math.min(10000,Number(val('v13-locations'))||1));const t=`PRELIMINARY SCOPE BRIEF — NOT A CONTRACT\n\nCompany: ${val('v13-company')}\nIndustry: ${val('v13-industry')}\nEngagement: ${val('v13-tier')}\nLocations: ${loc}\nInitial workflow: ${val('v13-workflow')}\nCRM / field-service system: ${val('v13-crm')||'Not specified'}\nBaseline: ${val('v13-baseline')}\nCommunications permissions: ${val('v13-permissions')}\n\nConstraints and escalation needs:\n${val('v13-exceptions')||'To be confirmed'}\n\nProposed success criteria:\n${val('v13-success')||'To be agreed'}\n\nUNRESOLVED BEFORE IMPLEMENTATION: Final integrations, scope exclusions, human ownership, data processing, consent, actual fees and usage, client acceptance and signed agreement.\n\nPrepared in browser. This record is not sent to Mavenu.`;out.hidden=false;out.replaceChildren();const h=document.createElement('h3');h.textContent='Preliminary planning brief';const p=document.createElement('div');p.textContent=t;const b=document.createElement('button');b.type='button';b.className='button button-outline';b.textContent='Print or save as PDF';b.addEventListener('click',()=>window.print());out.append(h,p,b);out.scrollIntoView({behavior:'smooth',block:'start'});});f.addEventListener('reset',()=>{out.hidden=true;out.replaceChildren()});})();


/* v18: private, browser-only Revenue Review preparation; no storage or network requests. */
(()=>{'use strict';const f=document.getElementById('v18-prep-form');if(!f)return;const out=document.getElementById('v18-prep-output');const get=id=>document.getElementById(id).value.trim();const val=id=>get(id)||'Unknown / not provided';const num=id=>get(id)===''?'Unknown':String(Number(get(id)).toLocaleString());const add=(label,value)=>{const p=document.createElement('p'),strong=document.createElement('strong');strong.textContent=label+': ';p.append(strong,document.createTextNode(value));out.append(p)};f.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;out.replaceChildren();const heading=document.createElement('h3');heading.textContent='Revenue Review preparation brief';out.append(heading);add('Company',val('prep-company'));add('Primary service',val('prep-vertical'));add('Current CRM / field-service system',val('prep-system'));add('Monthly inbound leads',num('prep-leads'));add('Monthly missed calls',num('prep-missed'));add('After-hours intake',val('prep-after'));add('Open estimates',num('prep-estimates'));add('Booking process',val('prep-booking'));add('Priority workflow',val('prep-goal'));add('Constraints and questions',val('prep-context'));const note=document.createElement('p');note.className='microcopy';note.textContent='Optional preparation only. Self-reported information is not verified revenue or evidence of recovered sales. This worksheet is not submitted or stored by Mavenu.';out.append(note);const b=document.createElement('button');b.type='button';b.className='button button-blue';b.textContent='Print / Save PDF';b.addEventListener('click',()=>window.print());out.append(b);out.hidden=false;out.focus()});f.addEventListener('reset',()=>{out.hidden=true;out.replaceChildren()});})();


/* v19: preserve explicitly supplied campaign fields across same-site navigation, without cookies or local/session storage. */
(()=>{'use strict';const allowed=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];const q=new URLSearchParams(location.search);const kept=new URLSearchParams();let any=false;
for(const key of allowed){const v=q.get(key);if(v){kept.set(key,v.slice(0,120));any=true;}}
const entry=q.get('entry_page');const initial=(entry&&entry.startsWith('/')&&!entry.startsWith('//')?entry:location.pathname).slice(0,160);
if(any){kept.set('entry_page',initial);document.querySelectorAll('a[href^="/"]').forEach(a=>{const raw=a.getAttribute('href');if(!raw||raw.startsWith('//')||raw.startsWith('/assets/')||raw.startsWith('/privacy/')||raw.startsWith('/terms/'))return;try{const u=new URL(raw,location.origin);if(u.origin!==location.origin)return;for(const [k,v] of kept){if(!u.searchParams.has(k))u.searchParams.set(k,v)}a.href=u.pathname+u.search+u.hash;}catch(e){}});}
document.querySelectorAll('form[data-netlify="true"]').forEach(f=>{const field=f.querySelector('[name="landing_page"]');if(field)field.value=any?initial:location.pathname.slice(0,160);});
})();

/* v70: print controls use event listeners rather than inline script attributes. */
(()=>{'use strict';document.querySelectorAll('[data-mavenu-print="true"]').forEach(button=>button.addEventListener('click',()=>window.print()));})();
