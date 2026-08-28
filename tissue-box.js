const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const runtimeStyle=document.createElement('style');runtimeStyle.textContent=`
.box-object{width:min(520px,98%)!important;aspect-ratio:1;animation:none!important;filter:drop-shadow(0 0 18px rgba(170,240,255,.42)) drop-shadow(0 30px 34px #000)!important}
#tissue-box-3d{display:block;width:100%;height:100%;opacity:0;transition:opacity .7s;filter:drop-shadow(0 0 13px rgba(205,248,255,.38))}
#tissue-box-3d.ready{opacity:1}.box-fallback[hidden]{display:none}
.tokenomics-ui{display:block!important}.chart-board{width:min(820px,100%)!important;height:560px!important}.chart-board .chart{left:195px!important;top:40px!important;width:420px!important}
.tissue-name{left:20px!important;top:205px!important}.team-name{right:75px!important;top:78px!important}.sale-name{right:2px!important;top:190px!important}.treasury-name{right:10px!important;bottom:126px!important}.private-name{left:485px!important;bottom:18px!important}.community-name{left:78px!important;bottom:34px!important}
.tissue-name:before{left:82px!important;width:90px!important}.team-name:before{right:48px!important;width:64px!important}.sale-name:before{right:94px!important;width:72px!important}.treasury-name:before{right:67px!important;width:75px!important}.private-name:before{right:78px!important;width:72px!important}.community-name:before{left:83px!important;width:80px!important}
.chart-main{left:62px!important;top:182px!important}.team-percent{right:82px!important;top:75px!important}.sale-percent{right:35px!important;top:182px!important}.treasury-percent{right:58px!important;bottom:102px!important}.private-percent{left:226px!important;bottom:28px!important}.community-percent{left:110px!important;bottom:48px!important}
@media(max-width:760px){.box-object{width:min(390px,100%)!important}.chart-board{transform:scale(.72)!important;transform-origin:top left!important;width:820px!important;margin-left:0!important;margin-bottom:-120px!important}.tokenomics-ui{overflow-x:auto!important}}
`;document.head.appendChild(runtimeStyle);
const tokenChart=document.querySelector('.chart');
if(tokenChart)tokenChart.style.background='conic-gradient(from 198deg,#fff 0 40%,#bbb 40% 60%,#777 60% 70%,#4a4a4a 70% 87%,#303030 87% 90%,#181818 90% 100%)';

async function initTissueBox3D(){
  const canvas=document.querySelector('#tissue-box-3d'),fallback=document.querySelector('.box-fallback');
  if(!canvas)return;
  try{
    const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js');
    const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,1,.1,100),renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;camera.position.set(5.6,4.1,7.2);camera.lookAt(0,.35,0);
    const group=new THREE.Group();scene.add(group);
    const bodyMat=new THREE.MeshPhysicalMaterial({color:0x080a0d,metalness:.92,roughness:.2,clearcoat:1,clearcoatRoughness:.12});
    const body=new THREE.Mesh(new THREE.BoxGeometry(3.6,3.15,3.6,5,5,5),bodyMat);body.position.y=-.2;group.add(body);
    const edgeGeo=new THREE.EdgesGeometry(body.geometry,18),edgeMat=new THREE.LineBasicMaterial({color:0xeafcff,transparent:true,opacity:.95});const edges=new THREE.LineSegments(edgeGeo,edgeMat);edges.position.copy(body.position);group.add(edges);
    const panelMat=new THREE.MeshPhysicalMaterial({color:0x11161b,metalness:.96,roughness:.16,clearcoat:1,emissive:0x101b20,emissiveIntensity:.32});
    [[0,-.18,1.825,2.55,2.15,.07],[0,-.18,-1.825,2.55,2.15,.07],[1.825,-.18,0,.07,2.15,2.55],[-1.825,-.18,0,.07,2.15,2.55]].forEach(([x,y,z,w,h,d])=>{const panel=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),panelMat);panel.position.set(x,y,z);group.add(panel);const outline=new THREE.LineSegments(new THREE.EdgesGeometry(panel.geometry),new THREE.LineBasicMaterial({color:0x8fe9f5,transparent:true,opacity:.42}));outline.position.copy(panel.position);group.add(outline)});
    const railMat=new THREE.MeshPhysicalMaterial({color:0xbdd5d9,metalness:1,roughness:.12,emissive:0x65cde0,emissiveIntensity:.85});
    [-1,1].forEach(x=>[-1,1].forEach(z=>{const rail=new THREE.Mesh(new THREE.BoxGeometry(.16,3.2,.16),railMat);rail.position.set(x*1.69,-.2,z*1.69);group.add(rail)}));
    const top=new THREE.Mesh(new THREE.BoxGeometry(2.2,.18,1.1),new THREE.MeshPhysicalMaterial({color:0x161b20,metalness:1,roughness:.15,emissive:0x29343a,emissiveIntensity:.7}));top.position.y=1.47;group.add(top);group.add(new THREE.LineSegments(new THREE.EdgesGeometry(top.geometry),edgeMat).translateY(1.47));
    const tissueMat=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.32,side:THREE.DoubleSide,emissive:0xffffff,emissiveIntensity:.06});
    for(let i=0;i<7;i++){const shape=new THREE.Shape();shape.moveTo(-.18,0);shape.bezierCurveTo(-.55,.75,-.7,1.35,-.34,2.2);shape.bezierCurveTo(-.08,2.55,.16,2.46,.28,2.12);shape.bezierCurveTo(.5,1.28,.42,.62,.18,0);const tissue=new THREE.Mesh(new THREE.ShapeGeometry(shape,10),tissueMat);tissue.position.set(0,1.48,0);tissue.rotation.y=i*Math.PI/7;tissue.rotation.z=(i-3)*.035;group.add(tissue)}
    const floorGlow=new THREE.PointLight(0xc8f7ff,28,11,2);floorGlow.position.set(0,-2.2,1);scene.add(floorGlow);const key=new THREE.PointLight(0xffffff,48,16,2);key.position.set(4,5,5);scene.add(key);const rim=new THREE.PointLight(0x77d9ee,34,14,2);rim.position.set(-5,1,-4);scene.add(rim);scene.add(new THREE.AmbientLight(0x7b8790,1.7));
    function resize(){const rect=canvas.getBoundingClientRect(),w=Math.max(1,Math.round(rect.width)),h=Math.max(1,Math.round(rect.height));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}resize();addEventListener('resize',resize,{passive:true});
    fallback.hidden=true;canvas.classList.add('ready');const clock=new THREE.Clock();
    function render(){const t=clock.getElapsedTime();group.rotation.y=reducedMotion?.55:t*.28;group.rotation.x=Math.sin(t*.7)*.045;group.position.y=Math.sin(t*.9)*.12;edgeMat.opacity=.72+Math.sin(t*1.7)*.22;renderer.render(scene,camera);requestAnimationFrame(render)}render();
  }catch(error){canvas.hidden=true;fallback.hidden=false}
}
initTissueBox3D();

const heroCounter=document.querySelector('.counter');
if(heroCounter&&!reducedMotion){const sold={value:0};gsap.to(sold,{value:3001,duration:2.4,ease:'power3.out',delay:.25,onUpdate:()=>{heroCounter.textContent=String(Math.round(sold.value)).padStart(5,'0')}})}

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
