/* =========================================================
   AGGIORNAMENTO DEL MENÙ SALVATO – Anfiteatro Caffè

   Il menù viene salvato nella memoria del browser
   (localStorage). Quando in index.html aggiungiamo prodotti
   o foto nuove in PRODOTTI_INIZIALI, il menù già salvato NON
   cambia da solo: questo file lo aggiorna, UNA VOLTA SOLA,
   senza cancellare le tue modifiche:

   - mette la foto ai prodotti che non ne hanno una
     (se hai caricato una tua foto, resta la tua);
   - rinomina "Analcolico della casa" in "Analcolico alla frutta"
     (solo se ha ancora il nome vecchio);
   - aggiunge i drink nuovi che mancano.

   Si collega in fondo a index.html, subito DOPO lo script
   principale (e prima degli altri):
     <script src="aggiornamento-menu.js"></script>
   ========================================================= */

(function () {
  "use strict";

  // Cambia questo nome se in futuro farai un altro aggiornamento:
  // così verrà eseguito di nuovo, una volta.
  const NOME_AGGIORNAMENTO = "anfiteatro_aggiornamento_foto_drink_1";

  if (localStorage.getItem(NOME_AGGIORNAMENTO)) return;           // già fatto
  if (typeof prodotti === "undefined" || typeof PRODOTTI_INIZIALI === "undefined") return;

  // Se non c'era un menù salvato, l'app sta già usando PRODOTTI_INIZIALI: niente da fare
  if (!localStorage.getItem("anfiteatro_prodotti")) {
    localStorage.setItem(NOME_AGGIORNAMENTO, "fatto");
    return;
  }

  let cambiato = false;

  PRODOTTI_INIZIALI.forEach(originale => {
    const salvato = prodotti.find(p => p.id === originale.id);

    if (!salvato) {
      // Prodotto nuovo (es. Americano, Vodka Lemon...): lo aggiungiamo
      // solo se è uno dei drink nuovi (id da 17 a 23), così non ripristiniamo
      // prodotti che il proprietario aveva eliminato apposta.
      if (originale.id >= 17 && originale.id <= 23) {
        prodotti.push(JSON.parse(JSON.stringify(originale)));
        cambiato = true;
      }
      return;
    }

    // Foto: solo se il prodotto non ne ha una
    if (!salvato.immagine && originale.immagine) {
      salvato.immagine = originale.immagine;
      cambiato = true;
    }
  });

  // Nome nuovo dell'analcolico, solo se non l'hai già cambiato tu
  const analcolico = prodotti.find(p => p.id === 8);
  if (analcolico && analcolico.nome === "Analcolico della casa") {
    analcolico.nome = "Analcolico alla frutta";
    cambiato = true;
  }

  if (cambiato) {
    try {
      localStorage.setItem("anfiteatro_prodotti", JSON.stringify(prodotti));
    } catch (errore) {
      return; // memoria piena: riproveremo alla prossima apertura
    }
    // Ridisegniamo la schermata aperta (funzioni di index.html, usate così come sono)
    const menuAperto = !document.getElementById("schermata-menu").classList.contains("nascosto");
    const adminAperto = !document.getElementById("schermata-admin").classList.contains("nascosto");
    if (menuAperto && typeof disegnaMenu === "function") disegnaMenu();
    if (adminAperto && typeof disegnaAdmin === "function") disegnaAdmin();
  }

  localStorage.setItem(NOME_AGGIORNAMENTO, "fatto");
})();
