const img=(root,src,alt='',c='')=>`<img class="${c}" src="${root+src}" width="300" height="150" alt="${alt}">`;
const card=(p,root,esc,h='h2')=>`<li class="reveal pf-card" style="--a:${p.colours[0]}"><a href="${root}work/${p.slug}/"><span class="pf-shot">${img(root,p.image)}</span><${h}>${esc(p.name)}</${h}><p>${esc(p.summary)}, ${esc(p.service)}</p></a></li>`;
export function work({projects,root,esc}){return {hero:`<section class="section dark pf-top"><div><h1>Work, imagined with intent.</h1><p class="lead">Seven concepts showing how we approach different businesses.</p></div><div class="stage wide" data-anim="tornado" aria-hidden="true"></div></section>`,
body:`<section class="section light"><p class="note">${esc(projects.disclosure)}</p><ul class="pf-grid">${projects.items.map(p=>card(p,root,esc)).join('')}</ul></section>`};}
export function project({slug,projects,services,site,root,esc}){
const all=projects.items,i=all.findIndex(x=>x.slug===slug),p=all[i],n=all[(i+1)%all.length];
const used=[services.find(s=>s.name===p.service),services.find(s=>s.key===p.also)];
const wa=`${site.whatsapp}?text=${encodeURIComponent('Hello DIGI Commerce, I saw the '+p.name+' concept and would like to discuss a project.')}`;
const vars=`--c0:${p.colours[0]};--c1:${p.colours[1]};--c2:${p.colours[2]};--c3:${p.colours[3]}`;
return {hero:`<section class="section dark pr-hero pr-${slug}" style="${vars}"><div class="pr-copy"><p class="pr-name">${esc(p.name)}</p><h1>${p.headline}</h1><p class="note">Illustrative portfolio concept. ${esc(p.name)} is a fictional brand, not a client engagement.</p></div><div class="pr-visual">${img(root,p.image,p.name+' concept visual')}</div></section>`,
body:`<section class="section light pr-two"><div><h2>Overview</h2><p class="lead">${p.overview}</p></div><div><h3>The objective</h3><p>${p.objective}</p><h3>Services demonstrated</h3><ul>${used.map(s=>`<li><a href="${root}services/${s.url}/">${s.name}</a></li>`).join('')}</ul></div></section>
<section class="section dark"><h2>Creative direction</h2><ol class="pr-steps">${p.approach.map(a=>`<li class="reveal">${a}</li>`).join('')}</ol></section>
${slug==='northpeak-travel'?'<div class="stage" data-anim="terrain" aria-hidden="true"></div>':''}
<section class="section light" style="${vars}"><h2>Showcase</h2><div class="pr-gallery g${i%3}">${p.gallery.map((g,k)=>`<figure class="${g===p.image?'crop'+k:''}">${img(root,g,k?'':p.name+' showcase')}</figure>`).join('')}</div><ul class="pr-swatches" aria-label="Concept colours">${p.colours.map(c=>`<li style="background:${c}"><span>${c}</span></li>`).join('')}</ul></section>
<section class="section dark"><h2>Intended value</h2><p class="pr-value">${p.value}</p></section>
<section class="section light"><h2>Related projects</h2><ul class="pf-grid pf-two">${[2,3].map(k=>card(all[(i+k)%all.length],root,esc,'h3')).join('')}</ul></section>
<a class="pr-next" href="${root}work/${n.slug}/"><span>Next project</span><strong>${esc(n.name)}</strong></a>
<section class="section dark close"><h2>Have a project in mind?</h2><p class="actions"><a class="button" href="${wa}">Message us on WhatsApp</a><a class="button ghost" href="mailto:${site.email}">Email ${site.email}</a></p></section>`};}
