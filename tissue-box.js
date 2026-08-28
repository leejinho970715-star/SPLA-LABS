const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const digitalFont=document.createElement('link');digitalFont.rel='stylesheet';digitalFont.href='https://fonts.cdnfonts.com/css/digital-numbers';document.head.appendChild(digitalFont);
const footerBrand=document.querySelector('.tissue-footer .footer-brand');
if(footerBrand){footerBrand.src='./assets/logo-white.png?v=2';footerBrand.width=280;footerBrand.height=45;footerBrand.decoding='async'}
const runtimeStyle=document.createElement('style');runtimeStyle.textContent=`
.sold-display{position:relative;width:min(560px,100%);padding:26px 28px 24px;margin-bottom:34px}.sold-display:before,.sold-display:after{content:"";position:absolute;width:78px;height:58px;pointer-events:none}.sold-display:before{left:0;top:0;border-left:2px solid #fff;border-top:2px solid #fff}.sold-display:after{right:0;bottom:0;border-right:2px solid #fff;border-bottom:2px solid #fff}.sold-label{position:relative;display:block!important;padding:0 0 24px!important;border:0!important}.sold-label:after{content:"";position:absolute;left:0;bottom:0;width:100%;height:1px;background:#777}.counter{margin:34px 0 4px!important;font-family:"Digital Numbers","Share Tech Mono",monospace!important;font-weight:400!important;letter-spacing:.035em!important}.hero-copy .buy{margin-left:28px}
.sold-display{display:flex!important;flex-direction:column!important;gap:30px!important;padding:0!important;margin-bottom:30px!important}.sold-display:before,.sold-display:after,.sold-label:after{display:none!important}.sold-label{padding:0!important}.counter{margin:0!important;line-height:1!important}.hero-copy .buy{width:230px!important;padding:14px 25px!important;margin:0 0 42px 0!important;border-radius:15px 0 15px 0!important;font-size:16px!important;line-height:1.4!important}
.box-stage:before{content:"";position:absolute;inset:7% 0 3%;border-radius:50%;background:radial-gradient(ellipse at center,rgba(214,220,224,.22) 0,rgba(145,154,160,.12) 36%,rgba(70,76,80,.05) 55%,transparent 73%);filter:blur(10px);pointer-events:none}
.box-stage{transform:translateX(55px)}
.box-object{width:min(520px,98%)!important;aspect-ratio:1;animation:none!important;filter:drop-shadow(0 0 18px rgba(170,240,255,.42)) drop-shadow(0 30px 34px #000)!important}
#tissue-box-3d{display:block;width:100%;height:100%;opacity:0;transition:opacity .7s;filter:drop-shadow(0 0 13px rgba(205,248,255,.38))}
#tissue-box-3d.ready{opacity:1}.box-fallback[hidden]{display:none}
.tokenomics-ui{display:block!important}.chart-board{width:min(820px,100%)!important;height:560px!important}.chart-board .chart{left:195px!important;top:40px!important;width:420px!important}
.tissue-name{left:0!important;top:239px!important}.team-name{right:60px!important;top:55px!important}.sale-name{right:-49px!important;top:179px!important}.treasury-name{right:-11px!important;bottom:144px!important}.private-name{left:505px!important;bottom:29px!important}.community-name{left:55px!important;bottom:49px!important}
.tissue-name:before{left:82px!important;width:90px!important}.team-name:before{right:48px!important;width:64px!important}.sale-name:before{right:94px!important;width:72px!important}.treasury-name:before{right:67px!important;width:75px!important}.private-name:before{right:78px!important;width:72px!important}.community-name:before{left:83px!important;width:80px!important}
.chart-main{left:62px!important;top:182px!important}.team-percent{right:82px!important;top:75px!important}.sale-percent{right:35px!important;top:182px!important}.treasury-percent{right:58px!important;bottom:102px!important}.private-percent{left:226px!important;bottom:28px!important}.community-percent{left:110px!important;bottom:48px!important}
.chart-percent{font-size:18px!important;font-weight:500!important}.chart-name,.chart-main{font-size:18px!important}.chart-main b{font-size:26px!important}
.chart-name:before{display:none!important}.chart-leaders{position:absolute;z-index:0;inset:0;width:820px;height:560px;overflow:visible;pointer-events:none}.chart-leaders path{fill:none;stroke:#777;stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.chart-board .chart,.chart-name{z-index:1}
.chart-board .chart:after{border:1.5px solid #fff!important;box-shadow:0 0 14px rgba(255,255,255,.55),inset 0 0 10px rgba(255,255,255,.08)!important}.chart-board .chart img{z-index:4!important;width:62px!important;height:46px!important;object-fit:contain!important}
.faq details{padding:0!important;border-bottom:1px solid #777!important}.faq summary{padding:28px 0!important;font-size:19px!important;font-weight:600!important;border:0!important;text-transform:none}.faq summary:after{content:"+"!important}.faq details[open] summary:after{content:"−"!important}.faq p{max-width:none!important;margin:0 0 18px!important;padding:22px 26px!important;border-radius:16px!important;background:#171717!important;color:#c7c7c7!important;font-size:14px!important;line-height:1.55!important}
.explore-intro,.disclaimer p,.copyright{font-size:18px!important;line-height:1.6!important}
.flow-label{font-size:18px!important;line-height:1.2!important;padding:1px 9px!important}
@media(max-width:760px){.sold-display{gap:30px!important;padding:0!important;margin-bottom:30px!important}.sold-label{font-size:22px!important}.counter{font-size:70px!important}.hero-copy .buy{margin:0 0 32px!important}.box-stage{transform:none}.box-object{width:min(390px,100%)!important}.chart-board{transform:scale(.72)!important;transform-origin:top left!important;width:820px!important;margin-left:0!important;margin-bottom:-120px!important}.tokenomics-ui{overflow-x:auto!important}}
`;document.head.appendChild(runtimeStyle);
const footerIconStyle=document.createElement('style');footerIconStyle.textContent='.social-row a{display:block;width:36px;height:36px;background:center/contain no-repeat;border:0;border-radius:0;font-size:0}.social-row a:nth-child(1){background-image:url("assets/social-instagram.svg")}.social-row a:nth-child(2){background-image:url("assets/social-linkedin.svg")}.social-row a:nth-child(3){background-image:url("assets/social-discord.svg")}.social-row a:nth-child(4){background-image:url("assets/social-github.svg")}.social-row a:nth-child(5){background-image:url("assets/social-x.svg")}.social-row a:nth-child(6){background-image:url("assets/social-telegram.svg")}.social-row a:hover{background-color:transparent;transform:translateY(-3px)}.tissue-footer,.tissue-footer .disclaimer p,.tissue-footer .copyright{font-size:16px!important;line-height:1.6}.tissue-footer .social-row{max-width:100%;flex-wrap:wrap}@media(max-width:760px){.tissue-footer{width:calc(100% - 36px);padding:44px 0 30px}.tissue-footer .footer-brand{width:min(280px,100%);height:auto}.tissue-footer .disclaimer p{font-size:16px!important}.diagram-scroll,.tokenomics-ui{width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden}.diagram-scroll{scrollbar-width:thin}.chart-board{margin-left:0!important}.section-heading{font-size:clamp(24px,8vw,34px);line-height:1.15}.explore-intro{margin:0 auto 36px}.price-item{padding:22px 20px}}';document.head.appendChild(footerIconStyle);
const footerTextStyle=document.createElement('style');footerTextStyle.textContent='.tissue-footer .disclaimer h2{font-size:16px!important}.sold-display{margin-bottom:70px!important}@media(max-width:760px){.sold-display{margin-bottom:70px!important}}';document.head.appendChild(footerTextStyle);
const tokenChart=document.querySelector('.chart');
const mobileHeaderStyle=document.createElement('style');mobileHeaderStyle.textContent='@media(max-width:760px){.header-actions{gap:6px!important}.header-actions .pill,.header-actions .pill:first-child{display:block!important;min-width:0!important;padding:9px 8px!important;font-size:10px!important;white-space:nowrap}}';document.head.appendChild(mobileHeaderStyle);
const mobileDiagramStyle=document.createElement('style');mobileDiagramStyle.textContent='@media(max-width:760px){.diagram-scroll{display:flex!important;justify-content:center!important}.ecosystem-diagram{flex:0 0 1000px!important;transform-origin:top center!important}}';document.head.appendChild(mobileDiagramStyle);
const footerIconSizeStyle=document.createElement('style');footerIconSizeStyle.textContent='.social-row a{width:52px!important;height:52px!important;border:0!important;border-radius:0!important;outline:0!important;box-shadow:none!important;background-color:transparent!important;background-image:var(--social-icon)!important}.social-row a:nth-child(1){--social-icon:url("assets/social-instagram.svg")}.social-row a:nth-child(2){--social-icon:url("assets/social-linkedin.svg")}.social-row a:nth-child(3){--social-icon:url("assets/social-discord.svg")}.social-row a:nth-child(4){--social-icon:url("assets/social-github.svg")}.social-row a:nth-child(5){--social-icon:url("assets/social-x.svg")}.social-row a:nth-child(6){--social-icon:url("assets/social-telegram.svg")}.social-row{gap:22px!important}';document.head.appendChild(footerIconSizeStyle);
const mobileOverflowStyle=document.createElement('style');mobileOverflowStyle.textContent='@media(max-width:760px){html,body{overflow-x:hidden}.diagram-scroll{height:190px!important;overflow:hidden!important;padding:0!important}.ecosystem-diagram{transform:scale(.3);transform-origin:top left;margin:0!important}.tokenomics-ui{height:235px!important;overflow:hidden!important}.chart-board{transform:scale(.38)!important;transform-origin:top left!important;margin:0!important}}';document.head.appendChild(mobileOverflowStyle);
if(tokenChart)tokenChart.style.background='conic-gradient(from 198deg,#fff 0 40%,#bbb 40% 60%,#777 60% 70%,#4a4a4a 70% 87%,#303030 87% 90%,#181818 90% 100%)';
const chartTokenLogo=document.querySelector('.chart img');if(chartTokenLogo){chartTokenLogo.src='assets/token-wordmark.png';chartTokenLogo.alt='SPLA token'}
document.querySelectorAll('.faq details').forEach(item=>{item.open=false});

