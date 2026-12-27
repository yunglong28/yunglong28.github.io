// La sessione. Conta l'orologio vero, quindi regge se il telefono sospende la pagina.
// Durante la preparazione "da" è nel futuro.
let run=null,ultimoS=0,quieteT;const S=$('sess');
const fatti=()=>run?run.ms+(run.pausa?0:Math.max(0,Date.now()-run.da)):0;
const attesa=()=>run&&!run.via?Math.max(0,run.pausa?run.att:run.da-Date.now()):0;
const ricorda=()=>scrivi('pp-corso',run&&{...run,ms:fatti(),visto:Date.now()});
function audio(muto){const B=brani();if(run.o=='musica'&&!muto){const s=B[pref.b]||B[0];lista=s.bordone?[s]:[...B.slice(pref.b),...B.slice(0,pref.b)].filter(b=>!b.bordone)}else lista=[{muto:1}];iC=0;brano()}
function mostraCtl(){S.classList.remove('quiete');clearTimeout(quieteT);if(run&&!run.pausa&&run.via)quieteT=setTimeout(()=>S.classList.add('quiete'),5000)}
// Se iOS ha chiuso e riaperto la pagina, il suono riparte solo dopo un tocco.
S.addEventListener('click',()=>{if(run&&!run.pausa&&run.zitta){run.zitta=false;campana.src=suono('muto');campana.play().catch(()=>{});audio(!run.via);sveglio();passo()}});
S.addEventListener('pointerdown',mostraCtl);S.addEventListener('focusin',mostraCtl);
function apri(){S.hidden=false;$('fine').hidden=true;S.classList.toggle('ferma',run.pausa);$('s-nome').textContent=run.o=='musica'?(brani()[pref.b]||brani()[0]).titolo:'Silenzio';$('s-modo').textContent='Piccolo protocollo n. '+(tutte().length+1);scenaS.misura();$('pausa').querySelector('use').setAttribute('href',run.pausa?'#i-play':'#i-pausa');$('pausa').setAttribute('aria-label',run.pausa?'Riprendi':'Pausa');mostraCtl();comandi();passo()}
function via(){run.via=true;run.da=Math.min(run.da,Date.now());rintocco();if(run.o=='musica')audio();ricorda();mostraCtl()}
$('inizia').onclick=()=>comincia(pref.d);
function comincia(min){run={o:pref.m,dur:min*60000,int:pref.i<min?pref.i*60000:0,ms:0,da:Date.now()+pref.prep*1000,pausa:false,g:oggi(),via:false,riga:SOGLIA[tutte().length%SOGLIA.length]};campana.src=suono('muto');campana.play().catch(()=>{});suono('campana');audio(true);sveglio();if(!pref.prep)via();ricorda();apri()}
$('salta').onclick=()=>{if(run.pausa)riprendi();run.da=Date.now();via();passo()};
function ferma(){if(!run||run.pausa)return;run.att=attesa();run.ms=fatti();run.pausa=true;musica.pause();campana.pause();dormi();ricorda();apri()}
function riprendi(){if(!campana.src){campana.src=suono('muto');campana.play().catch(()=>{})} // dopo una riapertura iOS vuole un tocco anche per la campana
 run.da=Date.now()+(run.via?0:run.att||0);run.pausa=run.sosp=run.zitta=false;musica.src?musica.play().catch(()=>{}):audio(!run.via);sveglio();ricorda();apri()}
$('pausa').onclick=()=>run.pausa?riprendi():ferma();
$('tempo').onclick=()=>{const c=S.classList.toggle('cela');$('tempo').setAttribute('aria-pressed',c);$('tempo').setAttribute('aria-label',c?'Mostra il tempo':'Nascondi il tempo')};
$('esci').onclick=()=>{const prima=run.pausa;ferma();const m=Math.floor(fatti()/60000);let scelto=false;const f=g=>()=>{scelto=true;chiudi();g()};
 foglio('Terminare la sessione?',[el('p',m?`Hai meditato ${minuti(m)}. Puoi salvarli nel calendario.`:'Le sessioni sotto il minuto non vengono salvate.','t'),bott('Continua la sessione','primo',f(riprendi)),...(m?[bott('Termina e salva '+minuti(m),'secondo',f(()=>finisci(m)))]:[]),bott(m?'Elimina la sessione':'Esci','secondo rosso',f(()=>{spegni();S.hidden=true;tutto()}))],()=>{if(!scelto&&!prima&&run)riprendi()})};
