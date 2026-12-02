/* =========================================================
   ABBELLIMENTI E AUTOMATISMI – Anfiteatro Caffè

   Questo file AGGIUNGE effetti e piccole comodità all'app,
   SENZA modificare le funzioni che ci sono in index.html.
   Si limita a "osservare" la pagina e a reagire.

   Cosa fa:
   1. Schermata di benvenuto all'apertura ("Benvenuti")
   2. Tavolo compilato da solo dal link (es. index.html?tavolo=5)
   3. Messaggio di saluto in base all'ora quando entri nel menù
   4. Categoria scelta in automatico in base all'ora
   5. Schermate che compaiono con una dissolvenza
   6. Prodotti che entrano uno dopo l'altro quando cambi categoria
   7. Il prodotto "vola" nel carrello quando premi +
   8. Il totale del carrello "pulsa" quando cambia
   9. Piccola vibrazione sul telefono quando aggiungi un prodotto

   Per spegnere un effetto, metti "false" qui sotto.
   ========================================================= */

const IMPOSTAZIONI = {
  mostraBenvenuto: false,        // 1. schermata "Benvenuti" (spenta: ora c'è il caricamento di effetti.js)
  tavoloDalLink: true,           // 2. ?tavolo=5 nel link
  salutoInBaseAllOra: false,     // 3. "Buonasera, Marco!" (spento: ora il saluto è in effetti.js)
  categoriaInBaseAllOra: true,   // 4. di sera apre gli Aperitivi
  animazioni: true,              // 5, 6, 7, 8
  vibrazione: true               // 9
};

// Se nel telefono è attiva l'opzione "riduci movimento", niente animazioni
const MOVIMENTO_RIDOTTO = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ANIMAZIONI_ATTIVE = IMPOSTAZIONI.animazioni && !MOVIMENTO_RIDOTTO;


/* ---------- AIUTANTI ---------- */

// Restituisce "Buongiorno", "Buon pomeriggio" o "Buonasera" in base all'ora
function salutoDellOra() {
  const ora = new Date().getHours();
  if (ora >= 5 && ora < 13) return "Buongiorno";
  if (ora >= 13 && ora < 18) return "Buon pomeriggio";
  return "Buonasera";
}

// Fa ripartire un'animazione CSS: toglie la classe e la rimette
function rifaiAnimazione(elemento, classe) {
  elemento.classList.remove(classe);
  void elemento.offsetWidth; // trucco: obbliga il browser a "accorgersene"
  elemento.classList.add(classe);
}

// Mostra un messaggio a fumetto in alto che sparisce da solo
function mostraMessaggio(testo, durata) {
  const div = document.createElement("div");
  div.className = "messaggio-benvenuto";
  div.textContent = testo;
  document.body.appendChild(div);
  setTimeout(() => div.classList.add("sparisci"), durata || 3000);
  setTimeout(() => div.remove(), (durata || 3000) + 500);
}


/* =========================================================
   1. SCHERMATA DI BENVENUTO
   Compare all'apertura (una volta per sessione del browser)
   e si chiude toccandola o da sola dopo qualche secondo.
   ========================================================= */
function mostraSchermataBenvenuto() {
  if (!IMPOSTAZIONI.mostraBenvenuto) return;
  if (sessionStorage.getItem("anfiteatro_benvenuto_visto")) return; // già vista

  const schermata = document.createElement("div");
  schermata.className = "benvenuto";
  schermata.innerHTML = `
    <div class="benvenuto-contenuto">
      <div class="benvenuto-icone">☕ 🍹 🍸</div>
      <p class="benvenuto-ora">${salutoDellOra()}</p>
      <h1 class="benvenuto-titolo">Benvenuti</h1>
      <p class="benvenuto-locale">all'Anfiteatro Caffè</p>
      <div class="benvenuto-linea"></div>
      <p class="benvenuto-testo">Sfoglia il menù, scegli dal tuo tavolo<br>e ordina con un tocco.</p>
      <button class="btn btn-verde benvenuto-entra">Entra</button>
    </div>
  `;
  document.body.appendChild(schermata);

  function chiudi() {
    if (schermata.classList.contains("chiusura")) return; // già in chiusura
    schermata.classList.add("chiusura");
    sessionStorage.setItem("anfiteatro_benvenuto_visto", "si");
    setTimeout(() => schermata.remove(), 700);
  }

  schermata.addEventListener("click", chiudi);   // tocco ovunque = entra
  setTimeout(chiudi, 4500);                       // oppure si chiude da sola
}


