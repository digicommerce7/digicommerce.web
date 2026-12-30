export default ({k,d,all,site,projects,root,esc})=>{
const s=all.find(x=>x.key===k), wa=`${site.whatsapp}?text=${encodeURIComponent('Hello DIGI Commerce, I would like to discuss '+s.name+'.')}`;
const img=n=>`<img src="${root}assets/images/projects/${n}.svg" width="300" height="150" alt="">`;
const stage=c=>`<div class="stage ${c}" data-anim="${d.anim}" aria-hidden="true"></div>`;
const copy=`<div class="sv-copy"><p class="sv-kicker">${s.name}</p><h1>${d.h}</h1><p class="lead">${d.intro}</p><p class="actions"><a class="button" href="${wa}">Discuss on WhatsApp</a></p></div>`;
const hero={marketing:copy+stage('wide'),
management:copy+`<div>${stage('round')}</div>`,
seo:copy+`<p class="sv-search" aria-hidden="true">your customers are searching</p>`+stage('wide'),
web:copy+`<div class="sv-browser"><i></i>${img(d.img[0])}</div>`+stage('wide'),
content:copy+`<div class="sv-collage">${img(d.img[0])}${img(d.img[1])}</div>`}[k];
const names=d.img.map(n=>projects.items.find(p=>p.slug===n));
return {hero:`<section class="section dark sv-hero h-${k}">${hero}</section>`,body:`
<section class="section light sv-intro"><h2>What it is, and how we approach it</h2><p class="lead">${d.about}</p></section>
<section class="section dark"><h2>What it can include</h2><p class="note">Proposed capabilities. The scope is agreed with you for each project.</p><ul class="sv-inc i-${k}">${d.inc.map(([t,x])=>`<li class="reveal"><h3>${t}</h3><p>${x}</p></li>`).join('')}</ul></section>
<section class="section light"><h2>How it works</h2><ol class="sv-steps p-${k}">${d.steps.map(([t,x])=>`<li><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol></section>
<section class="section dark sv-ben"><h2>Why it matters</h2><ul>${d.ben.map(b=>`<li>${b}</li>`).join('')}</ul></section>
<section class="section light"><h2>Showcase examples</h2><p class="note">${esc(projects.disclosure)}</p><div class="sv-work">${names.map(p=>`<figure>${img(p.slug)}<figcaption>${p.name}, ${p.summary}</figcaption></figure>`).join('')}</div>${k==='content'||k==='seo'?'':''}</section>
<section class="section dark sv-faq"><h2>Questions</h2><div>${d.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
<section class="section light"><h2>Works well with</h2><ul class="sv-rel">${d.rel.map(r=>all.find(x=>x.key===r)).map(o=>`<li><a href="${root}services/${o.url}/">${o.name}</a><p>${o.desc}</p></li>`).join('')}</ul></section>
<section class="section dark close"><h2>Let’s talk about ${s.name}.</h2><p class="actions"><a class="button" href="${wa}">Message us on WhatsApp</a><a class="button ghost" href="mailto:${site.email}?subject=${encodeURIComponent(s.name+' enquiry')}">Email ${site.email}</a></p></section>`};
}
