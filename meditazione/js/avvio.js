// Apre la scheda Oggi e riprende una sessione rimasta a metà.
vai('oggi');
{const c=leggi('pp-corso',null),ora=Date.now(),sana=c&&c.dur>0&&c.ms>=0&&c.visto>0;
if(sana&&!c.pausa&&ora-c.visto<432e5){ // era in corso: il tempo è passato anche a schermo bloccato o ad app chiusa
 const via0=c.via??true;run={...c,via:via0,da:via0?Math.min(c.visto,ora):c.da,pausa:false,zitta:true};delete run.visto;
 if(fatti()>=run.dur){run.via=true;const id=finisci();avviso('La sessione è finita mentre l’app era chiusa.',()=>{togli(id);$('fine').hidden=true;vai('oggi')})}else{apri();sveglio()}}
else if(sana&&ora-c.visto<108e5){run={...c,via:c.via??true,pausa:true,att:c.pausa?c.att||0:Math.max(0,c.da-c.visto)};delete run.visto;run.sosp=true;apri()}else{scrivi('pp-corso',null);const m=c?.via?Math.floor(c.ms/60000):0; // in pausa da più di tre ore: i minuti fatti non si perdono
 if(m){const id=salva({t:c.visto,g:c.g,m,o:c.o,c:prossima(c.g)});avviso('Ho salvato '+minuti(m)+' della sessione interrotta.',()=>togli(id))}}}
// Benvenuto: solo alla prima apertura, e solo se non c'è già una sessione salvata o in corso.
function saluta(){$('ciao').hidden=true;scrivi('pp-visto',1)}
$('entra').onclick=()=>{saluta();tutto()};$('prova3').onclick=()=>{saluta();comincia(3)};
if(!leggi('pp-visto',0)&&!tutte().length&&!run){$('ciao').hidden=false;scenaC.misura()}
