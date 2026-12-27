// Data: pen paths are pixel coordinates on the 1024 x 1010 hero image.
const PATHS={"body":[[[478,32],[446,49],[437,46],[434,59],[431,49],[420,78],[435,106],[442,144],[435,146],[433,157],[442,194],[454,201],[463,229],[464,258],[401,296],[346,321],[315,362],[301,404],[299,434],[282,472],[284,487],[256,587],[252,621],[256,661],[290,772],[318,825],[326,831],[344,832],[348,861],[347,942],[354,1009],[482,1009],[508,889],[528,1009],[658,1009],[673,843],[671,791],[677,783],[666,725],[665,684],[653,634],[656,558],[670,562],[672,592],[690,610],[720,618],[740,602],[753,550],[738,508],[734,483],[738,467],[812,392],[831,379],[833,367],[876,337],[898,289],[847,308],[814,348],[821,362],[809,347],[803,346],[778,371],[729,406],[714,353],[694,318],[583,267],[565,252],[564,224],[571,197],[583,191],[590,157],[589,143],[581,141],[588,117],[585,99],[591,98],[585,95],[590,79],[586,62],[524,34],[508,37]],[[371,490],[376,601],[363,662],[359,724],[350,752],[325,745],[321,737],[321,687],[327,651],[323,585],[356,506]]],"skin":[[[284,486],[255,593],[252,631],[256,661],[287,766],[317,824],[326,831],[348,829],[368,823],[394,798],[394,788],[380,787],[374,773],[349,751],[324,745],[321,737],[321,687],[327,625],[323,607],[324,579],[318,571],[318,562],[326,559],[334,548],[343,509],[314,501]],[[664,455],[661,460],[655,460],[654,467],[642,472],[642,479],[632,485],[626,502],[652,534],[658,555],[678,565],[688,590],[685,607],[710,618],[720,618],[742,599],[753,562],[753,550],[740,516],[735,484],[714,490],[693,464]]],"face":[[[440,197],[458,220],[480,247],[500,260],[520,263],[540,257],[560,233],[572,203]],[[445,120],[453,108],[487,102],[520,103],[543,107],[563,117],[580,133]],[[458,151],[475,153],[495,156]],[[522,152],[537,147],[557,143]],[[467,166],[478,160],[493,163],[480,168],[467,166]],[[527,163],[538,158],[553,162],[540,167],[527,163]],[[503,177],[493,200],[502,208],[510,206],[517,208],[525,202]],[[492,227],[510,224],[532,223]],[[495,230],[510,237],[528,230]],[[460,260],[480,288],[517,307],[557,293],[580,260]],[[400,800],[520,803],[676,790]]],"pen":[[[342,780],[395,724],[560,560],[720,418],[765,370],[808,349],[847,308],[873,299],[899,287],[888,310],[877,337],[832,372],[790,410],[752,455],[600,600],[410,755],[365,800],[342,780]]]};
const DIM={"nit-d":[1100,5910],"nit-t":[760,4596],"nit-m":[390,5505],"nit-calculator":[900,1399],"nit-design":[900,1655],"nit-case":[900,2508],"nit-solutions":[900,2309],"tt-home":[900,4199],"tt-prod":[900,2922],"tt-list":[900,2382],"tt-cup1":[640,1135],"tt-cup2":[640,1135],"tt-cup3":[640,1135],"tt-pink":[289,512],"tt-brownie":[289,512],"tt-tins":[1100,600],"dgp-home":[900,3631],"dgp-prod":[900,1475],"dgp-gal":[900,1538],"dgp-check":[900,1276],"ship-mock":[1000,750],"ship-card":[900,526],"cr-menu":[900,636],"cake-site":[800,2400],"cake-box":[1000,563],"rishi":[800,2400],"cis":[800,2400],"golux":[432,180],"nirvana":[500,657],"raas":[760,862],"navr":[640,960],"madweb":[800,2400],"mad-p0":[640,800],"mad-p1":[640,800],"mad-p3":[640,800],"fer-raksha":[520,924],"fer-world-food":[520,924],"fer-soil":[520,924],"fer-holi":[520,932],"fer-navy":[520,924],"fer-makar":[520,932],"evo1":[760,950],"evo2":[760,950],"push":[550,509],"dgp-b1":[1000,563],"dgp-b2":[1000,563],"dgp-b5":[1000,563],"dgp-b7":[1000,563],"dgp-b11":[1000,563],"dgp-b12":[1000,563],"tgs-b1":[1000,563],"tgs-b2":[1000,563],"tgs-b5":[1000,563],"tgs-b7":[1000,563],"tgs-b11":[1000,563],"tgs-b12":[1000,563],"bou-b1":[1000,563],"bou-b2":[1000,563],"bou-b5":[1000,563],"bou-b7":[1000,563],"bou-b11":[1000,563],"bou-b12":[1000,563]};
const TINT={"g01":"#fad1a8","g02":"#a6cfcf","g03":"#e5a894","g04":"#c8bde2","g05":"#cd94a0","g06":"#a7baf8","g07":"#b38972","g08":"#aac0a7","g09":"#d0cc9e","g10":"#cdbdb0","r01":"#dca87d","r02":"#dc957d","r03":"#ac8778","r04":"#cdd69d","r05":"#b7a9d6","r06":"#e5a1af","r07":"#ca8165","r08":"#ca9bb6","r09":"#a0bfa7","r10":"#a6b0bd"};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?2*t*t:1-((-2*t+2)**2)/2;
const guard=(n,f)=>{try{f()}catch(e){console.error(n,e)}};
const seen=(el,cb,m='0px')=>new IntersectionObserver(e=>cb(e[e.length-1].isIntersecting),{rootMargin:m}).observe(el);

