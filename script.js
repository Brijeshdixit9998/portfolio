const P=window.PORTFOLIO;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

function wa(){return `https://wa.me/${P.person.whatsapp}?text=${encodeURIComponent(P.person.whatsappMessage)}`}

$('#hero-eyebrow').textContent=P.hero.eyebrow;$('#hero-title').textContent=P.hero.title;$('#hero-description').textContent=P.hero.description;$('#hero-primary').textContent=P.hero.primaryCta;$('#hero-secondary').textContent=P.hero.secondaryCta;$('#hero-location').textContent=P.person.location;$('#availability').textContent=P.person.availability;$('#profile-photo').src=P.person.photo;
$('#linkedin-link').href=P.person.linkedin;$('#email-link').href=`mailto:${P.person.email}`;$('#whatsapp-link').href=wa();
$('#contact-email').href=`mailto:${P.person.email}`;$('#contact-email').textContent=P.person.email;$('#contact-phone').href=`tel:${P.person.phone.replace(/\s/g,'')}`;$('#contact-phone').textContent=P.person.phone;$('#contact-linkedin').href=P.person.linkedin;$('#contact-whatsapp').href=wa();

$('#impact').innerHTML=P.impact.map(x=>`<div class="impact-item"><div class="impact-value">${esc(x.value)}</div><span class="impact-label">${esc(x.label)}</span></div>`).join('');
$('#expertise-grid').innerHTML=P.expertise.map(x=>`<article class="expertise-card"><div class="num">${esc(x.number)}</div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></article>`).join('');
$('#philosophy-grid').innerHTML=P.philosophy.map(x=>`<article class="philosophy-card"><div class="num">${esc(x.number)}</div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></article>`).join('');
$('#experience-list').innerHTML=P.experience.map(x=>`<article class="experience-item"><div class="experience-year">${esc(x.period)}</div><div class="experience-content"><div class="experience-top">${x.current?'<span class="current">Current role</span>':''}</div><h3>${esc(x.title)}</h3><h4>${esc(x.company)} · ${esc(x.location)}</h4><p class="experience-intro">${esc(x.intro)}</p><ul>${x.bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul><div class="tags">${x.stack.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div></div></article>`).join('');

const cats=['All',...new Set(P.projects.map(x=>x.category))];$('#project-filter').innerHTML=cats.map((c,i)=>`<button class="filter ${i===0?'active':''}" data-filter="${esc(c)}">${esc(c)}</button>`).join('');
function renderProjects(filter='All'){const list=filter==='All'?P.projects:P.projects.filter(x=>x.category===filter);$('#projects-grid').innerHTML=list.map((x,i)=>`<article class="project-card"><div class="project-index">PROJECT ${String(P.projects.indexOf(x)+1).padStart(2,'0')}</div><h3>${esc(x.name)}</h3><div class="meta">${esc(x.period)} · ${esc(x.company)}</div><p>${esc(x.description)}</p><div class="tags">${x.tech.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div></article>`).join('')}
renderProjects();
$('#project-filter').addEventListener('click',e=>{const b=e.target.closest('.filter');if(!b)return;document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderProjects(b.dataset.filter)});
$('#skills-grid').innerHTML=Object.entries(P.skills).map(([k,v])=>`<article class="skill-group"><h3>${esc(k)}</h3><div class="skill-list">${v.map(t=>`<span>${esc(t)}</span>`).join('')}</div></article>`).join('');
$('#achievements-grid').innerHTML=P.achievements.map((x,i)=>`<article class="award"><div class="award-mark">0${i+1}</div><strong>${esc(x.title)}</strong><span>${esc(x.detail)}</span></article>`).join('');
$('#education-list').innerHTML=P.education.map(x=>`<article class="education-card"><div><strong>${esc(x.title)}</strong><span>${esc(x.org)}</span></div><small>${esc(x.year)}${x.detail?` · ${esc(x.detail)}`:''}</small></article>`).join('');
$('#availability-title').textContent=P.availability.title;$('#availability-text').textContent=P.availability.text;$('#roles').textContent=P.availability.roles.join(' · ');$('#locations').textContent=P.availability.locations.join(' · ');

function openEmailOptions(subject,body){
  const existing=document.getElementById('email-options');
  if(existing) existing.remove();
  const modal=document.createElement('div');
  modal.id='email-options';
  modal.className='email-modal';
  modal.innerHTML=`<div class="email-modal-backdrop" data-close></div><div class="email-modal-card" role="dialog" aria-modal="true" aria-labelledby="email-modal-title"><button class="email-modal-close" type="button" data-close aria-label="Close">×</button><p class="section-label">EMAIL OPTIONS</p><h3 id="email-modal-title">Choose how you want to send it</h3><p>Your message is already prepared for <strong>${esc(P.person.email)}</strong>.</p><div class="email-options-grid"><a class="button button-dark" target="_blank" rel="noreferrer" href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(P.person.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">Open Gmail ↗</a><a class="button button-ghost" href="mailto:${P.person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">Open email app ↗</a><button class="button button-ghost" type="button" id="copy-email">Copy email</button></div><small>If your device has no configured mail app, use Gmail above.</small></div>`;
  document.body.appendChild(modal);
  modal.querySelectorAll('[data-close]').forEach(x=>x.addEventListener('click',()=>modal.remove()));
  modal.querySelector('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(P.person.email);modal.querySelector('#copy-email').textContent='Copied ✓'}catch{modal.querySelector('#copy-email').textContent=P.person.email}});
}
$('#contact-form').addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(e.currentTarget);const subject=`Professional enquiry for ${P.person.name}`;const body=`Hello ${P.person.name},\n\nName: ${fd.get('name')}\nEmail: ${fd.get('email')}\n\n${fd.get('message')}\n\nRegards,\n${fd.get('name')}`;openEmailOptions(subject,body)});

const backTop=$('#back-top'),footerTop=$('#footer-top');
function goTop(){window.scrollTo({top:0,left:0,behavior:'smooth'})}
backTop.addEventListener('click',goTop);footerTop.addEventListener('click',goTop);
window.addEventListener('scroll',()=>{backTop.classList.toggle('show',window.scrollY>500)},{passive:true});

const menu=$('#menu'),nav=$('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
window.addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=`${(h.scrollTop/(h.scrollHeight-h.clientHeight))*100}%`},{passive:true});

const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.style.opacity='1';e.target.style.transform='none';io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.expertise-card,.experience-item,.project-card,.philosophy-card,.skill-group,.award,.education-card').forEach((el,i)=>{el.style.opacity='0';el.style.transform='translateY(16px)';el.style.transition=`opacity .55s ease ${Math.min(i,6)*45}ms, transform .55s ease ${Math.min(i,6)*45}ms`;io.observe(el)});
