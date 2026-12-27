// L'acefalo seduto davanti al sole che scende. p = quanta parte della sessione è passata; giro = quanti puntini del cerchio sono accesi.
const Scena=(()=>{
const TAU=Math.PI*2, mix=(a,b,t)=>a+(b-a)*t, liscia=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t));
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)), rgb=(a,b,t)=>{a=hex(a);b=hex(b);return`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],t)))})`};
const foglio=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const PERLA=(()=>{const[c,g]=foglio(64,64),r=g.createRadialGradient(23,20,2,32,32,31);r.addColorStop(0,'#fff6cf');r.addColorStop(.35,'#efcb63');r.addColorStop(.75,'#b98228');r.addColorStop(1,'#5f3c12');g.fillStyle=r;g.beginPath();g.arc(32,32,31,0,TAU);g.fill();return c})();
const SNODO=(()=>{const[c,g]=foglio(160,160);g.lineWidth=24;const r=g.createLinearGradient(30,20,130,140);r.addColorStop(0,'#fff0b0');r.addColorStop(.45,'#e0b04a');r.addColorStop(1,'#6b4415');g.strokeStyle=r;g.beginPath();g.arc(80,80,62,0,TAU);g.stroke();g.lineWidth=3;g.strokeStyle='#5f3c12aa';for(const q of[50,74]){g.beginPath();g.arc(80,80,q,0,TAU);g.stroke()}g.drawImage(PERLA,52,52,56,56);return c})();
function stella(g,x,y,r,a){for(let i=0;i<10;i++){const q=k=>{const s=a-Math.PI/2+k*Math.PI/5,m=k%2?r*.42:r;return[x+Math.cos(s)*m,y+Math.sin(s)*m]};g.fillStyle=['#ffe9a0','#b07a26','#e8bf58','#8a5a1c','#f6d67c'][(i*3)%5];g.beginPath();g.moveTo(x,y);g.lineTo(...q(i));g.lineTo(...q(i+1));g.fill()}}
const N={mL:[-.74,-.56,.085],gL:[-.49,-.47,.062],sL:[-.235,-.53,.09],sR:[.235,-.53,.09],gR:[.49,-.47,.062],mR:[.74,-.56,0],aL:[-.185,.10,.09],aR:[.185,.10,.09],kL:[-.56,.32,.075],kR:[.56,.32,.075],pL:[-.17,.43,.07],pR:[.17,.43,.07]};
const FILI=[['mL','gL'],['gL','sL'],['sL','sR'],['sR','gR'],['gR','mR'],['sL','aL'],['sR','aR'],['aL','aR'],['aL','kL'],['aR','kR'],['kL','pR'],['kR','pL']];
const CORPO=[];for(const[a,b]of FILI){const A=N[a],B=N[b],d=Math.hypot(B[0]-A[0],B[1]-A[1]),i=A[2]+.02,f=d-(B[2]||.13)-.02,n=Math.max(1,Math.round((f-i)/.036));for(let k=0;k<=n;k++){const s=(i+(f-i)*k/n)/d;CORPO.push([mix(A[0],B[0],s),mix(A[1],B[1],s)-(a+b=='sLsR'?.05*Math.sin(Math.PI*k/n):0),k%2?.0095:.0135])}}
const SPIRA=[];{let a=.6;while(a<TAU*2.55){const r=.0098*a+.004;SPIRA.push([a,r]);a+=.034/Math.max(r,.022)}}
const GIRO=132;
const PALAZZI=(()=>{let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647,o=[];for(let x=-1.1;x<1.1;){const w=.05+R()*.13,m=Math.min(1,Math.abs(x+w/2)*1.5),h=.03+m*(.05+R()*.17);o.push({x,w,h,f:[...Array(5)].map(()=>[R(),R(),R()])});x+=w}return o})();
class Scena{
 constructor(cv,stato){this.cv=cv;this.stato=stato;this.k='';this.ro=new ResizeObserver(()=>this.misura());this.ro.observe(cv);this.misura()}
 misura(){const d=Math.min(2,devicePixelRatio||1),r=this.cv.getBoundingClientRect();if(!r.width)return;this.w=r.width;this.h=r.height;this.d=d;this.cv.width=r.width*d;this.cv.height=r.height*d;this.k=''}
 // Una sola tela riusata: il sole si ridisegna centinaia di volte per sessione e Safari libera tardi le tele buttate.
 sfondo(p,oriz){const{w,h,d}=this,c=this.tela??=document.createElement('canvas'),g=c.getContext('2d');c.width=w*d;c.height=h*d;g.scale(d,d);const y=h*oriz,q=liscia(p);
  const s=g.createLinearGradient(0,0,0,y);[[0,'#1b1720','#0c0c0b'],[.42,'#3f2b3f','#121114'],[.74,'#8d4c4a','#1d171d'],[.93,'#dd8a4e','#33222a'],[1,'#f6c06c','#46292a']].forEach(([a,b,e])=>s.addColorStop(a,rgb(b,e,q)));g.fillStyle=s;g.fillRect(0,0,w,h);
  const u=Math.min(w,h*.75),r=u*.105,sx=w/2,sy=y-r*.75+q*r*3.4,l=1-.8*q;g.globalCompositeOperation='lighter';
  for(const[k,a,col]of[[7.5,.34,'255,150,70'],[3.6,.42,'255,196,90'],[1.75,.75,'255,236,120']]){const z=g.createRadialGradient(sx,sy,r*.3,sx,sy,r*k);z.addColorStop(0,`rgba(${col},${a*l})`);z.addColorStop(1,`rgba(${col},0)`);g.fillStyle=z;g.fillRect(0,0,w,h)}
  g.save();g.translate(sx,sy);g.scale(1,.022);const z=g.createRadialGradient(0,0,0,0,0,w*.62);z.addColorStop(0,`rgba(255,240,190,${.9*l})`);z.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=z;g.beginPath();g.arc(0,0,w*.62,0,TAU);g.fill();g.restore();
  g.globalCompositeOperation='source-over';g.fillStyle=rgb('#fffdf0','#ffb25e',q);g.beginPath();g.arc(sx,sy,r,0,TAU);g.fill();
  const K=Math.max(w,h*.5)/2;for(const b of PALAZZI){const x=w/2+b.x*K,bw=b.w*K+1,bh=b.h*K*1.25;g.fillStyle='#141510';g.fillRect(x,y-bh,bw,bh+2);for(const[i,j,o]of b.f)if(o<.3+.35*q&&bh>26){g.fillStyle=o<.2?'#f3c86a':'#b98a4a';g.fillRect(x+4+i*(bw-12),y-bh+6+j*(bh-14),3,4.5)}}
  g.strokeStyle='#141510';g.lineWidth=1.2;for(const o of[.105,.12]){g.beginPath();g.moveTo(0,y-h*o);g.quadraticCurveTo(w*.42,y-h*(o-.035),w*.88,y-h*(o+.005));g.lineTo(w,y-h*(o-.004));g.stroke()}g.lineWidth=3;g.beginPath();g.moveTo(w*.88,y);g.lineTo(w*.88,y-h*.15);g.stroke();
  g.fillStyle='#141510';g.fillRect(0,y,w,h-y);return c}
 disegna(t){if(!this.w)return;const s=this.stato(),{w,h,d}=this,g=this.cv.getContext('2d'),kk=(s.p||0).toFixed(3)+s.oriz;if(kk!=this.k){this.bg=this.sfondo(s.p||0,s.oriz);this.k=kk}
  g.setTransform(1,0,0,1,0,0);s.nudo?g.clearRect(0,0,w*d,h*d):g.drawImage(this.bg,0,0);g.setTransform(d,0,0,d,0,0);
  const c=(t/1000)%10,fiato=s.fermo?.5:c<4?liscia(c/4):1-liscia((c-4)/6),R=Math.min(w*.40,h*s.raggio),X=w/2,Y=h*s.cy-R*.02*fiato;
  const al=g.createRadialGradient(X,Y-.3*R,0,X,Y-.3*R,R*.98);al.addColorStop(0,'rgba(20,16,20,.62)');al.addColorStop(.7,'rgba(20,16,20,.34)');al.addColorStop(1,'rgba(20,16,20,0)');g.fillStyle=al;if(!s.nudo)g.fillRect(0,0,w,h);
  const perla=(x,y,r)=>g.drawImage(PERLA,X+(x-r)*R,Y+(y-r)*R,2*r*R,2*r*R),RG=.95+.055*fiato,acc=s.giro==null?GIRO:s.giro*GIRO;
  for(let i=0;i<GIRO;i++){const a=-Math.PI/2+(i+.5)/GIRO*TAU,o=Math.max(0,Math.min(1,acc-i));g.globalAlpha=.26+.74*o;const r=(i%3?.0095:.0145)*(1+.35*o*(s.giro!=null));perla(Math.cos(a)*RG,Math.sin(a)*RG,r)}g.globalAlpha=1;
  const su=-.018*fiato;for(const[x,y,r]of CORPO)perla(x,y+su,r);
  const rot=s.fermo?0:t/1000*.12,ap=1+.10*fiato;for(const[a,r]of SPIRA)perla(Math.cos(a+rot)*r*ap,Math.sin(a+rot)*r*ap-.17+su,.0125);
  for(const k in N){const[x,y,r]=N[k];if(r)g.drawImage(SNODO,X+(x-r)*R,Y+(y+su-r)*R,2*r*R,2*r*R)}
  stella(g,X-.125*R,Y+(-.375+su)*R,.052*R,.1);stella(g,X+.125*R,Y+(-.375+su)*R,.052*R,-.1);
  const mx=X-.74*R,my=Y+(-.56+su)*R;g.fillStyle='#ffe49a';g.beginPath();g.moveTo(mx-.032*R,my-.1*R);g.lineTo(mx,my-.52*R);g.lineTo(mx,my-.1*R);g.fill();g.fillStyle='#a06d22';g.beginPath();g.moveTo(mx+.032*R,my-.1*R);g.lineTo(mx,my-.52*R);g.lineTo(mx,my-.1*R);g.fill();g.fillStyle='#e0b04a';g.fillRect(mx-.06*R,my-.115*R,.12*R,.024*R);
  const qx=.76,qy=-.58+su;stella(g,X+qx*R,Y+qy*R,.145*R,.12);for(let i=0;i<9;i++){const a=-Math.PI*.98+i*Math.PI*.105+.0,l=i%2?5:4;for(let j=0;j<l;j++)perla(qx+Math.cos(a)*(.19+j*.03),qy+Math.sin(a)*(.19+j*.03),.0085-j*.001)}
 }}

return Scena})();