/* ---------- hero: pen path, then mesh, then portrait ---------- */
guard('hero',()=>{
 const fig=$('#fig'),ink=$('#ink'),c=ink.getContext('2d'),hero=$('.hero'),scrub=$('#scrub'),img=$('#heroimg'),W=1024,H=1010;
 // Catmull-Rom through the anchors, sampled to a dense polyline
 const smooth=(p,closed)=>{const n=p.length,o=[],g=i=>closed?p[(i+n)%n]:p[clamp(i,0,n-1)];
  for(let i=0;i<(closed?n:n-1);i++){const[a,b,d,e]=[g(i-1),g(i),g(i+1),g(i+2)],k=.62;
   for(let s=0;s<8;s++){const t=s/8,t2=t*t,t3=t2*t,q=j=>{const m1=(d[j]-a[j])*.5*k,m2=(e[j]-b[j])*.5*k;return(2*t3-3*t2+1)*b[j]+(t3-2*t2+t)*m1+(-2*t3+3*t2)*d[j]+(t3-t2)*m2};o.push([q(0),q(1),s?0:1])}}
  const l=g(closed?0:n-1);o.push([l[0],l[1],1]);return o};
 const list=[];for(const[k,cl]of[['pen',0],['body',1],['skin',1],['face',0]])for(const p of PATHS[k])list.push(smooth(p,cl));
 let tot=0;const seg=list.map(p=>{let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);const s=tot;tot+=L**.8;return[s,tot]});
 let dpr=1,S=1;const size=()=>{const r=fig.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);ink.width=r.width*dpr;ink.height=r.height*dpr;S=ink.width/W};
 const sq=(x,y,r,f)=>{c.fillStyle=f;c.strokeStyle='#ff3b14';c.lineWidth=1.500*dpr;c.beginPath();c.rect(x*S-r*dpr,y*S-r*dpr,2*r*dpr,2*r*dpr);c.fill();c.stroke()};
 const line=(d,a)=>{ // d: 0..1 drawn, a: alpha
  c.clearRect(0,0,ink.width,ink.height);if(a<=0)return;c.globalAlpha=a;const at=d*tot;let tip=null;
  list.forEach((p,i)=>{const[s,e]=seg[i],f=clamp((at-s)/(e-s));if(!f)return;const n=Math.max(1,Math.floor(f*(p.length-1)));
   c.beginPath();c.moveTo(p[0][0]*S,p[0][1]*S);for(let j=1;j<=n;j++)c.lineTo(p[j][0]*S,p[j][1]*S);c.strokeStyle='#ff3b14';c.lineWidth=2.200*dpr;c.lineJoin='round';c.stroke();
   for(let j=0;j<=n;j++)if(p[j][2])sq(p[j][0],p[j][1],i<2?2.700:2,'#fff');
   if(f<1)tip=[p,n]});
  if(tip){const[p,n]=tip,a=p[Math.max(0,n-5)],b=p[n],dx=(b[0]-a[0]),dy=(b[1]-a[1]),l=Math.hypot(dx,dy)||1,h=58,ux=dx/l*h,uy=dy/l*h;
   c.strokeStyle='#141414';c.lineWidth=1.200*dpr;c.beginPath();c.moveTo((b[0]-ux)*S,(b[1]-uy)*S);c.lineTo((b[0]+ux)*S,(b[1]+uy)*S);c.stroke();
   for(const s of[-1,1]){c.fillStyle='#141414';c.beginPath();c.arc((b[0]+s*ux)*S,(b[1]+s*uy)*S,3.500*dpr,0,7);c.fill()}
   sq(b[0],b[1],4,'#ff3b14');
   c.save();c.translate(b[0]*S,b[1]*S);c.scale(dpr,dpr);c.rotate(-.6);c.fillStyle='#141414';c.strokeStyle='#fff';c.lineWidth=1.500;c.beginPath();c.moveTo(0,3);c.lineTo(9,24);c.lineTo(5,34);c.lineTo(-5,34);c.lineTo(-9,24);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(0,6);c.lineTo(0,20);c.stroke();c.restore()}
  c.globalAlpha=1};
 let gl=null,px=0,py=0,rx=0,ry=0,on=true;
 const setup=()=>{ if(!window.THREE)return;
  const cv=$('#gl'),r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,premultipliedAlpha:false}),sc=new THREE.Scene(),D=3.200,cam=new THREE.PerspectiveCamera(2*Math.atan(.5/D)*180/Math.PI,W/H,.1,10);cam.position.z=D;
  const ld=new THREE.TextureLoader(),fail=()=>{gl=null;cv.style.display='none';draw()};let left=2;const ok=()=>{if(--left===0){gl={r,sc,cam,m,sz};sz();draw();loop()}};
  const tx=ld.load('a/hero.webp',ok,undefined,fail),dp=ld.load('a/hero-depth.png',ok,undefined,fail);tx.minFilter=THREE.LinearFilter;tx.generateMipmaps=false;tx.anisotropy=8;dp.minFilter=THREE.LinearFilter;dp.generateMipmaps=false;
  tx.premultiplyAlpha=false;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(W/H,1,190,188),new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,uniforms:{t:{value:tx},d:{value:dp},w:{value:0},p:{value:0},z:{value:0}},
   vertexShader:'uniform sampler2D d;uniform float z;varying vec2 u;varying float h;void main(){u=uv;h=texture2D(d,uv).r;vec3 q=position;q.z+=(h-.62)*z;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}',
   fragmentShader:'uniform sampler2D t;uniform float w,p;varying vec2 u;varying float h;void main(){vec4 c=texture2D(t,u);if(c.a<.04)discard;vec2 g=abs(fract(u*vec2(95.,94.))-.5);vec2 f=fwidth(u*vec2(95.,94.));vec2 l=smoothstep(.5-f*1.1,vec2(.5),g);float k=max(l.x,l.y);float e=u.y*.9+.04*sin(u.x*20.);float ph=smoothstep(e-.012,e+.012,p*1.1-.05);float wi=smoothstep(e-.02,e+.02,w*1.1-.05);float edge=smoothstep(.03,.0,abs(p*1.1-.05-e))*step(.001,p)*step(p,.999);vec3 wire=mix(vec3(1.,.23,.08),vec3(.08),h*h*.8);float wa=max(k,.10)*wi*c.a;vec3 col=mix(mix(wire,c.rgb,ph),vec3(1.,.23,.08),edge*.8);gl_FragColor=vec4(col,mix(wa,c.a,ph));}'}));
  m.material.extensions={derivatives:true};sc.add(m);
  const sz=()=>{const b=fig.getBoundingClientRect();r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(b.width,b.height,false)}};
 let v=0,play=!still,t0=0,wait=false;
 const draw=()=>{ // v 0..1 : 0-.5 path, .5-.72 mesh, .72-1 portrait
  const d=clamp(v/.52),w=ease(clamp((v-.46)/.24)),p=ease(clamp((v-.7)/.28));
  line(d,1-clamp((v-.72)/.2));
  if(gl){const u=gl.m.material.uniforms;u.w.value=w;u.p.value=p;u.z.value=.16*w;gl.m.rotation.set(rx,ry,0);gl.r.render(gl.sc,gl.cam);img.style.opacity=0}
  else img.style.opacity=p;
  const fin=v>.9;hero.classList.toggle('done',fin);$('#file').textContent=fin?'Sanyam Bhandari':'Untitled';
 };
 let raf=0;const loop=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)};
 const tick=n=>{let more=false;
  if(play){if(!t0)t0=n;v=clamp((n-t0)/5200);scrub.value=v*1000;more=v<1;if(!more)play=false}
  const tx=still?0:px*.24+(v>.9&&!wait?Math.sin(n/1900)*.05:0),ty=still?0:py*.1;rx+=(ty-rx)*.07;ry+=(tx-ry)*.07;
  draw();if((more||!still)&&on)loop()};
 addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1;wait=true});
 scrub.oninput=()=>{play=false;v=scrub.value/1000;draw()};
 seen(hero,x=>{on=x;if(x)loop()});
 new ResizeObserver(()=>{size();gl&&gl.sz();draw()}).observe(fig);
 if(still){v=1;scrub.value=1000}
 size();try{setup()}catch(e){gl=null;$('#gl').style.display='none'}
 draw();loop();
 window.__hero={set(x){play=false;v=x;scrub.value=x*1000;draw()}};
});

