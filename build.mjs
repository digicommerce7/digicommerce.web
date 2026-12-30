import fs from 'node:fs'; import path from 'node:path';
import home from './src/home.mjs';
import service from './src/templates/service.mjs';
import {work,project} from './src/templates/portfolio.mjs';
import {about,contact} from './src/templates/pages.mjs';
import experience from './src/sections/experience.mjs';
const read = f => fs.readFileSync(f,'utf8'), json = n => JSON.parse(read(`src/data/${n}.json`));
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const [site,pages,services,assets,quotes] = ['site','pages','services','assets','testimonials'].map(json);
const projects = json('projects');
const detail = json('service-pages');
for (const x of projects.items) if (!fs.existsSync(x.image)) throw new Error('Missing asset: '+x.image);
for (const f of Object.values(assets)) if (!fs.existsSync(f)) throw new Error('Missing asset: '+f);
fs.rmSync('dist',{recursive:true,force:true});
fs.cpSync('assets','dist/assets',{recursive:true,filter:s=>!s.startsWith(path.join('assets','web'))});
fs.cpSync('assets/web','dist',{recursive:true});
const m = JSON.parse(read('dist/site.webmanifest'));
m.icons.forEach(i=>i.src=i.src.replace(/^\//,'')); m.start_url='./';
fs.writeFileSync('dist/site.webmanifest',JSON.stringify(m));
pages.push(...projects.items.map(x=>({file:`work/${x.slug}/index.html`,nav:'',title:`${x.name}: ${x.summary}`,desc:`${x.overview} An illustrative DIGI Commerce concept.`,h:x.name,project:x.slug})));
const order=['tokens','base','components','home','premium','footer','service','work','immersive','zz-phase7','experience','revision'];
fs.writeFileSync('dist/assets/css/site.css',order.map(n=>read(`assets/css/${n}.css`)).join('\n').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\n+/g,'\n'));
for (const n of order) fs.rmSync(`dist/assets/css/${n}.css`);
const trim=h=>{ if(!h.includes('data-exp='))h=h.replace(/<script src="[^"]*experience\.js" defer><\/script>\n?/,''); if(!h.includes('id="enquiry"'))h=h.replace(/<script src="[^"]*contact\.js" defer><\/script>\n?/,'');
  if(!/class="[^"]*\breveal\b/.test(h))h=h.replace(/<script src="[^"]*motion\.js" defer><\/script>\n?/,'');
  if(!h.includes('data-anim='))h=h.replace(/<script type="module" src="[^"]*stages\.js"><\/script>\n?/,''); return h; };
for (const p of pages) {
  const root = '../'.repeat(p.file.split('/').length-1);
  const links = pages.filter(x=>x.nav).map(x=>`<a href="${root+x.file}"${x===p||(p.project&&x.nav==='Work')||(p.service&&x.nav==='Services')?' aria-current="page"':''}>${x.nav}</a>`);
  const v = {...site,...assets,...p,root,year:new Date().getFullYear(),nav:links.join(''),
    footnav:links.map(l=>`<li>${l}</li>`).join(''),
    services:services.map(s=>`<li><a href="${root}services/${s.url}/">${esc(s.name)}</a></li>`).join(''),
    };
  const url = site.domain ? site.domain.replace(/\/$/,'')+'/'+p.file.replace(/index\.html$/,'') : '';
  v.seo = (url?`\n<link rel="canonical" href="${url}">`:'') +
    `\n<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:site.name,email:site.email,telephone:site.tel,foundingDate:'2022',address:{'@type':'PostalAddress',addressLocality:'Faisalabad',addressCountry:'PK'},sameAs:[site.instagram]})}</script>`;
  const list=`<section class="section light"><h2>Our services</h2><ul class="sv-rel">${services.map(s=>`<li><a href="${root}services/${s.url}/">${s.name}</a><p>${s.desc}</p></li>`).join('')}</ul></section>`;
  if (url) v.seo += `\n<meta property="og:url" content="${url}">\n<meta property="og:image" content="${site.domain.replace(/\/$/,'')}/icon-512.png">`;
  if (p.service) v.seo += `\n<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Service',name:services.find(s=>s.key===p.service).name,description:p.desc,provider:{'@type':'Organization',name:site.name}})}</script>`;
  if (!site.domain) v.seo += '\n<meta name="robots" content="noindex, nofollow">';
  Object.assign(v, p.nav==='About' ? about({site,services,assets,root}) : p.nav==='Contact' ? contact({site,services}) : p.project ? project({slug:p.project,projects,services,site,root,esc}) : p.nav==='Work' ? work({projects,root,esc}) : p.service ? service({k:p.service,d:detail[p.service],all:services,site,projects,root,esc}) : p.file==='index.html' ? home({site,services,projects,quotes,assets,root,esc})
    : {body:p.nav==='Services'?list:'',hero:`<section class="hero"><h1>${p.h}</h1></section><svg class="curve" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1440V20C1080 150 720 0 360 60C200 86 80 76 0 40Z"/></svg>`});
  if (p.nav==='Services') v.hero = experience();
  const out = 'dist/'+p.file; fs.mkdirSync(path.dirname(out),{recursive:true});
  fs.writeFileSync(out, trim(read('src/partials/layout.html').replace(/\{\{(\w+)\}\}/g,(_,k)=>v[k]??'').replace(/href="([^"#:]*?)index\.html(#[^"]*)?"/g,(_,d,h)=>`href="${d||'./'}${h||''}"`)));
}
console.log('Built',pages.length,'pages');

if (site.domain) { const d=site.domain.replace(/\/$/,''); fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(p=>`<url><loc>${d}/${p.file.replace(/index\.html$/,'')}</loc></url>`).join('')}</urlset>`); }
if (site.domain) fs.appendFileSync('dist/robots.txt',`Sitemap: ${site.domain.replace(/\/$/,'')}/sitemap.xml\n`);

// Cloudflare Pages serves 404.html at any depth, so it needs a root base. Without it Pages falls back to the homepage.
{ let h=read('dist/contact/index.html');
  h=h.replace('<head>','<head>\n<base href="/">\n<meta name="robots" content="noindex">').replace(/href="\.\.\//g,'href="').replace(/src="\.\.\//g,'src="')
   .replace(/<title>.*?<\/title>/,'<title>Page not found | DIGI Commerce</title>').replace(/<a class="skip"[^>]*>.*?<\/a>/,'').replace(/<link rel="canonical"[^>]*>/,'').replace(/<meta property="og:url"[^>]*>/,'').replace('href="#main"','href=""')
   .replace(/<main id="main">[\s\S]*<\/main>/,'<main id="main"><section class="section dark page-hero"><div><h1>Page not found.</h1><p class="lead">The address may have changed.</p><p class="actions"><a class="button" href="./">Go to the homepage</a></p></div></section></main>');
  fs.writeFileSync('dist/404.html',h); }
fs.writeFileSync('dist/_headers','/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n');

// originals stay in assets/; the pages use the WebP copies
for (const f of fs.readdirSync('dist/assets/images/team')) if (f.endsWith('.jpg')) fs.rmSync('dist/assets/images/team/'+f);

// Project artwork: SVGs that link to online photos cannot load them through <img>, so they are inlined.
const PDIR = 'assets/images/projects/';
const walk = d => fs.readdirSync(d,{withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(path.join(d,e.name)) : [path.join(d,e.name)]);
for (const file of walk('dist').filter(f => f.endsWith('.html'))) {
  let n = 0;
  fs.writeFileSync(file, read(file).replace(/<img\b[^>]*?src="[^"]*assets\/images\/projects\/([\w-]+)\.svg"[^>]*>/g, (tag, slug) => {
    let svg = read(PDIR+slug+'.svg');
    if (!svg.includes('href="https')) return tag;
    const attr = a => (tag.match(new RegExp(` ${a}="([^"]*)"`))||[])[1] || '';
    const id = `${slug}-${++n}-`, label = attr('alt');
    svg = svg.replace(/ id="/g, ` id="${id}`).replace(/url\(#/g, `url(#${id}`)
      .replace(/([?&](?:amp;)?[wh])=(\d+)/g, (_, k, v) => `${k}=${v*2}`)   // sharper photos on large screens
      .replace(/ width="300" height="150"/, ` class="proj ${attr('class')}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}`);
    return svg;
  }));
}

fs.appendFileSync('dist/_headers',`/assets/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n/assets/js/anim/chunk-*\n  Cache-Control: public, max-age=31536000, immutable\n/assets/images/*\n  Cache-Control: public, max-age=86400\n`);

if (!site.domain) fs.appendFileSync('dist/_headers','/*\n  X-Robots-Tag: noindex, nofollow\n');
