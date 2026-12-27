// Solo nella versione autonoma: niente cornici di altri siti, app senza rete, memoria che il telefono non svuota.
if(self!==top)document.documentElement.replaceChildren();
navigator.serviceWorker?.register("sw.js").catch(()=>{});navigator.storage?.persist?.().catch(()=>{});
