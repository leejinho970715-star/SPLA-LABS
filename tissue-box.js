const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const digitalFont=document.createElement('link');digitalFont.rel='stylesheet';digitalFont.href='https://fonts.cdnfonts.com/css/digital-numbers';document.head.appendChild(digitalFont);
const footerBrand=document.querySelector('.tissue-footer .footer-brand');
if(footerBrand){footerBrand.src='./assets/logo-white.png?v=2';footerBrand.width=280;footerBrand.height=45;footerBrand.decoding='async'}
const runtimeStyle=document.createElement('style');runtimeStyle.textContent=`
.sold-display{position:relative;width:min(560px,100%);padding:26px 28px 24px;margin-bottom:34px}.sold-display:before,.sold-display:after{content:"";position:absolute;width:78px;height:58px;pointer-events:none}.sold-display:before{left:0;top:0;border-left:2px solid #fff;border-top:2px solid #fff}.sold-display:after{right:0;bottom:0;border-right:2px solid #fff;border-bottom:2px solid #fff}.sold-label{position:relative;display:block!important;padding:0 0 24px!important;border:0!important}.sold-label:after{content:"";position:absolute;left:0;bottom:0;width:100%;height:1px;background:#777}.counter{margin:34px 0 4px!important;font-family:"Digital Numbers","Share Tech Mono",monospace!important;font-weight:400!important;letter-spacing:.035em!important}.hero-copy .buy{margin-left:28px}
.sold-display{display:flex!important;flex-direction:column!important;gap:30px!important;padding:0!important;margin-bottom:30px!important}.sold-display:before,.sold-display:after,.sold-label:after{display:none!important}.sold-label{padding:0!important}.counter{margin:0!important;line-height:1!important}.hero-copy .buy{width:230px!important;padding:14px 25px!important;margin:0 0 42px 0!important;border-radius:15px 0 15px 0!important;font-size:16px!important;line-height:1.4!important}
.box-stage:before{content:"";position:absolute;inset:7% 0 3%;border-radius:50%;background:radial-gradient(ellipse at center,rgba(214,220,224,.22) 0,rgba(145,154,160,.12) 36%,rgba(70,76,80,.05) 55%,transparent 73%);filter:blur(10px);pointer-events:none}
.box-stage{transform:translateX(55px)}
.box-object{width:min(520px,98%)!important;aspect-ratio:1;animation:none!important;filter:drop-shadow(0 0 18px rgba(170,240,255,.19)) drop-shadow(0 30px 34px #000)!important}
#tissue-box-3d{display:block;width:100%;height:100%;opacity:0;transition:opacity .7s;filter:drop-shadow(0 0 13px rgba(205,248,255,.15))}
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
const nodeIconStyle=document.createElement('style');nodeIconStyle.textContent='.node-icon{display:grid;place-items:center;width:54px;height:54px;font-size:0}.node-icon img{display:block;width:54px;height:54px;object-fit:contain}@media(max-width:760px){.node-icon{width:62px;height:62px}.node-icon img{width:62px;height:62px}}';document.head.appendChild(nodeIconStyle);
const nodeIcons={'.user-node':'assets/node-user.svg','.box-node':'assets/node-tissue-box.svg','.eco-node':'assets/node-ecosystem.svg','.staking-node':'assets/node-staking-pool.svg'};Object.entries(nodeIcons).forEach(([selector,source])=>{const icon=document.querySelector(`${selector} .node-icon`);if(icon){icon.textContent='';const image=document.createElement('img');image.src=source;image.alt='';image.decoding='async';icon.appendChild(image)}});
const mobileHeaderStyle=document.createElement('style');mobileHeaderStyle.textContent='@media(max-width:760px){.header-actions{gap:6px!important}.header-actions .pill,.header-actions .pill:first-child{display:block!important;min-width:0!important;padding:9px 8px!important;font-size:10px!important;white-space:nowrap}}';document.head.appendChild(mobileHeaderStyle);
const mobileDiagramStyle=document.createElement('style');mobileDiagramStyle.textContent='@media(max-width:760px){.diagram-scroll{display:flex!important;justify-content:center!important}.ecosystem-diagram{flex:0 0 1000px!important;transform-origin:top center!important}}';document.head.appendChild(mobileDiagramStyle);
const mobileLayoutStyle=document.createElement('style');mobileLayoutStyle.textContent='@media(max-width:760px){html,body{width:100%;max-width:100%;overflow-x:hidden}.page{width:calc(100% - 36px);max-width:none}.site-header{height:auto;min-height:78px;gap:10px}.site-header img{width:125px;height:auto}.header-actions{flex:1;justify-content:flex-end;gap:5px!important}.header-actions .pill,.header-actions .pill:first-child{padding:8px 7px!important;font-size:10px!important}.hero{grid-template-columns:1fr;min-height:0;padding:48px 0 56px;gap:18px}.hero-copy{display:flex;flex-direction:column;align-items:center}.sold-display{width:100%!important;margin-bottom:70px!important;text-align:center}.sold-label{font-size:clamp(19px,6vw,25px)!important;white-space:nowrap}.counter{font-size:clamp(58px,18vw,78px)!important}.hero-copy .buy{width:min(230px,100%)!important}.box-stage{min-height:360px;transform:none!important}.box-object{width:min(350px,100%)!important}.section{padding:64px 0}.section-heading{font-size:clamp(23px,7vw,32px)!important}.explore-intro{font-size:14px!important;line-height:1.6!important;margin:0 auto 32px!important}.diagram-scroll{width:100%;max-width:100%;margin:0;overflow:visible!important}.price-grid{gap:0}.price-item{padding:22px 18px!important}.tokenomics-ui{width:100%;max-width:100%;overflow:hidden!important}.chart-board{margin:0 auto!important}.faq summary{font-size:17px!important;line-height:1.35}.faq p{font-size:14px!important;padding:18px!important}.tissue-footer{width:calc(100% - 36px)!important}.tissue-footer .footer-brand{max-width:100%;height:auto}.social-row{gap:14px!important;flex-wrap:wrap}.disclaimer p{overflow-wrap:anywhere}.copyright{overflow-wrap:anywhere}}';document.head.appendChild(mobileLayoutStyle);
const mobileTextAlignStyle=document.createElement('style');mobileTextAlignStyle.textContent='@media(max-width:760px){body,.site-header,.header-actions,.hero-copy,.sold-display,.section,.section-heading,.explore-intro,.diagram-node,.flow-label,.price-item,.chart-board,.chart-name,.chart-main,.faq,.faq p,.tissue-footer,.tissue-footer .disclaimer p,.copyright{text-align:center!important}.buy-label{top:199px!important}.spla-label{left:0!important;top:224px!important;width:320px!important;text-align:center!important}.faq summary{position:relative;justify-content:center!important;text-align:center!important;padding-left:30px!important;padding-right:30px!important}.faq summary:after{position:absolute;right:0}.social-row{justify-content:center!important}}';document.head.appendChild(mobileTextAlignStyle);
const mobileVerticalDiagramStyle=document.createElement('style');mobileVerticalDiagramStyle.textContent='@media(max-width:760px){.diagram-scroll{height:1120px!important;overflow:visible!important;padding-bottom:24px!important}.ecosystem-diagram{position:relative!important;flex:0 0 320px!important;width:320px!important;height:1080px!important;transform:none!important;margin:0 auto!important}.ecosystem-diagram .diagram-lines{display:none!important}.ecosystem-diagram:before{content:"";position:absolute;z-index:0;left:159px;top:118px;width:1px;height:780px;background:#777}.diagram-node{z-index:1!important}.user-node{left:101px!important;top:0!important}.box-node,.eco-node,.staking-node{left:70px!important;width:180px!important;height:132px!important}.box-node{top:250px!important}.eco-node{top:500px!important}.staking-node{top:750px!important}.flow-label{z-index:2!important;left:0!important;width:320px;text-align:center;background:#020202;font-size:14px!important}.buy-label{top:219px!important}.spla-label{top:232px!important;left:180px!important;width:120px!important;text-align:left!important}.involve-label{top:469px!important}.stake-label{top:719px!important}.reward-label{top:887px!important}.benefit-label,.revenue-label{display:none!important}}';document.head.appendChild(mobileVerticalDiagramStyle);
const footerIconSizeStyle=document.createElement('style');footerIconSizeStyle.textContent='.social-row a{width:52px!important;height:52px!important;border:0!important;border-radius:0!important;outline:0!important;box-shadow:none!important;background-color:transparent!important;background-image:var(--social-icon)!important}.social-row a:nth-child(1){--social-icon:url("assets/social-instagram.svg")}.social-row a:nth-child(2){--social-icon:url("assets/social-linkedin.svg")}.social-row a:nth-child(3){--social-icon:url("assets/social-discord.svg")}.social-row a:nth-child(4){--social-icon:url("assets/social-github.svg")}.social-row a:nth-child(5){--social-icon:url("assets/social-x.svg")}.social-row a:nth-child(6){--social-icon:url("assets/social-telegram.svg")}.social-row{gap:22px!important}@media(max-width:760px){.social-row{gap:10px!important}.social-row a{width:26px!important;height:26px!important}}';document.head.appendChild(footerIconSizeStyle);
const mobileOverflowStyle=document.createElement('style');mobileOverflowStyle.textContent='@media(max-width:760px){html,body{overflow-x:hidden}.diagram-scroll{height:800px!important;overflow:visible!important;padding:0 0 24px!important}.ecosystem-diagram{transform:none!important;transform-origin:top center!important;margin:0 auto!important}.tokenomics-ui{height:235px!important;overflow:hidden!important}.chart-board{transform:scale(.38)!important;transform-origin:top left!important;margin:0 auto!important}}';document.head.appendChild(mobileOverflowStyle);
const mobileDiagramCenterStyle=document.createElement('style');mobileDiagramCenterStyle.textContent='@media(max-width:760px){.buy-label{left:0!important;top:194px!important;width:320px!important;text-align:center!important}.spla-label{left:0!important;top:219px!important;width:320px!important;text-align:center!important}}';document.head.appendChild(mobileDiagramCenterStyle);
if(tokenChart)tokenChart.style.background='conic-gradient(from 198deg,#fff 0 40%,#bbb 40% 60%,#777 60% 70%,#4a4a4a 70% 87%,#303030 87% 90%,#181818 90% 100%)';
const chartTokenLogo=document.querySelector('.chart img');if(chartTokenLogo){chartTokenLogo.src='assets/token-wordmark.png';chartTokenLogo.alt='SPLA token'}
document.querySelectorAll('.faq details').forEach(item=>{item.open=false});

async function initTissueBox3D(){
  const canvas=document.querySelector('#tissue-box-3d'),fallback=document.querySelector('.box-fallback');
  if(!canvas)return;
  try{
    const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js');
    const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,1,.1,100),renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
    const group = new THREE.Group();
    scene.add(group);
    const graphite = new THREE.MeshStandardMaterial({color:0x192831,metalness:.55,roughness:.38});
    const satin = new THREE.MeshStandardMaterial({color:0x96acb5,metalness:.67,roughness:.32});
    const inset = new THREE.MeshStandardMaterial({color:0x050c13,roughness:.7});
    const aqua = new THREE.MeshBasicMaterial({color:0x68e4ed});
    function shell(w,h,d,r,y,material) {
      const geo = new THREE.BoxGeometry(w,h,d,w<.2?6:32,Math.max(6,Math.ceil(h*10)),d<.2?6:30);
      const p = geo.attributes.position, n = geo.attributes.normal;
      const half = new THREE.Vector3(w/2-r,h/2-r,d/2-r);
      const low = half.clone().negate(), v = new THREE.Vector3(), core = new THREE.Vector3();
      for(let k=0;k<p.count;k++){
        v.fromBufferAttribute(p,k);
        core.copy(v).clamp(low,half);
        v.sub(core).normalize();
        n.setXYZ(k,v.x,v.y,v.z);
        v.multiplyScalar(r).add(core);
        p.setXYZ(k,v.x,v.y,v.z);
      }
      const mesh = new THREE.Mesh(geo,material);
      mesh.position.y=y;
      group.add(mesh);
      return mesh;
    }
    shell(3.68,.23,3.04,.105,-1.38,inset);
    shell(3.92,2.18,3.28,.24,-.25,graphite);
    shell(3.83,.16,3.19,.076,.84,inset);
    shell(3.86,.043,3.22,.02,.85,aqua);
    shell(3.94,.36,3.3,.17,1.08,satin);
    shell(2.62,.09,.69,.044,1.262,graphite);
    shell(2.4,.035,.47,.017,1.3,inset);
    // Raised diagonal marks on both faces and a ribbed grip on each end.
    for(const side of [-1,1]){
      for(let j=-1;j<=1;j++){
        const mark=shell(.135,j===0?.86:.52,.035,.017,-.18, j===0?aqua:satin);
        mark.position.set(.252*j*side,-.18,side*1.64);
        mark.rotation.z=-side*.69;
      }
      for(let j=-8;j<=8;j++){
        const rib=shell(.038,1.43,.052,.018,-.25,graphite);
        rib.position.set(side*1.96,-.25,j*.148);
      }
    }
    // Flared, pleated sheets with separate curved hems.
    const paper = new THREE.MeshStandardMaterial({color:0xfffdfa,roughness:.96,side:THREE.DoubleSide});
    for(const side of [-1,1]){
      const sheet=new THREE.PlaneGeometry(2,1,80,40);
      const p=sheet.attributes.position;
      for(let k=0;k<p.count;k++){
        const u=p.getX(k), t=p.getY(k)+.5;
        const fold=Math.sin(11*u+side*.8+1.3*t);
        const x=u*(.72+.76*t*t)+side*.27*t*t;
        const y=1.29+t*(1.68+side*.14+.18*Math.sin(4*u+side)+.09*fold)+.22*Math.sin(Math.PI*t)-.21*u*u*t;
        const z=side*(.075+.54*t*t)+(.047+.134*t)*fold+.12*t*Math.cos(5*u);
        p.setXYZ(k,x,y,z);
      }
      sheet.computeVertexNormals();
      group.add(new THREE.Mesh(sheet,paper));
    }
    scene.add(new THREE.HemisphereLight(0xffffff,0x617488,1.45));
    function light(color,power,x,y,z){
      const lamp=new THREE.DirectionalLight(color,power);
      lamp.position.set(x,y,z);
      scene.add(lamp);
    }
    light(0xfff7ec,1.8,4,6,3);
    light(0x76e8ff,2.6,-4,2,-3);
    light(0xbcd6ff,.55,-3,1,4);
    renderer.toneMappingExposure=1.05;
    camera.position.set(0,4.35,11.7);
    camera.lookAt(0,.72,0);
    function resize(){
      const w=Math.max(1,canvas.clientWidth), h=Math.max(1,canvas.clientHeight);
      renderer.setSize(w,h,false);
      camera.aspect=w/h;
      camera.zoom=Math.min(1,w/h);
      camera.updateProjectionMatrix();
    }
    resize();
    new ResizeObserver(resize).observe(canvas);
    const clock=new THREE.Clock();
    function render(){
      const t=reducedMotion?0:clock.getElapsedTime();
      group.rotation.y=-.55+t*.22;
      group.position.y=.08*Math.sin(t*.84);
      renderer.render(scene,camera);
      if(!reducedMotion)requestAnimationFrame(render);
    }
    render();
    fallback.hidden=true;
    canvas.classList.add('ready');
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
