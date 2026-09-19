if(typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined')gsap.registerPlugin(ScrollTrigger);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobileCardStyle=document.createElement('style');
mobileCardStyle.textContent='.hero h1,.section-title h2,.about-row h3,.product-card h3,.token-row h2,.backers h2,.legal-panel h2,.coming-title-row h2{line-height:1.2!important}.backer-item{overflow:hidden}.backer-item img{display:block;width:auto!important;height:auto!important;max-width:78%!important;max-height:52px!important;object-fit:contain!important;object-position:center!important}@media(max-width:900px){.backer-item img{max-width:72%!important;max-height:40px!important}.product-card footer a,.product-card:first-child footer a,.product-card:nth-child(2) footer a{margin-right:-24px!important}}';
document.head.appendChild(mobileCardStyle);
const header=document.querySelector('.site-header'),menu=document.querySelector('.menu-toggle');
function setMenu(open){
  header.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
}
menu.onclick=()=>setMenu(!header.classList.contains('open'));
document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>setMenu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

function particleLogo(){
  const canvas=document.querySelector('#logo-particles'),image=document.querySelector('#hero-mark-source'),ctx=canvas.getContext('2d'),parts=[],pointer={x:-9999,y:-9999};
  let viewWidth=0,viewHeight=0,animationFrame=0,resizeFrame=0,inView=true;
  function build(){
    const dpr=Math.min(devicePixelRatio,2),r=canvas.getBoundingClientRect();viewWidth=r.width;viewHeight=r.height;canvas.width=viewWidth*dpr;canvas.height=viewHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);parts.length=0;
    const w=Math.min(r.width*.5,820),h=w*.56,x0=r.width*.53-w/2,y0=Math.max(105,r.height*.09),s=document.createElement('canvas');s.width=320;s.height=180;
    const sc=s.getContext('2d'),nw=image.naturalWidth,nh=image.naturalHeight,scan=document.createElement('canvas');scan.width=480;scan.height=Math.round(480*nh/nw);
    const scanCtx=scan.getContext('2d');scanCtx.drawImage(image,0,0,scan.width,scan.height);const source=scanCtx.getImageData(0,0,scan.width,scan.height).data;
    let minX=scan.width,minY=scan.height,maxX=0,maxY=0;
    for(let sy=0;sy<scan.height;sy++)for(let sx=0;sx<scan.width;sx++){const si=(sy*scan.width+sx)*4;if(source[si+2]>95&&source[si+1]>65&&source[si+2]>source[si]){minX=Math.min(minX,sx);minY=Math.min(minY,sy);maxX=Math.max(maxX,sx);maxY=Math.max(maxY,sy)}}
    const pad=8,cropX=Math.max(0,minX-pad),cropY=Math.max(0,minY-pad),cropW=Math.min(scan.width-cropX,maxX-minX+pad*2),cropH=Math.min(scan.height-cropY,maxY-minY+pad*2);
    sc.drawImage(scan,cropX,cropY,cropW,cropH,0,0,s.width,s.height);const px=sc.getImageData(0,0,s.width,s.height).data;
    for(let y=0;y<s.height;y+=3)for(let x=0;x<s.width;x+=3){const i=(y*s.width+x)*4;if(px[i+3]>100&&px[i+1]>80){const ox=x0+x/s.width*w,oy=y0+y/s.height*h;parts.push({x:ox,y:oy,ox,oy,vx:0,vy:0,r:Math.random()*1.5+.7})}}
  }
  function draw(t){animationFrame=0;if(!inView||document.hidden)return;ctx.clearRect(0,0,viewWidth,viewHeight);parts.forEach((p,i)=>{const dx=p.x-pointer.x,dy=p.y-pointer.y,distanceSquared=dx*dx+dy*dy,radius=180;if(distanceSquared<radius*radius){const d=Math.sqrt(distanceSquared),f=(radius-d)/radius;p.vx+=(dx/d||0)*f*3;p.vy+=(dy/d||0)*f*3}p.vx+=(p.ox-p.x)*.03;p.vy+=(p.oy-p.y)*.03+Math.sin(t*.002+i*.07)*.003;p.vx*=.88;p.vy*=.88;p.x+=p.vx;p.y+=p.vy;ctx.fillStyle=`rgba(0,190,235,${.68+Math.sin(t*.003+i)*.2})`;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()});animationFrame=requestAnimationFrame(draw)}
  function wake(){if(inView&&!document.hidden&&!animationFrame)animationFrame=requestAnimationFrame(draw)}
  function setRunning(next){inView=next;if(!inView&&animationFrame){cancelAnimationFrame(animationFrame);animationFrame=0}else wake()}
  canvas.onpointermove=e=>{const r=canvas.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top};canvas.onpointerleave=()=>pointer.x=pointer.y=-9999;image.complete?build():image.onload=()=>{build();wake()};
  addEventListener('resize',()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{build();wake()})},{passive:true});
  new IntersectionObserver(([entry])=>setRunning(entry.isIntersecting),{rootMargin:'80px'}).observe(canvas);
  document.addEventListener('visibilitychange',()=>setRunning(inView));wake();
}
particleLogo();

