// Khuzama Labs: the logo as a field of beads behind the page. Each [data-sky] section
// gives: x, y (centre, -1..1, x is mirrored for RTL), size, tilt, scatter, green, opacity.
(()=>{
const root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches,rtl=root.dir==='rtl';
root.classList.add('js');
if(/\.html$/.test(location.pathname)&&location.hostname==='khuzamalabs.com')history.replaceState(null,'',location.pathname.replace(/(index)?\.html$/,'')+location.search+location.hash);
// The contact form. It says "sent" only when the service confirms it.
const form=document.querySelector('.write');
if(form)form.addEventListener('submit',async e=>{e.preventDefault();const ar=root.lang==='ar',said=form.querySelector('.said'),btn=form.querySelector('button'),d=Object.fromEntries(new FormData(form));if(d.botcheck)return;delete d.botcheck;
 btn.disabled=true;said.className='said';said.textContent=ar?'جاري الإرسال…':'Sending…';let ok=false;
 try{if(form.dataset.key){const r=await fetch(form.action,{method:'POST',headers:{'content-type':'application/json',accept:'application/json'},body:JSON.stringify({...d,access_key:form.dataset.key,subject:'Website message from '+d.name,from_name:'khuzamalabs.com',replyto:d.email})});ok=r.ok&&(await r.json()).success===true}}catch{}
 btn.disabled=false;said.classList.add(ok?'yes':'no');
 said.textContent=ok?(ar?'وصلتنا رسالتك، ونرد عليك قريب.':'We got your message and will reply soon.'):(ar?'ما انرسلت الرسالة. جرّب مرة ثانية، أو راسلنا على الإيميل تحت.':'Your message was not sent. Try again, or use the email address below.');if(ok)form.reset()});
// Email links do nothing without a mail app, so a click also copies the address and says so.
const toast=document.createElement('p');toast.className='toast';toast.setAttribute('role','status');document.body.append(toast);let gone;
document.addEventListener('click',async e=>{const m=e.target.closest('a[href^="mailto:"]');if(!m)return;
 const ad=m.getAttribute('href').slice(7).split('?')[0],ar=root.lang==='ar';let ok=true;try{await navigator.clipboard.writeText(ad)}catch{ok=false}
 const b=document.createElement('b');b.dir='ltr';b.textContent=ad;toast.replaceChildren(ok?(ar?'نسخنا لك الإيميل':'Email address copied'):(ar?'راسلنا على':'Write to us at'),b);
 toast.classList.add('up');clearTimeout(gone);gone=setTimeout(()=>toast.classList.remove('up'),6000)});
const bar=document.querySelector('.bar'),words=[...document.querySelectorAll('.story i')];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');e.target.classList.remove('wait');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rise,.wait').forEach(e=>io.observe(e));
const onScroll=()=>{bar&&bar.classList.toggle('on',scrollY>30);
 if(!still)for(const w of words){const r=w.getBoundingClientRect(),p=(innerHeight*.88-r.top)/(innerHeight*.3);w.style.setProperty('--k',Math.round(Math.max(0,Math.min(1,p))*100)+'%')}};
addEventListener('scroll',onScroll,{passive:true});onScroll();

if(!document.querySelector('[data-sky]'))return; // text pages have no beads
const cv=document.getElementById('sky'),gl=cv.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true});
if(!gl)return;
const D=[[-41.44,-3.63,13.6],[-49.61,-31,11.5],[-46.48,-59.49,9.3],[-37.19,-79.76,7.6],[-25.62,-95.63,6.3],[-13.1,-106.7,5.1],[0,-114,4],[12.39,-117.85,3.2],[23.28,-119.76,2.6],[33.27,-119.97,2.1],[-9.36,-40.53,13.6],[14.15,-56.76,11.5],[42.22,-62.59,9.3],[64.36,-60.02,7.6],[83.03,-53.92,6.3],[97.43,-45.43,5.1],[108.42,-35.23,4],[115.91,-24.64,3.2],[121.09,-14.87,2.6],[124.38,-5.43,2.1],[35.66,-21.43,13.6],[58.36,-4.08,11.5],[72.58,20.81,9.3],[76.97,42.66,7.6],[76.94,62.3,6.3],[73.31,78.62,5.1],[67.01,92.23,4],[59.25,102.62,3.2],[51.56,110.57,2.6],[43.6,116.62,2.1],[31.4,27.29,13.6],[21.91,54.24,11.5],[2.63,75.45,9.3],[-16.79,86.38,7.6],[-35.48,92.42,6.3],[-52.12,94.02,5.1],[-67.01,92.23,4],[-79.29,88.06,3.2],[-89.23,83.2,2.6],[-97.43,77.5,2.1],[-16.25,38.29,13.6],[-44.81,37.6,11.5],[-70.95,25.82,9.3],[-87.34,10.72,7.6],[-98.86,-5.18,6.3],[-105.52,-20.51,5.1],[-108.42,-35.23,4],[-108.26,-48.2,3.2],[-106.7,-59.15,2.6],[-103.82,-68.72,2.1],[0,0,10.6]];
const small=innerWidth<700,N=small?11000:24000,DUST=small?700:1500,area=D.reduce((s,d)=>s+d[2]*d[2],0),a=[];
const rnd=Math.random;
for(const[i,d]of D.entries()){const n=Math.max(14,Math.round(N*d[2]*d[2]/area));
 for(let k=0;k<n;k++){const z=1-2*(k+.5)/n,q=Math.sqrt(1-z*z),t=k*2.399963;
  a.push(d[0]/120,-d[1]/120,d[2]/120, q*Math.cos(t),q*Math.sin(t),z, rnd(),rnd(),rnd(), i===D.length-1?1:0)}}
