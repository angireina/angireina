// El mismo shader, las mismas coordenadas y la misma densidad en ambas rutas.
function crearAgua(cv) {
 const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
 const gl=cv.getContext('webgl',{alpha:false,antialias:false});
 if(!gl)return null;
 const N=22,NB=16,NL=6,sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 R;uniform vec4 S[${N}];uniform vec4 L[${NL}];uniform vec3 B[3];uniform vec4 F;uniform vec2 P,V;uniform float RF;
 const vec3 T=vec3(.0392,.1216,.102),Q=vec3(.051,.4,.3255),H=vec3(.3882,.7176,.4235),C=vec3(.7922,.8745,.6549);
 float d(vec4 s,vec2 q){return s.w*length(q-s.xy)-s.z;}
 void main(){float m=min(R.x,R.y),px=1./m;vec2 q0=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/m,q=q0;
 q-=V*exp(-dot(q-P,q-P)*22.);
 q+=vec2(.012*sin(q.y*5.1+1.3)+.006*sin(q.y*11.+q.x*3.),.012*sin(q.x*4.3+.4)+.006*sin(q.x*9.7-q.y*4.));
 float a=9.,b=9.;vec4 s=S[0];
 for(int i=0;i<${N};i++){float e=d(S[i],q);if(e<a){b=a;a=e;s=S[i];}else if(e<b)b=e;}
 float k=36.,W=0.;vec2 G=vec2(0.);
 for(int i=0;i<${N};i++){float e=d(S[i],q);if(e>a){float w=exp(-k*(e-b));W+=w;G+=w*S[i].w*normalize(q-S[i].xy+1e-5);}}
 W=max(W,1e-4);float lw=log(W);G=G/W-s.w*normalize(q-s.xy+1e-5);float n=max(length(G),.25),g=(b-a)-lw/k;
 float fo=smoothstep(RF*.55,RF*1.5,min(distance(q0,F.xy),distance(q0,F.zw))),gor=smoothstep(.10,.55,lw),bl=px*1.1+fo*.017;
 float t=(g-max(.0030,1.3*px))/n,am=mix(min(1.,(.0019+.02*gor)/(.0013+bl*.62)),1.,gor*(1.-fo*.45));
 float al=(1.-smoothstep(-bl,bl,t))*am,bo=1.-smoothstep(0.,.0075+fo*.012,-t),lu=.5+.5*dot(G/n,vec2(.55,.83));
 al*=mix(.92,.36+.64*bo,gor);float br=mix(.55,bo*(.3+.7*lu),gor);
 for(int i=0;i<3;i++){vec2 z=q0-B[i].xy;float w=.0032*(.45+.55*pow(cos(atan(z.y,z.x)-2.2),2.)),r=(1.-smoothstep(w-px,w+px,abs(length(z)-B[i].z)))*smoothstep(.002,.006,B[i].z);al=max(al,r*.9);if(r>.1)br=.55;}
 a=9.;b=9.;for(int i=0;i<${NL};i++){float e=distance(L[i].xy,q)-L[i].z;if(e<a){b=a;a=e;}else if(e<b)b=e;}
 vec3 c=T+(Q-T)*.24*pow(1.-smoothstep(0.,.13,b-a),1.6);
 vec3 h=mix(Q,H,clamp(br*1.7,0.,1.));h=mix(h,C,clamp((br-.62)*2.2,0.,1.));
 c=mix(c,h,al*(1.-.3*fo));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`));
 gl.linkProgram(pr);
 if(gl.getProgramParameter(pr,gl.LINK_STATUS)){
  gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  const U=n=>gl.getUniformLocation(pr,n),u={};['R','S','L','B','F','P','V','RF'].forEach(n=>u[n]=U(n));
  /* burbujas de la tarjeta (apaisado) y del vertical, medidas desde el centro del monograma */
  const HO=[[0,0,.46],[.8275,0,.25],[-.80,.005,.245],[.5875,-.48,.2],[-.605,-.49,.205],[.5975,.53,.2],[-.585,.515,.195],[.9275,-.45,.12],[-.95,-.44,.12],[.9475,.48,.12],[-.93,.50,.118],[.5525,.295,.034],[-.565,.30,.033],[-.05,-.80,.2],[.0575,.81,.2]],
        VE=[[0,0,.46],[-.02,-.958,.22],[0,.892,.22],[.335,.562,.03],[.52,-.808,.2],[-.51,-.80,.2],[.6,-.288,.1],[-.61,-.30,.1],[.56,.712,.2],[-.55,.70,.2],[.6,.212,.1],[-.59,.20,.1],[-.42,1.312,.2],[.45,1.372,.2]],
        LH=[[-.42,-.5,.3],[.38,-.45,.3],[-.77,.1,.3],[.78,.05,.3],[0,.6,.35],[0,-1.2,.2]],LV=[[-.3,-.6,.2],[.3,-.5,.3],[-.4,.3,.3],[.4,.4,.3],[0,1.2,.3],[-.8,-1.2,.2]],
        BH=[[.6275,.02,.026],[.6825,-.038,.011],[-.6375,-.03,.021]],BV=[[0,.752,.03],[.065,.692,.013],[-.03,-.768,.021]];
  const S=new Float32Array(N*4),Lj=new Float32Array(NL*4),B=new Float32Array(9);let base=[],lej=[],sue=[],W=1,H=1,ap=1,cx,cy,rf,F=[0,0,0,0],now=0,t0=performance.now()/1000,ant=0,last=-1.2,lado=1;
  const vivas=[];/* burbujas que nacen al tocar: {x,y,t,ro,f} */
  let P=[-9,-9],V=[0,0],O=[0,0];
  const size=(r,dd)=>{const m=Math.min(r.width,r.height);cv.width=Math.round(r.width*dd);cv.height=Math.round(r.height*dd);gl.viewport(0,0,cv.width,cv.height);W=r.width/m;H=r.height/m;ap=r.width>r.height*1.05;cx=W/2;cy=H*.44;
   const kx=ap?Math.max(.82,W/1.62):1,ky=ap?1:cl(H/2.1,.78,1.15),f=a=>a.map(([x,y,q])=>[cx+x*kx,cy+y*ky,q+(Math.abs(x)>.5&&ap?(kx-1)*.33:0)]);base=f(ap?HO:VE);lej=f(ap?LH:LV);sue=f(ap?BH:BV).map((b,i)=>[b[0],b[1],(ap?BH:BV)[i][2]]);
   F=ap?[cx+.62*kx,cy+.04,cx-.63*kx,cy]:[cx,cy-.61*ky,cx,cy+.66*ky];rf=ap?.40:.42};
  const campo=(x,y)=>{let a=9;for(let i=0;i<NB;i++)a=Math.min(a,Math.hypot(x-S[i*4],y-S[i*4+1])-S[i*4+2]);return a};
  const nace=(x,y,ro)=>{vivas.push({x,y,t:now,ro,s:Math.random()*6});if(vivas.length>N-NB){const v=vivas.find(v=>!v.fin);if(v)v.fin=now;if(vivas.length>N-NB)vivas.shift()}last=now};

  const cuadro=t=>{now=t-t0;const dt=cl(now-ant,0,.05);ant=now;
   if(now-last>3.8){lado=-lado;const j=()=>Math.random()-.5;ap?nace(cx+lado*(W*.36+j()*W*.12),cy+j()*.42,.07+Math.random()*.045):nace(cx+j()*.6,cy+lado*(H*.29+j()*.12)*(lado>0?.95:1),.075+Math.random()*.05)}
   for(let i=0;i<N;i++){const o=i*4,b=base[i];S[o+3]=1;if(!b){S[o]=-9;S[o+1]=-9;S[o+2]=0;continue}
    let x=b[0]+.013*Math.sin(now*.42+i*2.1),y=b[1]+.013*Math.cos(now*.36+i*1.7),r=b[2]+(i?.006*Math.sin(now*.5+i):0);
    if(i)for(const v of vivas){const dx=x-v.x,dy=y-v.y,q=Math.hypot(dx,dy)+.02,e=.34*(v.c||0)*Math.exp(-q*q*9);x+=dx/q*e;y+=dy/q*e}
    S[o]=x;S[o+1]=y;S[o+2]=r}
   for(let i=vivas.length;i--;){const v=vivas[i],e=now-v.t;if(!v.fin&&e>5.2)v.fin=now;const sub=1-Math.exp(-e*3.2)*Math.cos(e*7),baja=v.fin?cl((now-v.fin)/1.1):0;v.c=v.ro*sub*(1-baja*baja*(3-2*baja));if(v.fin&&baja>=1){vivas.splice(i,1);continue}v.y-=dt*.006}
   vivas.forEach((v,i)=>{const o=(NB+i)*4;S[o]=v.x+.004*Math.sin(now*1.7+v.s);S[o+1]=v.y;S[o+3]=2.7;S[o+2]=-campo(v.x,v.y)-.05+v.c*2.7+.05*cl(v.c/.03)});
   lej.forEach((b,i)=>Lj.set([b[0]+.02*Math.sin(now*.2+i),b[1]+.02*Math.cos(now*.17+i*2),b[2],1],i*4));
   sue.forEach((b,i)=>B.set([b[0]+.010*Math.sin(now*.6+i*2),b[1]+.016*Math.sin(now*.45+i*1.3),b[2]*vivas.reduce((k,v)=>Math.min(k,cl((Math.hypot(b[0]-v.x,b[1]-v.y)-(v.c||0)*1.25-.02)/.05)),1)],i*3));
   /* el dedo arrastra la película; al soltar, vuelve como un líquido espeso */
   O[0]*=1-dt*3.4;O[1]*=1-dt*3.4;V[0]+=(O[0]-V[0])*Math.min(1,dt*9);V[1]+=(O[1]-V[1])*Math.min(1,dt*9);
   gl.uniform2f(u.R,cv.width,cv.height);gl.uniform4fv(u.S,S);gl.uniform4fv(u.L,Lj);gl.uniform3fv(u.B,B);gl.uniform4f(u.F,...F);gl.uniform1f(u.RF,rf);gl.uniform2f(u.P,...P);gl.uniform2f(u.V,...V);gl.drawArrays(gl.TRIANGLES,0,3)};

  return ({tipo,rect,dpr,p,t}) => {
    if (tipo==='size') size(rect,dpr);
    if (tipo==='frame') cuadro(t);
    if (tipo==='down') nace(p[0],p[1],.10+Math.random()*.04);
    if (tipo==='move') {
      if(P[0]>-5&&Math.hypot(p[0]-P[0],p[1]-P[1])<.4){
        O[0]=cl(O[0]+(p[0]-P[0])*.7,-.13,.13);
        O[1]=cl(O[1]+(p[1]-P[1])*.7,-.13,.13);
      }
      P=p;
    }
    if (tipo==='leave') O=[0,0];
  };
 }
 return null;
}

if (typeof document==='undefined') {
 let procesar;
 self.onmessage=({data})=>{
   if(data.tipo==='init') {
     procesar=crearAgua(data.canvas);
     self.postMessage(procesar?'listo':'fallback');
   } else if(procesar) {
     procesar(data);
     if(data.tipo==='frame')self.postMessage('dibujado');
   }
 };
} else if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const box=document.querySelector('#agua'), hero=document.querySelector('#inicio');
 let canvas=document.createElement('canvas'), worker, enviar, visible=false, ocupado=false, raf=0;
 function dimensiones(){
   const {width,height}=box.getBoundingClientRect();
   if(width&&height)enviar?.({tipo:'size',rect:{width,height},dpr:Math.min(devicePixelRatio||1,1.6)});
 }
 function programar(){
   if(!visible||document.hidden||ocupado||raf||!enviar)return;
   raf=requestAnimationFrame(t=>{
     raf=0;
     if(!visible||document.hidden)return;
     ocupado=!!worker;
     enviar({tipo:'frame',t:t/1000});
     programar();
   });
 }
 function iniciar(){
   box.replaceChildren(canvas);
   dimensiones();
   programar();
 }
 function respaldo(){
   worker?.terminate();
   worker=null;
   ocupado=false;
   canvas=document.createElement('canvas');
   enviar=crearAgua(canvas);
   if(enviar)iniciar();else box.replaceChildren();
 }
 try{
   const superficie=canvas.transferControlToOffscreen();
   worker=new Worker(document.currentScript.src);
   worker.onerror=respaldo;
   worker.onmessage=({data})=>{
     if(data==='fallback')return respaldo();
     if(data==='listo'){
       enviar=mensaje=>worker.postMessage(mensaje);
       iniciar();
     }
     if(data==='dibujado'){ocupado=false;programar()}
   };
   worker.postMessage({tipo:'init',canvas:superficie},[superficie]);
 }catch{respaldo()}
 new ResizeObserver(dimensiones).observe(box);
 new IntersectionObserver(entries=>{visible=entries.at(-1).isIntersecting;programar()}).observe(hero);
 document.addEventListener('visibilitychange',programar);
 function local(e){
   const r=box.getBoundingClientRect(),m=Math.min(r.width,r.height);
   return [(e.clientX-r.left)/m,(e.clientY-r.top)/m];
 }
 hero.addEventListener('pointerdown',e=>{if(!e.target.closest('a'))enviar?.({tipo:'down',p:local(e)})});
 hero.addEventListener('pointermove',e=>enviar?.({tipo:'move',p:local(e)}));
 hero.addEventListener('pointerleave',()=>enviar?.({tipo:'leave'}));
}