if(!reduced&&typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined'){
  gsap.from('.hero-copy',{autoAlpha:0,y:50,duration:1.2,delay:.25,ease:'power3.out'});
  gsap.from('.site-header',{autoAlpha:0,y:-30,duration:1,delay:.1});
  gsap.from('.section-title h2',{autoAlpha:0,x:-90,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:'#about',start:'top 76%'}});
  gsap.from('.section-title',{scaleX:.1,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'#about',start:'top 78%'}});
  gsap.utils.toArray('.about-row').forEach((row,i)=>gsap.from(row.children,{autoAlpha:0,y:70,duration:1,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:row,start:'top 78%',toggleActions:'play none none reverse'}}));
  gsap.to('.about-scroll-star',{y:()=>Math.max(300,document.querySelector('#about').offsetHeight-250),rotation:280,ease:'none',scrollTrigger:{trigger:'#about',start:'top 70%',end:'bottom 30%',scrub:.8}});

  gsap.timeline({scrollTrigger:{trigger:'.orb-stage',start:'top 92%',end:'bottom 18%',scrub:1.1,invalidateOnRefresh:true}})
    .fromTo('.orb-composite',{y:'-32vh',scale:.14,autoAlpha:0,rotation:-30},{y:'10vh',scale:1.05,autoAlpha:1,rotation:20,ease:'power1.out',duration:.48})
    .to('.orb-composite',{y:'48vh',scale:3.7,autoAlpha:0,rotation:82,ease:'power2.in',duration:.42});
  gsap.fromTo('.products-wave',{autoAlpha:0,y:80},{autoAlpha:1,y:0,duration:1.2,ease:'power2.out',scrollTrigger:{trigger:'.product-grid',start:'bottom 88%',toggleActions:'play none none reverse'}});
  gsap.to('.products-wave>img',{xPercent:1.8,yPercent:-1.4,scaleX:1.035,scaleY:1.025,skewX:.8,duration:6.2,ease:'sine.inOut',repeat:-1,yoyo:true});
  gsap.utils.toArray('.wave-lights i').forEach((light,i)=>gsap.to(light,{x:35+(i%3)*24,y:-24-(i%4)*13,scale:1.8+(i%2)*.7,opacity:.95,duration:2.2+(i%4)*.55,delay:i*.18,ease:'sine.inOut',repeat:-1,yoyo:true}));

  gsap.from('#products .section-title',{autoAlpha:0,y:90,duration:1.1,scrollTrigger:{trigger:'#products',start:'top 78%',toggleActions:'play none none reverse'}});
  gsap.from('.product-card',{autoAlpha:0,y:120,rotationY:8,duration:1.1,stagger:.18,ease:'power3.out',scrollTrigger:{trigger:'.product-grid',start:'top 78%',toggleActions:'play none none reverse'}});
  gsap.utils.toArray('.token-row').forEach((row,i)=>gsap.from(row.children,{autoAlpha:0,x:(n)=>n?90:-90,duration:1.1,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:row,start:'top 78%',toggleActions:'play none none reverse'}}));
  gsap.from('#backers h2',{autoAlpha:0,y:65,duration:1,scrollTrigger:{trigger:'#backers',start:'top 82%'}});
  gsap.to('.backer-track',{xPercent:-50,duration:28,ease:'sine.inOut',repeat:-1,yoyo:true});
  gsap.utils.toArray('.decor-star').forEach((star,i)=>gsap.to(star,{rotation:i?180:-180,y:()=>Math.max(220,document.querySelector('#about').offsetHeight*.72),ease:'none',scrollTrigger:{trigger:'#about',start:'top 82%',end:'bottom 18%',scrub:1.1}}));
}