/* ---------- about: exploded layers ---------- */
guard('about',()=>{
 const st=$('#stack'),inn=st.firstElementChild,pl=$$('.pl'),bt=$$('#lay button');let sel=-1;
 const put=()=>{const r=st.getBoundingClientRect(),k=still?1:ease(clamp((innerHeight*.95-r.top)/(innerHeight*.75))),w=st.clientWidth,g=Math.min(w*.185,120)*k;
  inn.style.transform=`rotateX(${8*k}deg) rotateY(${-34*k}deg)`;
  pl.forEach((p,i)=>{const z=(i-1.5)*g*1.650,on=sel<0||sel===3-i;p.style.transform=`translate3d(${(i-1.5)*-g*.35+w*.07*k}px,0,${z+(sel===3-i?40:0)}px) scale(${1-.2*k})`;p.style.opacity=on?1:.13;p.style.borderColor=`rgba(20,20,20,${.6*k})`})};
 bt.forEach((b,i)=>b.onclick=()=>{sel=sel===i?-1:i;bt.forEach((q,j)=>q.setAttribute('aria-pressed',j===sel));pl.forEach(p=>p.style.transitionProperty='opacity');put()});
 addEventListener('scroll',put,{passive:true});addEventListener('resize',put);put();
});

/* ---------- frame pull ---------- */
guard('pull',()=>{
 const sec=$('#work'),f=$('#frame'),m=$('#puller'),im=$$('#frame .scr img'),bp=$('#bp');
 const put=()=>{const r=sec.getBoundingClientRect(),span=sec.offsetHeight-innerHeight,t=clamp(-r.top/span),W=innerWidth,H=Math.max(innerHeight,560),small=W<760;
  const pad=parseFloat(getComputedStyle(f).right),mh=small?Math.min(H*.36,W*.62):Math.min(H*.6,W*.36),mw=mh*917/1377,fist=mw*.918;
  const max=Math.min(W-pad-fist-(small?4:pad*.9),f.offsetHeight*1.500),min=Math.min(small?W*.3:270,max*.5);
  // three pulls with short rests between them
  const k=t<.42?ease(clamp((t-.06)/.34))*.5:.5+ease(clamp((t-.5)/.36))*.5,w=min+(max-min)*k;
  f.style.width=w+'px';const i=k<.24?0:k<.72?1:2;im.forEach((x,j)=>x.classList.toggle('on',j===i));bp.textContent=['Mobile','Tablet','Desktop'][i];
  im[i].style.transform=`translateY(${-clamp((t-.86)/.14)*18}%)`;
  const strain=Math.sin(t*46)*1.200*(k>.02&&k<.98&&k!==.5?1:0);
  m.style.height=mh+'px';m.style.width=mw+'px';m.style.left=(W-pad-w-fist)+'px';m.style.transform=`rotate(${strain}deg)`;m.style.transformOrigin='30% 100%';
  // hands meet the frame's left handle
  const fistY=f.offsetHeight-mh*(1-.33);f.querySelector('i:nth-of-type(3)').style.top=(fistY-17)+'px';};
 addEventListener('scroll',put,{passive:true});addEventListener('resize',put);put();
});
const win=(k,cap)=>`<figure><button class="win" type="button" aria-label="Scroll through: ${cap}" style="--up:calc(-100% + min(34vw,470px) - 16px)"><img src="a/${k}.webp" alt="${cap}" width="${DIM[k][0]}" height="${DIM[k][1]}" loading="lazy"></button><figcaption>${cap}</figcaption></figure>`;
$('#nit').innerHTML=win('nit-calculator','Savings calculator')+win('nit-solutions','Solutions')+win('nit-case','Case study')+win('nit-design','Design system');

