// Il diario: una riga per sessione {t: istante, g: giorno, m: minuti, o: modo, c: citazione}. Si salva nell'account, con una copia sul telefono e una coda per quando manca la rete.
// Ogni riga che entra (memoria del telefono, account, copia ripristinata) passa da qui: se non è una sessione plausibile non entra.
const buona=r=>{if(!r||typeof r!='object'||!/^\d{4}-\d\d-\d\d$/.test(r.g)||isNaN(data(r.g))||gg(data(r.g))!=r.g||!(r.m>0&&r.m<=600)||!(r.t>0&&r.t<9e15))return null;return{t:+r.t,g:r.g,m:Math.round(r.m)||1,o:['silenzio','musica','mano'].includes(r.o)?r.o:'mano',c:String(r.c??'').slice(0,40)}};
const pulite=(R,vuote)=>{const n={};if(R&&typeof R=='object')for(const[id,r]of Object.entries(R)){const x=buona(r);if(/^[\w-]{1,60}$/.test(id)&&!(id in{})&&(x||vuote&&r===null))n[id]=x}return n};
let righe=pulite(leggi('pp-diario',{})),coda=pulite(leggi('pp-coda',{}),true),col=null,stato='locale'; // coda: id -> riga da salvare, o null da cancellare
const tutte=()=>Object.entries(righe).map(([id,r])=>({id,...r})).sort((a,b)=>a.t-b.t);
const tieni=()=>{const a=scrivi('pp-diario',righe),b=scrivi('pp-coda',coda);if(!(a&&b)&&!col)avviso('Il telefono non riesce a salvare: scarica una copia da Progressi.')};
let invio=false,negato=false;
async function manda(){if(!col||invio||negato)return;invio=true;try{for(const id of Object.keys(coda)){const r=coda[id];r?await col.doc(id).set(r):await col.doc(id).delete();if(coda[id]===r)delete coda[id];tieni()}stato='ok'}catch(e){stato=e?.code=='invalid_argument'?'locale':'errore';if(stato=='locale')negato=true}invio=false;nota();if(stato=='ok'&&Object.keys(coda).length)manda()}
function salva(r){const id='m'+r.t+Math.random().toString(36).slice(2,6);righe[id]=r;coda[id]=r;tieni();manda();tutto();return id}
function togli(id){delete righe[id];coda[id]=null;tieni();manda();tutto()}
(async()=>{await pronta;try{if(!window.claude?.use)return nota();const[db,u]=await Promise.all([claude.use('db'),claude.use('user')]);const id=await u?.id();if(!db||!id||await u.can('data.write')===false)return nota(); // chi non può scrivere tiene tutto sul dispositivo
 col=db.collection('data/users/'+id);
 col.onSnapshot(s=>{if(s.metadata.fromCache)return;const n={};for(const d of s.docs){const r=buona(d.data());if(r)n[d.id]=r}for(const k in coda){if(coda[k])n[k]=coda[k];else delete n[k]}righe=n;if(!negato)stato='ok';if(tutte().length)$('ciao').hidden=true;tieni();tutto();if(Object.keys(coda).length)manda()},()=>{stato='errore';nota()})}catch{stato='errore';nota()}})();
addEventListener('online',manda);
function nota(){$('salva').textContent=stato=='ok'?'Le tue sessioni sono salvate nel tuo account. Le ritrovi su ogni dispositivo.':stato=='errore'?'Le tue sessioni sono salvate su questo dispositivo. Le porto nel tuo account appena torna il collegamento.':'Le tue sessioni sono salvate solo su questo dispositivo. Ogni tanto scarica una copia.'}

const giorni=()=>{const m=new Map;for(const r of tutte())m.set(r.g,[...(m.get(r.g)||[]),r]);return m};
const fila=G=>{let s=oggi(),n=0;if(!G.has(s))s=sposta(s,-1);while(G.has(s)){n++;s=sposta(s,-1)}return n};
const cit=id=>CITAZIONI.find(c=>c.id==id);
// frasi ricevute, in ordine di arrivo e senza doppioni
const avute=()=>[...new Set(tutte().map(r=>r.c).filter(cit))];
const prossima=g=>{const d=tutte().find(r=>r.g==g&&cit(r.c));if(d)return d.c;const h=avute();return(CITAZIONI.find(c=>!h.includes(c.id))||CITAZIONI[giorni().size%CITAZIONI.length]).id};


// Copia di sicurezza: un file con tutte le righe. Il ripristino aggiunge, non cancella mai.
// Fuori da Claude la copia passa dal foglio Condividi del telefono o da un normale download.
const daSolo={save:async({filename,data})=>{const f=new File([data],filename,{type:'application/json'});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]}))return navigator.share({files:[f]});const a=el('a');a.href=URL.createObjectURL(f);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}};
let scarica=null;(async()=>{await pronta;try{scarica=window.claude?.use?await claude.use('downloads'):daSolo}catch{}if(vista=='progressi')tutto()})();
async function esporta(){try{await scarica.save({filename:'piccoli-protocolli-'+oggi()+'.json',data:JSON.stringify({app:'piccoli-protocolli',versione:1,righe},null,1)});avviso('Copia creata.')}catch{avviso('Copia non salvata.')}}
async function importa(file){let R;try{if(file.size<5e6)R=JSON.parse(await file.text()).righe}catch{}if(!R||typeof R!='object')return avviso('Questo file non è una copia dell’app.');
 let n=0;for(const[id,r]of Object.entries(pulite(R))){if(righe[id]||r.g>oggi())continue;righe[id]=coda[id]=r;n++}
 tieni();manda();tutto();avviso(n?sing(n,'sessione ripristinata','sessioni ripristinate')+'.':'Nessuna sessione nuova in questa copia.')}
