const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tokenChart=document.querySelector('.chart');
if(tokenChart)tokenChart.style.background='conic-gradient(from 198deg,#fff 0 40%,#bbb 40% 60%,#777 60% 70%,#4a4a4a 70% 87%,#303030 87% 90%,#181818 90% 100%)';

function countTo(element,duration=1.8){
  const source=element.dataset.value||element.textContent;
  const value=Number(source.replace(/[^0-9.]/g,''));
  const prefix=source.trim().startsWith('+')?'+':'';
  const suffix=source.includes('%')?'%':source.includes('USDT')?' USDT':'';
  const comma=source.includes(',');
  const state={value:0};
  gsap.to(state,{value,duration,ease:'power2.out',onUpdate:()=>{const rounded=Math.round(state.value);element.textContent=prefix+(comma?rounded.toLocaleString('en-US'):rounded)+suffix}});
}

if(!reducedMotion){
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray('.reveal').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 82%'}}));
  gsap.utils.toArray('.diagram-lines path').forEach((path,index)=>{const length=path.getTotalLength();gsap.set(path,{strokeDasharray:length,strokeDashoffset:length});gsap.to(path,{strokeDashoffset:0,duration:1.15,delay:index*.12,ease:'power2.inOut',scrollTrigger:{trigger:'#explore',start:'top 62%',toggleActions:'play none none reverse'}})});
  gsap.from('.diagram-node',{autoAlpha:0,scale:.72,duration:.7,stagger:.16,ease:'back.out(1.8)',scrollTrigger:{trigger:'#explore',start:'top 62%'}});
  gsap.from('.flow-label',{autoAlpha:0,duration:.35,stagger:.1,delay:.55,scrollTrigger:{trigger:'#explore',start:'top 62%'}});
  document.querySelectorAll('.price-item strong').forEach(el=>ScrollTrigger.create({trigger:el,start:'top 88%',once:true,onEnter:()=>countTo(el)}));
  document.querySelectorAll('.legend b,.chart-main b,.chart-percent').forEach(el=>ScrollTrigger.create({trigger:'.tokenomics',start:'top 78%',once:true,onEnter:()=>countTo(el,1.35)}));
  gsap.set('.chart',{scale:.001,clipPath:'circle(0% at 50% 50%)'});
  gsap.to('.chart',{scale:1,clipPath:'circle(75% at 50% 50%)',duration:1.8,ease:'power3.out',scrollTrigger:{trigger:'.tokenomics',start:'top 78%',once:true}});
  gsap.from('.price-grid',{clipPath:'inset(0 100% 0 0)',duration:1.5,ease:'power2.inOut',scrollTrigger:{trigger:'.price-grid',start:'top 82%'}});
}else{
  document.querySelectorAll('.reveal').forEach(el=>{el.style.opacity=1;el.style.transform='none'});
  document.querySelector('.chart').style.transform='scale(1)';
}