/* ---------- insurance demo ---------- */
guard('demo',()=>{
 const box=$('#demo'),A=$('#sA'),B=$('#sB');
 const F=[['Proposer details',['Title','First name','Last name','Date of birth','Mobile','Email','PIN code','City']],['Members',['Relation 1','Age 1','Relation 2','Age 2','Relation 3','Age 3','Height','Weight']],['Medical disclosures',['Diabetes','BP','Surgery','Medication','Tobacco','Alcohol','Hospitalised','Since when']],['Cover and add-ons',['Sum insured','Tenure','Deductible','Room type','Add-on 1','Add-on 2','Add-on 3','Discount']],['CKYC and payment',['PAN','CKYC number','Nominee','Relation','Bank','Mode','Promo code','Consent']]];
 const Q=[[1,'Who should we cover?','You can add parents later.',['Just me','Me and my partner','Me, partner and children']],[4,'Any ongoing medical condition?','Say no and the follow-up questions never appear.',['No, none','Yes, I’ll add details']],[7,'Which cover fits you?','Three plans side by side, with only the differences shown.',['Essential','Balanced','Complete']],[11,'Verify your identity','We fetch your CKYC record, so there is nothing to upload.',['Fetch my record']],[14,'Review and pay','Every answer on one page, each one editable.',['Looks right']]];
 let s=0;
 const dense=()=>box.innerHTML='<div class="dense">'+F.map(([t,l])=>`<b>${t}</b>`+l.map(x=>`<span>${x}</span>`).join('')).join('')+'</div>';
 const step=()=>{const q=Q[s];box.innerHTML=`<div class="step"><div class="prog" aria-hidden="true">${Array.from({length:14},(_,i)=>`<i class="${i<(q?q[0]:14)?'on':''}"></i>`).join('')}</div>`+(q?`<h3>${q[1]}</h3><p>${q[2]}</p><div class="opts">${q[3].map(o=>`<button type="button">${o}</button>`).join('')}</div>`+(s?'<button type="button" class="back">Back</button>':''):`<h3>Done. Five taps.</h3><p>The other form still has 40 empty boxes.</p><div class="opts"><button type="button">Start again</button></div>`)+'</div>';
  box.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{s=q?s+1:0;step()});const k=box.querySelector('.back');if(k)k.onclick=()=>{s--;step()}};
 const mode=b=>{A.setAttribute('aria-pressed',!b);B.setAttribute('aria-pressed',b);s=0;b?step():dense()};
 A.onclick=()=>mode(false);B.onclick=()=>mode(true);mode(false);
});