async function initTissueBox3D(){
  const canvas=document.querySelector('#tissue-box-3d'),fallback=document.querySelector('.box-fallback');
  if(!canvas)return;
  try{
    const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js');
    const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,1,.1,100),renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.45;camera.position.set(6.2,4.6,8.7);camera.lookAt(0,.25,0);
    const group=new THREE.Group();group.scale.setScalar(.9);scene.add(group);
    const bodyMat=new THREE.MeshPhysicalMaterial({color:0xc7cdd1,metalness:1,roughness:.22,clearcoat:1,clearcoatRoughness:.12,emissive:0x323b40,emissiveIntensity:.18});
    const body=new THREE.Mesh(new THREE.BoxGeometry(3.6,3.15,3.6,5,5,5),bodyMat);body.position.y=-.2;group.add(body);
    const edgeGeo=new THREE.EdgesGeometry(body.geometry,18),edgeMat=new THREE.LineBasicMaterial({color:0xeafcff,transparent:true,opacity:.95});const edges=new THREE.LineSegments(edgeGeo,edgeMat);edges.position.copy(body.position);group.add(edges);
    const panelMat=new THREE.MeshPhysicalMaterial({color:0xa4aaae,metalness:1,roughness:.2,clearcoat:1,clearcoatRoughness:.12,emissive:0x354147,emissiveIntensity:.2});
    [[0,-.18,1.825,2.55,2.15,.07],[0,-.18,-1.825,2.55,2.15,.07],[1.825,-.18,0,.07,2.15,2.55],[-1.825,-.18,0,.07,2.15,2.55]].forEach(([x,y,z,w,h,d])=>{const panel=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),panelMat);panel.position.set(x,y,z);group.add(panel);const outline=new THREE.LineSegments(new THREE.EdgesGeometry(panel.geometry),new THREE.LineBasicMaterial({color:0x8fe9f5,transparent:true,opacity:.42}));outline.position.copy(panel.position);group.add(outline)});
    const railMat=new THREE.MeshPhysicalMaterial({color:0xf4f7f8,metalness:1,roughness:.08,clearcoat:1,emissive:0xa5ecf5,emissiveIntensity:.48});
    [-1,1].forEach(x=>[-1,1].forEach(z=>{const rail=new THREE.Mesh(new THREE.BoxGeometry(.16,3.2,.16),railMat);rail.position.set(x*1.69,-.2,z*1.69);group.add(rail)}));
    [-1.65,1.25].forEach(y=>{[-1,1].forEach(z=>{const bar=new THREE.Mesh(new THREE.BoxGeometry(3.42,.14,.14),railMat);bar.position.set(0,y,z*1.69);group.add(bar)});[-1,1].forEach(x=>{const bar=new THREE.Mesh(new THREE.BoxGeometry(.14,.14,3.42),railMat);bar.position.set(x*1.69,y,0);group.add(bar)})});
    const top=new THREE.Mesh(new THREE.BoxGeometry(2.2,.18,1.1),new THREE.MeshPhysicalMaterial({color:0xe0e4e6,metalness:1,roughness:.12,clearcoat:1,emissive:0x4d6068,emissiveIntensity:.28}));top.position.y=1.47;group.add(top);group.add(new THREE.LineSegments(new THREE.EdgesGeometry(top.geometry),edgeMat).translateY(1.47));
    const tissueMat=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.32,side:THREE.DoubleSide,emissive:0xffffff,emissiveIntensity:.06});
    for(let i=0;i<7;i++){const shape=new THREE.Shape();shape.moveTo(-.18,0);shape.bezierCurveTo(-.55,.75,-.7,1.35,-.34,2.2);shape.bezierCurveTo(-.08,2.55,.16,2.46,.28,2.12);shape.bezierCurveTo(.5,1.28,.42,.62,.18,0);const tissue=new THREE.Mesh(new THREE.ShapeGeometry(shape,10),tissueMat);tissue.position.set(0,1.48,0);tissue.rotation.y=i*Math.PI/7;tissue.rotation.z=(i-3)*.035;group.add(tissue)}
    const floorGlow=new THREE.PointLight(0xc8f7ff,28,11,2);floorGlow.position.set(0,-2.2,1);scene.add(floorGlow);const key=new THREE.PointLight(0xffffff,58,16,2);key.position.set(4,5,5);scene.add(key);const fill=new THREE.PointLight(0xdde9ee,34,14,2);fill.position.set(-4,3,4);scene.add(fill);const rim=new THREE.PointLight(0x77d9ee,34,14,2);rim.position.set(-5,1,-4);scene.add(rim);scene.add(new THREE.AmbientLight(0xaab5bd,2.4));
    function resize(){const rect=canvas.getBoundingClientRect(),w=Math.max(1,Math.round(rect.width)),h=Math.max(1,Math.round(rect.height));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}resize();addEventListener('resize',resize,{passive:true});
    fallback.hidden=true;canvas.classList.add('ready');const clock=new THREE.Clock();
    function render(){const t=clock.getElapsedTime();group.rotation.y=reducedMotion?.55:t*.28;group.rotation.x=Math.sin(t*.7)*.045;group.position.y=Math.sin(t*.82)*.24;edgeMat.opacity=.68+Math.sin(t*1.45)*.26;floorGlow.intensity=25+Math.sin(t*1.25)*9;rim.intensity=31+Math.sin(t*1.05)*8;renderer.render(scene,camera);requestAnimationFrame(render)}render();
  }catch(error){canvas.hidden=true;fallback.hidden=false}
}
initTissueBox3D();

