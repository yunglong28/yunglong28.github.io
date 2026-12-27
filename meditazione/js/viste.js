// Le tre schede: Oggi, Progressi, Citazioni.
const MODI={silenzio:'Silenzio',musica:'Musica',mano:'Aggiunta a mano'};
function migliore(G){let m=0,n=0,p='';for(const g of[...G.keys()].sort()){n=p&&sposta(p,1)==g?n+1:1;m=Math.max(m,n);p=g}return m}
function cartaCit(c,sopra){const b=bott(null,'card cit',()=>fCit(c));if(sopra)b.append(el('small',sopra));b.append(el('q',c.t),el('p',c.a+', '+c.o));return b}
function settimana(box,G,tocca){const o=oggi(),lun=sposta(o,-((data(o).getDay()+6)%7));box.replaceChildren(...INIZ.map((l,i)=>{const s=sposta(lun,i),si=G.has(s),e=el(tocca&&s<=o?'button':'span',l,(si?'si ':'')+(s==o?'og ':'')+(s>o?'fut':'')),q=(G.get(s)||[]).length,c=el('i',q>1?'×'+q:si?null:data(s).getDate());if(q==1)c.append(ico('ok'));e.append(c);if(s<=o){e.setAttribute('aria-label',lungo(s)+(si?', '+sing(q,'sessione','sessioni')+', '+minuti(somma(G.get(s))):', nessuna sessione'));if(tocca)e.onclick=()=>fGiorno(s)}return e}))}

// Sessioni e minuti: oggi e in tutto.
function totali(G){const T=tutte(),R=G.get(oggi())||[],b=$('totali');b.hidden=!T.length;b.replaceChildren(...[[T.length,T.length==1?'sessione':'sessioni'],[somma(T),somma(T)==1?'minuto in tutto':'minuti in tutto'],[somma(R),somma(R)==1?'minuto oggi':'minuti oggi']].map(([n,t])=>{const d=el('span');d.append(el('b',numero(n)),t);return d}));b.setAttribute('aria-label',sing(T.length,'sessione','sessioni')+', '+minuti(somma(T))+' in tutto. Oggi '+sing(R.length,'sessione','sessioni')+', '+minuti(somma(R))+'. Apri i progressi')}

// ---- viste
let vista='oggi',pref={m:'silenzio',d:10,b:0,i:0,prep:10,...leggi('pp-pref',{})};
if(!(pref.d>=1&&pref.d<=120))pref.d=10;if(!(pref.prep>=0&&pref.prep<=60))pref.prep=10;if(!(pref.i>=0))pref.i=0;if(!(pref.b>=0))pref.b=0;if(pref.m!='musica')pref.m='silenzio';
const tienipref=()=>{scrivi('pp-pref',pref);vOggi()};
const PREP=s=>s?s+' secondi':'Nessuna',CAMP=i=>i?'Ogni '+minuti(i):'Mai';
function vOggi(){const G=giorni(),f=fila(G),h=avute();$('data').textContent='Piccolo protocollo n. '+(tutte().length+1)+', '+lungo(oggi()).toLowerCase();$('serie').hidden=!f;$('serie').lastElementChild.textContent=f;$('serie').setAttribute('aria-label',sing(f,'giorno','giorni')+' di fila. Apri i progressi');settimana($('settimana'),G,true);totali(G);
 for(const b of $('modo').children)b.setAttribute('aria-pressed',b.dataset.m==pref.m);
 $('durata').firstElementChild.textContent=pref.d;$('durata').lastElementChild.textContent=pref.d==1?'minuto':'minuti';$('meno').disabled=pref.d<=1;$('piu').disabled=pref.d>=120;
 for(const b of $('rapide').children)b.setAttribute('aria-pressed',b.dataset.d==pref.d);
 $('r-suono').hidden=pref.m!='musica';$('r-suono').children[1].textContent=(brani()[pref.b]||brani()[0]).titolo;$('r-campana').children[1].textContent=CAMP(pref.i<pref.d?pref.i:0);$('r-prep').children[1].textContent=PREP(pref.prep);
 $('ultima').replaceChildren(...(h.length?[cartaCit(cit(h.at(-1)),G.has(oggi())?'Citazione di oggi':'Ultima citazione')]:[]))}
$('rapide').replaceChildren(...[5,10,15,20,30].map(d=>{const b=bott(d,'',()=>{pref.d=d;tienipref()});b.dataset.d=d;b.setAttribute('aria-label',minuti(d));return b}));
$('meno').onclick=()=>{pref.d=pref.d>10?Math.ceil(pref.d/5)*5-5:Math.max(1,pref.d-1);tienipref()};$('piu').onclick=()=>{pref.d=pref.d>=10?Math.min(120,Math.floor(pref.d/5)*5+5):pref.d+1;tienipref()};
for(const b of $('modo').children)b.onclick=()=>{pref.m=b.dataset.m;tienipref()};
$('serie').onclick=$('totali').onclick=()=>vai('progressi');