/* ---------- 3D jar ---------- */
guard('jar',()=>{
 const N={g:['Raisins','Cashew','Almonds','Blueberry','Cranberry','Anjeer','Walnuts','Pumpkin seeds','Sunflower seeds','Makhana'],r:['Cashew','Almonds','Walnuts','Pistachios','Blueberry plum','Cranberry','Trail mix','Dry fruits mix','Pumpkin seeds','Chia seeds']};
 const C={g:['#8a5a0c','#0d5f63','#8f321f','#432b6d','#8a1430','#0b1078','#55301f','#155633','#5a6a17','#5b4537'],r:['#7a4a1a','#8a3f17','#4a2a20','#4a6420','#33265f','#8a1530','#6a3216','#4f1035','#1b5230','#2a3444']};
 const box=$('#jar'),img=$('#jarimg'),bb=$$('#brands button');let b='g',i=1,g3=null;
 const key=()=>b+String(i+1).padStart(2,'0');
 const show=()=>{const k=key(),br=b==='g'?'Afghanic':'Aarham';$('.pack').style.setProperty('--c',TINT[k]);$('#flat').src=`a/lab-${k}.webp`;$('#flat').alt=`${br} ${N[b][i]} label artwork`;img.src=`a/jar-${k}.webp`;img.alt=`${br} ${N[b][i]} jar`;$$('#chips button').forEach((c,j)=>c.setAttribute('aria-pressed',j===i));bb.forEach((x,j)=>x.setAttribute('aria-pressed',(j===0)===(b==='g')));g3&&g3.set(k)};
 const chips=()=>{$('#chips').innerHTML=N[b].map((n,j)=>`<button type="button" style="background:${C[b][j]}">${n}</button>`).join('');$$('#chips button').forEach((c,j)=>c.onclick=()=>{i=j;show()})};
 bb.forEach((x,j)=>x.onclick=()=>{b=j?'r':'g';i=j?0:1;chips();show()});chips();
 const build=()=>{const T=window.THREE;if(!T||g3)return;const r=new T.WebGLRenderer({alpha:true,antialias:true});r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.NoToneMapping;
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(24,1,1,60);cam.position.set(0,2.600,13.500);cam.lookAt(0,-.05,0);
  // soft studio environment painted on a canvas
  const e=document.createElement('canvas');e.width=512;e.height=256;const x=e.getContext('2d');x.fillStyle='#8c8c8c';x.fillRect(0,0,512,256);x.fillStyle='#fff';x.fillRect(60,30,70,150);x.fillRect(330,20,110,120);x.fillStyle='#4a4a4a';x.fillRect(0,215,512,41);
  const et=new T.CanvasTexture(e);et.mapping=T.EquirectangularReflectionMapping;et.encoding=T.sRGBEncoding;const pm=new T.PMREMGenerator(r);sc.environment=pm.fromEquirectangular(et).texture;
  sc.add(new T.AmbientLight(0xffffff,.55));const sun=new T.DirectionalLight(0xffffff,.55);sun.position.set(-4,6,7);sc.add(sun);
  const j=new T.Group(),R=1.360,lh=2*Math.PI*R*60/220;sc.add(j); // label height follows from 220 x 60 mm
  const Hh=3.500,prof=[[0,-Hh/2],[R-.16,-Hh/2],[R-.03,-Hh/2+.1],[R,-Hh/2+.28],[R,Hh/2-.35],[R-.05,Hh/2-.12],[R-.14,Hh/2+.05]].map(p=>new T.Vector2(...p));
  const fill=new T.Mesh(new T.CylinderGeometry(R-.05,R-.09,Hh-.1,96,1),new T.MeshStandardMaterial({roughness:.6,envMapIntensity:.45}));fill.position.y=.02;j.add(fill);
  const lab=new T.Mesh(new T.CylinderGeometry(R+.012,R+.012,lh,128,1,true),new T.MeshStandardMaterial({roughness:.62,envMapIntensity:.4}));lab.position.y=-.12;lab.rotation.y=Math.PI;j.add(lab);
  const glass=new T.Mesh(new T.LatheGeometry(prof,96),new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.16,roughness:.04,metalness:0,clearcoat:1,envMapIntensity:1.600,depthWrite:false}));j.add(glass);
  const lm=new T.MeshStandardMaterial({color:0x070707,roughness:.4,envMapIntensity:.4}),lp=[[0,.62],[R-.05,.62],[R+.02,.59],[R+.05,.52],[R+.05,.03],[R+.02,0],[0,0]].map(p=>new T.Vector2(...p)).reverse();
  const lid=new T.Mesh(new T.LatheGeometry(lp,96),lm);lid.position.y=Hh/2+.03;j.add(lid);
  const sh=document.createElement('canvas');sh.width=sh.height=128;const sx=sh.getContext('2d'),gr=sx.createRadialGradient(64,64,10,64,64,64);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');sx.fillStyle=gr;sx.fillRect(0,0,128,128);
  const fl=new T.Mesh(new T.PlaneGeometry(5.200,3.800),new T.MeshBasicMaterial({map:new T.CanvasTexture(sh),transparent:true,depthWrite:false}));fl.rotation.x=-Math.PI/2;fl.position.y=-Hh/2-.01;sc.add(fl);
  j.position.y=fl.position.y=0;fl.position.y=-Hh/2-.01;
  const ld=new T.TextureLoader(),cache={};let ready=false,cur='',vis=false,spin=0,vel=0,drag=null,home=0;
  const tex=u=>cache[u]||(cache[u]=new Promise((ok,no)=>ld.load(u,t=>{t.encoding=T.sRGBEncoding;t.anisotropy=8;ok(t)},undefined,no)));
  const api={set(k){cur=k;Promise.all([tex(`a/lab-${k}.webp`),tex(`a/fill-${k}.webp`)]).then(([l,f])=>{if(cur!==k)return;l.wrapS=T.RepeatWrapping;
     f.wrapS=f.wrapT=T.MirroredRepeatWrapping;f.repeat.set(4,7);
     lab.material.map=l;fill.material.map=f;lab.material.needsUpdate=fill.material.needsUpdate=true;
     l.offset.x=k[0]==='g'?.0:-.03;if(!img.hidden){img.hidden=true;img.style.display='none'}vel+=still||!ready?0:.34;ready=true;kick()}).catch(()=>{r.domElement.remove();img.style.display=''})}};
  const sz=()=>{const q=box.getBoundingClientRect();r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(q.width,q.height,false);cam.aspect=q.width/q.height;const need=5.300,fov=24*Math.PI/180,fit=Math.max(need/2/Math.tan(fov/2),4.200/2/Math.tan(fov/2)/cam.aspect);cam.position.set(0,fit*.2,fit*.98);cam.lookAt(0,.2,0);cam.updateProjectionMatrix();kick()};
  let raf=0;const kick=()=>{if(!raf&&vis)raf=requestAnimationFrame(tick)};
  const tick=n=>{raf=0;if(!drag){spin+=vel;vel*=.94;const t=Math.round(spin/(2*Math.PI))*2*Math.PI;if(Math.abs(vel)<.02&&home>0){home--}else if(Math.abs(vel)<.02)spin+=(t-spin)*.05}
   j.rotation.y=spin+(still?0:Math.sin(n/2400)*.16);r.render(sc,cam);if(vis&&(!still||drag||Math.abs(vel)>.001))kick()};
  box.append(r.domElement);r.domElement.setAttribute('aria-hidden','true');
  box.onpointerdown=e=>{drag=e.clientX;box.setPointerCapture(e.pointerId);kick()};box.onpointermove=e=>{if(drag===null)return;vel=(e.clientX-drag)*.011;spin+=vel;drag=e.clientX;home=150;kick()};box.onpointerup=box.onpointercancel=()=>drag=null;
  seen(box,v=>{vis=v;kick()});new ResizeObserver(sz).observe(box);g3=api;window.__jar={spin:v=>{spin=v;vel=0;home=1e6}};api.set(key())};
 show();let once=false;seen(box,v=>{if(v&&!once){once=true;try{build()}catch(e){console.error(e)}}},'600px');
});

