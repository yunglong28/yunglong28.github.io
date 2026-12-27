// Funzioni di servizio: elementi, date, testo, avvisi.
const $=i=>document.getElementById(i),el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const ico=n=>{const N='http://www.w3.org/2000/svg',s=document.createElementNS(N,'svg'),u=document.createElementNS(N,'use');u.setAttribute('href','#i-'+n);s.append(u);return s};
const bott=(t,c,f)=>{const b=el('button',t,c);b.onclick=f;return b};
const leggi=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},scrivi=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const due=n=>String(n).padStart(2,'0'),gg=d=>`${d.getFullYear()}-${due(d.getMonth()+1)}-${due(d.getDate())}`,oggi=()=>gg(new Date()),data=s=>{const[a,m,g]=s.split('-');return new Date(a,m-1,g,12)};
const sposta=(s,n)=>{const d=data(s);d.setDate(d.getDate()+n);return gg(d)},lungo=s=>{const t=data(s).toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});return t[0].toUpperCase()+t.slice(1)};
const TAU=Math.PI*2,INIZ=['L','M','M','G','V','S','D'],somma=R=>R.reduce((s,r)=>s+r.m,0);
const numero=n=>n.toLocaleString('it-IT');
const sing=(n,a,b)=>n+' '+(n==1?a:b),minuti=n=>sing(n,'minuto','minuti'),orologio=s=>Math.floor(s/60)+':'+due(s%60);
let avT;function avviso(t,annulla){const a=$('avviso'),b=a.lastElementChild;a.firstElementChild.textContent=t;b.hidden=!annulla;b.onclick=()=>{a.hidePopover?.();annulla()};try{a.hidePopover();a.showPopover()}catch{}clearTimeout(avT);avT=setTimeout(()=>{try{a.hidePopover()}catch{}},annulla?7000:4000)}
// Si risolve quando tutti gli script sono caricati: chi legge dati all'avvio aspetta questa.
const pronta=new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}));
