(function(){
const st=document.createElement('div');st.id='stars';
for(let i=0;i<55;i++){const s=document.createElement('i');s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*3}s;transform:scale(${.5+Math.random()})`;st.appendChild(s)}
document.body.prepend(st);
const m=document.querySelector('.menu'),n=document.querySelector('nav');
m&&m.addEventListener('click',()=>n.classList.toggle('open'));
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const f=document.querySelectorAll('.filters button'),figs=document.querySelectorAll('.bento figure');
f.forEach(b=>b.addEventListener('click',()=>{f.forEach(x=>x.classList.remove('on'));b.classList.add('on');
figs.forEach(g=>g.classList.toggle('hide',b.dataset.cat!=='all'&&g.dataset.cat!==b.dataset.cat))}));
const lb=document.getElementById('lb');
if(lb){figs.forEach(g=>g.addEventListener('click',()=>{lb.querySelector('img').src=g.querySelector('img').src;lb.querySelector('p').textContent=g.querySelector('figcaption').firstChild.textContent;lb.classList.add('open')}));
lb.addEventListener('click',()=>lb.classList.remove('open'));
document.addEventListener('keydown',e=>e.key==='Escape'&&lb.classList.remove('open'))}
})();
