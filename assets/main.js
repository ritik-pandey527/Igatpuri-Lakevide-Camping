const MENU=document.querySelector('.menu-toggle'),LINKS=document.querySelector('.nav-links');
MENU.addEventListener('click',()=>MENU.setAttribute('aria-expanded',String(LINKS.classList.toggle('open'))));
document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
document.querySelectorAll('[data-wa-form]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const t=[...new FormData(f)].map(([k,v])=>k+': '+v).join('\n');window.open('https://wa.me/917977393218?text='+encodeURIComponent('Hello, I have an enquiry.\n'+t),'_blank','noopener')}));

/*v2*/
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&LINKS&&LINKS.classList.contains('open'))MENU.click()});
document.querySelectorAll('input[type=date]').forEach(i=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());i.min=d.toISOString().slice(0,10)});
const shots=[...document.querySelectorAll('.gallery img')];
if(shots.length){const box=document.createElement('dialog');box.setAttribute('aria-label','Photo viewer');
box.innerHTML='<img alt=""><button class="btn" data-s="-1">Previous</button><button class="btn" data-s="1">Next</button><button class="btn secondary" data-s="0">Close</button>';
document.body.append(box);let n=0;const show=i=>{n=(i+shots.length)%shots.length;const m=box.querySelector('img');m.src=shots[n].src;m.alt=shots[n].alt};
shots.forEach((s,i)=>{s.tabIndex=0;const o=()=>{show(i);box.showModal()};s.onclick=o;s.onkeydown=e=>{if(e.key==='Enter')o()}});
box.onclick=e=>{const d=e.target.dataset.s;if(d==='0'||e.target===box)box.close();else if(d)show(n+Number(d))}}
