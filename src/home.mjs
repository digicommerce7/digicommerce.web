import experience from './sections/experience.mjs';
import {team} from './templates/pages.mjs';
import fs from 'node:fs';
export default function home({site,services,projects,quotes,assets,root,esc}){
const detail=JSON.parse(fs.readFileSync('src/data/service-pages.json','utf8'));
const wa=t=>`${site.whatsapp}?text=${encodeURIComponent(t)}`;
const marks=['TikTok','Snapchat','Facebook','Google','Instagram','Pinterest','Threads','X'].map(n=>`<li>${fs.readFileSync(`assets/icons/platforms/${n.toLowerCase()}.svg`,'utf8').replace('<svg ','<svg aria-hidden="true" ').replace(/<title>.*?<\/title>/,'')}<span>${n}</span></li>`).join('');
const person=(img,w,h,name,role)=>`<figure class="person reveal"><div class="frame"><img src="${root+img}" width="${w}" height="${h}" alt="${name}" loading="lazy"></div><figcaption><h3>${name}</h3><p>${role}</p></figcaption></figure>`;
const shown=quotes.visible&&quotes.items.length;
return {hero:`<section class="home-hero dark section"><div><h1>${site.tagline}</h1><p class="lead">We help businesses grow through digital strategy, creative execution and technology.</p><p class="actions"><a class="button" href="#talk">Let's Talk</a><a class="button ghost" href="#services">Explore Our Services</a></p></div>
<div class="stage planet" data-anim="planet" aria-hidden="true"></div></section>`,
body:`<section class="platforms" aria-label="Platforms we work with"><div class="track"><ul>${marks}${marks.replace(/<li>/g,'<li class="dup" aria-hidden="true">')}</ul><ul aria-hidden="true">${marks}${marks}</ul></div></section>
<section class="section dark" id="services"><div class="intro"><div><h2>What we do</h2><p class="lead">Five services that work as one.</p></div></div><div class="acc">${services.map((s,i)=>`<details name="svc" id="${s.slug}"${i?'':' open'}><summary><h3>${esc(s.name)}</h3></summary><div class="acc-body"><p>${esc(s.desc)}</p><ul>${detail[s.key].inc.map(x=>`<li>${x[0]}</li>`).join('')}</ul><p class="actions"><a class="button" href="${root}services/${s.url}/">Explore ${esc(s.name)}</a><a class="button ghost" href="${wa('Hello DIGI Commerce, I would like to discuss '+s.name+'.')}">Discuss on WhatsApp</a></p></div></details>`).join('')}</div></section>
${experience().replace("<h1>","<h2 class=\"wall-h\">").replace("</h1>","</h2>")}
<section class="section light about2"><div class="reveal"><h2>Ideas with range. Work with purpose.</h2><p class="lead">Strategy, design, content and technology under one roof, built for brands that look beyond their own market.</p><p>Founded in 2022, DIGI Commerce starts every project with the business goal and shapes the creative around it.</p><a class="button" href="${root}about/">About the agency</a></div></section>

${team({assets,root})}
<div class="stage short" data-anim="wave" aria-hidden="true"></div>
${shown?`<section class="section light" id="testimonials"><h2>Testimonials</h2><p class="note demo">${esc(quotes.note)}</p><div class="quotes">${quotes.items.map(q=>`<blockquote><p class="brand">${esc(q.brand)} <span>${esc(q.category)}</span></p><p>"${q.quote}"</p><footer><strong>${esc(q.name)}</strong>${esc(q.position)} | ${esc(q.location)}</footer></blockquote>`).join('')}</div></section>`:''}
<section class="section light workcta" id="work"><div><h2>Explore our work</h2><p class="lead">See how we turn ideas into digital experiences.</p><a class="button" href="${root}work/index.html">View Our Projects</a></div><div class="stage cradle" data-anim="cradle" aria-hidden="true"></div></section>
<section class="section dark close" id="talk"><div class="stage behind" data-anim="helix" aria-hidden="true"></div><h2>Tell us where you want your business to go.</h2><p class="actions"><a class="button" href="${site.whatsapp}">Message us on WhatsApp</a><a class="button ghost" href="mailto:${site.email}">Email ${site.email}</a></p></section>`};
}
