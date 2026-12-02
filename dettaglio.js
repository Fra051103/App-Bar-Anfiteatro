/* =========================================================
   PAGINA DI DETTAGLIO DEL PRODOTTO – Anfiteatro Caffè
   (gruppo 8 degli effetti)

   Tocca un prodotto nel menù (foto, nome o descrizione)
   e si apre la sua pagina con tutte le specifiche:
   foto grande, descrizione, ingredienti, allergeni,
   tempo di preparazione, "Come lo prepariamo",
   "Si abbina bene con", quantità e "Aggiungi al carrello".

   NON modifica le funzioni di index.html: le USA soltanto
   (aggiungi, salvaProdotti, euro) e legge i dati da "prodotti".

   Si collega in fondo a index.html, prima di </body>,
   DOPO lo script principale:
     <script src="dettaglio.js"></script>
   e il suo stile nel <head>:
     <link rel="stylesheet" href="dettaglio.css">

   I campi nuovi (ingredienti, allergeni, passaggi, tempo,
   abbinamenti) si modificano nell'AREA PROPRIETARIO, dentro
   ogni prodotto, alla voce "📋 Scheda dettaglio".
   Se un campo è vuoto, quella sezione non compare.
   ========================================================= */

(function () {
  "use strict";

  const RIDUCI_MOVIMENTO = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const html = document.documentElement;


  /* =========================================================
     1. ELENCO DEGLI ALLERGENI (con la loro icona)
     ========================================================= */
  const ALLERGENI = {
    "glutine":         { icona: "🌾", nome: "Glutine" },
    "lattosio":        { icona: "🥛", nome: "Latte e lattosio" },
    "uova":            { icona: "🥚", nome: "Uova" },
    "frutta-a-guscio": { icona: "🌰", nome: "Frutta a guscio" },
    "arachidi":        { icona: "🥜", nome: "Arachidi" },
    "soia":            { icona: "🫘", nome: "Soia" },
    "pesce":           { icona: "🐟", nome: "Pesce" },
    "crostacei":       { icona: "🦐", nome: "Crostacei" },
    "molluschi":       { icona: "🦪", nome: "Molluschi" },
    "sedano":          { icona: "🥬", nome: "Sedano" },
    "senape":          { icona: "🌼", nome: "Senape" },
    "sesamo":          { icona: "🥯", nome: "Sesamo" },
    "solfiti":         { icona: "🍷", nome: "Solfiti" },
    "lupini":          { icona: "🌱", nome: "Lupini" }
  };


  /* =========================================================
     2. DATI DI ESEMPIO per i 16 prodotti di partenza
     (il numero è l'"id" del prodotto in index.html).
     Servono solo la prima volta: poi li cambi dall'area
     proprietario. ⚠️ Gli ALLERGENI sono indicativi:
     controllali sempre con le schede dei tuoi fornitori!

     passaggi: un passaggio per riga (\n = a capo);
               l'emoji all'inizio diventa l'icona del passaggio.
     tempo:    minuti.
     abbinamenti: gli id dei prodotti consigliati.
     ========================================================= */
  const ESEMPI = {
    1: {
      ingredienti: "Caffè in grani (miscela della casa), Acqua filtrata",
      allergeni: [],
      tempo: 1,
      passaggi: "⚙️ Maciniamo i chicchi al momento, per non perdere l'aroma\n🫙 Pressiamo la polvere nel filtro in modo uniforme\n☕ Estrazione a 9 bar per circa 25 secondi\n🍽️ Serviamo in tazzina calda, con un bicchiere d'acqua",
      abbinamenti: [4, 2]
    },
    2: {
      ingredienti: "Caffè espresso, Latte intero fresco, Cacao (a richiesta)",
      allergeni: ["lattosio"],
      tempo: 2,
      passaggi: "☕ Prepariamo un espresso nella tazza grande\n🥛 Montiamo il latte freddo con il vapore fino a farlo vellutato\n🫗 Versiamo il latte lentamente, per il disegno in superficie\n🍽️ Serviamo subito, con il cacao se lo desideri",
      abbinamenti: [4, 1]
    },
    3: {
      ingredienti: "Preparato al ginseng, Acqua calda",
      allergeni: ["lattosio"],
      tempo: 2,
      passaggi: "⚙️ Dosiamo il preparato al ginseng nella macchina\n🔥 Lo eroghiamo caldo e cremoso\n🍽️ Serviamo in tazza piccola o grande, come preferisci",
      abbinamenti: [4, 1]
    },
    4: {
      ingredienti: "Farina di grano tenero, Burro, Uova, Zucchero, Lievito, Farcitura a scelta",
      allergeni: ["glutine", "lattosio", "uova"],
      tempo: 2,
      passaggi: "🥐 Ogni mattina sforniamo cornetti freschi\n🔥 Li scaldiamo leggermente, per renderli fragranti\n🫙 Li farciamo al momento con crema o marmellata\n🍽️ Li serviamo su un piattino, insieme al tuo caffè",
      abbinamenti: [2, 1, 3]
    },
    5: {
      ingredienti: "Prosecco, Aperol, Soda, Ghiaccio, Fetta d'arancia",
      allergeni: ["solfiti"],
      tempo: 3,
      passaggi: "🧊 Riempiamo il calice di ghiaccio\n🥂 Versiamo 3 parti di Prosecco\n🍊 Aggiungiamo 2 parti di Aperol\n💧 Completiamo con uno spruzzo di soda\n🌿 Guarniamo con una fetta d'arancia",
      abbinamenti: [14, 15, 16]
    },
    6: {
      ingredienti: "Prosecco, Campari, Soda, Ghiaccio, Fetta d'arancia",
      allergeni: ["solfiti"],
      tempo: 3,
      passaggi: "🧊 Riempiamo il calice di ghiaccio\n🥂 Versiamo 3 parti di Prosecco\n🍷 Aggiungiamo 2 parti di Campari\n💧 Completiamo con uno spruzzo di soda\n🌿 Guarniamo con una fetta d'arancia",
      abbinamenti: [15, 16]
    },
    7: {
      ingredienti: "Prosecco DOC",
      allergeni: ["solfiti"],
      tempo: 1,
      passaggi: "❄️ Teniamo la bottiglia in frigo alla giusta temperatura\n🥂 Versiamo nel calice inclinato, per conservare le bollicine\n🍽️ Serviamo subito",
      abbinamenti: [16, 15]
    },
    8: {
      ingredienti: "Succo d'arancia, Succo di pompelmo, Sciroppo di frutti rossi, Soda, Ghiaccio",
      allergeni: [],
      tempo: 3,
      passaggi: "🧊 Riempiamo il bicchiere di ghiaccio\n🍊 Versiamo i succhi di agrumi\n🍓 Aggiungiamo lo sciroppo di frutti rossi\n💧 Completiamo con la soda e mescoliamo piano",
      abbinamenti: [14, 13]
    },
    9: {
      ingredienti: "Gin, Vermouth rosso, Bitter, Ghiaccio, Scorza d'arancia",
      allergeni: ["solfiti"],
      tempo: 3,
      passaggi: "🧊 Riempiamo il bicchiere basso di ghiaccio\n🫗 Versiamo gin, vermouth e bitter in parti uguali\n🥄 Mescoliamo delicatamente per raffreddare\n🍊 Profumiamo con una scorza d'arancia",
      abbinamenti: [15, 16]
    },
    10: {
      ingredienti: "Rum bianco, Lime, Menta fresca, Zucchero di canna, Soda, Ghiaccio tritato",
      allergeni: [],
      tempo: 4,
      passaggi: "🍋 Tagliamo il lime a spicchi e lo mettiamo nel bicchiere\n🌿 Aggiungiamo menta e zucchero di canna e pestiamo piano\n🧊 Riempiamo di ghiaccio tritato\n🫗 Versiamo il rum e completiamo con la soda\n🥄 Mescoliamo dal basso verso l'alto",
      abbinamenti: [14, 15]
    },
    11: {
      ingredienti: "Gin, Acqua tonica, Ghiaccio, Scorza di limone",
      allergeni: [],
      tempo: 2,
      passaggi: "🧊 Raffreddiamo il bicchiere con tanto ghiaccio\n🫗 Versiamo il gin scelto\n💧 Aggiungiamo la tonica lungo il cucchiaio, per non perdere le bollicine\n🍋 Profumiamo con la scorza di limone",
      abbinamenti: [15, 14]
    },
    12: {
      ingredienti: "Vodka, Ginger beer, Succo di lime, Ghiaccio",
      allergeni: [],
      tempo: 3,
      passaggi: "🧊 Riempiamo la tazza di rame con il ghiaccio\n🫗 Versiamo la vodka e il succo di lime\n💧 Completiamo con la ginger beer\n🍋 Guarniamo con una fetta di lime",
      abbinamenti: [14]
    },
    13: {
      ingredienti: "Pane in cassetta, Maionese, Tonno o prosciutto cotto, Pomodoro, Insalata",
      allergeni: ["glutine", "uova", "pesce", "lattosio"],
      tempo: 2,
      passaggi: "🍞 Prepariamo ogni mattina i tramezzini freschi\n🔪 Li tagliamo a triangolo\n🍽️ Li serviamo su un piattino",
      abbinamenti: [7, 8]
    },
    14: {
      ingredienti: "Patate, Olio di semi di girasole, Sale",
      allergeni: [],
      tempo: 1,
      passaggi: "🥣 Versiamo le patatine in una ciotolina\n🍽️ Le serviamo insieme al tuo aperitivo",
      abbinamenti: [5, 10]
    },
    15: {
      ingredienti: "Olive verdi, Olio extravergine d'oliva, Aglio, Origano",
      allergeni: [],
      tempo: 1,
      passaggi: "🫒 Condiamo le olive con olio, aglio e origano\n⏳ Le lasciamo insaporire\n🍽️ Le serviamo in una ciotolina",
      abbinamenti: [9, 6]
    },
    16: {
      ingredienti: "Prosciutto crudo, Salame, Formaggi locali, Miele, Pane casereccio",
      allergeni: ["glutine", "lattosio", "solfiti"],
      tempo: 8,
      passaggi: "🔪 Affettiamo i salumi al momento\n🧀 Tagliamo i formaggi a cubetti e a scaglie\n🍯 Aggiungiamo miele e confetture\n🍞 Completiamo con il pane casereccio\n🍽️ Serviamo il tagliere per due",
      abbinamenti: [7, 9]
    },
    17: {
      ingredienti: "Bitter, Vermouth rosso, Soda, Ghiaccio, Fetta d'arancia",
      allergeni: ["solfiti"],
      tempo: 3,
      passaggi: "🧊 Riempiamo il bicchiere di ghiaccio\n🫗 Versiamo bitter e vermouth rosso in parti uguali\n💧 Completiamo con uno spruzzo di soda\n🍊 Guarniamo con una fetta d'arancia",
      abbinamenti: [15, 14]
    },
    18: {
      ingredienti: "Bitter, Vermouth rosso, Prosecco, Ghiaccio, Fetta d'arancia",
      allergeni: ["solfiti"],
      tempo: 3,
      passaggi: "🧊 Riempiamo il bicchiere di ghiaccio\n🫗 Versiamo bitter e vermouth rosso in parti uguali\n🥂 Al posto del gin, completiamo con il prosecco\n🍊 Guarniamo con una fetta d'arancia",
      abbinamenti: [16, 15]
    },
    19: {
      ingredienti: "Bitter, Vermouth rosso, Prosecco, Soda, Ghiaccio, Fetta d'arancia",
      allergeni: ["solfiti"],
      tempo: 3,
      passaggi: "🧊 Riempiamo il bicchiere di ghiaccio\n🫗 Versiamo bitter e vermouth rosso\n🥂 Aggiungiamo il prosecco\n💧 Chiudiamo con uno spruzzo di soda\n🍊 Guarniamo con una fetta d'arancia",
      abbinamenti: [15, 14]
    },
    20: {
      ingredienti: "Vodka, Acqua tonica, Ghiaccio, Lime",
      allergeni: [],
      tempo: 2,
      passaggi: "🧊 Riempiamo il bicchiere di ghiaccio\n🫗 Versiamo la vodka\n💧 Completiamo con l'acqua tonica, piano, per non perdere le bollicine\n🍋 Guarniamo con uno spicchio di lime",
      abbinamenti: [14, 15]
    },
    21: {
      ingredienti: "Vodka, Lemon soda, Ghiaccio, Scorza di limone",
      allergeni: [],
      tempo: 2,
      passaggi: "🧊 Riempiamo il bicchiere di ghiaccio\n🫗 Versiamo la vodka\n🍋 Completiamo con la lemon soda\n🌿 Profumiamo con una scorza di limone",
      abbinamenti: [14, 13]
    },
    22: {
      ingredienti: "Rum, Cola, Ghiaccio, Lime",
      allergeni: [],
      tempo: 2,
      passaggi: "🧊 Riempiamo il bicchiere alto di ghiaccio\n🫗 Versiamo il rum\n🥤 Completiamo con la cola\n🍋 Aggiungiamo una fetta di lime",
      abbinamenti: [14, 16]
    },
    23: {
      ingredienti: "Vodka, Liquore alla pesca, Succo d'arancia, Succo di mirtillo rosso, Ghiaccio",
      allergeni: [],
      tempo: 4,
      passaggi: "🧊 Riempiamo lo shaker di ghiaccio\n🫗 Versiamo vodka e liquore alla pesca\n🍊 Aggiungiamo i succhi di arancia e mirtillo rosso\n🍸 Shakeriamo per qualche secondo\n🍑 Serviamo nel bicchiere alto con ghiaccio fresco",
      abbinamenti: [14, 13]
    }
  };


  /* =========================================================
     2b. CREDITI DELLE FOTO (le licenze chiedono di citare l'autore)
     Le foto vengono da Wikimedia Commons. Elenco completo con i
     link in img/CREDITI.md. Se cambi la foto di un prodotto con
     una tua, il credito sparisce da solo.
     ========================================================= */
  const CREDITI_FOTO = {
    "img/espresso.jpg":            "Kritzolina · CC BY-SA 4.0",
    "img/cappuccino.jpg":          "Ioacc1234red · CC BY-SA 4.0",
    "img/ginseng.jpg":             "Marcingietorigie · CC BY-SA 3.0",
    "img/cornetto.jpg":            "Stella · CC BY-SA 4.0",
    "img/spritz-aperol.jpg":       "Geolina163 · CC BY-SA 4.0",
    "img/spritz-campari.jpg":      "Gunther H.G. Geick · CC BY-SA 4.0",
    "img/prosecco.jpg":            "Lachlan Hardy · CC BY 2.0",
    "img/analcolico-frutta.jpg":   "Ms Kabintie · CC BY-SA 4.0",
    "img/negroni.jpg":             "Sudhertzen · CC BY-SA 4.0",
    "img/mojito.jpg":              "Sunny windy soundy · CC BY-SA 4.0",
    "img/gin-tonic.jpg":           "Davidnuescheler · CC BY-SA 4.0",
    "img/moscow-mule.jpg":         "Dktue · CC0",
    "img/tramezzino.jpg":          "OH MY ITALY! by FOODBOOM · CC BY 3.0",
    "img/patatine.jpg":            "Toby Scratch Fanatic · CC0",
    "img/olive.jpg":               "Shixart1985 · CC BY 2.0",
    "img/tagliere.jpg":            "Myotus · CC BY 4.0",
    "img/americano.jpg":           "Conrad and Peter · CC BY 2.0",
    "img/negroni-sbagliato.jpg":   "Wine Dharma · CC BY 2.0",
    "img/americano-sbagliato.jpg": "simone pietro pagnon… (Panoramio) · CC BY 3.0",
    "img/vodka-tonic.jpg":         "Fishstick (Wikipedia) · Pubblico dominio",
    "img/vodka-lemon.jpg":         "MuseumNext · CC BY-SA 2.0",
    "img/rum-cola.jpg":            "Arnaud 25 · CC BY-SA 4.0 (ritagliata)",
    "img/sex-on-the-beach.jpg":    "Dtarazona · Pubblico dominio"
  };


  /* =========================================================
     3. AIUTANTI
     ========================================================= */

  // Trova un prodotto nell'elenco "prodotti" di index.html
  function trovaProdotto(id) {
    if (typeof prodotti === "undefined") return null;
    return prodotti.find(p => p.id === id) || null;
  }

  // Se un prodotto non ha ancora i campi nuovi, gli diamo quelli di esempio.
  // "undefined" = mai compilato. Un campo svuotato dal proprietario ("") resta vuoto.
  function completaDettagli(p) {
    if (!p || p.ingredienti !== undefined) return;
    const esempio = ESEMPI[p.id];
    if (!esempio) return;
    p.ingredienti = esempio.ingredienti;
    p.allergeni = esempio.allergeni.slice();
    p.tempo = esempio.tempo;
    p.passaggi = esempio.passaggi;
    p.abbinamenti = esempio.abbinamenti.slice();
  }

  // Evita che simboli come < > " & rompano la pagina
  function esc(testo) {
    return String(testo == null ? "" : testo)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Prezzo in euro: usa la funzione "euro" di index.html se c'è
  function prezzo(numero) {
    if (typeof euro === "function") return euro(numero);
    return "€ " + Number(numero).toFixed(2).replace(".", ",");
  }

  // Fa ripartire un'animazione CSS
  function rifaiAnimazione(elemento, classe) {
    elemento.classList.remove(classe);
    void elemento.offsetWidth;
    elemento.classList.add(classe);
  }

  // Foto del prodotto se c'è, altrimenti l'emoji
  function htmlFoto(p) {
    return p.immagine ? `<img src="${esc(p.immagine)}" alt="">` : `<span>${esc(p.emoji)}</span>`;
  }

  // Trasforma "Caffè, Acqua" in ["Caffè", "Acqua"]
  function elencoIngredienti(p) {
    return String(p.ingredienti || "").split(",").map(s => s.trim()).filter(Boolean);
  }

  // Icone automatiche per i passaggi che non iniziano con un'emoji
  const ICONE_PASSI = [
    [/macin/i, "⚙️"], [/latte|schiuma/i, "🥛"], [/ghiaccio/i, "🧊"],
    [/mescol|gira/i, "🥄"], [/shaker/i, "🍸"], [/vers/i, "🫗"],
    [/scald|forno|tost|piastra/i, "🔥"], [/tagli|affett/i, "🔪"],
    [/guarn|decor|scorza/i, "🌿"], [/serv/i, "🍽️"], [/espresso|caffè|estrazion/i, "☕"]
  ];

  // Trasforma il testo dei passaggi (uno per riga) in [{icona, testo}, ...]
  function elencoPassaggi(p) {
    const emojiIniziale = /^(\p{Extended_Pictographic}️?(?:‍\p{Extended_Pictographic}️?)*)\s*(.*)$/u;
    return String(p.passaggi || "").split("\n").map(s => s.trim()).filter(Boolean).map(riga => {
      const trovata = riga.match(emojiIniziale);
      if (trovata && trovata[2]) return { icona: trovata[1], testo: trovata[2] };
      const regola = ICONE_PASSI.find(([cerca]) => cerca.test(riga));
      return { icona: regola ? regola[1] : "✨", testo: riga };
    });
  }

  // Preferiti salvati nel browser
  function leggiPreferiti() {
    try { return JSON.parse(localStorage.getItem("anfiteatro_preferiti")) || []; }
    catch (e) { return []; }
  }
  function salvaPreferiti(lista) {
    localStorage.setItem("anfiteatro_preferiti", JSON.stringify(lista));
  }

  // Dalla card del menù ricava l'id del prodotto, leggendolo dal pulsante "+"
  // (in index.html è scritto così: onclick="aggiungi(5)")
  function idDaCard(card) {
    const piu = card.querySelector(".piu");
    const trovato = piu && /aggiungi\((\d+)\)/.exec(piu.getAttribute("onclick") || "");
    return trovato ? Number(trovato[1]) : null;
  }

  // Trova la foto della card di un prodotto nel menù, se è visibile sullo schermo
  function fotoCardVisibile(id) {
    const menu = document.getElementById("schermata-menu");
    if (!menu || menu.classList.contains("nascosto")) return null;
    const card = Array.from(document.querySelectorAll("#lista-prodotti .prodotto")).find(c => idDaCard(c) === id);
    const foto = card && card.querySelector(".foto");
    if (!foto) return null;
    const r = foto.getBoundingClientRect();
    return (r.bottom > 0 && r.top < window.innerHeight) ? foto : null;
  }


  /* =========================================================
     4. COSTRUZIONE DELLA PAGINA (creata una volta sola)
     ========================================================= */
  let pagina, pannello, scorri, media, corpo, nome, prezzoEl, nelCarrello;
  let bottoneCuore, numeroQuantita, totaleEl, bottoneAggiungi;
  let prodottoAttuale = null;
  let quantita = 1;
  let livello = 0;                 // quante pagine di dettaglio sono aperte una sull'altra
  let modoChiusura = "normale";
  let osservatorePassi = null;

  function creaPagina() {
    pagina = document.createElement("div");
    pagina.className = "fx-dettaglio";
    pagina.hidden = true;
    pagina.setAttribute("role", "dialog");
    pagina.setAttribute("aria-modal", "true");
    pagina.setAttribute("aria-labelledby", "fx-det-nome");
    pagina.innerHTML = `
      <div class="fx-det-pannello">
        <div class="fx-det-scorri">
          <div class="fx-det-hero">
            <div class="fx-det-media"></div>
            <div class="fx-det-sfumatura"></div>
            <div class="fx-det-intestazione">
              <h2 class="fx-det-nome" id="fx-det-nome"></h2>
              <span class="fx-det-prezzo"></span>
              <span class="fx-det-nelcarrello"></span>
            </div>
          </div>
          <p class="fx-det-credito"></p>
          <div class="fx-det-corpo"></div>
        </div>

        <button class="fx-det-tondo fx-det-indietro" aria-label="Torna al menù">←</button>
        <button class="fx-det-tondo fx-det-cuore" aria-label="Aggiungi ai preferiti" aria-pressed="false">
          <span class="fx-cuore-icona">♡</span>
        </button>

        <div class="fx-det-barra">
          <div class="fx-det-quantita">
            <button class="fx-q-meno" aria-label="Uno in meno">−</button>
            <span class="fx-q-numero" aria-live="polite">1</span>
            <button class="fx-q-piu" aria-label="Uno in più">+</button>
          </div>
          <button class="fx-det-aggiungi">
            <span class="fx-det-aggiungi-testo">Aggiungi</span> · <span class="fx-det-totale"></span>
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(pagina);

    pannello = pagina.querySelector(".fx-det-pannello");
    scorri = pagina.querySelector(".fx-det-scorri");
    media = pagina.querySelector(".fx-det-media");
    corpo = pagina.querySelector(".fx-det-corpo");
    nome = pagina.querySelector(".fx-det-nome");
    prezzoEl = pagina.querySelector(".fx-det-prezzo");
    nelCarrello = pagina.querySelector(".fx-det-nelcarrello");
    bottoneCuore = pagina.querySelector(".fx-det-cuore");
    numeroQuantita = pagina.querySelector(".fx-q-numero");
    totaleEl = pagina.querySelector(".fx-det-totale");
    bottoneAggiungi = pagina.querySelector(".fx-det-aggiungi");

    // Particelle dello "scoppio" del cuore
    for (let i = 0; i < 8; i++) {
      const particella = document.createElement("span");
      particella.className = "fx-particella";
      particella.style.setProperty("--a", (i * 45) + "deg");
      bottoneCuore.appendChild(particella);
    }

    // Pulsanti
    pagina.querySelector(".fx-det-indietro").addEventListener("click", () => chiudi("normale"));
    bottoneCuore.addEventListener("click", cambiaPreferito);
    pagina.querySelector(".fx-q-meno").addEventListener("click", () => cambiaQuantita(-1));
    pagina.querySelector(".fx-q-piu").addEventListener("click", () => cambiaQuantita(+1));
    bottoneAggiungi.addEventListener("click", aggiungiAlCarrello);

    // Tocchi sui prodotti del carosello "Si abbina bene con"
    corpo.addEventListener("click", evento => {
      const scheda = evento.target.closest(".fx-abb-card");
      if (scheda) apriDettaglio(Number(scheda.dataset.id), null);
    });

    // Linea della timeline che si riempie mentre scorri
    let richiesta = null;
    scorri.addEventListener("scroll", () => {
      if (richiesta) return;
      richiesta = requestAnimationFrame(() => { richiesta = null; aggiornaLineaTimeline(); });
    }, { passive: true });

    attivaSwipe();
  }


  /* =========================================================
     5. RIEMPIRE LA PAGINA CON I DATI DEL PRODOTTO
     Ogni sezione compare SOLO se il suo campo non è vuoto.
     ========================================================= */
  function riempiPagina(p) {
    prodottoAttuale = p;
    quantita = 1;

    media.innerHTML = htmlFoto(p);
    const credito = CREDITI_FOTO[p.immagine];
    pagina.querySelector(".fx-det-credito").textContent = credito ? "Foto: " + credito + " · Wikimedia Commons" : "";
    nome.textContent = p.nome;
    prezzoEl.textContent = prezzo(p.prezzo);

    const sezioni = [];

    // Descrizione
    if (p.descrizione && p.descrizione.trim()) {
      sezioni.push(`<p class="fx-det-descrizione">${esc(p.descrizione)}</p>`);
    }

    // Tempo di preparazione con orologio animato
    const minuti = parseInt(p.tempo, 10);
    if (minuti > 0) {
      sezioni.push(`
        <div class="fx-det-tempo">
          <svg class="fx-orologio" viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="15" />
            <line class="fx-lancetta-ore" x1="18" y1="18" x2="18" y2="11" />
            <line class="fx-lancetta-min" x1="18" y1="18" x2="18" y2="7" />
            <circle class="fx-perno" cx="18" cy="18" r="1.6" />
          </svg>
          <span>Pronto in circa <strong>${minuti} ${minuti === 1 ? "minuto" : "minuti"}</strong></span>
        </div>`);
    }

    // Ingredienti come "chip" che entrano uno alla volta
    const ingredienti = elencoIngredienti(p);
    if (ingredienti.length) {
      sezioni.push(`
        <section>
          <h3>Ingredienti</h3>
          <div class="fx-chips">
            ${ingredienti.map((ing, j) => `<span class="fx-chip" style="--j:${j}">${esc(ing)}</span>`).join("")}
          </div>
        </section>`);
    }

    // Allergeni con icone
    const allergeni = (p.allergeni || []).filter(a => ALLERGENI[a]);
    if (allergeni.length) {
      sezioni.push(`
        <section>
          <h3>Allergeni</h3>
          <ul class="fx-allergeni">
            ${allergeni.map(a => `<li><span class="fx-allergene-icona" aria-hidden="true">${ALLERGENI[a].icona}</span>${ALLERGENI[a].nome}</li>`).join("")}
          </ul>
          <p class="fx-nota">Hai un'allergia o un'intolleranza? Chiedi pure al personale.</p>
        </section>`);
    }

    // "Come lo prepariamo": timeline verticale
    const passaggi = elencoPassaggi(p);
    if (passaggi.length) {
      sezioni.push(`
        <section>
          <h3>Come lo prepariamo</h3>
          <div class="fx-timeline">
            <div class="fx-timeline-binario"><div class="fx-timeline-piena"></div></div>
            <ol class="fx-passi">
              ${passaggi.map((passo, n) => `
                <li class="fx-passo">
                  <span class="fx-passo-num">${n + 1}</span>
                  <div class="fx-passo-testo">
                    <span class="fx-passo-icona" aria-hidden="true">${esc(passo.icona)}</span>
                    <span>${esc(passo.testo)}</span>
                  </div>
                </li>`).join("")}
            </ol>
          </div>
        </section>`);
    }

    // "Si abbina bene con": carosello di altri prodotti
    const abbinati = (p.abbinamenti || []).map(trovaProdotto).filter(a => a && a.id !== p.id);
    if (abbinati.length) {
      sezioni.push(`
        <section>
          <h3>Si abbina bene con</h3>
          <div class="fx-det-carosello">
            ${abbinati.map(a => `
              <button class="fx-abb-card" data-id="${a.id}" aria-label="Apri ${esc(a.nome)}">
                <span class="fx-abb-foto">${htmlFoto(a)}</span>
                <span class="fx-abb-nome">${esc(a.nome)}</span>
                <span class="fx-abb-prezzo">${prezzo(a.prezzo)}</span>
              </button>`).join("")}
          </div>
        </section>`);
    }

    // Ogni sezione riceve un numero (--i) per entrare una dopo l'altra
    corpo.innerHTML = sezioni.map((s, i) => `<div class="fx-det-sezione" style="--i:${i}">${s}</div>`).join("");

    aggiornaCuore(false);
    aggiornaQuantita(0);
    aggiornaNelCarrello();
    scorri.scrollTop = 0;
    preparaTimeline();
  }

  // I passaggi compaiono quando entrano nello schermo
  function preparaTimeline() {
    if (osservatorePassi) osservatorePassi.disconnect();
    const passi = corpo.querySelectorAll(".fx-passo");
    if (!passi.length) return;

    if (RIDUCI_MOVIMENTO || !("IntersectionObserver" in window)) {
      passi.forEach(passo => passo.classList.add("visibile"));
    } else {
      osservatorePassi = new IntersectionObserver(voci => {
        voci.forEach(voce => {
          if (voce.isIntersecting) {
            voce.target.classList.add("visibile");
            osservatorePassi.unobserve(voce.target);
          }
        });
      }, { root: scorri, threshold: 0.4 });
      passi.forEach(passo => osservatorePassi.observe(passo));
    }
    aggiornaLineaTimeline();
  }

  // Riempie la linea della timeline in base a quanto hai scorso
  function aggiornaLineaTimeline() {
    const timeline = corpo && corpo.querySelector(".fx-timeline");
    if (!timeline) return;
    const piena = timeline.querySelector(".fx-timeline-piena");
    if (RIDUCI_MOVIMENTO) { piena.style.transform = "scaleY(1)"; return; }
    const r = timeline.getBoundingClientRect();
    const vista = scorri.getBoundingClientRect();
    const punto = vista.top + vista.height * 0.75; // a 3/4 dello schermo
    const avanzamento = Math.min(1, Math.max(0, (punto - r.top) / r.height));
    piena.style.transform = `scaleY(${avanzamento})`;
  }


  /* =========================================================
     6. QUANTITÀ, CARRELLO E PREFERITI
     ========================================================= */
  function cambiaQuantita(differenza) {
    const nuova = Math.min(20, Math.max(1, quantita + differenza));
    if (nuova === quantita) return;
    quantita = nuova;
    aggiornaQuantita(differenza);
  }

  function aggiornaQuantita(direzione) {
    numeroQuantita.textContent = quantita;
    totaleEl.textContent = prezzo(prodottoAttuale.prezzo * quantita);
    if (direzione && !RIDUCI_MOVIMENTO) {
      // Il numero "scorre" su o giù
      rifaiAnimazione(numeroQuantita, direzione > 0 ? "fx-q-su" : "fx-q-giu");
      rifaiAnimazione(totaleEl, direzione > 0 ? "fx-q-su" : "fx-q-giu");
    }
  }

  function aggiornaNelCarrello() {
    const n = (typeof carrello !== "undefined" && prodottoAttuale) ? (carrello[prodottoAttuale.id] || 0) : 0;
    nelCarrello.textContent = n ? `Nel carrello: ${n}` : "";
  }

  function aggiungiAlCarrello() {
    if (!prodottoAttuale || typeof aggiungi !== "function") return;
    // Usiamo la funzione "aggiungi" di index.html, una volta per ogni pezzo
    for (let i = 0; i < quantita; i++) aggiungi(prodottoAttuale.id);

    if (navigator.vibrate) navigator.vibrate(20);
    const testo = bottoneAggiungi.querySelector(".fx-det-aggiungi-testo");
    testo.textContent = "✓ Aggiunto";
    bottoneAggiungi.classList.add("fx-ok");
    setTimeout(() => {
      testo.textContent = "Aggiungi";
      bottoneAggiungi.classList.remove("fx-ok");
    }, 1400);

    quantita = 1;
    aggiornaQuantita(0);
    aggiornaNelCarrello();
  }

  function aggiornaCuore(conAnimazione) {
    const attivo = leggiPreferiti().includes(prodottoAttuale.id);
    bottoneCuore.classList.toggle("attivo", attivo);
    bottoneCuore.querySelector(".fx-cuore-icona").textContent = attivo ? "♥" : "♡";
    bottoneCuore.setAttribute("aria-pressed", attivo ? "true" : "false");
    bottoneCuore.setAttribute("aria-label", attivo ? "Togli dai preferiti" : "Aggiungi ai preferiti");
    if (conAnimazione && attivo && !RIDUCI_MOVIMENTO) rifaiAnimazione(bottoneCuore, "scoppio");
  }

  function cambiaPreferito() {
    let lista = leggiPreferiti();
    const id = prodottoAttuale.id;
    lista = lista.includes(id) ? lista.filter(x => x !== id) : lista.concat(id);
    salvaPreferiti(lista);
    aggiornaCuore(true);
  }


  /* =========================================================
     7. APERTURA E CHIUSURA
     Ogni pagina aperta aggiunge un passo alla "cronologia"
     del browser: così il tasto INDIETRO del telefono la chiude.
     ========================================================= */

  // Effetto "shared element": la foto vola dalla card alla cima della pagina
  // (oppure al contrario, se "alContrario" è true)
  function voloCondiviso(fotoCard, alContrario) {
    const rCard = fotoCard.getBoundingClientRect();
    const rGrande = media.getBoundingClientRect();
    const piccola = {
      left: rCard.left + "px", top: rCard.top + "px",
      width: rCard.width + "px", height: rCard.height + "px",
      borderRadius: getComputedStyle(fotoCard).borderRadius, fontSize: "2.2rem"
    };
    const grande = {
      left: rGrande.left + "px", top: rGrande.top + "px",
      width: rGrande.width + "px", height: rGrande.height + "px",
      borderRadius: "0px", fontSize: "7rem"
    };

    const copia = document.createElement("div");
    copia.className = "fx-det-volo";
    copia.innerHTML = fotoCard.innerHTML;
    document.body.appendChild(copia);

    media.style.visibility = "hidden";
    fotoCard.style.visibility = "hidden";

    const volo = copia.animate(alContrario ? [grande, piccola] : [piccola, grande], {
      duration: 480,
      easing: "cubic-bezier(.2, .8, .2, 1)",
      fill: "forwards"
    });
    volo.onfinish = () => {
      media.style.visibility = "";
      fotoCard.style.visibility = "";
      copia.remove();
    };
  }

  // Apre la pagina di un prodotto. "fotoCard" = la foto da cui parte l'animazione (o null)
  function apriDettaglio(id, fotoCard) {
    const p = trovaProdotto(id);
    if (!p) return;
    completaDettagli(p);
    if (!pagina) creaPagina();

    if (pagina.classList.contains("fx-aperta")) {
      // Già aperta (tocco nel carosello): nuova pagina "sopra", entra da destra
      livello++;
      history.pushState({ fxDettaglio: id, livello: livello }, "");
      cambiaProdotto(p, "avanti");
      return;
    }

    livello = 1;
    history.pushState({ fxDettaglio: id, livello: livello }, "");
    mostra(p, fotoCard);
  }

  function mostra(p, fotoCard) {
    riempiPagina(p);
    pagina.hidden = false;
    pagina.classList.remove("fx-esce-giu", "fx-da-sotto");
    html.classList.add("fx-det-blocca"); // la pagina sotto non scorre
    void pagina.offsetWidth;             // il browser "prende nota" prima di animare

    const usaVolo = fotoCard && !RIDUCI_MOVIMENTO;
    if (!usaVolo) pagina.classList.add("fx-da-sotto"); // senza card: sale dal basso
    pagina.classList.add("fx-aperta");
    if (usaVolo) voloCondiviso(fotoCard, false);

    pagina.querySelector(".fx-det-indietro").focus({ preventScroll: true });
  }

  // Cambia prodotto restando nella pagina (carosello o tasto indietro)
  function cambiaProdotto(p, direzione) {
    completaDettagli(p);
    riempiPagina(p);
    if (!RIDUCI_MOVIMENTO) rifaiAnimazione(pannello, direzione === "avanti" ? "fx-entra-destra" : "fx-entra-sinistra");
  }

  // Chiusura chiesta dall'utente (freccia, swipe, tasto Esc):
  // torniamo indietro nella cronologia; la chiusura vera la fa "popstate"
  function chiudi(modo) {
    if (!pagina || !pagina.classList.contains("fx-aperta")) return;
    modoChiusura = modo;
    if (livello > 0) history.go(-livello);
    else chiudiDavvero();
  }

  function chiudiDavvero() {
    if (!pagina || !pagina.classList.contains("fx-aperta")) return;
    const modo = modoChiusura;
    modoChiusura = "normale";
    livello = 0;

    const p = prodottoAttuale;
    const fotoCard = p && fotoCardVisibile(p.id);
    const heroInVista = scorri.scrollTop < 60;

    if (modo === "normale" && fotoCard && heroInVista && !RIDUCI_MOVIMENTO) {
      voloCondiviso(fotoCard, true);          // la foto torna nella sua card
    } else if (modo === "normale") {
      pagina.classList.add("fx-esce-giu");    // scende verso il basso
    }
    // (con lo swipe il pannello sta già uscendo seguendo il dito)

    pagina.classList.remove("fx-aperta");
    html.classList.remove("fx-det-blocca");
    if (osservatorePassi) osservatorePassi.disconnect();

    setTimeout(() => {
      pagina.hidden = true;
      pagina.classList.remove("fx-esce-giu", "fx-da-sotto");
      pannello.style.transform = "";
      pannello.style.transition = "";
    }, 450);

    if (fotoCard) fotoCard.focus({ preventScroll: true });
  }

  // Tasto INDIETRO del telefono / del browser
  window.addEventListener("popstate", evento => {
    const stato = evento.state;
    if (stato && stato.fxDettaglio) {
      const p = trovaProdotto(stato.fxDettaglio);
      if (!p) return;
      const direzione = stato.livello > livello ? "avanti" : "indietro";
      livello = stato.livello;
      if (pagina && pagina.classList.contains("fx-aperta")) cambiaProdotto(p, direzione);
      else mostra(p, null);
    } else {
      chiudiDavvero();
    }
  });

  // Se ricarichi la pagina mentre un dettaglio era aperto, ripartiamo puliti
  if (history.state && history.state.fxDettaglio) history.replaceState(null, "");

  // Tasto Esc dal computer
  document.addEventListener("keydown", evento => {
    if (evento.key === "Escape" && pagina && pagina.classList.contains("fx-aperta")) chiudi("normale");
  });


  /* =========================================================
     8. SWIPE PER CHIUDERE: verso destra, o verso il basso
     quando sei in cima alla pagina
     ========================================================= */
  function attivaSwipe() {
    let tocco = null;

    pannello.addEventListener("touchstart", evento => {
      if (evento.touches.length !== 1 || evento.target.closest(".fx-det-carosello, .fx-det-barra")) {
        tocco = null;
        return;
      }
      const t = evento.touches[0];
      tocco = { x: t.clientX, y: t.clientY, inizio: Date.now(), inCima: scorri.scrollTop <= 0, direzione: null, distanza: 0 };
    }, { passive: true });

    pannello.addEventListener("touchmove", evento => {
      if (!tocco) return;
      const t = evento.touches[0];
      const dx = t.clientX - tocco.x;
      const dy = t.clientY - tocco.y;

      // Decidiamo la direzione dopo i primi 10 pixel
      if (!tocco.direzione) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        if (dx > 0 && Math.abs(dx) > Math.abs(dy)) tocco.direzione = "destra";
        else if (dy > 0 && tocco.inCima && Math.abs(dy) > Math.abs(dx)) tocco.direzione = "giu";
        else { tocco = null; return; } // è un normale scorrimento: lo lasciamo fare
        pannello.style.transition = "none";
      }

      evento.preventDefault(); // blocchiamo lo scorrimento mentre trasciniamo
      tocco.distanza = Math.max(0, tocco.direzione === "destra" ? dx : dy);
      pannello.style.transform = tocco.direzione === "destra"
        ? `translateX(${tocco.distanza}px)`
        : `translateY(${tocco.distanza}px)`;
    }, { passive: false });

    pannello.addEventListener("touchend", () => {
      if (!tocco || !tocco.direzione) { tocco = null; return; }
      const velocita = tocco.distanza / Math.max(1, Date.now() - tocco.inizio);
      pannello.style.transition = "";

      if (tocco.distanza > 110 || (velocita > 0.5 && tocco.distanza > 40)) {
        // Abbastanza lontano: la pagina esce dallo schermo e si chiude
        pannello.style.transform = tocco.direzione === "destra" ? "translateX(100%)" : "translateY(100%)";
        chiudi("swipe");
      } else {
        pannello.style.transform = ""; // non abbastanza: torna al suo posto
      }
      tocco = null;
    });
  }


  /* =========================================================
     9. APRIRE IL DETTAGLIO DAL MENÙ
     ========================================================= */
  document.addEventListener("click", evento => {
    const card = evento.target.closest("#lista-prodotti .prodotto");
    if (!card || evento.target.closest(".quantita")) return; // i pulsanti + e − fanno il loro lavoro
    const id = idDaCard(card);
    if (id !== null) apriDettaglio(id, card.querySelector(".foto"));
  });

  // Rendiamo la foto "un pulsante" anche per chi usa la tastiera
  function preparaCardMenu() {
    document.querySelectorAll("#lista-prodotti .prodotto").forEach(card => {
      const foto = card.querySelector(".foto");
      const titolo = card.querySelector("h3");

      // Effetto "skeleton": riquadro che pulsa finché la foto non è pronta
      const immagine = foto && foto.querySelector("img");
      if (immagine && !immagine.complete) {
        foto.classList.add("fx-foto-carica");
        const pronta = () => foto.classList.remove("fx-foto-carica");
        immagine.addEventListener("load", pronta, { once: true });
        immagine.addEventListener("error", pronta, { once: true });
      }

      if (!foto || foto.hasAttribute("tabindex")) return;
      foto.setAttribute("tabindex", "0");
      foto.setAttribute("role", "button");
      foto.setAttribute("aria-label", "Apri i dettagli di " + (titolo ? titolo.textContent : "questo prodotto"));
      foto.addEventListener("keydown", evento => {
        if (evento.key === "Enter" || evento.key === " ") {
          evento.preventDefault();
          const id = idDaCard(card);
          if (id !== null) apriDettaglio(id, foto);
        }
      });
    });
  }

  const listaProdotti = document.getElementById("lista-prodotti");
  if (listaProdotti) {
    new MutationObserver(() => {
      preparaCardMenu();
      if (pagina && pagina.classList.contains("fx-aperta")) aggiornaNelCarrello();
    }).observe(listaProdotti, { childList: true });
    preparaCardMenu();
  }


  /* =========================================================
     10. AREA PROPRIETARIO: campi nuovi in ogni prodotto
     Quando index.html disegna le schede del proprietario,
     aggiungiamo in ciascuna un riquadro "📋 Scheda dettaglio".
     Ogni modifica viene salvata con la funzione "salvaProdotti"
     di index.html.
     ========================================================= */
  function aggiungiCampiAdmin() {
    const lista = document.getElementById("lista-admin");
    if (!lista || typeof prodotti === "undefined") return;

    lista.querySelectorAll(".card").forEach(card => {
      if (card.querySelector(".fx-admin-det")) return; // già fatto

      // L'id lo leggiamo dal campo della foto: id="foto-5"
      const campoFoto = card.querySelector('input[type="file"][id^="foto-"]');
      if (!campoFoto) return;
      const p = trovaProdotto(Number(campoFoto.id.slice(5)));
      if (!p) return;
      completaDettagli(p);

      const allergeniScelti = p.allergeni || [];
      const abbinamentiScelti = p.abbinamenti || [];

      const riquadro = document.createElement("details");
      riquadro.className = "fx-admin-det";
      riquadro.innerHTML = `
        <summary>📋 Scheda dettaglio <span>(ingredienti, allergeni, preparazione…)</span></summary>

        <label>Ingredienti</label>
        <input data-campo="ingredienti" value="${esc(p.ingredienti || "")}" placeholder="Es. Caffè, Latte, Cacao">
        <p class="fx-admin-aiuto">Separali con una virgola.</p>

        <label>Allergeni</label>
        <div class="fx-admin-scelte">
          ${Object.keys(ALLERGENI).map(chiave => `
            <label class="fx-admin-scelta">
              <input type="checkbox" data-campo="allergeni" value="${chiave}" ${allergeniScelti.includes(chiave) ? "checked" : ""}>
              ${ALLERGENI[chiave].icona} ${ALLERGENI[chiave].nome}
            </label>`).join("")}
        </div>

        <label>Tempo di preparazione (minuti)</label>
        <input data-campo="tempo" type="number" min="0" step="1" value="${esc(p.tempo || "")}" placeholder="Es. 3">

        <label>Come lo prepariamo</label>
        <textarea data-campo="passaggi" rows="5" placeholder="☕ Primo passaggio&#10;🥛 Secondo passaggio">${esc(p.passaggi || "")}</textarea>
        <p class="fx-admin-aiuto">Un passaggio per riga. Se metti un'emoji all'inizio, diventa l'icona.</p>

        <label>Si abbina bene con</label>
        <div class="fx-admin-scelte">
          ${prodotti.filter(altro => altro.id !== p.id).map(altro => `
            <label class="fx-admin-scelta">
              <input type="checkbox" data-campo="abbinamenti" value="${altro.id}" ${abbinamentiScelti.includes(altro.id) ? "checked" : ""}>
              ${esc(altro.emoji)} ${esc(altro.nome)}
            </label>`).join("")}
        </div>
      `;

      // Mettiamo il riquadro prima del pulsante "Elimina prodotto"
      const elimina = card.querySelector(".btn-rosso");
      card.insertBefore(riquadro, elimina);

      // Quando cambi un campo, aggiorniamo il prodotto e salviamo
      riquadro.addEventListener("change", evento => {
        const campo = evento.target.dataset.campo;
        if (!campo) return;

        if (campo === "allergeni" || campo === "abbinamenti") {
          const scelti = Array.from(riquadro.querySelectorAll(`input[data-campo="${campo}"]:checked`)).map(c => c.value);
          p[campo] = campo === "abbinamenti" ? scelti.map(Number) : scelti;
        } else if (campo === "tempo") {
          const n = parseInt(evento.target.value, 10);
          p.tempo = n > 0 ? n : "";
        } else {
          p[campo] = evento.target.value.trim();
        }

        if (typeof salvaProdotti === "function") salvaProdotti();
      });
    });
  }

  const listaAdmin = document.getElementById("lista-admin");
  if (listaAdmin) {
    new MutationObserver(aggiungiCampiAdmin).observe(listaAdmin, { childList: true });
    aggiungiCampiAdmin(); // se l'area proprietario è già aperta
  }

})();
