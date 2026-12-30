const f=document.getElementById('enquiry');
if(f){const status=f.querySelector('.status'),buttons=[...f.querySelectorAll('button')];let busy=false;
const msg={name:'Enter your full name.',email:'Enter a valid email address, like name@example.com.',message:'Tell us a little about your project.'};
const check=x=>{const v=x.value.trim();const bad=(x.required&&!v)||(x.name==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v));x.setAttribute('aria-invalid',bad);f.querySelector('#e-'+x.name).textContent=bad?msg[x.name]:'';return !bad};
const need=['name','email','message'].map(n=>f.elements[n]);
need.forEach(x=>x.addEventListener('input',()=>x.getAttribute('aria-invalid')==='true'&&check(x)));
const lock=v=>{busy=v;buttons.forEach(b=>b.disabled=v);f.setAttribute('aria-busy',v)};
const handoff=(href,label)=>{status.textContent='Your enquiry is ready to send. ';const a=document.createElement('a');a.href=href;a.target='_blank';a.rel='noopener';a.textContent=label;status.append(a)};
f.addEventListener('submit',async e=>{e.preventDefault();if(busy)return;
const bad=need.filter(x=>!check(x));if(bad.length){status.textContent='Please check the highlighted fields.';bad[0].focus();return}
if(f.elements.website.value){status.textContent='Please contact us by WhatsApp or email.';return}
const how=e.submitter?.value||(f.dataset.endpoint?'send':'wa'),data=new FormData(f);data.delete('website');const d=Object.fromEntries(data);
const text=`New enquiry for DIGI Commerce\n\nName: ${d.name.trim()}\nEmail: ${d.email.trim()}\nPhone: ${d.phone.trim()||'Not given'}\nService: ${d.service}\n\n${d.message.trim()}`;
lock(true);
if(how==='send'){status.textContent='Sending...';try{const r=await fetch(f.dataset.endpoint,{method:'POST',headers:{Accept:'application/json'},body:data,signal:AbortSignal.timeout(15000)});if(!r.ok)throw 0;f.reset();status.textContent='Thank you. Your enquiry was sent.'}catch{status.textContent='Your enquiry was not sent. Please try WhatsApp or email.'}lock(false);return}
if(how==='mail'){const u=`mailto:${f.dataset.mail}?subject=${encodeURIComponent(d.service+' enquiry')}&body=${encodeURIComponent(text)}`;handoff(u,'Open the email draft');location.href=u}
else{const u=f.dataset.wa+'?text='+encodeURIComponent(text);handoff(u,'Open WhatsApp');window.open(u,'_blank','noopener')}
setTimeout(()=>lock(false),3000)})}
