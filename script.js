const C={mocha:0x5b4632,amber:0xc8792c,gold:0xf4d9a0,cream:0xf2ead8,ink:0x1f1510,sage:0x6b7a52,rust:0x9a3f1d,sand:0xd9b77a};
const AM=['#c8792c','#f4d9a0','Amber'],MO=['#5b4632','#c8792c','Mocha'],NI=['#1f1510','#f4d9a0','Night'],CR=['#f2ead8','#5b4632','Cream'],RU=['#9a3f1d','#f4d9a0','Rust'],SA=['#d9b77a','#5b4632','Sand'],SG=['#6b7a52','#d9b77a','Sage'],GO=['#f4d9a0','#1f1510','Champagne'];
const PRODUCTS=[
{n:'Amber Stripe Snapback',t:'Snapback',pat:'stripe',p:1199,m:1499,tag:'Bestseller',v:[AM,MO,NI]},
{n:'Dune Camo Baseball',t:'Baseball',pat:'camo',p:1099,tag:'New',v:[SA,SG,['#5b4632','#c8792c','Bark']]},
{n:'Checker Trucker',t:'Trucker',pat:'check',p:1049,m:1299,tag:'Sale',v:[GO,['#c8792c','#1f1510','Burnt'],['#f2ead8','#9a3f1d','Cream']]},
{n:'Polka Bucket Hat',t:'Bucket',pat:'dots',p:1299,v:[CR,RU,NI]},
{n:'Mocha Plaid 5 Panel',t:'5 Panel',pat:'plaid',p:1149,tag:'New',v:[['#5b4632','#f4d9a0','Mocha'],CR,['#9a3f1d','#d9b77a','Rust']]},
{n:'Two-Tone Dad Cap',t:'Dad Hat',pat:'split',p:899,m:1099,tag:'Sale',v:[['#c8792c','#5b4632','Amber/Mocha'],['#f4d9a0','#9a3f1d','Gold/Rust'],['#1f1510','#d9b77a','Night/Sand']]},
{n:'Solid Gold Snapback',t:'Snapback',pat:'solid',p:950,v:[['#e0a640','#e0a640','Gold'],['#c8792c','#c8792c','Amber'],['#5b4632','#5b4632','Mocha']]},
{n:'Ribbed Stripe Beanie',t:'Beanie',pat:'stripe',p:850,tag:'Bestseller',v:[MO,AM,CR]},
{n:'Woodland Camo Bucket',t:'Bucket',pat:'camo',p:1349,m:1599,tag:'Sale',v:[SG,SA,MO]},
{n:'Racing Stripe Trucker',t:'Trucker',pat:'stripe',p:1099,v:[NI,RU,GO]},
{n:'Picnic Check Dad Cap',t:'Dad Hat',pat:'check',p:999,tag:'New',v:[CR,AM,SG]},
{n:'Polka 5 Panel',t:'5 Panel',pat:'dots',p:1099,v:[RU,NI,SA]},
{n:'Heritage Plaid Baseball',t:'Baseball',pat:'plaid',p:1199,v:[SA,MO,NI]},
{n:'Cuffed Polka Beanie',t:'Beanie',pat:'dots',p:899,v:[NI,AM,CR]}];
let cur='All',uid=0;
function capSVG(a,b,t,pat,id){
 const defs={stripe:`<pattern id="${id}" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="7" height="20" fill="${b}"/></pattern>`,
 check:`<pattern id="${id}" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="${b}"/><rect x="12" y="12" width="12" height="12" fill="${b}"/></pattern>`,
 dots:`<pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="3.2" fill="${b}"/></pattern>`,
 camo:`<pattern id="${id}" width="56" height="56" patternUnits="userSpaceOnUse"><ellipse cx="12" cy="14" rx="14" ry="8" fill="${b}"/><ellipse cx="40" cy="30" rx="12" ry="9" fill="${b}" transform="rotate(30 40 30)"/><ellipse cx="18" cy="46" rx="10" ry="6" fill="${b}"/></pattern>`,
 plaid:`<pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse"><rect y="8" width="40" height="8" fill="${b}" opacity=".55"/><rect x="22" width="8" height="40" fill="${b}" opacity=".55"/></pattern>`,
 split:`<linearGradient id="${id}"><stop offset=".5" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/></linearGradient>`}[pat]||'';
 const f=defs?`url(#${id})`:a,st='stroke="#0003"';
 const body=t==='Beanie'?'M20 90 Q20 20 100 20 Q180 20 180 90 Z':t==='Bucket'?'M50 30 H150 L168 88 H32 Z':'M28 92 Q28 24 100 24 Q172 24 172 92 Z';
 const under=t==='Bucket'?`<ellipse cx="100" cy="92" rx="90" ry="16" fill="${a}" ${st}/>`:t==='Beanie'?'':`<path d="M150 90 Q196 86 200 100 Q160 106 140 98 Z" fill="${a}" stroke="#0004"/>`;
 const over=t==='Beanie'?`<rect x="18" y="80" width="164" height="26" rx="8" fill="${a}" ${st}/><circle cx="100" cy="14" r="9" fill="${a}"/>`:t==='Bucket'?'':`<path d="M100 24 V92 M64 30 Q70 62 66 92 M136 30 Q130 62 134 92" ${st} fill="none"/><circle cx="100" cy="22" r="6" fill="${a}" ${st}/>`;
 return `<svg viewBox="0 0 210 120"><defs>${defs}</defs>${under}<path d="${body}" fill="${a}"/>${defs?`<path d="${body}" fill="${f}"/>`:''}${over}</svg>`}