/* ---------- wall ---------- */
const WALL=[['tt-cup2','Theatre Treats','Popcorn cups, every side'],['raas','Rangilo Raas','Event poster'],['tt-brownie','Theatre Treats','Stand-up pouch'],['fer-holi','Ferro Infracon','Holi story, with the studio team'],['cake-box','The Cake Wala, Udaipur','Cake box'],['fer-raksha','Ferro Infracon','Raksha Bandhan story, with the studio team'],['tt-tins','Theatre Treats','Gift tins'],['fer-soil','Ferro Infracon','World Soil Day story, with the studio team'],['tt-pink','Theatre Treats','Stand-up pouch'],['navr','One-day Navratri','Sponsorship proposal'],['fer-world-food','Ferro Infracon','World Food Day story, with the studio team'],['tt-cup3','Theatre Treats','Popcorn cups, Peri Peri'],['fer-makar','Ferro Infracon','Makar Sankranti story, with the studio team']];
$('#row').innerHTML=WALL.map(([k,a,b])=>`<figure><img src="a/${k}.webp" width="${DIM[k][0]}" height="${DIM[k][1]}" alt="${a}: ${b}" loading="lazy" style="aspect-ratio:${DIM[k][0]}/${DIM[k][1]}"><figcaption><b>${a}</b>${b}</figcaption></figure>`).join('');
{const r=$('#row'),go=d=>r.scrollBy({left:d*innerWidth*.6,behavior:still?'auto':'smooth'});$('#wl').onclick=()=>go(-1);$('#wr').onclick=()=>go(1)}