function spegni(){run=null;clearTimeout(quieteT);musica.pause();dormi();comandi();scrivi('pp-corso',null)}
function finisci(m){m=m||Math.max(1,Math.round(run.dur/60000));const g=run.g,o=run.o,c=prossima(g);if(F.open){allaChiusura=null;chiudi()}spegni();rintocco();const T0=tutte().length+1;const id=salva({t:Date.now(),g,m,o,c});const G=giorni(),f=fila(G);
 $('f-min').textContent=minuti(m)+(m==1?' completato':' completati');$('f-n').textContent='Piccolo protocollo n. '+T0;const R=G.get(g),T=tutte();$('f-serie').textContent=(R.length>1?R.length+' sessioni in questo giorno, '+minuti(somma(R))+'.\n':'')+sing(f,'giorno','giorni')+' di fila.\nIn tutto '+sing(T.length,'sessione','sessioni')+' e '+minuti(somma(T))+'.';settimana($('f-sett'),G);$('f-cit').replaceChildren(cartaCit(cit(c),'Citazione di oggi'));$('fine').hidden=false;S.hidden=true;$('fine').firstElementChild.scrollTop=0;scenaF.misura();return id}
function passo(){if(!run||S.hidden)return;if(!run.via&&!run.pausa&&Date.now()>=run.da)via();const prep=!run.via,f=fatti();
 $('salta').hidden=!prep;$('resta').textContent=prep?Math.ceil(attesa()/1000):orologio(Math.max(0,Math.ceil((run.dur-f)/1000)));$('s-stato').textContent=run.pausa?(run.sosp?'Sessione in sospeso':'In pausa'):prep?run.riga||'Trova una posizione comoda.':run.zitta?'Tocca lo schermo per riattivare il suono.':'';
 
 if(run.pausa)return;if(f>=run.dur)return finisci();
 if(run.int&&run.via){const k=Math.floor(f/run.int);if(k>(run.k||0)){run.k=k;if(f%run.int<3000&&run.dur-f>5000)rintocco()}}
 if(Date.now()-ultimoS>5000){ultimoS=Date.now();ricorda();sveglio()}}
let giornoVisto=oggi();setInterval(()=>{passo();if(giornoVisto!=oggi()){giornoVisto=oggi();if(!F.open)tutto()}},250);musica.ontimeupdate=passo;
$('f-ok').onclick=()=>{campana.pause();$('fine').hidden=true;vai('oggi')};


// ---- le tre scene. Si disegna solo quella che si vede.
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,quota=()=>run?Math.min(1,fatti()/run.dur):0;
const scenaO=new Scena($('cielo'),()=>({p:0,oriz:.93,raggio:.33,cy:.56,fermo:calmo})),
 scenaS=new Scena($('sole'),()=>{const q=quota();return{p:Math.round(q*400)/400,giro:q,oriz:.68,raggio:.27,cy:.425,fermo:calmo||run?.pausa}}),
 scenaC=new Scena($('alba'),()=>innerHeight<620?{p:0,oriz:.47,raggio:.19,cy:.29,fermo:calmo}:{p:0,oriz:.60,raggio:.24,cy:.35,fermo:calmo}),
 scenaF=new Scena($('compiuto'),()=>({nudo:1,p:1,oriz:1.2,raggio:.45,cy:.52,fermo:calmo}));
let ultimoF=0; // 30 immagini al secondo bastano, e la batteria ringrazia
(function disegna(t=0){if(!document.hidden&&t-ultimoF>30){ultimoF=t;if(!$('ciao').hidden&&S.hidden)scenaC.disegna(t);else if(!S.hidden)scenaS.disegna(t||0);else if(!$('fine').hidden)scenaF.disegna(t||0);else if(vista=='oggi'&&!F.open)scenaO.disegna(t||0)}requestAnimationFrame(disegna)})();