const grid=document.getElementById('grid'),cart=[];
function render(f){cur=f;grid.innerHTML='';
 let L=PRODUCTS.filter(p=>f==='All'||p.t===f);const s=document.getElementById('sort').value;
 if(s.includes('Low'))L=[...L].sort((a,b)=>a.p-b.p);if(s.includes('High'))L=[...L].sort((a,b)=>b.p-a.p);
 L.forEach((p,i)=>{let vi=0;const d=document.createElement('div');d.className='card';d.style.transitionDelay=i*50+'ms';
 d.innerHTML=`<div class="art"></div>${p.tag?`<i class="badge">${p.tag}</i>`:''}<div class="sw">${p.v.map((v,k)=>`<button style="background:${v[0]}" data-k="${k}" title="${v[2]}"></button>`).join('')}</div><div class="info"><div><small>${p.t} · ${p.pat}</small><b>${p.n}</b><div>₹${p.p.toLocaleString('en-IN')}${p.m?`<s>₹${p.m.toLocaleString('en-IN')}</s>`:''}</div></div><button class="add">Add +</button></div>`;
 const art=d.querySelector('.art'),sw=d.querySelectorAll('.sw button');
 const draw=()=>{const [a,b]=p.v[vi];art.innerHTML=capSVG(a,b,p.t,p.pat,'g'+(uid++));sw.forEach((x,k)=>x.classList.toggle('on',k===vi))};draw();
 sw.forEach(x=>x.onclick=()=>{vi=+x.dataset.k;draw()});
 d.querySelector('.add').onclick=()=>{cart.push({n:p.n+' · '+p.v[vi][2],p:p.p});upd();document.getElementById('drawer').classList.add('open')};
 grid.appendChild(d);io.observe(d)})}
