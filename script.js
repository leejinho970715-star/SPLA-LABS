gsap.registerPlugin(ScrollTrigger);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const header=document.querySelector('.site-header'),menu=document.querySelector('.menu-toggle');
menu.onclick=()=>{const open=header.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))};
document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>header.classList.remove('open'));

function particleLogo(){
  const canvas=document.querySelector('#logo-particles'),image=document.querySelector('#hero-mark-source'),ctx=canvas.getContext('2d'),parts=[],pointer={x:-9999,y:-9999};
  function build(){
    const dpr=Math.min(devicePixelRatio,2),r=canvas.getBoundingClientRect();canvas.width=r.width*dpr;canvas.height=r.height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);parts.length=0;
    const w=Math.min(r.width*.5,820),h=w*.56,x0=r.width*.53-w/2,y0=Math.max(105,r.height*.09),s=document.createElement('canvas');s.width=320;s.height=180;
    const sc=s.getContext('2d'),nw=image.naturalWidth,nh=image.naturalHeight,scan=document.createElement('canvas');scan.width=480;scan.height=Math.round(480*nh/nw);
    const scanCtx=scan.getContext('2d');scanCtx.drawImage(image,0,0,scan.width,scan.height);const source=scanCtx.getImageData(0,0,scan.width,scan.height).data;
    let minX=scan.width,minY=scan.height,maxX=0,maxY=0;
    for(let sy=0;sy<scan.height;sy++)for(let sx=0;sx<scan.width;sx++){const si=(sy*scan.width+sx)*4;if(source[si+2]>95&&source[si+1]>65&&source[si+2]>source[si]){minX=Math.min(minX,sx);minY=Math.min(minY,sy);maxX=Math.max(maxX,sx);maxY=Math.max(maxY,sy)}}
    const pad=8,cropX=Math.max(0,minX-pad),cropY=Math.max(0,minY-pad),cropW=Math.min(scan.width-cropX,maxX-minX+pad*2),cropH=Math.min(scan.height-cropY,maxY-minY+pad*2);
    sc.drawImage(scan,cropX,cropY,cropW,cropH,0,0,s.width,s.height);const px=sc.getImageData(0,0,s.width,s.height).data;
    for(let y=0;y<s.height;y+=3)for(let x=0;x<s.width;x+=3){const i=(y*s.width+x)*4;if(px[i+3]>100&&px[i+1]>80){const ox=x0+x/s.width*w,oy=y0+y/s.height*h;parts.push({x:ox,y:oy,ox,oy,vx:0,vy:0,r:Math.random()*1.5+.7})}}
  }
  function draw(t){const r=canvas.getBoundingClientRect();ctx.clearRect(0,0,r.width,r.height);parts.forEach((p,i)=>{const dx=p.x-pointer.x,dy=p.y-pointer.y,d=Math.hypot(dx,dy),radius=180;if(d<radius){const f=(radius-d)/radius;p.vx+=(dx/d||0)*f*3;p.vy+=(dy/d||0)*f*3}p.vx+=(p.ox-p.x)*.03;p.vy+=(p.oy-p.y)*.03+Math.sin(t*.002+i*.07)*.003;p.vx*=.88;p.vy*=.88;p.x+=p.vx;p.y+=p.vy;ctx.fillStyle=`rgba(0,190,235,${.68+Math.sin(t*.003+i)*.2})`;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()});requestAnimationFrame(draw)}
  canvas.onpointermove=e=>{const r=canvas.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top};canvas.onpointerleave=()=>pointer.x=pointer.y=-9999;image.complete?build():image.onload=build;addEventListener('resize',build);requestAnimationFrame(draw);
}
particleLogo();

if(!reduced){
  gsap.from('.hero-copy',{autoAlpha:0,y:50,duration:1.2,delay:.25,ease:'power3.out'});
  gsap.from('.site-header',{autoAlpha:0,y:-30,duration:1,delay:.1});
  gsap.from('.section-title h2',{autoAlpha:0,x:-90,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:'#about',start:'top 76%'}});
  gsap.from('.section-title',{scaleX:.1,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'#about',start:'top 78%'}});
  gsap.utils.toArray('.about-row').forEach((row,i)=>gsap.from(row.children,{autoAlpha:0,y:70,duration:1,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:row,start:'top 78%',toggleActions:'play none none reverse'}}));
  gsap.to('.about-scroll-star',{y:()=>Math.max(300,document.querySelector('#about').offsetHeight-250),rotation:280,ease:'none',scrollTrigger:{trigger:'#about',start:'top 70%',end:'bottom 30%',scrub:.8}});

  gsap.timeline({scrollTrigger:{trigger:'.orb-stage',start:'top 92%',end:'bottom 18%',scrub:1.1,invalidateOnRefresh:true}})
    .fromTo('.orb-composite',{y:'-32vh',scale:.14,autoAlpha:0,rotation:-30},{y:'10vh',scale:1.05,autoAlpha:1,rotation:20,ease:'power1.out',duration:.48})
    .to('.orb-composite',{y:'48vh',scale:3.7,autoAlpha:0,rotation:82,ease:'power2.in',duration:.42})
    .fromTo('.orb-morph-wave',{autoAlpha:0,y:180,scaleY:.3},{autoAlpha:1,y:0,scaleY:1,ease:'power2.out',duration:.34},'<.18');
  gsap.fromTo('.products-wave',{autoAlpha:0,y:80},{autoAlpha:1,y:0,duration:1.2,ease:'power2.out',scrollTrigger:{trigger:'.product-grid',start:'bottom 88%',toggleActions:'play none none reverse'}});
  gsap.to('.products-wave img',{xPercent:1.2,yPercent:-1,scale:1.015,duration:6,ease:'sine.inOut',repeat:-1,yoyo:true});
  gsap.to('.orb-morph-wave>img',{xPercent:-1.2,yPercent:-1.5,scale:1.025,duration:5.5,ease:'sine.inOut',repeat:-1,yoyo:true});
  gsap.utils.toArray('.wave-lights i').forEach((light,i)=>gsap.to(light,{x:35+(i%3)*24,y:-24-(i%4)*13,scale:1.8+(i%2)*.7,opacity:.95,duration:2.2+(i%4)*.55,delay:i*.18,ease:'sine.inOut',repeat:-1,yoyo:true}));

  gsap.from('#products .section-title',{autoAlpha:0,y:90,duration:1.1,scrollTrigger:{trigger:'#products',start:'top 78%',toggleActions:'play none none reverse'}});
  gsap.from('.product-card',{autoAlpha:0,y:120,rotationY:8,duration:1.1,stagger:.18,ease:'power3.out',scrollTrigger:{trigger:'.product-grid',start:'top 78%',toggleActions:'play none none reverse'}});
  gsap.utils.toArray('.token-row').forEach((row,i)=>gsap.from(row.children,{autoAlpha:0,x:(n)=>n?90:-90,duration:1.1,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:row,start:'top 78%',toggleActions:'play none none reverse'}}));
  gsap.from('#backers h2',{autoAlpha:0,y:65,duration:1,scrollTrigger:{trigger:'#backers',start:'top 82%'}});
  gsap.to('.backer-track',{xPercent:-50,duration:28,ease:'sine.inOut',repeat:-1,yoyo:true});
  gsap.utils.toArray('.decor-star').forEach((star,i)=>gsap.to(star,{rotation:i?180:-180,y:110,duration:7+i,repeat:-1,yoyo:true,ease:'sine.inOut'}));
}
