// Solo nella versione autonoma: niente cornici di altri siti, app senza rete, memoria che il telefono non svuota.
if(self!==top)document.documentElement.replaceChildren();
const prima=navigator.serviceWorker?.controller;navigator.serviceWorker?.addEventListener("controllerchange",()=>{if(prima&&!run&&$("fine").hidden&&!F.open)location.reload()}); // versione nuova: si ricarica, mai durante una sessione
navigator.serviceWorker?.register("sw.js").catch(()=>{});navigator.storage?.persist?.().catch(()=>{});