for(let k=0;k<DUST;k++){const d=D[Math.floor(rnd()*(D.length-1))],s=.16;a.push(d[0]/120+(rnd()-.5)*s*2,-d[1]/120+(rnd()-.5)*s*2,(rnd()-.5)*.5,0,0,0,rnd(),rnd(),rnd(),-1)}
const count=a.length/10;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
const pr=gl.createProgram();
try{
gl.attachShader(pr,sh(gl.VERTEX_SHADER,`precision highp float;
attribute vec3 c;attribute vec3 n;attribute vec3 r;attribute float k;
uniform float T,px,R,tilt,sc,green,al,rot,push;uniform vec2 res,at,mouse,ptr;varying vec4 col;
void main(){
 bool dust=k<-.5;vec3 nn=n;
 vec3 p=dust?c:vec3(c.xy,0.)+n*c.z;
 float d=length(c.xy);p.z+=dust?0.:sin(d*5.-T*.9)*.07*d;
 // scattered: a slow wide river of beads
 float u=r.x*2.-1.;vec3 w=vec3(u*3.2,(r.y-.5)*.9+sin(u*2.6+T*.22+r.z*1.3)*.62,(r.z-.5)*2.);
 float s=smoothstep(r.y*.45,.55+r.y*.45,sc);
 float ang=rot*(1.-s),ca=cos(ang),sa=sin(ang);
 p.xy=mat2(ca,sa,-sa,ca)*p.xy;nn.xy=mat2(ca,sa,-sa,ca)*nn.xy;
 p=mix(p,w,s);
 float tx=tilt+mouse.y*.16,ty=mouse.x*.22;
 mat3 mx=mat3(1.,0.,0.,0.,cos(tx),sin(tx),0.,-sin(tx),cos(tx)),my=mat3(cos(ty),0.,-sin(ty),0.,1.,0.,sin(ty),0.,cos(ty));
 p=my*mx*p;nn=my*mx*nn;
 float f=3.4/(3.4-p.z);vec2 q=at*res*.5+p.xy*f*R;
 // dots move away from the pointer: whole balls in the logo, single beads when scattered
 vec3 m=my*mx*vec3(mat2(ca,sa,-sa,ca)*c.xy,0.);vec2 o=mix(at*res*.5+m.xy*3.4/(3.4-m.z)*R,q,s)-ptr;
 float l=length(o)+.001,z=R*.42;q+=o/l*exp(-l*l/(z*z))*z*.62*push;
 gl_Position=vec4(q/(res*.5),0.,1.);
 float lit=dust?.35:max(0.,dot(nn,normalize(vec3(-.45,.6,.68))));
 float face=dust?1.:mix(smoothstep(-.02,.22,nn.z),1.,s);
 vec3 deep=mix(vec3(.27,.10,.46),vec3(.02,.27,.20),green),mid=mix(vec3(.86,.67,1.),vec3(.40,.88,.70),green);
 vec3 h=mix(deep,mid,smoothstep(0.,.62,lit));h=mix(h,vec3(1.),smoothstep(.82,1.,lit)*.75);
 if(k>.5)h=mix(vec3(.42,.38,.5),vec3(1.),smoothstep(0.,.55,lit));
 h=mix(h,mix(deep,mid,.35+.65*r.z),s);
 col=vec4(h,face*al*mix(1.,.45+.5*r.y,s)*(dust?.6:1.));
 gl_PointSize=max(1.,px*f*(dust?1.1+r.z:mix(R/px/118.,2.+r.z*2.6,s)));
 if(face<.01)gl_Position=vec4(2.,2.,2.,1.);
}`));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision mediump float;varying vec4 col;void main(){float d=length(gl_PointCoord-.5);float m=col.a*smoothstep(.5,.34,d);gl_FragColor=vec4(col.rgb*m,m);}`));
}catch(e){return}
gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);root.classList.add('gl');
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);
[['c',3,0],['n',3,12],['r',3,24],['k',1,36]].forEach(([n,s,o])=>{const l=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,40,o)});
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const U={};for(const n of['T','px','R','tilt','sc','green','al','res','at','mouse','rot','push','ptr'])U[n]=gl.getUniformLocation(pr,n);
const secs=[...document.querySelectorAll('[data-sky]')],read=()=>secs.map(s=>((innerWidth<=900&&s.dataset.skyS)||s.dataset.sky).split(',').map(Number));
let rot=0,spin=.05,push=0,near=0,ptx=0,pty=0,tpx=0,tpy=0,last=0,W,H,px,sky,mx=0,my=0,tmx=0,tmy=0,cur,t0=performance.now(),live=true,tops=[];
const measure=()=>{tops=secs.map(s=>s.getBoundingClientRect().top+scrollY)};
const size=()=>{px=Math.min(devicePixelRatio||1,small?2:1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*px;cv.height=H*px;gl.viewport(0,0,cv.width,cv.height);sky=read();measure();if(still)draw(performance.now())};
const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
function aim(){const m=scrollY+H*.5,v=sky[0].slice();for(let i=1;i<secs.length;i++){const k=ease((m-tops[i]+H*.38)/(H*.76));for(let j=0;j<7;j++)v[j]+=(sky[i][j]-v[j])*k}return v}
function draw(now){const g=aim();cur=cur&&!still?cur.map((c,i)=>c+(g[i]-c)*.09):g;mx+=(tmx-mx)*.05;my+=(tmy-my)*.05;
 const dt=Math.min(.05,(now-last)/1000||0);last=now;const on=near&&!still;push+=((on?1:0)-push)*.07;ptx+=(tpx-ptx)*.16;pty+=(tpy-pty)*.16;
 {const dx=ptx-(.5+cur[0]*(rtl?-1:1)*.5)*W,dy=pty-(.5-cur[1]*.5)*H,r=cur[2]*Math.min(H,W*1.15)*.5;spin+=((on&&dx*dx+dy*dy<r*r?.55:.05)-spin)*.03;rot+=spin*dt}
 const t=still?4:(now-t0)/1000,intro=still?0:1-ease(t/2.4);
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.uniform1f(U.T,t);gl.uniform1f(U.px,px);gl.uniform1f(U.R,cur[2]*Math.min(H,W*1.15)*.5*px);gl.uniform1f(U.tilt,cur[3]);gl.uniform1f(U.sc,Math.max(cur[4],intro));gl.uniform1f(U.green,cur[5]);gl.uniform1f(U.al,cur[6]*Math.min(1,.15+t));
 gl.uniform2f(U.res,cv.width,cv.height);gl.uniform2f(U.at,cur[0]*(rtl?-1:1),cur[1]);gl.uniform2f(U.mouse,mx,my);gl.uniform1f(U.rot,still?.2:rot);gl.uniform1f(U.push,push);gl.uniform2f(U.ptr,(ptx-W/2)*px,(H/2-pty)*px);gl.drawArrays(gl.POINTS,0,count)}
const loop=n=>{if(!live)return;draw(n);requestAnimationFrame(loop)};
addEventListener('resize',size);addEventListener('load',measure);document.fonts&&document.fonts.ready.then(measure);new ResizeObserver(measure).observe(document.body);
const touch=e=>{if(push<.05){ptx=e.clientX;pty=e.clientY}tpx=e.clientX;tpy=e.clientY;near=1};
addEventListener('pointerdown',touch,{passive:true});for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerType!=='mouse')near=0},{passive:true});
// while a finger scrolls, the browser cancels the pointer but still sends touch events
addEventListener('touchmove',e=>touch(e.touches[0]),{passive:true});for(const n of['touchend','touchcancel'])addEventListener(n,()=>near=0,{passive:true});
root.addEventListener('pointerleave',()=>near=0);
addEventListener('pointermove',e=>{touch(e);if(e.pointerType==='mouse'){tmx=e.clientX/innerWidth*2-1;tmy=e.clientY/innerHeight*2-1}},{passive:true});
document.addEventListener('visibilitychange',()=>{const v=!document.hidden;if(v&&!live&&!still){live=true;requestAnimationFrame(loop)}else live=v});
cv.addEventListener('webglcontextlost',()=>{live=false;root.classList.remove('gl')});
size();if(still)addEventListener('scroll',()=>draw(0),{passive:true});else requestAnimationFrame(loop);
})();