/* =========================================================
   2. TAVOLO DAL LINK
   Se apri "index.html?tavolo=5" (per esempio da un QR code
   sul tavolo), il campo "Numero del tavolo" si riempie da solo.
   ========================================================= */
function compilaTavoloDalLink() {
  if (!IMPOSTAZIONI.tavoloDalLink) return;
  const tavolo = new URLSearchParams(window.location.search).get("tavolo");
  const campo = document.getElementById("tavolo");
  if (tavolo && campo && /^[0-9]+$/.test(tavolo)) {
    campo.value = tavolo;
  }
}


/* =========================================================
   3 + 4 + 5. QUANDO CAMBIA SCHERMATA
   Osserviamo le tre schermate: quando una perde la classe
   "nascosto" vuol dire che è appena comparsa.
   ========================================================= */
let salutoGiaMostrato = false;
let categoriaGiaScelta = false;

function quandoCompareUnaSchermata(schermata) {
  // 5. Dissolvenza della schermata
  if (ANIMAZIONI_ATTIVE) rifaiAnimazione(schermata, "schermata-entra");

  // Se torni al login, al prossimo ingresso il saluto si rivede
  if (schermata.id === "schermata-login") salutoGiaMostrato = false;

  if (schermata.id !== "schermata-menu") return;

  // 4. Categoria in base all'ora (solo la prima volta che apri il menù)
  if (IMPOSTAZIONI.categoriaInBaseAllOra && !categoriaGiaScelta) {
    categoriaGiaScelta = true;
    const ora = new Date().getHours();
    let categoria = null;
    if (ora >= 17 && ora < 21) categoria = "Aperitivi";
    else if (ora >= 21 || ora < 4) categoria = "Cocktail";
    // "cambiaCategoria" è una funzione di index.html: la usiamo, non la modifichiamo
    if (categoria && typeof cambiaCategoria === "function" && CATEGORIE.includes(categoria)) {
      cambiaCategoria(categoria);
    }
  }

  // 3. Saluto con il nome (solo clienti, una volta per ingresso)
  if (IMPOSTAZIONI.salutoInBaseAllOra && !salutoGiaMostrato &&
      typeof utente !== "undefined" && utente && !utente.proprietario) {
    salutoGiaMostrato = true;
    // Aspettiamo che la schermata di benvenuto si sia chiusa
    // (o la schermata di caricamento di effetti.js, che usa la classe "fx-in-caricamento")
    const attesa = document.querySelector(".benvenuto") ? 5000
                 : document.documentElement.classList.contains("fx-in-caricamento") ? 4000
                 : 400;
    setTimeout(() => mostraMessaggio(salutoDellOra() + ", " + utente.nome + "! 👋 Buona scelta"), attesa);
  }
}

function osservaSchermate() {
  ["schermata-login", "schermata-menu", "schermata-admin"].forEach(id => {
    const schermata = document.getElementById(id);
    if (!schermata) return;

    const osservatore = new MutationObserver(cambiamenti => {
      cambiamenti.forEach(c => {
        const primaEraNascosta = (c.oldValue || "").includes("nascosto");
        const oraSiVede = !schermata.classList.contains("nascosto");
        if (primaEraNascosta && oraSiVede) quandoCompareUnaSchermata(schermata);
      });
    });
    // Guardiamo solo i cambi della classe, ricordando com'era prima
    osservatore.observe(schermata, { attributes: true, attributeFilter: ["class"], attributeOldValue: true });
  });

  // Se all'apertura sei già dentro al menù (login ricordato), facciamolo subito
  const menu = document.getElementById("schermata-menu");
  if (menu && !menu.classList.contains("nascosto")) quandoCompareUnaSchermata(menu);
}


