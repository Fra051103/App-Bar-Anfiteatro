/* =========================================================
   EFFETTI VISIVI – Anfiteatro Caffè
   File separato: NON modifica le funzioni di index.html.

   Si collega nel <head> di index.html, DOPO style.css:
     <link rel="stylesheet" href="effetti.css">
     <script src="effetti.js"></script>
   Sta nel <head> (e non in fondo alla pagina) perché la
   schermata di caricamento deve comparire SUBITO, prima
   che si veda il resto della pagina.

   GRUPPI DI EFFETTI:
   [x] 1. All'apertura: caricamento con logo + macchina da scrivere
   [x] 2. Tema automatico in base all'ora + saluto
   [ ] 3. Animazioni allo scorrimento
   [ ] 4. Card dei prodotti
   [ ] 5. Carrello e ordini
   [ ] 6. Notifiche e feedback
   [ ] 7. Dettagli finali
   [x] 8. Pagina di dettaglio del prodotto (è nei file dettaglio.js e dettaglio.css)
   [ ] 9. Transizioni tra tutte le pagine
   [ ] 10. Altri effetti mentre si usa l'app

   PER PROVARE UN'ALTRA ORA: apri index.html?ora=20
   (oppure ?ora=8, ?ora=18.5 ...) e la pagina fa finta
   che siano quelle ore. Senza "?ora=" usa l'ora vera.
   ========================================================= */