let mv=new Date(),tante=false;
function rigaSess(r,g){const d=el('div',null,'con'),b=bott(null,'',()=>fGiorno(r.g)),s=el('span',g?lungo(r.g):minuti(r.m));s.append(el('small',g?minuti(r.m)+', '+(MODI[r.o]||'').toLowerCase():MODI[r.o]||''));b.append(s);d.append(b);return d}
function vProg(){const G=giorni(),T=tutte(),A=mv.getFullYear(),M=mv.getMonth(),og=oggi(),tot=somma(T);
 $('numeri').replaceChildren(...[[numero(T.length),'Sessioni'],[numero(tot),'Minuti meditati'],[numero(G.size),'Giorni meditati'],[T.length?Math.round(tot/T.length):0,'Minuti a sessione, media'],[fila(G),'Serie attuale, giorni'],[migliore(G),'Serie migliore, giorni']].map(([n,t])=>{const d=el('div');d.append(el('b',n),el('span',t));return d}));
 $('mese').textContent=mv.toLocaleDateString('it-IT',{month:'long',year:'numeric'});const q=new Date();$('dopo').disabled=A==q.getFullYear()&&M==q.getMonth();
 const v=(new Date(A,M,1).getDay()+6)%7,n=new Date(A,M+1,0).getDate(),k=INIZ.map(x=>el('i',x));for(let i=0;i<v;i++)k.push(el('span'));
 for(let i=1;i<=n;i++){const s=gg(new Date(A,M,i)),si=G.has(s),c=(v+i-1)%7,b=bott(i,(si?'si ':'')+(s==og?'og ':'')+(si&&c>0&&i>1&&G.has(sposta(s,-1))?'pre ':'')+(si&&c<6&&i<n&&G.has(sposta(s,1))?'post':''),()=>fGiorno(s));if(si&&G.get(s).length>1)b.append(el('small','×'+G.get(s).length));b.disabled=s>og;b.setAttribute('aria-label',lungo(s)+(si?', '+sing(G.get(s).length,'sessione','sessioni')+', '+minuti(somma(G.get(s))):''));k.push(b)}
 $('griglia').replaceChildren(...k);
 const S=[...Array(7)].map((_,i)=>sposta(og,i-6)),V=S.map(s=>somma(G.get(s)||[])),mx=Math.max(10,...V);$('barre').replaceChildren(...S.map((s,i)=>{const d=el('div',null,V[i]?'':'zero'),b=el('i');for(let k=Math.ceil(V[i]/mx*8);k>0;k--)b.append(el('u'));d.append(el('b',V[i]||''),b,el('span',s==og?'Oggi':INIZ[(data(s).getDay()+6)%7]));d.setAttribute('aria-label',lungo(s)+', '+minuti(V[i]));return d}));
 const X=$('storico');X.replaceChildren();if(T.length){const R=[...T].sort((a,b)=>a.g<b.g?1:a.g>b.g?-1:b.t-a.t),c=el('div',null,'card righe');c.append(...R.slice(0,tante?R.length:5).map(r=>rigaSess(r,1)));X.append(el('h2','Sessioni','titolo'),c);if(R.length>5&&!tante)X.append(bott('Mostra tutte','secondo',()=>{tante=true;vProg()}));X.lastChild.style.marginTop=R.length>5&&!tante?'10px':''}
 nota();$('esporta').hidden=!scarica}
$('prima').onclick=()=>{mv=new Date(mv.getFullYear(),mv.getMonth()-1,1);vProg()};$('dopo').onclick=()=>{mv=new Date(mv.getFullYear(),mv.getMonth()+1,1);vProg()};
function vCit(){const h=avute(),n=CITAZIONI.length;$('quante').textContent=h.length?`${h.length} frasi ricevute su ${n}`.replace(/^1 frasi ricevute/,'1 frase ricevuta'):'Ogni puntino è una frase. Ne accendi una per ogni giorno in cui mediti.';spirale(h);
 if(h.length)$('elenco').replaceChildren(...h.reverse().map((i,k)=>cartaCit(cit(i),k?'':'La più recente')));else{const d=el('div',null,'card vuoto');d.append(el('h2','La prima arriva oggi'),el('p','Basta una meditazione di almeno un minuto.'),bott('Medita ora','primo',()=>vai('oggi')));$('elenco').replaceChildren(d)}}
const tutto=()=>({oggi:vOggi,progressi:vProg,citazioni:vCit})[vista]();
function vai(v){vista=v;for(const m of document.querySelectorAll('main'))m.hidden=m.id!=v;for(const b of document.querySelectorAll('nav button'))b.dataset.v==v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');if(v=='progressi'){mv=new Date();tante=false}tutto();$(v).scrollTop=0}
for(const b of document.querySelectorAll('nav button'))b.onclick=()=>vai(b.dataset.v);

// La spirale del ventre dell'acefalo: un puntino per citazione, d'oro quelle ricevute.
function spirale(h){const g=$('spira'),NS='http://www.w3.org/2000/svg';for(const c of[...g.querySelectorAll('circle')])c.remove();let a=1.2;CITAZIONI.forEach((_,i)=>{const r=9.2*a,c=document.createElementNS(NS,'circle'),id=h[i];c.setAttribute('cx',180+Math.cos(a)*r);c.setAttribute('cy',150+Math.sin(a)*r);c.setAttribute('r',id?(i==h.length-1?14:11):4.5);c.setAttribute('fill',id?'url(#perla)':'#4b4a38');if(id){c.setAttribute('class','si');c.setAttribute('role','button');c.setAttribute('tabindex',0);c.setAttribute('aria-label',cit(id).a);c.onclick=()=>fCit(cit(id));c.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();fCit(cit(id))}}}g.append(c);a+=31/Math.sqrt(r*r+85)})}
$('esporta').onclick=esporta;$('importa').onclick=()=>$('copia').click();