const heroCounter=document.querySelector('.counter');
if(heroCounter&&!reducedMotion&&typeof gsap!=='undefined'){const sold={value:0};gsap.to(sold,{value:3007,duration:2.4,ease:'power3.out',delay:.25,onUpdate:()=>{heroCounter.textContent=String(Math.round(sold.value)).padStart(5,'0')}})}

function countTo(element,duration=1.8){
  const source=element.dataset.value||element.textContent;
  const value=Number(source.replace(/[^0-9.]/g,''));
  const prefix=source.trim().startsWith('+')?'+':'';
  const suffix=source.includes('%')?'%':source.includes('USDT')?' USDT':'';
  const comma=source.includes(',');
  const state={value:0};
  gsap.to(state,{value,duration,ease:'power2.out',onUpdate:()=>{const rounded=Math.round(state.value);element.textContent=prefix+(comma?rounded.toLocaleString('en-US'):rounded)+suffix}});
}

if(!reducedMotion&&typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined'){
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
  gsap.utils.toArray('.chart-leaders path').forEach((path,index)=>{const length=path.getTotalLength();gsap.set(path,{strokeDasharray:length,strokeDashoffset:length});gsap.to(path,{strokeDashoffset:0,duration:.75,delay:index*.1,ease:'power2.out',scrollTrigger:{trigger:'.tokenomics-ui',start:'top 76%',once:true}})});
}else{
  document.querySelectorAll('.reveal').forEach(el=>{el.style.opacity=1;el.style.transform='none'});
  document.querySelector('.chart').style.transform='scale(1)';
}