const todlMore=document.querySelector('#products .product-card footer a');
if(todlMore){todlMore.href='https://splalabs.xyz/todl';todlMore.target='_blank';todlMore.rel='noopener noreferrer'}
const torieMore=document.querySelectorAll('#products .product-card footer a')[1],comingModal=document.querySelector('.coming-modal'),comingClose=document.querySelector('.coming-close');
function closeComing(){comingModal.hidden=true;document.body.classList.remove('modal-open');torieMore?.focus()}
if(torieMore){torieMore.addEventListener('click',e=>{e.preventDefault();comingModal.hidden=false;document.body.classList.add('modal-open');comingClose.focus()})}
comingClose?.addEventListener('click',closeComing);comingModal?.addEventListener('click',e=>{if(e.target===comingModal)closeComing()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&comingModal&&!comingModal.hidden)closeComing()});

const legalCopy={
  privacy:{title:'Privacy Policy',body:'<h3>1. Information We Collect</h3><p>We may collect information you provide directly, technical information generated when you use our services, and wallet information required to provide blockchain-based features.</p><h3>2. How We Use Information</h3><p>We use information to operate, maintain, secure, and improve SPLA Labs products; respond to inquiries; prevent fraud; and comply with applicable law.</p><h3>3. Blockchain Data</h3><p>Transactions recorded on a public blockchain are permanent and may be visible to others. SPLA Labs cannot alter or delete data confirmed on a public blockchain.</p><h3>4. Sharing and Retention</h3><p>We do not sell personal information. We may share limited data with service providers, professional advisers, or authorities when legally required, and retain it only as long as necessary.</p><h3>5. Your Choices</h3><p>You may contact us to request access, correction, or deletion of eligible personal information. Some records may be retained where required by law or network integrity.</p><h3>6. Contact</h3><p>Questions about privacy may be sent to info@splalabs.com.</p>'},
  terms:{title:'Terms of Service',body:'<h3>1. Acceptance</h3><p>By accessing SPLA Labs products, you agree to these Terms and all applicable laws. If you do not agree, do not use the services.</p><h3>2. Eligibility and Wallet Security</h3><p>You are responsible for confirming your eligibility and for safeguarding your wallet, private keys, credentials, and devices. We cannot recover lost keys or reverse blockchain transactions.</p><h3>3. Digital Assets and Risk</h3><p>Digital assets may be volatile and involve technical, regulatory, and market risks. Nothing provided by SPLA Labs constitutes financial, investment, tax, or legal advice.</p><h3>4. Acceptable Use</h3><p>You may not misuse the services, interfere with their operation, violate third-party rights, evade sanctions, or engage in unlawful or fraudulent activity.</p><h3>5. Intellectual Property</h3><p>SPLA Labs branding, interfaces, content, and software are protected by applicable intellectual-property laws unless otherwise stated.</p><h3>6. Disclaimers and Liability</h3><p>Services are provided on an as-is and as-available basis. To the extent permitted by law, SPLA Labs disclaims implied warranties and limits liability for indirect or consequential loss.</p><h3>7. Contact</h3><p>Questions about these Terms may be sent to info@splalabs.com.</p>'}
};
const legalModal=document.querySelector('.legal-modal'),legalTitle=document.querySelector('#legal-title'),legalBody=document.querySelector('.legal-body');let lastLegalTrigger;
function closeLegal(){legalModal.hidden=true;document.body.classList.remove('modal-open');lastLegalTrigger?.focus()}
document.querySelectorAll('[data-legal]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();lastLegalTrigger=link;const copy=legalCopy[link.dataset.legal];legalTitle.textContent=copy.title;legalBody.innerHTML=copy.body;legalBody.scrollTop=0;legalModal.hidden=false;document.body.classList.add('modal-open');document.querySelector('.legal-close').focus()}));
document.querySelectorAll('.legal-close,.legal-done').forEach(button=>button.addEventListener('click',closeLegal));
legalModal.addEventListener('click',e=>{if(e.target===legalModal)closeLegal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!legalModal.hidden)closeLegal()});