// Tutto il codice sta dentro questa "scatola" (function () { ... })();
// così i nomi che usiamo qui non si scontrano con quelli di index.html.
(function () {
  "use strict";

  /* ---------- INTERRUTTORI: metti false per spegnere un effetto ---------- */
  const EFFETTI = {
    caricamento: true,          // 1. schermata di caricamento con logo
    macchinaDaScrivere: true,   // 1. testi scritti lettera per lettera
    temaAutomatico: true,       // 2. colori chiari di giorno, scuri la sera
    saluto: true                // 2. "Buongiorno ☕" / "Buon pomeriggio" / "Buonasera 🍸"
  };

  // Percorso del logo (lo spazio nel nome del file si scrive %20)
  const LOGO = "Design/logo%20bar.jpeg";

  // Se nel telefono/computer è attivo "riduci movimento", niente animazioni
  const RIDUCI_MOVIMENTO = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const html = document.documentElement;


  /* =========================================================
     AIUTANTI
     ========================================================= */

  // Aspetta un certo numero di millisecondi (da usare con "await")
  function aspetta(ms) {
    return new Promise(risolvi => setTimeout(risolvi, ms));
  }

  // Effetto MACCHINA DA SCRIVERE: scrive "testo" dentro "elemento" lettera per lettera.
  // Restituisce una Promise che finisce quando ha scritto tutto.
  async function scriviTesto(elemento, testo, velocita) {
    if (!elemento) return;
    velocita = velocita || 45; // millisecondi tra una lettera e l'altra

    // Con "riduci movimento" scriviamo tutto subito
    if (RIDUCI_MOVIMENTO || !EFFETTI.macchinaDaScrivere) {
      elemento.textContent = testo;
      return;
    }

    // Blocchiamo l'altezza, così la pagina non "salta" mentre il testo cresce
    elemento.style.minHeight = elemento.offsetHeight + "px";
    elemento.classList.add("fx-scrittura"); // mostra il cursore lampeggiante
    elemento.textContent = "";

    const lettere = Array.from(testo); // Array.from gestisce bene anche le emoji
    let scritto = "";
    for (const lettera of lettere) {
      // Se nel frattempo l'app ha cambiato il testo da sola, ci fermiamo
      if (elemento.textContent !== scritto) break;
      scritto += lettera;
      elemento.textContent = scritto;
      await aspetta(lettera === " " ? velocita / 2 : velocita);
    }

    elemento.classList.remove("fx-scrittura");
    elemento.style.minHeight = "";
  }

  // Restituisce la schermata che si vede in questo momento
  function schermataVisibile() {
    return ["schermata-login", "schermata-menu", "schermata-admin"]
      .map(id => document.getElementById(id))
      .find(s => s && !s.classList.contains("nascosto"));
  }


  /* =========================================================
     GRUPPO 1 – ALL'APERTURA
     ========================================================= */

  // Appena il file viene letto (prima che la pagina si veda),
  // aggiungiamo una classe che tiene nascosta la pagina sotto il caricamento.
  const usaCaricamento = EFFETTI.caricamento && !RIDUCI_MOVIMENTO;
  if (usaCaricamento) {
    html.classList.add("fx-in-caricamento");
    // Sicurezza: se qualcosa va storto, dopo 6 secondi la pagina si mostra comunque
    setTimeout(() => html.classList.remove("fx-in-caricamento"), 6000);
  }

  // Promise che finisce quando la pagina ha caricato tutto (immagini, font...)
  function paginaCaricata() {
    if (document.readyState === "complete") return Promise.resolve();
    return new Promise(risolvi => window.addEventListener("load", risolvi, { once: true }));
  }

  // Crea e gestisce la schermata di caricamento
  async function mostraCaricamento() {
    // 1) Costruiamo la schermata
    const schermata = document.createElement("div");
    schermata.className = "fx-caricamento";
    schermata.setAttribute("role", "status");
    schermata.setAttribute("aria-label", "Caricamento in corso");
    schermata.innerHTML = `
      <div class="fx-caricamento-centro">
        <img class="fx-logo" src="${LOGO}" alt="Anfiteatro Caffè">
        <p class="fx-benvenuto"></p>
        <div class="fx-barra"><div class="fx-barra-piena"></div></div>
      </div>
    `;
    document.body.appendChild(schermata);

    // Se il logo non si trova, al suo posto scriviamo il nome del locale
    const logo = schermata.querySelector(".fx-logo");
    logo.addEventListener("error", () => {
      const nome = document.createElement("div");
      nome.className = "fx-logo-testo";
      nome.textContent = "Anfiteatro Caffè";
      logo.replaceWith(nome);
    });

    // 2) La barra avanza da sola fino al 90% mentre aspettiamo
    const barra = schermata.querySelector(".fx-barra-piena");
    let avanzamento = 0;
    const timerBarra = setInterval(() => {
      avanzamento += (0.9 - avanzamento) * 0.12; // rallenta avvicinandosi al 90%
      barra.style.transform = `scaleX(${avanzamento})`;
    }, 120);

    // 3) Scriviamo il benvenuto lettera per lettera (dopo che il logo è apparso)
    const scrittura = aspetta(500).then(() =>
      scriviTesto(schermata.querySelector(".fx-benvenuto"), "Benvenuti all'Anfiteatro Caffè", 55)
    );

    // 4) Aspettiamo: pagina caricata + testo scritto + almeno 1,8 secondi.
    //    Ma mai più di 5 secondi, anche con una connessione lenta.
    await Promise.race([
      Promise.all([paginaCaricata(), scrittura, aspetta(1800)]),
      aspetta(5000)
    ]);

    // 5) Barra al 100%, poi la schermata sparisce con una dissolvenza
    clearInterval(timerBarra);
    barra.style.transform = "scaleX(1)";
    await aspetta(400);

    schermata.classList.add("fx-esce");
    html.classList.remove("fx-in-caricamento");
    await aspetta(650);
    schermata.remove();
  }

  // Dopo il caricamento: il sottotitolo della schermata visibile
  // (es. "Benvenuto! Accedi per ordinare") viene riscritto a macchina.
  // Il testo è lo STESSO che c'è già: cambia solo il modo in cui compare.
  function scriviSottotitolo() {
    const schermata = schermataVisibile();
    const sottotitolo = schermata && schermata.querySelector("header p:not(.fx-saluto)");
    if (sottotitolo && sottotitolo.textContent.trim()) {
      scriviTesto(sottotitolo, sottotitolo.textContent.trim(), 40);
    }
  }


  /* =========================================================
     GRUPPO 2 – TEMA AUTOMATICO IN BASE ALL'ORA
     Due "tavolozze" di colori: GIORNO (chiara e calda) e
     SERA (blu scuro e verde intenso). Al tramonto e all'alba
     i colori si MESCOLANO poco a poco, minuto per minuto.
     Ogni colore è [rosso, verde, blu] oppure
     [rosso, verde, blu, trasparenza] (trasparenza da 0 a 1).
     ========================================================= */
  const PALETTE_GIORNO = {
    "sfondo":        [250, 246, 238],        // crema caldo
    "sfondo-2":      [240, 231, 216],        // crema più scuro (in basso)
    "superficie":    [255, 255, 255],        // card, carrello, finestre
    "testo":         [30, 42, 61],           // testo normale
    "testo-2":       [94, 106, 128],         // testo secondario
    "titoli":        [15, 30, 61],           // blu scuro del logo
    "accento":       [31, 122, 77],          // verde del logo (bottoni)
    "accento-testo": [255, 255, 255],        // testo sopra i bottoni verdi
    "verde-testo":   [31, 122, 77],          // prezzi e saluto
    "linea":         [226, 217, 201],        // linee sottili
    "errore":        [184, 50, 39],
    "bagliore":      [46, 158, 79, 0],       // di giorno niente bagliore
    "ombra":         [15, 30, 61, 0.10],
    "foto-sfondo":   [31, 122, 77, 0.10],
    "velo":          [15, 30, 61, 0.45]      // sfondo dietro le finestre
  };

  const PALETTE_SERA = {
    "sfondo":        [8, 18, 38],            // blu notte
    "sfondo-2":      [15, 32, 66],           // blu del logo
    "superficie":    [19, 38, 74],
    "testo":         [232, 238, 246],
    "testo-2":       [159, 176, 200],
    "titoli":        [238, 244, 255],
    "accento":       [36, 140, 72],          // verde intenso
    "accento-testo": [255, 255, 255],
    "verde-testo":   [111, 208, 140],        // verde chiaro, leggibile sul blu
    "linea":         [34, 54, 92],
    "errore":        [255, 138, 128],
    "bagliore":      [111, 208, 140, 0.55],  // la sera i titoli "brillano"
    "ombra":         [0, 0, 0, 0.35],
    "foto-sfondo":   [111, 208, 140, 0.14],
    "velo":          [4, 9, 20, 0.70]
  };

  // L'ora attuale come numero con la virgola (es. 18:30 → 18.5).
  // Con ?ora=20 nell'indirizzo possiamo provare un'altra ora.
  function oraAttuale() {
    const prova = new URLSearchParams(window.location.search).get("ora");
    if (prova !== null && !isNaN(parseFloat(prova))) return parseFloat(prova) % 24;
    const adesso = new Date();
    return adesso.getHours() + adesso.getMinutes() / 60;
  }

  // Quanto è "sera" da 0 (pieno giorno) a 1 (piena sera):
  //  07:00–17:00 giorno · 17:00–19:30 tramonto graduale
  //  19:30–05:30 sera   · 05:30–07:00 alba graduale
  function quantoESera(ora) {
    if (ora >= 7 && ora < 17) return 0;
    if (ora >= 17 && ora < 19.5) return (ora - 17) / 2.5;
    if (ora >= 5.5 && ora < 7) return 1 - (ora - 5.5) / 1.5;
    return 1;
  }

  // Mescola due colori: t=0 → primo colore, t=1 → secondo colore
  function mescola(a, b, t) {
    return a.map((valore, i) => valore + (b[i] - valore) * t);
  }

  // Trasforma [r, g, b] o [r, g, b, a] in testo CSS
  function inCss(c) {
    const [r, g, b] = c.map(Math.round);
    return c.length === 4 ? `rgba(${r}, ${g}, ${b}, ${c[3].toFixed(2)})` : `rgb(${r}, ${g}, ${b})`;
  }

  // Colore della barra del browser sul telefono
  let metaColoreBarra = null;

  function applicaTema() {
    const t = quantoESera(oraAttuale());

    // Scriviamo ogni colore come variabile CSS: --fx-sfondo, --fx-testo, ...
    for (const nome in PALETTE_GIORNO) {
      html.style.setProperty("--fx-" + nome, inCss(mescola(PALETTE_GIORNO[nome], PALETTE_SERA[nome], t)));
    }
    html.classList.add("fx-tema");
    html.classList.toggle("fx-sera", t >= 0.5); // utile per piccoli ritocchi solo serali

    if (!metaColoreBarra && document.head) {
      metaColoreBarra = document.createElement("meta");
      metaColoreBarra.name = "theme-color";
      document.head.appendChild(metaColoreBarra);
    }
    if (metaColoreBarra) {
      metaColoreBarra.content = inCss(mescola(PALETTE_GIORNO["sfondo"], PALETTE_SERA["sfondo"], t));
    }
  }

  // Applichiamo il tema SUBITO (prima che la pagina si veda), poi ogni minuto
  if (EFFETTI.temaAutomatico) {
    applicaTema();
    setInterval(applicaTema, 60 * 1000);
  }


  /* ---------- SALUTO CHE CAMBIA DA SOLO ---------- */
  function testoSaluto(ora) {
    if (ora >= 5 && ora < 13) return "Buongiorno ☕";
    if (ora >= 13 && ora < 18) return "Buon pomeriggio";
    return "Buonasera 🍸";
  }

  // Mette una piccola riga di saluto sopra ogni titolo delle intestazioni
  function aggiungiSaluti() {
    document.querySelectorAll("header h1").forEach(titolo => {
      const prima = titolo.previousElementSibling;
      if (prima && prima.classList.contains("fx-saluto")) return; // c'è già
      const saluto = document.createElement("div");
      saluto.className = "fx-saluto";
      saluto.textContent = testoSaluto(oraAttuale());
      titolo.before(saluto);
    });
  }

  // Ogni minuto controlla se il saluto deve cambiare; se sì, cambia con una dissolvenza
  function aggiornaSaluti() {
    const nuovo = testoSaluto(oraAttuale());
    document.querySelectorAll(".fx-saluto").forEach(saluto => {
      if (saluto.textContent === nuovo) return;
      saluto.classList.add("fx-saluto-cambia");          // sparisce...
      setTimeout(() => {
        saluto.textContent = nuovo;                       // ...cambia testo...
        saluto.classList.remove("fx-saluto-cambia");      // ...e ricompare
      }, 350);
    });
  }


  /* =========================================================
     AVVIO
     "DOMContentLoaded" = quando la pagina e gli script di
     index.html sono pronti.
     ========================================================= */
  document.addEventListener("DOMContentLoaded", async () => {
    if (EFFETTI.saluto) {
      aggiungiSaluti();
      setInterval(aggiornaSaluti, 60 * 1000);
    }

    if (usaCaricamento) await mostraCaricamento();
    scriviSottotitolo();

    // Avvisiamo gli altri gruppi di effetti che la pagina è pronta
    document.dispatchEvent(new CustomEvent("fx:pronto"));
  });

})();