/* =========================================================
   6. PRODOTTI CHE ENTRANO UNO DOPO L'ALTRO
   Solo quando cambi categoria (non a ogni + o −,
   altrimenti l'elenco "ballerebbe" a ogni tocco).
   ========================================================= */
let ultimaCategoriaAnimata = null;

function osservaListaProdotti() {
  const lista = document.getElementById("lista-prodotti");
  if (!lista || !ANIMAZIONI_ATTIVE) return;

  new MutationObserver(() => {
    if (typeof categoriaAttiva === "undefined" || categoriaAttiva === ultimaCategoriaAnimata) return;
    ultimaCategoriaAnimata = categoriaAttiva;

    lista.querySelectorAll(".prodotto").forEach((prodotto, i) => {
      prodotto.style.animationDelay = (i * 70) + "ms"; // uno dopo l'altro
      prodotto.classList.add("prodotto-entra");
    });
  }).observe(lista, { childList: true });
}


/* =========================================================
   7 + 9. IL PRODOTTO "VOLA" NEL CARRELLO + VIBRAZIONE
   Ascoltiamo i tocchi su tutta la pagina PRIMA che parta
   la funzione "aggiungi" di index.html, così possiamo
   misurare dov'era il prodotto prima che venga ridisegnato.
   ========================================================= */
function attivaVoloNelCarrello() {
  document.addEventListener("click", evento => {
    const bottonePiu = evento.target.closest(".piu");
    if (!bottonePiu) return;

    // 9. Vibrazione breve (solo sui telefoni che la supportano)
    if (IMPOSTAZIONI.vibrazione && navigator.vibrate) navigator.vibrate(15);

    if (!ANIMAZIONI_ATTIVE) return;

    const prodotto = bottonePiu.closest(".prodotto");
    const foto = prodotto && prodotto.querySelector(".foto");
    const destinazione = document.getElementById("totale");
    if (!foto || !destinazione) return;

    // Dove parte e dove arriva
    const partenza = foto.getBoundingClientRect();
    const arrivo = destinazione.getBoundingClientRect();

    // Una copia della foto/emoji che vola
    const volante = document.createElement("div");
    volante.className = "volo-carrello";
    volante.innerHTML = foto.innerHTML;
    volante.style.left = partenza.left + "px";
    volante.style.top = partenza.top + "px";
    volante.style.width = partenza.width + "px";
    volante.style.height = partenza.height + "px";
    document.body.appendChild(volante);

    const dx = arrivo.left + arrivo.width / 2 - (partenza.left + partenza.width / 2);
    const dy = arrivo.top + arrivo.height / 2 - (partenza.top + partenza.height / 2);

    // Animazione: sale un po', poi scende rimpicciolendosi fino al totale
    volante.animate([
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 80}px) scale(0.7)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.2)`, opacity: 0.3 }
    ], { duration: 650, easing: "ease-in-out" }).onfinish = () => volante.remove();
  }, true); // "true" = ascolta prima degli altri
}


/* =========================================================
   8. IL TOTALE "PULSA" QUANDO CAMBIA
   ========================================================= */
function osservaTotale() {
  const totale = document.getElementById("totale");
  if (!totale || !ANIMAZIONI_ATTIVE) return;

  let valorePrecedente = totale.textContent;
  new MutationObserver(() => {
    if (totale.textContent === valorePrecedente) return; // non è cambiato davvero
    valorePrecedente = totale.textContent;
    // Aspettiamo che il prodotto "volante" arrivi, poi pulsiamo
    setTimeout(() => rifaiAnimazione(totale, "totale-pulsa"), 450);
  }).observe(totale, { childList: true, characterData: true, subtree: true });
}


/* =========================================================
   AVVIO: accendiamo tutto
   ========================================================= */
mostraSchermataBenvenuto();
compilaTavoloDalLink();
osservaListaProdotti();
osservaTotale();
attivaVoloNelCarrello();
osservaSchermate();