/* ---------- brand guides ---------- */
guard('book',()=>{
 const B=[['dgp','Desserts by Guilty Pleasure','Nashik dessert brand, social identity'],['tgs','TGS Catering','Premium catering, dark and gold'],['bou','Bougainvillea','Late-night café in Jodhpur']],P=[1,2,5,7,11,12],L=['Cover','Visual north star','Colour system','Type system','Do’s and don’ts','Applications'];
 const LB={dgp:['Cover','Visual north star','Colour system','Typography system','Social media application','Do’s and don’ts'],tgs:['Cover','Visual north star','Colour system','Typography system','Social media application','Do’s and don’ts'],bou:['Cover','Visual north star','Colour system','Type system','Do’s and don’ts','Brand in action']};
 let b=0,p=0;const pg=$('#page'),src=()=>`a/${B[b][0]}-b${P[p]}.webp`;
 const show=turn=>{const old=pg.querySelector('img:last-child');const n=new Image();n.src=src();n.alt=`${B[b][1]} brand guide: ${LB[B[b][0]][p]}`;
  if(old&&turn&&!still){pg.querySelectorAll('.flip').forEach(x=>x.remove());pg.prepend(n);old.classList.add('flip');old.onanimationend=()=>old.remove()}else{pg.innerHTML='';pg.append(n)}
  $('#pgn').textContent=LB[B[b][0]][p];$$('#tabs button').forEach((t,i)=>t.setAttribute('aria-pressed',i===b))};
 $('#tabs').innerHTML=B.map(x=>`<button type="button"><b>${x[1]}</b>${x[2]}</button>`).join('');$$('#tabs button').forEach((t,i)=>t.onclick=()=>{b=i;p=0;show(true)});
 $('#pr').onclick=()=>{p=(p+1)%6;show(true)};$('#pl').onclick=()=>{p=(p+5)%6;show(true)};
 seen(pg,v=>{if(v&&!pg.children.length)show()},'500px');
});