document.getElementById('sort').onchange=()=>render(cur);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in')}}),{threshold:.15});
const fl=document.getElementById('filters');
['All','Snapback','Baseball','Trucker','Bucket','Dad Hat','5 Panel','Beanie'].forEach((f,i)=>{const b=document.createElement('button');b.textContent=f;if(!i)b.className='on';
 b.onclick=()=>{fl.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');render(f)};fl.appendChild(b)});
render('All');
function upd(){document.getElementById('cnt').textContent=cart.length;
 document.getElementById('lines').innerHTML=cart.map((p,i)=>`<div class="line"><span>${p.n}</span><span>₹${p.p.toLocaleString('en-IN')}<b class="rm" data-i="${i}" title="Remove" style="cursor:pointer;margin-left:12px">✕</b></span></div>`).join('')||'<p style="opacity:.7">Your bag is empty.</p>';
 document.getElementById('tot').textContent='₹'+cart.reduce((a,p)=>a+p.p,0).toLocaleString('en-IN')}
upd();
const dr=document.getElementById('drawer');
document.getElementById('cartbtn').onclick=()=>dr.classList.add('open');
document.getElementById('close').onclick=()=>dr.classList.remove('open');
addEventListener('keydown',e=>{if(e.key==='Escape')dr.classList.remove('open')});
document.addEventListener('click',e=>{if(dr.classList.contains('open')&&!dr.contains(e.target)&&!e.target.closest('.add,#cartbtn'))dr.classList.remove('open')});
document.getElementById('lines').onclick=e=>{const r=e.target.closest('.rm');if(r){cart.splice(+r.dataset.i,1);upd()}};
mq.innerHTML=('Stripes ✦ Camo ✦ Checks ✦ Plaid ✦ Polka ✦ Two-Tone ✦ ').repeat(8);

/* ---------- 3D caps ---------- */
const cv=document.getElementById('gl');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.toneMapping=THREE.ACESFilmicToneMapping;R.outputEncoding=THREE.sRGBEncoding;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,100);
S.add(new THREE.AmbientLight(0xfff0dd,.6));
const k=new THREE.DirectionalLight(0xfff3e4,2.2);k.position.set(-4,6,6);S.add(k);
const rim=new THREE.DirectionalLight(0xffc27a,1.2);rim.position.set(6,3,-4);S.add(rim);
const order=[['#c8792c','#f4d9a0','stripe'],['#5b4632','#c8792c','camo'],['#f4d9a0','#c8792c','check'],['#9a3f1d','#f4d9a0','dots'],['#f2ead8','#5b4632','plaid'],['#d9b77a','#5b4632','split'],['#1f1510','#c8792c','stripe'],['#6b7a52','#d9b77a','camo'],['#c8792c','#5b4632','solid'],['#f4d9a0','#1f1510','dots'],['#5b4632','#f4d9a0','check'],['#9a3f1d','#1f1510','split'],['#f2ead8','#c8792c','stripe'],['#d9b77a','#9a3f1d','plaid'],['#c8792c','#1f1510','camo'],['#1f1510','#f4d9a0','solid']];
function tex(p,a,b){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle=a;x.fillRect(0,0,128,128);x.fillStyle=b;
 if(p==='stripe')for(let i=0;i<128;i+=32)x.fillRect(i,0,12,128);
 if(p==='check')for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)x.fillRect(i*32,j*32,32,32);
 if(p==='dots')for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.beginPath();x.arc(16+i*32,16+j*32,7,0,7);x.fill()}
 if(p==='camo')for(let i=0;i<14;i++){x.beginPath();x.ellipse((i*53)%128,(i*37)%128,18,10,i,0,7);x.fill()}
 if(p==='plaid'){x.globalAlpha=.5;x.fillRect(0,40,128,18);x.fillRect(70,0,18,128);x.globalAlpha=1}
 if(p==='split')x.fillRect(64,0,64,128);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(p==='split'?1:3,p==='split'?1:1.5);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
const N=order.length,caps=[];
const domeG=new THREE.SphereGeometry(.5,40,24,0,Math.PI*2,0,Math.PI/2);
const brimG=new THREE.CylinderGeometry(.56,.56,.03,40,1,false,-Math.PI*.42,Math.PI*.84);
const btnG=new THREE.SphereGeometry(.045,16,12);
order.forEach(([col,c2,pat],i)=>{
 const g=new THREE.Group(),m=new THREE.Group();
 const fab=new THREE.MeshPhysicalMaterial({color:0xffffff,map:tex(pat,col,c2),roughness:.7,clearcoat:.15});
 const dome=new THREE.Mesh(domeG,fab);dome.scale.set(1,.85,1.05);
 const brim=new THREE.Mesh(brimG,new THREE.MeshStandardMaterial({color:new THREE.Color(col).multiplyScalar(.85),roughness:.6}));
 brim.position.set(0,.01,.3);brim.scale.set(1.05,1,.9);brim.rotation.x=.12;
 const band=new THREE.Mesh(new THREE.TorusGeometry(.5,.012,8,48),new THREE.MeshStandardMaterial({color:0x1a120b}));band.rotation.x=Math.PI/2;band.position.y=.02;band.scale.set(1,1.05,1);
 const btn=new THREE.Mesh(btnG,fab);btn.position.y=.43;
 m.add(dome,brim,band,btn);m.rotation.set(.35,0,0);m.position.y=.4;
 g.add(m);g.position.set(2.6-i*.78,-1.1+i*.02,-i*.35);g.rotation.y=-.75;
 S.add(g);caps.push({g,m,y:-3,v:0,z:0,vz:0,tp:0});
});
let mx=-1e4,my=-1e4,last=performance.now(),idle=0,t0=performance.now();
function fit(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?42:28;cam.position.set(1.2,2.0,8.5);cam.lookAt(-.3,-.2,-1);cam.updateProjectionMatrix()}
fit();addEventListener('resize',fit);
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;idle=0});
addEventListener('blur',()=>{mx=my=-1e4});
const v3=new THREE.Vector3();
function proj(o){o.getWorldPosition(v3);v3.y+=.4;v3.project(cam);return [(v3.x+1)/2*innerWidth,(1-v3.y)/2*innerHeight]}
let ready=false;
function frame(now){
 const dt=Math.min((now-last)/1000,.05);last=now;idle+=dt;const t=(now-t0)/1000;
 let X=mx,Y=my;
 if(matchMedia('(pointer:coarse)').matches||idle>4){const a=proj(caps[N-2].m),b=proj(caps[1].m),u=(Math.sin(t*.45)+1)/2;X=a[0]+(b[0]-a[0])*u;Y=a[1]+(b[1]-a[1])*u}
 const s=Math.max(innerWidth,innerHeight)*.085;
 caps.forEach((c,i)=>{
  const [sx,sy]=proj(c.m);
  const inf=Math.exp(-(((sx-X)**2)+(((sy-Y)*.55)**2))/(s*s));
  let tgt=.55*inf;if(!ready||t<.3+(N-i)*.05)tgt=-3;
  c.tp=tgt;
  const h=dt/4;
  for(let k=0;k<4;k++){c.v+=((c.tp-c.y)*70-c.v*12.5)*h;c.y+=c.v*h;
   const tz=ready?tgt*.35:0;c.vz+=((tz-c.z)*70-c.vz*12.5)*h;c.z+=c.vz*h}
  c.m.position.y=.4+c.y+(ready?0:0);c.m.position.z=c.z;c.m.rotation.x=.35-c.v*.012;c.m.rotation.y=Math.sin(t*.6+i)*.03+inf*.25;
 });
 R.render(S,cam);requestAnimationFrame(frame)}
requestAnimationFrame(frame);

/* ---------- loader + intro ---------- */
const pct=document.getElementById('pct');let n=0;
const iv=setInterval(()=>{n=Math.min(100,n+Math.ceil(Math.random()*9));pct.textContent=n;
 if(n>=100){clearInterval(iv);setTimeout(()=>{loader.classList.add('out');ready=true;t0=performance.now();
  word.animate([{opacity:0,transform:'translateY(4vh)',filter:'blur(14px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:1400,delay:400,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'});
  tag.animate([{opacity:0,transform:'translateY(12px)'},{opacity:.85,transform:'none'}],{duration:900,delay:1000,fill:'backwards'});
  setTimeout(()=>loader.remove(),1100)},350)}},70);
