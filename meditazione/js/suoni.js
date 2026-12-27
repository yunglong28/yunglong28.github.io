// Brani, campana e suono continuo.
// ---- canzoni: quelle dentro l'app, più quelle aggiunte (IndexedDB)
let mie=[];const BORDONE={titolo:'Suono continuo',bordone:1};
const brani=()=>[...BRANI,...mie,BORDONE];
const dbl=()=>new Promise((s,n)=>{const r=indexedDB.open('pp-canzoni',1);r.onupgradeneeded=()=>r.result.createObjectStore('c',{keyPath:'id',autoIncrement:true});r.onsuccess=()=>s(r.result);r.onerror=()=>n(r.error)});
const op=async(m,f)=>{const d=await dbl();return new Promise((s,n)=>{const t=d.transaction('c',m),r=f(t.objectStore('c'));t.oncomplete=()=>s(r.result);t.onerror=t.onabort=()=>n(t.error)})};
(async()=>{await pronta;try{mie=await op('readonly',c=>c.getAll())}catch{}tutto()})();

// ---- suoni: campana e suono continuo sono calcolati, non registrati
function wav(sec,sr,f){const n=sec*sr|0,b=new DataView(new ArrayBuffer(44+n*2)),s=(o,t)=>[...t].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));s(0,'RIFF');b.setUint32(4,36+n*2,true);s(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,sr,true);b.setUint32(28,sr*2,true);b.setUint16(32,2,true);b.setUint16(34,16,true);s(36,'data');b.setUint32(40,n*2,true);for(let i=0;i<n;i++)b.setInt16(44+i*2,Math.max(-1,Math.min(1,f(i/sr)))*32000,true);return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
const sn=(f,t)=>Math.sin(TAU*f*t),memo={};
const SUONI={campana:()=>wav(9,22050,t=>Math.min(1,t*160)*Math.min(1,(9-t)*2)*.34*(sn(220,t)*Math.exp(-t*.42)+.55*sn(221.3,t)*Math.exp(-t*.45)+.5*sn(596,t)*Math.exp(-t*.95)+.28*sn(1144,t)*Math.exp(-t*1.9)+.12*sn(1830,t)*Math.exp(-t*3.4))),
 bordone:()=>wav(60,16000,t=>{const e=(p,s)=>.5-.5*Math.cos(TAU*(t/p+s));return .15*Math.min(1,t/3,(60-t)/3)*(sn(110,t)+.8*sn(110.2,t)+.6*e(10,0)*sn(165,t)+.5*e(15,.3)*sn(220.1,t)+.35*e(30,.6)*sn(277.2,t)+.3*e(10,.5)*sn(330,t))}),
 muto:()=>wav(10,8000,()=>0)};
const suono=n=>memo[n]??=SUONI[n]();

const campana=new Audio,musica=new Audio;let lista=[],iC=0,url,rotti=0;
function brano(){if(url)URL.revokeObjectURL(url);url=null;const b=lista[iC%lista.length];musica.loop=!!b.bordone||!!b.muto||lista.length==1;musica.src=b.bordone?suono('bordone'):b.muto?suono('muto'):b.blob?(url=URL.createObjectURL(b.blob)):b.file;return musica.play().catch(e=>{if(!run||run.pausa||!b.titolo||e.name=='AbortError')return;if(e.name=='NotSupportedError'&&!b.bordone){ // file illeggibile: si passa al prossimo, o al silenzio se non ne resta nessuno
  avviso('Non riesco a leggere «'+b.titolo+'».'+(++rotti<lista.length?' Passo al prossimo brano.':' La sessione continua in silenzio.'));if(rotti<lista.length)iC++;else{lista=[{muto:1}];iC=0}return brano()}
  avviso('L’audio non parte. La sessione continua in silenzio.')})}
musica.onended=()=>{iC++;rotti=0;if(run&&!run.pausa)brano()};
const rintocco=()=>{campana.src=suono('campana');campana.play().catch(()=>{})};
// Schermo acceso durante la sessione. Se il telefono nega il blocco (o lo toglie) si richiede ogni 5 secondi; intanto un filmato nero e muto fa lo stesso lavoro.
let veglia=null,chiede=false,film=null,detto=false;
(async()=>{try{const v=document.createElement('video');v.src=URL.createObjectURL(await(await fetch('img/veglia.mp4')).blob());v.loop=v.playsInline=true;v.setAttribute('playsinline','');film=v}catch{}})();
const proietta=()=>film?film.paused?film.play():Promise.resolve():Promise.reject();
async function sveglio(){if(!run||run.pausa||document.hidden||chiede||veglia&&!veglia.released)return;chiede=true;
 try{if(!navigator.wakeLock)throw 0;const v=await navigator.wakeLock.request('screen');if(!run||run.pausa)v.release().catch(()=>{});else{veglia=v;film?.pause()}}
 catch{await proietta().catch(()=>{if(run&&!run.pausa&&!document.hidden&&!detto){detto=true;avviso('Non riesco a tenere acceso lo schermo. Il timer continua anche se si blocca.')}});if(!run||run.pausa)film?.pause()}chiede=false}
const dormi=()=>{veglia?.release?.().catch(()=>{});veglia=null;film?.pause()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(run)ricorda();return}passo();if(run&&!run.pausa){sveglio();if(musica.paused&&musica.src)musica.play().catch(()=>{})}manda();tutto()}); // una telefonata ferma la musica: al ritorno riparte
// Schermata di blocco e cuffie: il timer si mette in pausa solo dall'app, mai da lì, perché iOS può mandare quel comando da solo quando si blocca.
function comandi(){const m=navigator.mediaSession;if(!m)return;try{m.metadata=run?new MediaMetadata({title:'Meditazione',artist:'Maieutical Labs'}):null;m.playbackState=run?run.pausa?'paused':'playing':'none';m.setActionHandler('play',run?()=>{if(run&&!run.pausa)musica.play().catch(()=>{})}:null);m.setActionHandler('pause',run?()=>{}:null)}catch{}}