/* ---------- other projects canvas ---------- */
guard('board',()=>{
 const W=[['tt-home','Theatre Treats','Website',1.7],['madweb','MadSphere','Studio website',1.4],['ship-mock','Shipnexa Global Exports','Logo and guidelines'],['@','MaDSphere Hub','Agency management system and client portal. In progress.'],
 ['dgp-home','Desserts by Guilty Pleasure','Online store',1.7],['cr-menu','Cross Road Coffee','Logo and menu'],['mad-p0','MadSphere','Instagram series'],['evo1','Evomaid','Product visuals'],
 ['cis','CIS Jodhpur','School website',1.5],['ship-card','Shipnexa Global Exports','Visiting card'],['nirvana','Nirvana','Logo'],['tt-prod','Theatre Treats','Product page',1.4],
 ['rishi','Rishiroop','Industrial website',1.6],['mad-p3','MadSphere','Instagram series'],['golux','GoLuxiGo','Logo'],['@','RPD FinSol','Financial services website redesign. In progress.'],['dgp-prod','Desserts by Guilty Pleasure','Product page'],
 ['cake-site','The Cake Wala, Udaipur','Website',1.7],['push','Pushpkraft','Product photography edits'],['dgp-check','Desserts by Guilty Pleasure','Checkout'],['mad-p1','MadSphere','Instagram series'],
 ['evo2','Evomaid','Product visuals'],['tt-list','Theatre Treats','Listing page',1.5],['@','Café website template','A ready-made site cafés can rebrand. In progress.'],['tt-cup1','Theatre Treats','Popcorn cups']];
 const el=$('#sheet'),bd=$('#board'),n=7,w=innerWidth<760?230:330,gap=w*.17,col=Array.from({length:n},(_,i)=>50+(i%2?90:0)+(i%3)*24);
 el.innerHTML=W.map(([k,a,b,crop])=>{const c=col.indexOf(Math.min(...col)),h=k==='@'?210:w*Math.min(DIM[k][1]/DIM[k][0],crop||9),x=60+c*(w+gap),y=col[c];col[c]+=h+34+gap;
  return`<figure class="ab2" style="left:${x}px;top:${y}px;width:${w}px"><figcaption class="nm"><b>${a}</b>${k==='@'?'':', '+b.toLowerCase().replace('instagram','Instagram')}</figcaption>`+(k==='@'?`<div class="note"><strong>${a}</strong><span>${b}</span></div>`:`<div class="pic" style="height:${h}px"><img src="a/${k}.webp" alt="${a}, ${b}" loading="lazy" width="${DIM[k][0]}" height="${DIM[k][1]}"></div>`)+'</figure>'}).join('');
 el.style.width=60*2+n*w+(n-1)*gap+'px';el.style.height=Math.max(...col)+'px';
 bd.scrollLeft=innerWidth<760?230:w*.6;bd.scrollTop=20;
 let d=null;bd.onpointerdown=e=>{if(e.pointerType!=='mouse')return;d=[e.clientX,e.clientY,bd.scrollLeft,bd.scrollTop];bd.classList.add('drag');bd.setPointerCapture(e.pointerId)};
 bd.onpointermove=e=>{if(!d)return;bd.scrollLeft=d[2]-(e.clientX-d[0]);bd.scrollTop=d[3]-(e.clientY-d[1])};bd.onpointerup=bd.onpointercancel=()=>{d=null;bd.classList.remove('drag')};
 // the page keeps the wheel; the canvas moves by dragging, touch, arrow keys or shift + wheel
 bd.addEventListener('wheel',e=>{if(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();window.scrollBy({top:e.deltaY,behavior:'instant'})},{passive:false});
});

/* ---------- contact ---------- */
guard('contact',()=>{
 const cv=$('#sig'),c=cv.getContext('2d'),t=$('#sigt'),st=$('#st');let d=1,last=null;
 const size=()=>{const r=cv.getBoundingClientRect();if(cv.width===Math.round(r.width*d)&&cv.height)return;d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);t.hidden=false};
 new ResizeObserver(size).observe(cv);const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*d,(e.clientY-r.top)*d,e.timeStamp]};let lw=4;
 cv.onpointerdown=e=>{last=at(e);t.hidden=true;cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!last)return;const p=at(e),v=Math.hypot(p[0]-last[0],p[1]-last[1])/d/Math.max(1,p[2]-last[2]);lw+=(clamp(6-v*2.600,1.800,6)-lw)*.35;c.lineWidth=lw*d;c.lineCap='round';c.strokeStyle='#141414';c.beginPath();c.moveTo(last[0],last[1]);c.lineTo(p[0],p[1]);c.stroke();last=p};
 cv.onpointerup=cv.onpointercancel=()=>last=null;$('#clr').onclick=()=>{c.clearRect(0,0,cv.width,cv.height);t.hidden=false};
 const val=i=>$(i).value.trim(),msg=()=>`Hi Sanyam,\n\n${val('#cmsg')||'I saw your portfolio and would like to talk.'}\n\n${[val('#cname'),val('#ccomp')].filter(Boolean).join(', ')}`;
 $('#form').onsubmit=e=>{e.preventDefault();const a=document.createElement('a');a.href=`mailto:sanyam.samy@gmail.com?subject=${encodeURIComponent('Portfolio enquiry')}&body=${encodeURIComponent(msg())}`;a.click();st.textContent='If no email app opened, copy the message instead.'};
 $('#copy').onclick=()=>navigator.clipboard.writeText('To: sanyam.samy@gmail.com\n\n'+msg()).then(()=>st.textContent='Copied, with the email address.').catch(()=>st.textContent='Copying was blocked. The address is below.');
});

/* ---------- dock ---------- */
{const L=$$('.dock a'),T=L.map(a=>$(a.getAttribute('href')));const f=()=>{let k=0;T.forEach((t,i)=>{if(t.getBoundingClientRect().top<innerHeight*.45)k=i});L.forEach((a,i)=>a.classList.toggle('on',i===k))};addEventListener('scroll',f,{passive:true});f()}
