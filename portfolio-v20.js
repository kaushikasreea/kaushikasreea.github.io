'use strict';
const $ = (s,root=document) => root.querySelector(s);
const $$ = (s,root=document) => Array.from(root.querySelectorAll(s));
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Header controls share dismissal, keyboard access and focus handling.
const themeButton=$('#choose-theme'), palette=$('#theme-list'), choices=$$('[data-choice]');
const menu=$('.menu'), nav=$('#navigation'), root=document.documentElement;
function navState(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
function themeState(open){
  palette.hidden=!open;
  themeButton.setAttribute('aria-expanded',String(open));
  if(open){navState(false);$('[aria-checked=true]',palette).focus({preventScroll:true})}
}
const defaultTheme=root.dataset.theme;
function applyTheme(value){
  const option=choices.find(el=>el.dataset.choice===value);
  if(!option)return;
  root.dataset.theme=value;
  choices.forEach(el=>el.setAttribute('aria-checked',String(el===option)));
  const label='Change color theme. Current theme is '+option.textContent.trim();
  themeButton.setAttribute('aria-label',label);
  themeButton.title=label;
  $('meta[name=theme-color]').content=getComputedStyle(root).getPropertyValue('--hero-bg').trim();
}
applyTheme(defaultTheme);
// Each new visit starts with the same palette, including a cached Back/Forward navigation.
window.addEventListener('pageshow',event=>{
  if(event.persisted){themeState(false);applyTheme(defaultTheme)}
});
choices.forEach(el=>el.addEventListener('click',()=>{
  applyTheme(el.dataset.choice);themeState(false);themeButton.focus({preventScroll:true});
}));
themeButton.addEventListener('click',()=>themeState(palette.hidden));
themeButton.addEventListener('keydown',e=>{
  if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();themeState(true)}
});
palette.addEventListener('keydown',e=>{
  const n=choices.length, i=choices.indexOf(document.activeElement);
  const pos={ArrowUp:(i+n-1)%n,ArrowDown:(i+1)%n,Home:0,End:n-1}[e.key];
  if(pos!==undefined){e.preventDefault();choices[pos].focus()}
});
menu.addEventListener('click',()=>{
  themeState(false);
  navState(!nav.classList.contains('open'));
  if(nav.classList.contains('open'))$('a',nav).focus({preventScroll:true});
});
document.addEventListener('click',e=>{
  if(!e.target.closest('.theme'))themeState(false);
  if(!e.target.closest('.menu'))navState(false);
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(!palette.hidden){themeState(false);themeButton.focus()}
  if(nav.classList.contains('open')){navState(false);menu.focus()}
});
document.addEventListener('focusin',e=>{
  if(!e.target.closest('.theme'))themeState(false);
  if(!e.target.closest('header'))navState(false);
});
window.matchMedia('(max-width:1100px)').addEventListener('change',()=>navState(false));
const sections=$$('main>section'),links=$$('nav a,.contact-link'),topLink=$('.back-top');
let scheduled=false;
function spy(){
  const atBottom=innerHeight+scrollY>=root.scrollHeight-3;
  const section=atBottom?'contact':sections.filter(e=>e.getBoundingClientRect().top<Math.max(innerHeight*.25,97)).at(-1)?.id||'overview';
  links.forEach(a=>{
    if(a.hash==='#'+section)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
  topLink.classList.toggle('shown',scrollY>250);
  scheduled=false;
}
function updateSpy(){if(!scheduled){requestAnimationFrame(spy);scheduled=true}}
window.addEventListener('scroll',updateSpy,{passive:true});
window.addEventListener('resize',updateSpy);
spy();

// An explicit expand-all is the only way to enter the multi-open state.
const assignments=$$('#project-list details'),bulk=$('.all-projects');
function syncButton(){
  const allOpen=assignments.every(a=>a.open);
  bulk.textContent=allOpen?'Collapse all projects':'Expand all projects';
  bulk.setAttribute('aria-expanded',String(allOpen));
  updateSpy();
}
function displayOne(item,open=true){
  assignments.forEach(a=>{a.open=a===item&&open});
  syncButton();
}
assignments.forEach(item=>{
  const summary=$('summary',item);
  summary.addEventListener('click',e=>{
    e.preventDefault();
    const before=summary.getBoundingClientRect().top;
    displayOne(item,!item.open);
    const after=summary.getBoundingClientRect().top;
    if(Math.abs(after-before)>1){
      const top=$('header').offsetHeight+18;
      const limit=Math.min(innerHeight*.32,top+80);
      const target=Math.max(top,Math.min(before,limit));
      window.scrollBy({top:after-target,behavior:'instant'});
    }
  });
  item.addEventListener('toggle',syncButton);
});
bulk.addEventListener('click',()=>{
  const open=!assignments.every(item=>item.open);
  assignments.forEach(item=>item.open=open);
  syncButton();
});
syncButton();
const demo=$('.project-demo');
if(demo){
  const demoModes=$$('[data-demo-mode]',demo),demoPanels=$$('[data-demo-panel]',demo);
  demoModes.forEach(button=>button.addEventListener('click',()=>{
    const mode=button.dataset.demoMode;
    demoModes.forEach(option=>option.setAttribute('aria-pressed',String(option===button)));
    demoPanels.forEach(panel=>{panel.hidden=panel.dataset.demoPanel!==mode});
  }));
  const waveChoices=$$('[data-wave-choice]',demo),address=$('[data-address-value]',demo),waveCaption=$('[data-wave-caption]',demo);
  waveChoices.forEach(button=>button.addEventListener('click',()=>{
    const expected=button.dataset.waveChoice==='expected';
    waveChoices.forEach(option=>option.setAttribute('aria-pressed',String(option===button)));
    address.textContent=expected?'0x1000':'0x1004';
    address.classList.toggle('expected',expected);
    $('.timing',demo).setAttribute('aria-label',`Timing diagram: Idle, Wait, Accept. mem_valid: 0, 1, 1. mem_ready: 0, 0, 1. mem_addr: dash, 0x1000, ${address.textContent}.`);
    waveCaption.textContent=expected
      ?'Illustration · The address holds until acceptance.'
      :'Illustration · The address shifts by four bytes.';
  }));
  const codeChoices=$$('[data-code-choice]',demo),codeExcerpts=$$('[data-code-excerpt]',demo);
  codeChoices.forEach(button=>button.addEventListener('click',()=>{
    const excerpt=button.dataset.codeChoice;
    codeChoices.forEach(option=>option.setAttribute('aria-pressed',String(option===button)));
    codeExcerpts.forEach(figure=>{figure.hidden=figure.dataset.codeExcerpt!==excerpt});
  }));
}
function openLinkedItem(hash){
  const item=assignments.find(a=>hash==='#'+a.id);
  if(item){displayOne(item);return item}
}
function goToHash(){
  const aliases={'#experience':'projects','#timeline':'projects','#credentials':'certifications','#spotlight':'about','#recommendation':'endorsements','#recommendations':'endorsements'};
  const item=openLinkedItem(location.hash)||document.getElementById(aliases[location.hash]);
  if(item)item.scrollIntoView({block:'start'});
  else if(location.hash && !document.getElementById(location.hash.slice(1))) {
    // Expired project links land on the topic list without storing former IDs.
    document.getElementById('projects').scrollIntoView({block:'start'});
  }
}
window.addEventListener('hashchange',goToHash);
if(location.hash)goToHash();

// Reader-paced carousels with real, variable-height content and touch gestures.
function swipe(el,step){
  let point;
  el.addEventListener('touchstart',e=>{
    point=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;
  },{passive:true});
  el.addEventListener('touchcancel',()=>{point=null},{passive:true});
  el.addEventListener('touchend',e=>{
    if(!point||e.touches.length)return;
    const target=e.changedTouches[0],dx=target.clientX-point.x,dy=target.clientY-point.y;
    if(Math.abs(dx)>45&&Math.abs(dx)>1.45*Math.abs(dy))step(dx<0?1:-1);
    point=null;
  },{passive:true});
}
function arrows(el,step){
  $$('[data-dir]',el).forEach(b=>b.addEventListener('click',()=>step(Number(b.dataset.dir))));
  el.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();step(e.key==='ArrowRight'?1:-1);
    }
  });
}
function endorsements(el){
  const slides=$$('.slide',el),dots=$$('[data-slide]',el),n=slides.length;
  let index=0;
  function show(i){
    const from=el.getBoundingClientRect().top;
    el.style.setProperty('--move',i>=index?'20px':'-20px');
    index=(i+n)%n;
    slides.forEach((slide,j)=>{slide.hidden=j!==index});
    dots.forEach((dot,j)=>{if(index===j)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current')});
    $('.counter',el).textContent=(index+1)+' / '+n;
    if(from<-$('header').offsetHeight)el.scrollIntoView({block:'start'});
  }
  const step=delta=>show(index+delta);
  arrows(el,step);
  swipe($('.slides',el),step);
  dots.forEach((b,j)=>b.addEventListener('click',()=>show(j)));
}
endorsements($('.reviews'));

// Native horizontal scrolling keeps the article rail responsive on phones.
$$('.milestone').forEach(article=>{
  const link=$('a',article);
  link.setAttribute('aria-label',link.textContent.trim()+' – '+$('h3,h4',article).textContent.trim());
});
const writing=$('.writing'),rail=$('.post-window'),papers=$$('.paper');
const articleControls=$('.controls',writing);
function articleLayout(){
  const stride=papers[1].getBoundingClientRect().left-papers[0].getBoundingClientRect().left;
  const count=Math.max(1,Math.round(rail.clientWidth/stride));
  return {stride,count,first:Math.round(rail.scrollLeft/stride),last:Math.max(0,papers.length-count)};
}
function updateRange(){
  const {first,count,last}=articleLayout();
  if(!last)return;
  const range=(count===1?first+1:(first+1)+'–'+Math.min(papers.length,first+count))+' / '+papers.length;
  if($('.counter',writing).textContent!==range)$('.counter',writing).textContent=range;
}
function syncArticleControls(){
  const {last}=articleLayout();
  articleControls.hidden=!last;
  if(last){
    writing.tabIndex=0;
    writing.setAttribute('aria-roledescription','carousel');
    updateRange();
  }else{
    writing.removeAttribute('tabindex');
    writing.removeAttribute('aria-roledescription');
  }
}
arrows(writing,delta=>{
  const {stride,first,last}=articleLayout();
  const i=(first+delta+last+1)%(last+1);
  rail.scrollTo({left:i*stride,behavior:motion.matches?'instant':'smooth'});
});
rail.addEventListener('scroll',updateRange,{passive:true});
window.addEventListener('resize',syncArticleControls);
syncArticleControls();
if('IntersectionObserver' in window&&!motion.matches){
  const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    if(isIntersecting){target.classList.add('arrive');reveal.unobserve(target)}
  }),{threshold:.05});
  $$('.about-row,.table-panel,.more-work,.credential,.milestone,.connect').forEach(el=>reveal.observe(el));
}

let copyTimer;
$('.copy-btn').addEventListener('click',async()=>{
  const live=$('#copied');
  try{
    await navigator.clipboard.writeText($('.copy-btn span').textContent);
    live.textContent='Email address copied';
  }catch{
    const selection=window.getSelection(),range=document.createRange();
    range.selectNodeContents($('.copy-btn span'));selection.removeAllRanges();selection.addRange(range);
    live.textContent='Email address selected for copying';
  }
  clearTimeout(copyTimer);copyTimer=setTimeout(()=>{live.textContent=''},2600);
});
