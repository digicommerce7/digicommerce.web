const items=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
items.forEach(e=>io.observe(e));
}else items.forEach(e=>e.classList.add('in'));
