const appConfig = {
  quickButtons: [
    { id: "SEGRETERIE", icon: "fas fa-clock", label: "🕒 Orari Segreteria" },
    { id: "ORGANIGRAMMA", icon: "fas fa-sitemap", label: "🏛️ Organigramma" },
    { id: "LABORATORI", icon: "fas fa-flask", label: "🔬 Laboratori" },
    { id: "MICROSOFT365", icon: "fas fa-file-alt", label: "📋 Moduli Digitali (Form)" }
  ],
  dictionary: {
    "dgsa": "💼 Il **DSGA** (Direttore dei Servizi Generali e Amministrativi) è **Dottor Alessandro Pepe**.",
    "dsga": "💼 Il **DSGA** (Direttore dei Servizi Generali e Amministrativi) è **Dottor Alessandro Pepe**.",
    "preside": "🏫 La **Dirigente Scolastica** dell'IIS \"Arturo Checchi\" di Fucecchio è **Prof.ssa Genny Pellitteri**.",
    "dirigente": "🏫 La **Dirigente Scolastica** dell'IIS \"Arturo Checchi\" di Fucecchio è **Prof.ssa Genny Pellitteri**."
  },
  faqs: [
    {
      "id": "DSGA",
      "type": "scuola",
      "keywords": ["dsga", "direttore servizi generali", "direttore amministrativo", "chi e il dsga"],
      "responses": ["💼 Il **DSGA** (Direttore dei Servizi Generali e Amministrativi) dell'IIS \"Arturo Checchi\" è il **Dottor Alessandro Pepe**."]
    },
    {
      "id": "DIRIGENZA",
      "type": "scuola",
      "keywords": ["dirigente", "dirigente scolastico", "dirigente scolastica", "preside", "chi e il dirigente", "chi e la preside"],
      "responses": ["🏫 La **Dirigente Scolastica** dell'IIS \"Arturo Checchi\" di Fucecchio è la **Prof.ssa Genny Pellitteri**."]
    },
    {
      "id": "CREATORE",
      "type": "scuola",
      "keywords": ["chi ti ha creato", "creatore", "programmato", "sviluppato"],
      "responses": ["🤖 Sono stato ideato e creato presso l'<strong>IIS \"Arturo Checchi\"</strong> di Fucecchio dal Tecnico Informatico **Luca Vorraro**!"]
    },
    {
      "id": "SALUTO",
      "type": "personali",
      "keywords": ["ciao", "salve", "buongiorno", "buonasera"],
      "responses": ["👋 Ciao! Sono **Arturo**, l'assistente digitale dell'IIS \"Arturo Checchi\" di Fucecchio. Come posso aiutarti oggi?"]
    },
    {
      "id": "SEGRETERIE",
      "type": "scuola",
      "keywords": ["segreteria e uffici", "segreterie", "orari segreteria", "orario segreteria"],
      "responses": [
        "Orari Uffici (Viale Gramsci,7)\nORARIO DI APERTURA AL PUBBLICO DEGLI UFFICI DI SEGRETERIA:\n\nGli uffici di segreteria sono aperti per il ricevimento al pubblico Alunni, Famiglie e Personale Scolastico\n\nUff. DIDATTICA (Alunni)\n\nLunedì - dalle ore 14.00 alle ore 16.00\n\nMercoledì - Giovedì -  dalle ore 10.30 alle ore 13.00\n\nUff. PERSONALE\n\nLunedì - dalle ore 14.00 alle ore 16.00\n\nMercoledì - Giovedì -  dalle ore 10.30 alle ore 13.00\n\nUff. AMMINISTRATIVO\n\nLunedì - dalle ore 14.00 alle ore 16.00\n\nMercoledì - Giovedì -  dalle ore 10.30 alle ore 13.00"
      ]
    },
    {
      "id": "MICROSOFT365",
      "type": "scuola",
      "keywords": ["digitali (form)", "microsoft365"],
      "responses": ["Form"]
    }
  ]
};

const ricetteItalianeArchivio = {
  "parmigiana": {
    titolo: "Melanzane alla Parmigiana",
    categoria: "Secondo piatto / Tradizione italiana",
    ingredienti: [
      "1 kg di melanzane violette o lunghe",
      "700 ml di passata di pomodoro",
      "250 g di mozzarella (ben scolata) o fior di latte",
      "100 g di parmigiano reggiano grattugiato",
      "1 spicchio d'aglio, basilico fresco, olio extravergine d'oliva, sale e pepe"
    ],
    preparazione: "Spunta e affetta le melanzane per il lungo o a rondelle, poi friggile in olio caldo (o grigliale) e scolale su carta assorbente. Prepara un sugo semplice con passata, aglio, basilico, sale e un filo d'olio. In una teglia fai strati alternando sugo, melanzane, mozzarella a dadini e parmigiano. Termina con sugo e parmigiano e inforna a 180 °C per circa 25–30 minuti finché si forma una bella crosticina dorata."
  },
  "tiramisu": {
    titolo: "Tiramisù Classico",
    categoria: "Dolce al cucchiaio",
    ingredienti: [
      "500 g di mascarpone",
      "5 uova fresche (a temperatura ambiente)",
      "100 g di zucchero semolato",
      "300 g di savoiardi",
      "3–4 tazzine di caffè (non zuccherato, lasciato raffreddare)",
      "Cacao amaro in polvere q.b."
    ],
    preparazione: "Separa i tuorli dagli albumi. Monta i tuorli con lo zucchero fino a ottenere un composto chiaro e spumoso, poi incorpora il mascarpone lavorando con le fruste. Monta a neve ferma gli albumi e uniscili delicatamente dal basso verso l'alto. Inzuppa velocemente i savoiardi nel caffè freddo, fai uno strato nella pirofila, copri con crema al mascarpone e ripeti. Completa con una spolverata abbondante di cacao amaro e lascia riposare in frigo per almeno 2–3 ore."
  },
  "carbonara": {
    titolo: "Pasta alla Carbonara",
    categoria: "Primo piatto romano",
    ingredienti: [
      "320 g di spaghetti o rigatoni",
      "150 g di guanciale",
      "4 tuorli d'uovo",
      "80 g di pecorino romano DOP grattugiato",
      "Pepe nero in grani q.b. e sale (con moderazione)"
    ],
    preparazione: "Taglia il guanciale a listarelle e rosolalo a fuoco dolce finché diventa croccante, poi mettilo da parte tenendo il grasso. In una ciotola mescola i tuorli con il pecorino grattugiato e abbondante pepe nero fino a formare una crema. Cuoci la pasta in acqua bollente, scolala al dente, trasferiscila fuori dal fuoco con un goccio di acqua di cottura e il guanciale, quindi unisci la crema di uova e pecorino mescolando velocemente per non far rapprendere troppo l'uovo."
  },
  "lasagne": {
    titolo: "Lasagne al Forno",
    categoria: "Primo piatto al forno",
    ingredienti: [
      "250 g di sfoglie per lasagne",
      "600 ml di ragù alla bolognese",
      "500 ml di besciamella",
      "120 g di parmigiano reggiano grattugiato"
    ],
    preparazione: "Distribuisci un velo di ragù e besciamella sul fondo di una pirofila. Alterna strati di sfoglia, ragù, besciamella e parmigiano grattugiato. Concludi l'ultimo strato con besciamella, ragù e abbondante parmigiano. Cuoci in forno statico a 180 °C per circa 25–30 minuti fino a doratura."
  }
};

const schoolDocuments = [
  { "title": "MLOL Scuola - Guida Utente", "category": "MLOL / Biblioteca Digitale", "url": "https://www.istitutochecchi.edu.it/download/812/mlol/3277/mlol-scuola-guida-utente.pdf" },
  { "title": "Guida per ottenere credenziali MLOL Scuola", "category": "MLOL / Biblioteca Digitale", "url": "https://www.istitutochecchi.edu.it/download/812/mlol/5488/guida-per-ottenere-credenziali-mlol-scuola.pdf" },
  { "title": "Prime informazioni per i docenti a.s. 26-27", "category": "Guide nuovi docenti", "url": "https://www.istitutochecchi.edu.it/wp-content/uploads/2026/07/Prime-informazioni-per-i-docenti-a.s.-26-27.pdf" },
  { "title": "Check list per i docenti a.s. 26-27", "category": "Guide nuovi docenti", "url": "https://www.istitutochecchi.edu.it/wp-content/uploads/2026/07/Check-list-per-i-docenti-a.s.-26-27.pdf" },
  { "title": "Vademecum per i docenti a.s. 26-27", "category": "Guide nuovi docenti", "url": "https://www.istitutochecchi.edu.it/wp-content/uploads/2026/07/Vademecum-per-i-docenti-a.s.-26-27.pdf" },
  { "title": "Presa di servizio (modulo PDF editabile)", "category": "Presa di servizio", "url": "https://www.istitutochecchi.edu.it/wp-content/uploads/2026/07/presa-di-servizio-1-1.pdf" },
  { "title": "Procedura compilazione e invio presa di servizio A.S. 2026-27", "category": "Presa di servizio", "url": "https://www.istitutochecchi.edu.it/wp-content/uploads/2026/08/Procedura-compilazione-e-invio-presa-di-servizio-A.S.-2026-27.pdf" },
  { "title": "Relazione Finale Formazione Base Sicurezza", "category": "Salute e sicurezza", "url": "https://www.istitutochecchi.edu.it/wp-content/uploads/2026/10/1-Relazione.-F.BASE-NEOASSUNTO.doc" },
  { "title": "Verbale assemblea di classe studenti editabile", "category": "Modulistica studenti", "url": "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2939/verbale-assemblea-di-classe-studenti-editabile.pdf" },
  { "title": "Richiesta assemblea istituto", "category": "Modulistica studenti", "url": "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2940/richiesta_assemblea_istituto.pdf" },
  { "title": "Modello verbale assemblea di istituto", "category": "Modulistica studenti", "url": "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2943/modello-verbale-assemblea-di-istituto-2.pdf" },
  { "title": "Indicazioni richiesta assemblea di istituto", "category": "Modulistica studenti", "url": "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2942/indicazioni-richiesta-assemblea-di-istituto.pdf" }
];

const schoolOrganizationDocs = [
  { "id": "ORG_26_27_COMPLETO", "title": "Organigramma a.s. 2026-2027 (Completo)", "url": "https://www.istitutochecchi.edu.it/download/821/organigramma/7168/organigramma-26-27-completo.pdf" },
  { "id": "COORDINATORI_DIPARTIMENTO_26_27", "title": "Coordinatori di Dipartimento a.s. 2026-2027", "url": "https://www.istitutochecchi.edu.it/download/821/organigramma/7167/coordinatori-dipartimento-a-s-26-27.pdf" },
  { "id": "COORDINATORI_CLASSE_ED_CIVICA_26_27", "title": "Coordinatori di Classe ed Educazione Civica a.s. 2026-2027", "url": "https://www.istitutochecchi.edu.it/download/821/organigramma/7169/coordinatori-di-classe-ed-civica-a-s-26-27.pdf" },
  { "id": "TUTOR_FSL_26_27", "title": "Tutor FSL a.s. 2026-2027", "url": "https://www.istitutochecchi.edu.it/download/821/organigramma/7166/tutor-fsl-2026-2027.pdf" },
  { "id": "ORG_GENERALE_ISTITUTO", "title": "Organigramma Generale dell'Istituto", "url": "https://www.istitutochecchi.edu.it/download/821/organigramma/3339/org_ist_organigramma-generale-dellistituto.pdf" },
  { "id": "FUNZIONIGRAMMA_25_26", "title": "Funzionigramma A. Checchi con nominativi a.s. 2025-2026", "url": "https://www.istitutochecchi.edu.it/download/821/organigramma/5730/funzionigramma-a-checchi-con-nominativi-a-s-2025-2026.pdf" },
  { "id": "CV_PELLITTERI_GENNY", "title": "Curriculum Vitae — Dirigente Scolastica Prof.ssa Genny Pellitteri", "url": "https://www.istitutochecchi.edu.it/download/821/organigramma/3336/cv-pellitteri-genny.pdf" }
];

const schoolRolesData = [
  { id: "FS_INCLUSIONE", category: "Funzioni Strumentali", role: "FS Inclusione (Referenti H)", people: ["Testa", "Cillerai"], html: "🧩 <strong>Funzione Strumentale Inclusione (Referenti H):</strong><br>• <strong>Testa – Cillerai</strong>", triggers: ["fs inclusione", "referente h", "referenti h", "funzione strumentale inclusione", "chi si occupa di inclusione", "chi si occupa dell inclusione", "referente inclusione"] },
  { id: "FS_PTOF", category: "Funzioni Strumentali", role: "FS PTOF", people: ["Freschi", "Tamberi"], html: "📘 <strong>Funzione Strumentale PTOF:</strong><br>• <strong>Freschi – Tamberi</strong>", triggers: ["ptof", "fs ptof", "funzione strumentale ptof", "chi si occupa del ptof", "chi si occupa dei ptof", "referente ptof", "referenti ptof"] },
  { id: "FS_ORIENTAMENTO_ENTRATA", category: "Funzioni Strumentali", role: "FS Orientamento in entrata", people: ["Tafi"], html: "🧭 <strong>Funzione Strumentale Orientamento in entrata:</strong><br>• <strong>Tafi</strong>", triggers: ["fs orientamento", "funzione strumentale orientamento", "referente orientamento", "chi si occupa di orientamento", "chi si occupa dell orientamento"] },
  { id: "FS_FLS", category: "Funzioni Strumentali", role: "FS FLS", people: ["Gennai", "Palmieri"], html: "💼 <strong>Funzione Strumentale FLS:</strong><br>• <strong>Gennai – Palmieri</strong>", triggers: ["fs fls", "funzione strumentale fls", "referente fls", "referenti fls"] },
  { id: "PLESSO_GRAMSCI", category: "Responsabili di Plesso", role: "Responsabile di Plesso – Sede Viale Gramsci", people: ["Lalli"], html: "🏫 <strong>Responsabile di Plesso – Sede Viale Gramsci:</strong><br>• <strong>Lalli</strong>", triggers: ["responsabile plesso viale gramsci", "responsabile di plesso viale gramsci", "responsabile plesso gramsci", "responsabile di plesso gramsci", "referente plesso gramsci", "referente viale gramsci"] },
  { id: "PLESSO_CHECCHI", category: "Responsabili di Plesso", role: "Responsabili di Plesso – Sede Via Padre Checchi", people: ["Frediani", "Frati", "Canu"], html: "🏫 <strong>Responsabili di Plesso – Sede Via Padre Checchi:</strong><br>• <strong>Frediani – Frati – Canu</strong>", triggers: ["responsabile plesso via padre checchi", "responsabile di plesso via padre checchi", "responsabile plesso liceo", "responsabile di plesso liceo", "responsabile plesso checchi", "responsabili plesso checchi", "referente plesso liceo", "referente via padre checchi"] },
  { id: "PLESSO_VENETO", category: "Responsabili di Plesso", role: "Responsabili di Plesso – Sede Piazza Vittorio Veneto", people: ["Galleni", "Palmieri"], html: "🏫 <strong>Responsabili di Plesso – Sede Piazza Vittorio Veneto:</strong><br>• <strong>Galleni – Palmieri</strong>", triggers: ["responsabile plesso piazza vittorio veneto", "responsabile di plesso piazza vittorio veneto", "responsabile plesso vittorio veneto", "responsabile plesso moda", "responsabile di plesso moda", "referente plesso moda", "referente piazza vittorio veneto"] },
  { id: "TEAM_DIGITALE", category: "Team Digitale", role: "Team Digitale e Animatore Digitale", people: ["Donato", "Frediani", "Bolzan", "Turini", "Vorraro", "Ziino"], html: "💻 <strong>Team Digitale:</strong><br>• <strong>Animatore Digitale:</strong> Donato<br>• <strong>Team Docenti:</strong> Frediani – Bolzan – Turini<br>• <strong>Personale ATA:</strong> Vorraro, Ziino", triggers: ["team digitale", "animatore digitale", "chi e l animatore digitale", "chi fa parte del team digitale"] },
  { id: "TEAM_BULLISMO", category: "Team e Commissioni", role: "Team Bullismo e Cyberbullismo", people: ["Stinco", "Menale", "Frisone", "Cimmelli", "Palmieri", "Federigi"], html: "🛡️ <strong>Team Bullismo e Cyberbullismo:</strong><br>• <strong>Referente:</strong> Stinco<br>• <strong>Team:</strong> Menale, Frisone, Cimmelli, Palmieri, Federigi", triggers: ["bullismo", "cyberbullismo", "team bullismo", "team cyberbullismo", "referente bullismo", "referente cyberbullismo"] },
  { id: "TEAM_MOBILITA", category: "Team e Commissioni", role: "Team Mobilità Internazionale", people: ["Fruci", "Frediani", "Arosio", "Orlando", "Montanelli", "Paoletti"], html: "✈️ <strong>Team Mobilità Internazionale:</strong><br>• <strong>Referente:</strong> Fruci<br>• <strong>Team:</strong> Frediani – Arosio – Orlando – Montanelli – Paoletti", triggers: ["mobilita internazionale", "team mobilita", "referente mobilita", "erasmus"] },
  { id: "COMM_ACCOGLIENZA", category: "Team e Commissioni", role: "Commissione Accoglienza", people: ["Cerbioni", "Tosi", "Di Modica"], html: "🤝 <strong>Accoglienza:</strong><br>• <strong>Referente:</strong> Cerbioni<br>• <strong>Commissione:</strong> Tosi – Di Modica", triggers: ["accoglienza", "referente accoglienza", "commissione accoglienza"] },
  { id: "COMM_INVALSI", category: "Team e Commissioni", role: "Referente e Commissione Invalsi", people: ["Frediani", "Tosi", "Mazzocchi"], html: "📊 <strong>Invalsi:</strong><br>• <strong>Referente:</strong> Frediani<br>• <strong>Commissione:</strong> Tosi, Mazzocchi", triggers: ["invalsi", "referente invalsi", "commissione invalsi", "prove invalsi"] },
  { id: "COMM_SALUTE", category: "Team e Commissioni", role: "Educazione alla Salute / Benessere a scuola", people: ["Catalano", "Canneri", "Tognarelli", "Panchetti"], html: "🩺 <strong>Educazione alla Salute / Benessere a scuola:</strong><br>• <strong>Referente:</strong> Catalano<br>• <strong>Commissione:</strong> Canneri – Tognarelli – Panchetti", triggers: ["ed salute", "educazione alla salute", "educazione salute", "benessere a scuola", "benessere", "referente salute", "referente benessere", "commissione salute"] },
  { id: "NIV", category: "Nuclei e Valutazione", role: "NIV (Nucleo Interno di Valutazione)", people: ["DS (Prof.ssa Genny Pellitteri)", "Frediani", "Bolzan", "Donato"], html: "📋 <strong>NIV (Nucleo Interno di Valutazione):</strong><br>• <strong>DS (Prof.ssa Genny Pellitteri), Frediani, Bolzan, Donato</strong>", triggers: ["niv", "nucleo interno valutazione", "nucleo interno di valutazione", "nucleo valutazione"] },
  { id: "REF_STRANIERI", category: "Referenti", role: "Referente Alunni Stranieri", people: ["Nazzi"], html: "🌍 <strong>Referente Alunni Stranieri:</strong><br>• <strong>Nazzi</strong>", triggers: ["alunni stranieri", "studenti stranieri", "referente alunni stranieri", "referente stranieri"] },
  { id: "REF_DSA_BES", category: "Referenti", role: "Referente DSA / BES", people: ["Canu"], html: "📘 <strong>Referente DSA / BES:</strong><br>• <strong>Canu</strong>", triggers: ["referente dsa", "referente bes", "referente dsa bes", "dsa", "chi si occupa di dsa", "chi si occupa di bes"] },
  { id: "REF_STUDENTE_ATLETA", category: "Referenti", role: "Referente Studente-Atleta", people: ["Angelini"], html: "🏅 <strong>Referente Studente-Atleta:</strong><br>• <strong>Angelini</strong>", triggers: ["studente atleta", "studenti atleti", "referente studente atleta", "ref studente atleta"] },
  { id: "REF_ED_CIVICA", category: "Referenti", role: "Referenti Educazione Civica", people: ["Donati", "Orsini"], html: "⚖️ <strong>Referenti Educazione Civica:</strong><br>• <strong>Donati – Orsini</strong>", triggers: ["referente educazione civica", "referenti educazione civica", "referente ed civica", "referenti ed civica", "chi si occupa di educazione civica"] },
  { id: "REF_SCIENZE_MOTORIE", category: "Referenti", role: "Referente Scienze Motorie", people: ["Lotti"], html: "🏃 <strong>Referente Scienze Motorie:</strong><br>• <strong>Lotti</strong>", triggers: ["scienze motorie", "referente scienze motorie", "ref scienze motorie"] },
  { id: "REF_FORMAZIONE_ADSS", category: "Referenti", role: "Referenti Formazione ADSS", people: ["Rai", "Testa"], html: "🎓 <strong>Referenti Formazione ADSS:</strong><br>• <strong>Rai – Testa</strong>", triggers: ["formazione adss", "referente formazione adss", "referenti formazione adss"] },
  { id: "REF_FORMAZIONE", category: "Referenti", role: "Referente Formazione", people: ["Frati"], html: "🎓 <strong>Referente Formazione:</strong><br>• <strong>Frati</strong>", triggers: ["referente formazione", "referente della formazione"] },
  { id: "COMM_ELETTORALE", category: "Commissioni", role: "Commissione Elettorale", people: ["Galleni", "Senese", "Carli", "Freschi"], html: "🗳️ <strong>Commissione Elettorale:</strong><br>• <strong>Galleni – Senese – Carli – Freschi</strong>", triggers: ["commissione elettorale", "elettorale"] },
  { id: "COMITATO_VALUTAZIONE", category: "Commissioni", role: "Comitato di Valutazione", people: ["Vaccaro", "Cillerai", "Vincenti", "Lalli (supplente)"], html: "⚖️ <strong>Comitato di Valutazione:</strong><br>• <strong>Vaccaro – Cillerai – Vincenti – Lalli (supplente)</strong>", triggers: ["comitato di valutazione", "comitato valutazione"] },
  { id: "COMM_COMPETIZIONI_SCIENTIFICHE", category: "Commissioni", role: "Commissione Competizioni Scientifiche", people: ["Tafi", "Tamberi"], html: "🔬 <strong>Commissione Competizioni Scientifiche:</strong><br>• <strong>Tafi – Tamberi</strong>", triggers: ["competizioni scientifiche", "commissione competizioni scientifiche", "gare scientifiche", "olimpiadi scientifiche"] },
  { id: "COMM_FSL", category: "Commissioni", role: "Commissione FSL", people: ["Desideri", "Frediani", "Vaccaro", "Vaiani", "Forte", "Schiera", "Simoncini"], html: "💼 <strong>Commissione FSL:</strong><br>• <strong>Desideri – Frediani – Vaccaro – Vaiani – Forte – Schiera – Simoncini</strong>", triggers: ["commissione fsl"] },
  { id: "COMM_ORARIO", category: "Commissioni", role: "Commissione Orario", people: ["Donato", "Frisone", "Menale (ADSS)"], html: "🕒 <strong>Commissione Orario:</strong><br>• <strong>Donato – Frisone / Menale (ADSS)</strong>", triggers: ["commissione orario", "chi fa l orario", "chi fa orario", "referente orario"] },
  { id: "COMM_ORIENTAMENTO_ENTRATA", category: "Commissioni", role: "Commissione Orientamento in entrata", people: ["Paoletti", "Angelini", "Buti", "Desideri", "Lalli", "Marino", "Montanelli"], html: "🧭 <strong>Commissione Orientamento in entrata:</strong><br>• <strong>Paoletti – Angelini – Buti – Desideri – Lalli – Marino – Montanelli</strong>", triggers: ["commissione orientamento", "commissione orientamento in entrata"] },
  { id: "ORIENTATORE_E_TUTOR", category: "Orientamento e Tutor", role: "Orientatore e Tutor", people: ["Frediani (Orientatore)", "Nazzi", "Guarino", "Vaccaro", "Tortorella", "Desideri", "Senese", "Scardaccione", "Tamberi", "Cerbioni", "Menale", "Rasori", "Faraoni", "Frisone", "Galfano", "Sibione", "Canneri", "Tognarelli"], html: "🎓 <strong>Orientatore e Tutor:</strong><br><br>• <strong>Orientatore:</strong> Frediani<br>• <strong>Tutor (17):</strong><br>1. Nazzi &nbsp;|&nbsp; 2. Guarino &nbsp;|&nbsp; 3. Vaccaro &nbsp;|&nbsp; 4. Tortorella &nbsp;|&nbsp; 5. Desideri<br>6. Senese &nbsp;|&nbsp; 7. Scardaccione &nbsp;|&nbsp; 8. Tamberi &nbsp;|&nbsp; 9. Cerbioni &nbsp;|&nbsp; 10. Menale<br>11. Rasori &nbsp;|&nbsp; 12. Faraoni &nbsp;|&nbsp; 13. Frisone &nbsp;|&nbsp; 14. Galfano &nbsp;|&nbsp; 15. Sibione<br>16. Canneri &nbsp;|&nbsp; 17. Tognarelli", triggers: ["orientatore", "orientatore e tutor", "elenco tutor", "chi sono i tutor"] },
  { id: "FIGURE_SICUREZZA", category: "Figure Sicurezza", role: "Figure Sicurezza (ASPP e RLS)", people: ["Palmieri (ASPP)", "Diazzi (RLS)"], html: "🦺 <strong>Figure Sicurezza:</strong><br>• <strong>ASPP:</strong> Palmieri<br>• <strong>RLS:</strong> Diazzi", triggers: ["figure sicurezza", "aspp", "rls", "responsabile sicurezza", "addetto sicurezza"] }
];

const schoolLabsData = [
  { lab: "Modellistica 1", sede: "V. Veneto", responsabile: "Mazza", keywords: ["modellistica 1"] },
  { lab: "Modellistica 2", sede: "V. Veneto", responsabile: "Desideri", keywords: ["modellistica 2"] },
  { lab: "Informatica", sede: "V. Veneto", responsabile: "Galleni", keywords: ["laboratorio informatica", "lab informatica", "informatica v veneto", "informatica vittorio veneto", "informatica moda"] },
  { lab: "LIM / Calzaturiero", sede: "V. Veneto", responsabile: "Vaiani", keywords: ["lim calzaturiero", "laboratorio calzaturiero", "calzaturiero", "laboratorio lim"] },
  { lab: "Palestra nuova", sede: "Checchi", responsabile: "Schiera", keywords: ["palestra nuova"] },
  { lab: "Palazzetto", sede: "Checchi", responsabile: "Angelini", keywords: ["palazzetto"] },
  { lab: "Fisica / Scienze", sede: "Checchi", responsabile: "Pennacchio", keywords: ["fisica scienze", "laboratorio fisica", "laboratorio scienze", "lab fisica", "lab scienze"] },
  { lab: "Informatico 1", sede: "Checchi", responsabile: "Turini", keywords: ["informatico 1", "laboratorio informatico 1"] },
  { lab: "Informatico 2", sede: "Checchi", responsabile: "Turini", keywords: ["informatico 2", "laboratorio informatico 2"] },
  { lab: "Meccanica", sede: "Gramsci", responsabile: "Picciolo", keywords: ["meccanica", "laboratorio meccanica", "lab meccanica"] },
  { lab: "Impianti elettrici", sede: "Gramsci", responsabile: "Cerrato", keywords: ["impianti elettrici", "laboratorio impianti elettrici"] },
  { lab: "Misure elettriche", sede: "Gramsci", responsabile: "Miatto", keywords: ["misure elettriche", "misure elettr", "laboratorio misure"] },
  { lab: "Elettropneumatica", sede: "Gramsci", responsabile: "Miatto", keywords: ["elettropneumatica", "laboratorio elettropneumatica"] },
  { lab: "Autocad", sede: "Gramsci", responsabile: "Diazzi", keywords: ["autocad", "laboratorio autocad", "lab autocad"] },
  { lab: "Linguistico / Green", sede: "Gramsci", responsabile: "D'Avico", keywords: ["linguistico green", "laboratorio linguistico"] },
  { lab: "Palestra", sede: "Gramsci", responsabile: "Grassini", keywords: ["palestra gramsci", "palestra sede centrale"] },
  { lab: "Aula Green", sede: "Gramsci", responsabile: "Canneri", keywords: ["aula green"] }
];

const italianStateChargesData = {
  presidenteRepubblica: {
    carica: "Presidente della Repubblica Italiana",
    titolare: "Sergio Mattarella",
    sede: "Palazzo del Quirinale",
    dettagli: "In carica dal 3 febbraio 2015 (rieletto per il secondo mandato il 29 gennaio 2022)",
    triggers: [
      "presidente della repubblica", "presidente repubblica", "capo dello stato",
      "quirinale", "chi e il presidente della repubblica", "chi e il capo dello stato"
    ]
  },
  altreCariche: [
    { carica: "Presidente del Senato della Repubblica", titolare: "Ignazio La Russa", sede: "Palazzo Madama", triggers: ["presidente del senato", "presidente senato", "chi e il presidente del senato"] },
    { carica: "Presidente della Camera dei deputati", titolare: "Lorenzo Fontana", sede: "Palazzo Montecitorio", triggers: ["presidente della camera", "presidente camera", "chi e il presidente della camera"] },
    { carica: "Presidente della Corte Costituzionale", titolare: "Giovanni Amoroso", sede: "Palazzo della Consulta", triggers: ["presidente corte costituzionale", "presidente della corte costituzionale", "presidente consulta"] }
  ]
};

const italianGovernmentData = {
  nomeGoverno: "Governo Meloni (XIX Legislatura)",
  ultimoAggiornamento: "Aprile 2026",
  coalizione: "Centrodestra (Fratelli d'Italia, Lega, Forza Italia)",
  presidenteConsiglio: {
    carica: "Presidente del Consiglio dei ministri",
    titolare: "Giorgia Meloni",
    partito: "FdI",
    triggers: ["presidente del consiglio", "premier", "capo del governo", "chi guida il governo"]
  },
  vicepresidenti: [
    { titolare: "Antonio Tajani", partito: "FI" },
    { titolare: "Matteo Salvini", partito: "Lega" }
  ],
  sottosegretarioPresidenza: {
    carica: "Sottosegretario alla Presidenza del Consiglio (Segretario del CdM)",
    titolare: "Alfredo Mantovano",
    partito: "Ind."
  },
  ministriConPortafoglio: [
    { dicastero: "Affari esteri e cooperazione internazionale", titolare: "Antonio Tajani", partito: "FI", triggers: ["ministro esteri", "ministro affari esteri", "ministro degli esteri"] },
    { dicastero: "Interno", titolare: "Matteo Piantedosi", partito: "Ind.", triggers: ["ministro interno", "ministro dell interno", "ministro degli interni"] },
    { dicastero: "Giustizia", titolare: "Carlo Nordio", partito: "FdI", triggers: ["ministro giustizia", "ministro della giustizia", "guardasigilli"] },
    { dicastero: "Difesa", titolare: "Guido Crosetto", partito: "FdI", triggers: ["ministro difesa", "ministro della difesa"] },
    { dicastero: "Economia e finanze", titolare: "Giancarlo Giorgetti", partito: "Lega", triggers: ["ministro economia", "ministro finanze", "ministro economia e finanze", "mef"] },
    { dicastero: "Imprese e Made in Italy", titolare: "Adolfo Urso", partito: "FdI", triggers: ["ministro imprese", "ministro made in italy", "ministro sviluppo economico", "mimit"] },
    { dicastero: "Agricoltura, sovranità alimentare e foreste", titolare: "Francesco Lollobrigida", partito: "FdI", triggers: ["ministro agricoltura", "ministro sovranita alimentare", "masaf"] },
    { dicastero: "Ambiente e sicurezza energetica", titolare: "Gilberto Pichetto Fratin", partito: "FI", triggers: ["ministro ambiente", "ministro energia", "ministro sicurezza energetica", "mase"] },
    { dicastero: "Infrastrutture e trasporti", titolare: "Matteo Salvini", partito: "Lega", triggers: ["ministro infrastrutture", "ministro trasporti", "mit"] },
    { dicastero: "Lavoro e politiche sociali", titolare: "Marina Elvira Calderone", partito: "Ind.", triggers: ["ministro lavoro", "ministra lavoro", "ministro politiche sociali"] },
    { dicastero: "Istruzione e merito", titolare: "Giuseppe Valditara", partito: "Lega", triggers: ["ministro istruzione", "ministro dell istruzione", "ministro scuola", "mim"] },
    { dicastero: "Università e ricerca", titolare: "Anna Maria Bernini", partito: "FI", triggers: ["ministro universita", "ministra universita", "ministro ricerca", "mur"] },
    { dicastero: "Cultura", titolare: "Alessandro Giuli", partito: "Ind.", triggers: ["ministro cultura", "ministro della cultura", "mic"] },
    { dicastero: "Salute", titolare: "Orazio Schillaci", partito: "Ind.", triggers: ["ministro salute", "ministro della salute", "ministro sanita"] },
    { dicastero: "Turismo", titolare: "Gianmarco Mazzi", partito: "FdI", triggers: ["ministro turismo", "ministro del turismo"] }
  ],
  ministriSenzaPortafoglio: [
    { dicastero: "Rapporti con il Parlamento", titolare: "Luca Ciriani", partito: "FdI", triggers: ["ministro rapporti parlamento", "rapporti con il parlamento"] },
    { dicastero: "Pubblica amministrazione", titolare: "Paolo Zangrillo", partito: "FI", triggers: ["ministro pubblica amministrazione"] },
    { dicastero: "Affari regionali e autonomie", titolare: "Roberto Calderoli", partito: "Lega", triggers: ["ministro affari regionali", "ministro autonomie"] },
    { dicastero: "Protezione civile e politiche del mare", titolare: "Nello Musumeci", partito: "FdI", triggers: ["ministro protezione civile", "ministro politiche del mare", "ministro mare"] },
    { dicastero: "Affari europei, PNRR e politiche di coesione", titolare: "Tommaso Foti", partito: "FdI", triggers: ["ministro affari europei", "ministro pnrr", "ministro coesione"] },
    { dicastero: "Sport e giovani", titolare: "Andrea Abodi", partito: "Ind.", triggers: ["ministro sport", "ministro giovani", "ministro sport e giovani"] },
    { dicastero: "Famiglia, natalità e pari opportunità", titolare: "Eugenia Maria Roccella", partito: "FdI", triggers: ["ministro famiglia", "ministra famiglia", "ministro pari opportunita"] },
    { dicastero: "Disabilità", titolare: "Alessandra Locatelli", partito: "Lega", triggers: ["ministro disabilita", "ministra disabilita"] },
    { dicastero: "Riforme istituzionali e semplificazione normativa", titolare: "Maria Elisabetta Alberti Casellati", partito: "FI", triggers: ["ministro riforme", "ministra riforme", "ministro riforme istituzionali"] }
  ]
};

const commonTyposMap = {
  "dgsa": "dsga", "dsag": "dsga", "dsg": "dsga",
  "ptfo": "ptof", "potf": "ptof", "pof": "ptof",
  "presdie": "preside", "presid": "preside", "presiede": "preside",
  "dirigete": "dirigente", "dirignete": "dirigente",
  "pelitteri": "pellitteri", "peliteri": "pellitteri",
  "jenny": "genny", "geni": "genny",
  "segretria": "segreteria", "segretaria": "segreteria", "segreterai": "segreteria", "segretarie": "segreterie",
  "organigrama": "organigramma", "organigrmma": "organigramma", "organigamma": "organigramma",
  "funzionigrama": "funzionigramma",
  "assembela": "assemblea", "assmblea": "assemblea", "assemble": "assemblea",
  "orientamneto": "orientamento", "orentamento": "orientamento", "orientmento": "orientamento",
  "invals": "invalsi", "invalis": "invalsi",
  "bulismo": "bullismo", "bullsimo": "bullismo", "cyberbulismo": "cyberbullismo", "ciberbullismo": "cyberbullismo",
  "laboratrio": "laboratorio", "labortorio": "laboratorio", "laboratoio": "laboratorio",
  "palesrta": "palestra", "paletsra": "palestra", "palazzeto": "palazzetto",
  "formazzione": "formazione", "formazone": "formazione",
  "inclusone": "inclusione", "incusione": "inclusione",
  "accoglienz": "accoglienza", "acoglienza": "accoglienza",
  "mobilta": "mobilita", "mobilità": "mobilita",
  "sicureza": "sicurezza", "sicuerezza": "sicurezza",
  "fotocpie": "fotocopie", "fotocope": "fotocopie",
  "trasferimneto": "trasferimento", "trasfermento": "trasferimento",
  "pasaggio": "passaggio", "passagio": "passaggio",
  "sportelo": "sportello", "matemtica": "matematica", "matematcia": "matematica",
  "monatnelli": "montanelli", "fredani": "frediani", "frendiani": "frediani",
  "donat": "donato", "palmirei": "palmieri", "palmeiri": "palmieri", "cilerai": "cillerai",
  "tamber": "tamberi", "fresch": "freschi", "cerboni": "cerbioni", "desidri": "desideri",
  "tognareli": "tognarelli", "panchtti": "panchetti", "diaz": "diazzi", "diazi": "diazzi", "davico": "d avico",
  "govenro": "governo", "govreno": "governo", "minstro": "ministro", "minstri": "ministri",
  "valditra": "valditara", "giorgeti": "giorgetti", "tajni": "tajani", "salivni": "salvini",
  "croseto": "crosetto", "piantedsi": "piantedosi", "schilaci": "schillaci",
  "matarela": "mattarella", "repubica": "repubblica", "republbica": "repubblica", "quirnale": "quirinale",
  "ricete": "ricette", "valte": "valute", "sinonmi": "sinonimi", "sinonmo": "sinonimo", "meto": "meteo",
  "radcie": "radice", "quadarata": "quadrata", "geometirco": "geometrico", "fisicio": "fisico"
};

let knownVocabularyCache = null;
let waitingForFormSelection = false;
let activeTopicContext = null;
let lastMatchedFaq = null;
let lastResponseIndex = -1;
let usedRandomIndices = {};
let initialWelcomeBubbleHTML = "";

function getChatContainer() {
  return document.getElementById("chat-messages") || document.getElementById("chat-box");
}

function captureInitialWelcomeBubble() {
  const chatBox = getChatContainer();
  if (chatBox && chatBox.firstElementChild && !initialWelcomeBubbleHTML) {
    initialWelcomeBubbleHTML = chatBox.firstElementChild.outerHTML;
  }
}

function levenshteinDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const matrix = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

function buildKnownVocabulary() {
  if (knownVocabularyCache) return knownVocabularyCache;
  const vocab = new Set([
    "arturo", "checchi", "fucecchio", "dirigente", "preside", "pellitteri", "genny",
    "dsga", "pepe", "alessandro", "vicepreside", "collaboratori", "donato", "frediani",
    "segreteria", "uffici", "orari", "organigramma", "funzionigramma", "coordinatori",
    "dipartimento", "classe", "educazione", "civica", "tutor", "fsl", "fls",
    "funzioni", "strumentali", "inclusione", "ptof", "orientamento", "entrata",
    "plesso", "plessi", "gramsci", "veneto", "liceo", "moda", "digitale", "animatore",
    "bullismo", "cyberbullismo", "mobilita", "internazionale", "accoglienza", "invalsi",
    "salute", "benessere", "niv", "valutazione", "stranieri", "dsa", "bes", "atleta",
    "motorie", "formazione", "adss", "elettorale", "comitato", "competizioni",
    "scientifiche", "orario", "orientatore", "sicurezza", "aspp", "rls",
    "laboratorio", "laboratori", "modellistica", "informatica", "informatico",
    "calzaturiero", "palestra", "palazzetto", "fisica", "scienze", "meccanica",
    "impianti", "elettrici", "misure", "elettriche", "elettropneumatica", "autocad",
    "linguistico", "green", "aula", "assemblea", "istituto", "verbale", "piano",
    "lavoro", "passaggio", "indirizzo", "sezione", "trasferimento", "sportello",
    "didattico", "matematica", "fotocopie", "esperti", "esterni", "notebook",
    "credenziali", "password", "teams", "outlook", "microsoft", "ferie", "argo",
    "mlol", "medialibrary", "biblioteca", "alunni", "studenti", "classi", "numeri",
    "storia", "presentazione", "contesto", "open", "day", "contatti", "telefono",
    "email", "pec", "barzelletta", "indovinello",
    "governo", "italiano", "italia", "composizione", "ministro", "ministra", "ministri",
    "presidente", "consiglio", "premier", "vicepresidente", "vicepresidenti", "sottosegretario",
    "repubblica", "mattarella", "sergio", "quirinale", "stato", "senato", "camera",
    "russa", "fontana", "corte", "costituzionale", "amoroso", "cariche",
    "meteo", "temperatura", "valuta", "valute", "cambio", "ricetta", "ricette",
    "sinonimo", "sinonimi", "termine", "termini", "calcolo", "calcola", "mondo", "fuso",
    "radice", "quadrata", "cubica", "area", "perimetro", "volume", "velocita", "forza",
    "energia", "densita", "ohm", "wikipedia", "paese", "curiosita", "aria"
  ]);

  if (typeof appConfig !== "undefined" && Array.isArray(appConfig.faqs)) {
    appConfig.faqs.forEach(f => {
      (f.keywords || []).forEach(kw => {
        normalizeFormText(kw).split(" ").forEach(w => {
          if (w.length >= 4) vocab.add(w);
        });
      });
    });
  }

  schoolRolesData.forEach(r => {
    (r.triggers || []).forEach(tr => {
      normalizeFormText(tr).split(" ").forEach(w => {
        if (w.length >= 4) vocab.add(w);
      });
    });
    (r.people || []).forEach(p => {
      normalizeFormText(p).split(" ").forEach(w => {
        if (w.length >= 4) vocab.add(w);
      });
    });
  });

  schoolLabsData.forEach(l => {
    normalizeFormText(`${l.lab} ${l.sede} ${l.responsabile}`).split(" ").forEach(w => {
      if (w.length >= 4) vocab.add(w);
    });
  });

  if (typeof italianStateChargesData !== "undefined" && italianStateChargesData) {
    const s = italianStateChargesData;
    normalizeFormText(`${s.presidenteRepubblica.carica} ${s.presidenteRepubblica.titolare}`).split(" ").forEach(w => {
      if (w.length >= 4) vocab.add(w);
    });
    s.altreCariche.forEach(c => {
      normalizeFormText(`${c.carica} ${c.titolare}`).split(" ").forEach(w => {
        if (w.length >= 4) vocab.add(w);
      });
    });
  }

  if (typeof italianGovernmentData !== "undefined" && italianGovernmentData) {
    const g = italianGovernmentData;
    normalizeFormText(`${g.presidenteConsiglio.titolare} ${g.sottosegretarioPresidenza.titolare}`).split(" ").forEach(w => {
      if (w.length >= 4) vocab.add(w);
    });
    g.vicepresidenti.forEach(v => {
      normalizeFormText(v.titolare).split(" ").forEach(w => {
        if (w.length >= 4) vocab.add(w);
      });
    });
    [...g.ministriConPortafoglio, ...g.ministriSenzaPortafoglio].forEach(m => {
      normalizeFormText(`${m.dicastero} ${m.titolare}`).split(" ").forEach(w => {
        if (w.length >= 4) vocab.add(w);
      });
    });
  }

  if (typeof appConfig !== "undefined" && appConfig.dictionary) {
    Object.keys(appConfig.dictionary).forEach(k => {
      normalizeFormText(k).split(" ").forEach(w => {
        if (w.length >= 4) vocab.add(w);
      });
    });
  }

  knownVocabularyCache = Array.from(vocab);
  return knownVocabularyCache;
}

function correctSpellingInQuery(rawNormalized) {
  const vocab = buildKnownVocabulary();
  const stopTokens = new Set([
    "ciao", "salve", "chi", "che", "cosa", "come", "dove", "quando", "quale", "quali",
    "quanti", "quante", "per", "con", "del", "della", "dei", "delle", "dello", "degli",
    "nel", "nella", "nei", "nelle", "sul", "sulla", "sui", "sulle", "una", "uno", "gli",
    "sono", "siamo", "avete", "fare", "puoi", "mi", "ti", "si", "ci", "vi", "non", "ma",
    "attuale", "attuali"
  ]);

  const tokens = rawNormalized.split(" ");
  const correctedTokens = tokens.map(token => {
    if (!token) return token;
    if (commonTyposMap[token]) return commonTyposMap[token];
    if (token.length < 5 || stopTokens.has(token) || /^\d+$/.test(token)) return token;
    if (vocab.includes(token)) return token;

    const maxDist = token.length >= 8 ? 2 : 1;
    let bestMatch = token;
    let bestDist = maxDist + 1;

    for (const candidate of vocab) {
      if (Math.abs(candidate.length - token.length) > maxDist) continue;
      if (candidate[0] !== token[0] && token.length < 7) continue;
      const dist = levenshteinDistance(token, candidate);
      if (dist < bestDist) {
        bestDist = dist;
        bestMatch = candidate;
        if (dist === 1 && token.length < 8) break;
      }
    }

    return bestMatch;
  });

  return correctedTokens.join(" ").replace(/\s+/g, " ").trim();
}

function normalizeBasic(str) {
  const cleaned = (str || "")
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/[èé]/g, "e")
    .replace(/[àá]/g, "a")
    .replace(/[ìí]/g, "i")
    .replace(/[òó]/g, "o")
    .replace(/[ùú]/g, "u")
    .replace(/^[?.,!;:\-]+|[?.,!;:\-]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return "";
  return correctSpellingInQuery(cleaned);
}

function normalizeFormText(str) {
  return (str || "")
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/[èé]/g, "e")
    .replace(/[àá]/g, "a")
    .replace(/[ìí]/g, "i")
    .replace(/[òó]/g, "o")
    .replace(/[ùú]/g, "u")
    .replace(/<[^>]*>?/gm, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function roundNum(val, decimals = 6) {
  const factor = Math.pow(10, decimals);
  return Math.round((val + Number.EPSILON) * factor) / factor;
}

function calcolaEspressioneMatematica(rawQuery, cleanQuery) {
  const q = (cleanQuery || "").toLowerCase();
  const rawLower = (rawQuery || "").toLowerCase();

  const cubeRootMatch = q.match(/\b(?:radice\s+cubica(?:\s+di)?|cbrt)\s*\(?(-?\d+(?:[.,]\d+)?)\)?/);
  if (cubeRootMatch) {
    const num = parseFloat(cubeRootMatch[1].replace(",", "."));
    if (!Number.isNaN(num)) {
      const res = Math.cbrt(num);
      return `🧮 <strong>Radice cubica:</strong> ∛${num} = <strong>${roundNum(res)}</strong>`;
    }
  }

  const sqrtMatch = q.match(/\b(?:radice\s+quadrata(?:\s+di)?|radice(?:\s+di)?|sqrt)\s*\(?(\d+(?:[.,]\d+)?)\)?/) ||
                    rawLower.match(/√\s*\(?(\d+(?:[.,]\d+)?)\)?/);
  if (sqrtMatch) {
    const num = parseFloat(sqrtMatch[1].replace(",", "."));
    if (!Number.isNaN(num) && num >= 0) {
      const res = Math.sqrt(num);
      return `🧮 <strong>Radice quadrata:</strong> √${num} = <strong>${roundNum(res)}</strong>`;
    }
  }

  const exprCandidate = rawLower
    .replace(/^(calcola|quanto fa|risolvi|che fa|operazione|conto)\s+/i, "")
    .replace(/[?=!]+$/g, "")
    .trim();

  const hasOperator = /[+\-*/×÷^%]/.test(exprCandidate) && /\d/.test(exprCandidate);
  const explicitCalc = /\b(calcola|quanto fa|risolvi|calcolo|conteggio|potenza|elevato)\b/.test(q) && /\d/.test(q);
  if (!hasOperator && !explicitCalc) return null;

  let normalizedExpr = exprCandidate
    .replace(/,/g, ".")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/\^/g, "**")
    .replace(/(\d+(?:\.\d+)?)\s*%/g, "($1/100)")
    .replace(/\s+/g, "");

  if (!/^[0-9+\-*/().*]+$/.test(normalizedExpr)) return null;

  let parens = 0;
  for (const ch of normalizedExpr) {
    if (ch === "(") parens++;
    if (ch === ")") parens--;
    if (parens < 0) return null;
  }
  if (parens !== 0) return null;

  try {
    const res = Function(`"use strict"; return (${normalizedExpr});`)();
    if (typeof res !== "number" || !Number.isFinite(res)) return null;
    return `🧮 <strong>Calcolo:</strong> <code>${exprCandidate}</code> = <strong>${roundNum(res, 8)}</strong>`;
  } catch (_) {
    return null;
  }
}

function calcolaGeometria(cleanQuery) {
  const q = (cleanQuery || "").toLowerCase();
  if (!/\b(area|perimetro|circonferenza|volume|superficie|quadrato|rettangolo|cerchio|triangolo|cubo|sfera|cilindro)\b/.test(q)) {
    return null;
  }

  const nums = Array.from(q.matchAll(/(\d+(?:[.,]\d+)?)/g)).map(m => parseFloat(m[1].replace(",", ".")));
  if (nums.length === 0) return null;

  if (q.includes("quadrato")) {
    const l = nums[0];
    return (
      `📐 <strong>Geometria — Quadrato</strong> (lato = ${l})<br><br>` +
      `• <strong>Area:</strong> ${roundNum(l * l)} (<em>l²</em>)<br>` +
      `• <strong>Perimetro:</strong> ${roundNum(4 * l)} (<em>4·l</em>)<br>` +
      `• <strong>Diagonale:</strong> ${roundNum(l * Math.SQRT2)} (<em>l·√2</em>)`
    );
  }

  if (q.includes("rettangolo") && nums.length >= 2) {
    const [b, h] = nums;
    return (
      `📐 <strong>Geometria — Rettangolo</strong> (base = ${b}, altezza = ${h})<br><br>` +
      `• <strong>Area:</strong> ${roundNum(b * h)} (<em>b·h</em>)<br>` +
      `• <strong>Perimetro:</strong> ${roundNum(2 * (b + h))} (<em>2·(b+h)</em>)<br>` +
      `• <strong>Diagonale:</strong> ${roundNum(Math.hypot(b, h))} (<em>√(b²+h²)</em>)`
    );
  }

  if (q.includes("cerchio")) {
    const r = nums[0];
    return (
      `📐 <strong>Geometria — Cerchio</strong> (raggio = ${r})<br><br>` +
      `• <strong>Area:</strong> ${roundNum(Math.PI * r * r)} (<em>π·r²</em>)<br>` +
      `• <strong>Circonferenza:</strong> ${roundNum(2 * Math.PI * r)} (<em>2·π·r</em>)`
    );
  }

  if (q.includes("triangolo") && nums.length >= 2) {
    const [b, h] = nums;
    return (
      `📐 <strong>Geometria — Triangolo</strong> (base = ${b}, altezza = ${h})<br><br>` +
      `• <strong>Area:</strong> ${roundNum((b * h) / 2)} (<em>(b·h)/2</em>)`
    );
  }

  if (q.includes("cubo")) {
    const l = nums[0];
    return (
      `📐 <strong>Geometria Solida — Cubo</strong> (spigolo = ${l})<br><br>` +
      `• <strong>Volume:</strong> ${roundNum(Math.pow(l, 3))} (<em>l³</em>)<br>` +
      `• <strong>Superficie totale:</strong> ${roundNum(6 * l * l)} (<em>6·l²</em>)`
    );
  }

  if (q.includes("sfera")) {
    const r = nums[0];
    return (
      `📐 <strong>Geometria Solida — Sfera</strong> (raggio = ${r})<br><br>` +
      `• <strong>Volume:</strong> ${roundNum((4 / 3) * Math.PI * Math.pow(r, 3))} (<em>4/3·π·r³</em>)<br>` +
      `• <strong>Superficie:</strong> ${roundNum(4 * Math.PI * r * r)} (<em>4·π·r²</em>)`
    );
  }

  return null;
}

function calcolaFisica(cleanQuery) {
  const q = (cleanQuery || "").toLowerCase();
  if (!/\b(velocita|forza|peso|energia\s+cinetica|cinetica|densita|ohm|tensione|corrente|resistenza)\b/.test(q)) {
    return null;
  }

  const nums = Array.from(q.matchAll(/(\d+(?:[.,]\d+)?)/g)).map(m => parseFloat(m[1].replace(",", ".")));
  if (nums.length === 0) return null;

  if (/\b(peso|forza\s+peso)\b/.test(q) && nums.length >= 1) {
    const m = nums[0];
    const g = nums[1] || 9.81;
    return `⚛️ <strong>Fisica — Forza Peso</strong> (m = ${m} kg, g = ${g} m/s²)<br>• <strong>P = m·g:</strong> <strong>${roundNum(m * g)} N</strong>`;
  }

  if (/\bforza\b/.test(q) && nums.length >= 2) {
    const [m, a] = nums;
    return `⚛️ <strong>Fisica — Forza (2ª legge di Newton)</strong> (m = ${m} kg, a = ${a} m/s²)<br>• <strong>F = m·a:</strong> <strong>${roundNum(m * a)} N</strong>`;
  }

  if (/\bvelocita\b/.test(q) && nums.length >= 2) {
    const [s, t] = nums;
    if (t === 0) return `⚛️ Il tempo non può essere uguale a 0.`;
    return `⚛️ <strong>Fisica — Velocità Media</strong> (spazio = ${s}, tempo = ${t})<br>• <strong>v = s/t:</strong> <strong>${roundNum(s / t)}</strong>`;
  }

  if (/\b(energia\s+cinetica|cinetica)\b/.test(q) && nums.length >= 2) {
    const [m, v] = nums;
    const ek = 0.5 * m * v * v;
    return `⚛️ <strong>Fisica — Energia Cinetica</strong> (m = ${m} kg, v = ${v} m/s)<br>• <strong>Ek = ½·m·v²:</strong> <strong>${roundNum(ek)} J</strong>`;
  }

  if (/\bdensita\b/.test(q) && nums.length >= 2) {
    const [m, vol] = nums;
    if (vol === 0) return `⚛️ Il volume non può essere uguale a 0.`;
    return `⚛️ <strong>Fisica — Densità</strong> (massa = ${m}, volume = ${vol})<br>• <strong>ρ = m/V:</strong> <strong>${roundNum(m / vol)}</strong>`;
  }

  if (/\bohm\b/.test(q) && nums.length >= 2) {
    const [r, i] = nums;
    return `⚡ <strong>Fisica / Elettrotecnica — Legge di Ohm</strong> (R = ${r} Ω, I = ${i} A)<br>• <strong>Tensione V = R·I:</strong> <strong>${roundNum(r * i)} V</strong>`;
  }

  return null;
}

async function apiFetchJson(url, timeoutMs = 7000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error("HTTP " + response.status);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

async function traduciInItaliano(testo) {
  const pulito = (testo || "").replace(/<[^>]*>?/gm, "").trim();
  if (!pulito) return "";
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(pulito.slice(0, 450))}&langpair=en|it`;
    const data = await apiFetchJson(url, 5000);
    const tradotto = data && data.responseData && data.responseData.translatedText;
    if (tradotto && !/MYMEMORY WARNING/i.test(tradotto)) {
      return tradotto;
    }
  } catch (_) {}
  return pulito;
}

function descriviMeteoCodice(code) {
  const codes = {
    0: "Sereno ☀️",
    1: "Prevalentemente sereno 🌤️",
    2: "Parzialmente nuvoloso ⛅",
    3: "Nuvoloso / Coperto ☁️",
    45: "Nebbia 🌫️",
    48: "Nebbia con brina 🌫️",
    51: "Pioviggine leggera 🌦️",
    53: "Pioviggine moderata 🌦️",
    55: "Pioviggine intensa 🌦️",
    61: "Pioggia debole 🌧️",
    63: "Pioggia moderata 🌧️",
    65: "Pioggia forte 🌧️",
    71: "Neve debole 🌨️",
    73: "Neve moderata 🌨️",
    75: "Neve forte 🌨️",
    80: "Rovesci di pioggia 🌦️",
    81: "Rovesci moderati 🌧️",
    82: "Rovesci violenti ⛈️",
    95: "Temporale ⚡"
  };
  return codes[code] || `Condizioni meteo (codice ${code})`;
}

async function apiMeteo(cleanQuery) {
  const q = (cleanQuery || "").toLowerCase();
  if (!/\b(meteo|che tempo fa|tempo atmosferico|temperatura|piove|fa caldo|fa freddo)\b/.test(q)) {
    return null;
  }

  const placeMatch = q.match(/\b(?:a|ad|in|di|per|su)\s+([a-zàèéìòóù'\s-]{2,35})$/i);
  const placeName = placeMatch ? placeMatch[1].trim() : "Fucecchio";

  try {
    const geoData = await apiFetchJson(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(placeName)}&count=1&language=it&format=json`
    );
    const loc = geoData && geoData.results && geoData.results[0];
    if (!loc) {
      return `🌤️ Non ho trovato la località <strong>${placeName}</strong> per il meteo.`;
    }

    const forecast = await apiFetchJson(
      `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
    );
    const cur = forecast && forecast.current;
    if (!cur) return null;

    return (
      `🌤️ <strong>Meteo — ${loc.name}</strong> (${loc.country || ""})<br><br>` +
      `• <strong>Situazione:</strong> ${descriviMeteoCodice(cur.weather_code)}<br>` +
      `• <strong>Temperatura:</strong> ${cur.temperature_2m} °C (percepita ${cur.apparent_temperature} °C)<br>` +
      `• <strong>Umidità:</strong> ${cur.relative_humidity_2m}%<br>` +
      `• <strong>Vento:</strong> ${cur.wind_speed_10m} km/h`
    );
  } catch (_) {
    return `🌤️ Servizio meteo temporaneamente non disponibile. Riprova tra qualche istante.`;
  }
}

async function apiQualitaAria(cleanQuery) {
  const q = (cleanQuery || "").toLowerCase();
  if (!/\b(qualita\s+(dell\s+)?aria|inquinamento|pm2\.?5|pm10|ozono)\b/.test(q)) {
    return null;
  }

  const placeMatch = q.match(/\b(?:a|ad|in|di|per)\s+([a-zàèéìòóù'\s-]{2,35})$/i);
  const placeName = placeMatch ? placeMatch[1].trim() : "Fucecchio";

  try {
    const geoData = await apiFetchJson(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(placeName)}&count=1&language=it&format=json`
    );
    const loc = geoData && geoData.results && geoData.results[0];
    if (!loc) return `🌬️ Non ho trovato la località <strong>${placeName}</strong> per la qualità dell'aria.`;

    const airData = await apiFetchJson(
      `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${loc.latitude}&longitude=${loc.longitude}&current=pm10,pm2_5,european_aqi`
    );
    const cur = airData && airData.current;
    if (!cur) return null;

    return (
      `🌬️ <strong>Qualità dell'Aria — ${loc.name}</strong><br><br>` +
      `• <strong>Indice AQI Europeo:</strong> ${cur.european_aqi ?? "N/D"}<br>` +
      `• <strong>PM2.5:</strong> ${cur.pm2_5 ?? "N/D"} µg/m³<br>` +
      `• <strong>PM10:</strong> ${cur.pm10 ?? "N/D"} µg/m³`
    );
  } catch (_) {
    return `🌬️ Servizio qualità dell'aria temporaneamente non disponibile.`;
  }
}

async function apiOrariMondo(cleanQuery) {
  const q = (cleanQuery || "")
    .toLowerCase()
    .replace(/[èé]/g, "e")
    .replace(/[àá]/g, "a")
    .replace(/[ìí]/g, "i")
    .replace(/[òó]/g, "o")
    .replace(/[ùú]/g, "u");

  const isWorldTime =
    /\b(che ora e|che ore sono|ora in|ora a|fuso orario|orario nel mondo|ora locale)\b/.test(q) &&
    !/\b(segreteria|uffici|scuola|sportello|commissione orario)\b/.test(q);

  if (!isWorldTime) return null;

  const placesToTimeZone = {
    "italia": { tz: "Europe/Rome", label: "Italia" },
    "roma": { tz: "Europe/Rome", label: "Roma" },
    "fucecchio": { tz: "Europe/Rome", label: "Fucecchio" },
    "milano": { tz: "Europe/Rome", label: "Milano" },
    "francia": { tz: "Europe/Paris", label: "Francia" },
    "parigi": { tz: "Europe/Paris", label: "Parigi" },
    "spagna": { tz: "Europe/Madrid", label: "Spagna" },
    "madrid": { tz: "Europe/Madrid", label: "Madrid" },
    "germania": { tz: "Europe/Berlin", label: "Germania" },
    "berlino": { tz: "Europe/Berlin", label: "Berlino" },
    "regno unito": { tz: "Europe/London", label: "Regno Unito" },
    "inghilterra": { tz: "Europe/London", label: "Inghilterra" },
    "londra": { tz: "Europe/London", label: "Londra" },
    "svizzera": { tz: "Europe/Zurich", label: "Svizzera" },
    "portogallo": { tz: "Europe/Lisbon", label: "Portogallo" },
    "grecia": { tz: "Europe/Athens", label: "Grecia" },
    "stati uniti": { tz: "America/New_York", label: "Stati Uniti (New York)" },
    "usa": { tz: "America/New_York", label: "USA (New York)" },
    "new york": { tz: "America/New_York", label: "New York" },
    "los angeles": { tz: "America/Los_Angeles", label: "Los Angeles" },
    "giappone": { tz: "Asia/Tokyo", label: "Giappone" },
    "tokyo": { tz: "Asia/Tokyo", label: "Tokyo" },
    "cina": { tz: "Asia/Shanghai", label: "Cina" },
    "pechino": { tz: "Asia/Shanghai", label: "Pechino" },
    "brasile": { tz: "America/Sao_Paulo", label: "Brasile" },
    "argentina": { tz: "America/Argentina/Buenos_Aires", label: "Argentina" },
    "australia": { tz: "Australia/Sydney", label: "Australia (Sydney)" },
    "russia": { tz: "Europe/Moscow", label: "Russia (Mosca)" },
    "mosca": { tz: "Europe/Moscow", label: "Mosca" }
  };

  let matched = null;
  for (const [key, info] of Object.entries(placesToTimeZone)) {
    if (new RegExp(`(^|\\b)${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(q)) {
      matched = info;
      break;
    }
  }

  if (!matched) {
    const tailMatch = q.match(/\b(?:in|a|ad|di|per)\s+([a-z\s]{2,25})$/);
    if (tailMatch) {
      const candidate = tailMatch[1].trim();
      matched = { tz: "Europe/Rome", label: candidate.charAt(0).toUpperCase() + candidate.slice(1) };
    } else {
      matched = { tz: "Europe/Rome", label: "Italia" };
    }
  }

  try {
    const apiData = await apiFetchJson(`https://timeapi.io/api/Time/current/zone?timeZone=${encodeURIComponent(matched.tz)}`);
    if (apiData && apiData.time) {
      return (
        `🕒 <strong>Orario — ${matched.label}</strong> (<code>${apiData.timeZone || matched.tz}</code>)<br><br>` +
        `• <strong>Ora attuale:</strong> ${apiData.time}<br>` +
        `• <strong>Data:</strong> ${apiData.date}`
      );
    }
  } catch (_) {}

  try {
    const now = new Date();
    const ora = now.toLocaleTimeString("it-IT", { timeZone: matched.tz, hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const data = now.toLocaleDateString("it-IT", { timeZone: matched.tz, weekday: "short", day: "2-digit", month: "2-digit", year: "numeric" });
    return (
      `🕒 <strong>Orario — ${matched.label}</strong> (<code>${matched.tz}</code>)<br><br>` +
      `• <strong>Ora attuale:</strong> ${ora}<br>` +
      `• <strong>Data:</strong> ${data}`
    );
  } catch (_) {
    return `🕒 Impossibile recuperare l'orario per <strong>${matched.label}</strong>.`;
  }
}

async function apiValute(cleanQuery) {
  const q = (cleanQuery || "").toLowerCase();
  if (!/\b(valuta|valute|cambio|converti|conversione|euro|dollari|dollaro|sterline|sterlina|yen|franchi|franco)\b/.test(q)) {
    return null;
  }

  const currencyAliases = [
    { code: "EUR", words: ["euro", "eur", "€"] },
    { code: "USD", words: ["dollaro", "dollari", "usd", "$"] },
    { code: "GBP", words: ["sterlina", "sterline", "gbp", "£"] },
    { code: "CHF", words: ["franco", "franchi", "chf"] },
    { code: "JPY", words: ["yen", "jpy"] },
    { code: "CAD", words: ["dollaro canadese", "cad"] },
    { code: "AUD", words: ["dollaro australiano", "aud"] }
  ];

  const amountMatch = q.match(/(\d+(?:[.,]\d+)?)/);
  const amount = amountMatch ? parseFloat(amountMatch[1].replace(",", ".")) : 1;

  const detected = [];
  for (const item of currencyAliases) {
    if (item.words.some(w => new RegExp(`(^|\\b|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|[^a-z0-9]|$)`).test(q))) {
      if (!detected.includes(item.code)) detected.push(item.code);
    }
  }

  const from = detected[0] || "EUR";
  const to = detected[1] || (from === "EUR" ? "USD" : "EUR");
  if (from === to) return `💱 Inserisci due valute diverse da convertire (es. <em>converti 209 euro in dollari</em>).`;

  try {
    const fData = await apiFetchJson(`https://api.frankfurter.app/latest?amount=${encodeURIComponent(amount)}&from=${from}&to=${to}`);
    const rateVal = fData && fData.rates && fData.rates[to];
    if (typeof rateVal === "number") {
      return (
        `💱 <strong>Conversione Valuta</strong> <em>(${fData.date || "aggiornato"})</em><br><br>` +
        `• <strong>${amount} ${from}</strong> = <strong>${rateVal.toFixed(2)} ${to}</strong>`
      );
    }
  } catch (_) {}

  try {
    const altData = await apiFetchJson(`https://open.er-api.com/v6/latest/${from}`);
    const unitRate = altData && altData.rates && altData.rates[to];
    if (typeof unitRate === "number") {
      const converted = amount * unitRate;
      return (
        `💱 <strong>Conversione Valuta</strong><br><br>` +
        `• <strong>${amount} ${from}</strong> = <strong>${converted.toFixed(2)} ${to}</strong><br>` +
        `• <em>Tasso unitario: 1 ${from} = ${unitRate.toFixed(4)} ${to}</em>`
      );
    }
  } catch (_) {}

  return `💱 Al momento il servizio di cambio valuta non è raggiungibile. Riprova tra poco.`;
}

async function apiRicette(cleanQuery) {
  const q = (cleanQuery || "")
    .toLowerCase()
    .replace(/[èé]/g, "e")
    .replace(/[àá]/g, "a")
    .replace(/[ìí]/g, "i")
    .replace(/[òó]/g, "o")
    .replace(/[ùú]/g, "u");

  if (!/\b(ricetta|ricette|cucinare|cucina|preparare|ingredienti)\b/.test(q)) {
    return null;
  }

  const cleanedDish = q
    .replace(/\b(ricetta|ricette|di|della|del|dello|dei|delle|per|come|si|fa|fare|cucinare|preparare|ingredienti)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  for (const [key, ricetta] of Object.entries(ricetteItalianeArchivio)) {
    if (cleanedDish === key || cleanedDish.includes(key)) {
      return (
        `🍳 <strong>${ricetta.titolo}</strong> <em>(${ricetta.categoria})</em><br><br>` +
        `<strong>Ingredienti:</strong><br>• ${ricetta.ingredienti.join("<br>• ")}<br><br>` +
        `<strong>Preparazione:</strong><br>${ricetta.preparazione}`
      );
    }
  }

  if (cleanedDish) {
    try {
      const wikiData = await apiFetchJson(`https://it.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanedDish)}`);
      if (wikiData && wikiData.extract && wikiData.type !== "disambiguation") {
        return `🍳 <strong>${wikiData.title}</strong><br><br>${wikiData.extract}`;
      }
    } catch (_) {}
  }

  return `🍳 Non ho trovato una ricetta in italiano per <strong>"${cleanedDish || q}"</strong>. Prova con <em>parmigiana</em>, <em>tiramisù</em>, <em>carbonara</em> o <em>lasagne</em>.`;
}

async function apiDizionarioTerminiSinonimi(cleanQuery) {
  const q = (cleanQuery || "")
    .toLowerCase()
    .replace(/[èé]/g, "e")
    .replace(/[àá]/g, "a")
    .replace(/[ìí]/g, "i")
    .replace(/[òó]/g, "o")
    .replace(/[ùú]/g, "u");

  const isLexicalQuery = /\b(sinonimo|sinonimi|contrario|contrari|definizione|significato|termine|termini|dizionario|che vuol dire|cosa significa)\b/.test(q);
  if (!isLexicalQuery) return null;

  const word = q
    .replace(/\b(sinonimo|sinonimi|contrario|contrari|definizione|significato|termine|termini|dizionario|che vuol dire|cosa significa|di|della|del|dello|dei|delle|un|una|uno|la|il|lo|i|gli|le|parola)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!word) return null;

  if (typeof appConfig !== "undefined" && appConfig.dictionary && appConfig.dictionary[word]) {
    return appConfig.dictionary[word];
  }

  try {
    const wikiData = await apiFetchJson(`https://it.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(word)}`);
    if (wikiData && wikiData.extract && wikiData.type !== "disambiguation") {
      return `📖 <strong>${wikiData.title}</strong><br><br>• <strong>Significato:</strong> ${wikiData.extract}`;
    }
  } catch (_) {}

  try {
    const entries = await apiFetchJson(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
    const first = Array.isArray(entries) ? entries[0] : null;
    const meaning = first && first.meanings && first.meanings[0];
    const def = meaning && meaning.definitions && meaning.definitions[0];
    if (def && def.definition) {
      const defIt = await traduciInItaliano(def.definition);
      return `📖 <strong>${word}</strong><br>• <strong>Significato:</strong> ${defIt}`;
    }
  } catch (_) {}

  return `📖 Non ho trovato una definizione in italiano per il termine <strong>"${word}"</strong>.`;
}

async function apiPaesi(cleanQuery) {
  const q = (cleanQuery || "").toLowerCase();
  if (!/\b(paese|nazione|stato\s+estero|capitale|popolazione|lingua\s+ufficiale|continente)\b/.test(q)) {
    return null;
  }

  const itToEnCountry = {
    "francia": "France",
    "spagna": "Spain",
    "germania": "Germany",
    "italia": "Italy",
    "giappone": "Japan",
    "brasile": "Brazil",
    "argentina": "Argentina",
    "canada": "Canada",
    "australia": "Australia",
    "portogallo": "Portugal",
    "svizzera": "Switzerland",
    "grecia": "Greece",
    "regno unito": "United Kingdom",
    "stati uniti": "United States"
  };

  let target = q
    .replace(/\b(paese|nazione|info|informazioni|capitale|popolazione|lingua|ufficiale|continente|di|del|della|dello|su|sul|sulla|estero)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const nomeIt = target ? target.charAt(0).toUpperCase() + target.slice(1) : "";
  const queryEn = itToEnCountry[target] || target;
  if (!queryEn) return null;

  try {
    const res = await apiFetchJson(`https://restcountries.com/v3.1/name/${encodeURIComponent(queryEn)}?fields=name,capital,population,subregion,languages`);
    const c = Array.isArray(res) ? res[0] : null;
    if (!c) return null;

    const capEn = (c.capital && c.capital[0]) || "";
    const capIt = capEn ? await traduciInItaliano(capEn) : "N/D";
    const pop = typeof c.population === "number" ? c.population.toLocaleString("it-IT") : "N/D";
    const langsEn = c.languages ? Object.values(c.languages).join(", ") : "";
    const langsIt = langsEn ? await traduciInItaliano(langsEn) : "N/D";

    return (
      `🌍 <strong>${nomeIt || (c.name && c.name.common)}</strong><br><br>` +
      `• <strong>Capitale:</strong> ${capIt}<br>` +
      `• <strong>Popolazione:</strong> ${pop}<br>` +
      `• <strong>Lingue:</strong> ${langsIt}`
    );
  } catch (_) {
    return null;
  }
}

async function apiCuriositaNumeri(cleanQuery) {
  const q = (cleanQuery || "").toLowerCase();
  if (!/\b(curiosita\s+numero|numero\s+curioso|fatto\s+sul\s+numero)\b/.test(q)) {
    return null;
  }

  const numMatch = q.match(/(\d+)/);
  const num = numMatch ? numMatch[1] : "42";

  try {
    const resp = await fetch(`http://numbersapi.com/${encodeURIComponent(num)}?json`);
    if (resp.ok) {
      const data = await resp.json();
      if (data && data.text) {
        const testoIt = await traduciInItaliano(data.text);
        return `🔢 <strong>Curiosità sul numero ${num}:</strong><br>• ${testoIt}`;
      }
    }
  } catch (_) {}
  return null;
}

async function apiWikipedia(cleanQuery) {
  const q = (cleanQuery || "").toLowerCase();
  const isWiki = /\b(wikipedia|enciclopedia|chi\s+era|cos\s+e|cose|storia\s+di|biografia\s+di)\b/.test(q);
  if (!isWiki) return null;

  const topic = q
    .replace(/\b(wikipedia|enciclopedia|chi\s+era|cos\s+e|cose|storia\s+di|biografia\s+di|dimmi\s+di|parlami\s+di|il|lo|la|i|gli|le|un|una|uno)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!topic || topic.length < 3) return null;

  try {
    const data = await apiFetchJson(`https://it.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`);
    if (data && data.extract && data.type !== "disambiguation") {
      const linkHtml = data.content_urls && data.content_urls.desktop && data.content_urls.desktop.page
        ? `<br><br>🔗 <a href='${data.content_urls.desktop.page}' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Leggi su Wikipedia</a>`
        : "";
      return `📚 <strong>${data.title}</strong><br><br>${data.extract}${linkHtml}`;
    }
  } catch (_) {}
  return null;
}

async function gestisciModuliEsterni(rawQuery, cleanQuery) {
  const calc = calcolaEspressioneMatematica(rawQuery, cleanQuery);
  if (calc) return calc;

  const geom = calcolaGeometria(cleanQuery);
  if (geom) return geom;

  const fisica = calcolaFisica(cleanQuery);
  if (fisica) return fisica;

  const meteo = await apiMeteo(cleanQuery);
  if (meteo) return meteo;

  const aria = await apiQualitaAria(cleanQuery);
  if (aria) return aria;

  const orario = await apiOrariMondo(cleanQuery);
  if (orario) return orario;

  const valute = await apiValute(cleanQuery);
  if (valute) return valute;

  const ricette = await apiRicette(cleanQuery);
  if (ricette) return ricette;

  const dizionario = await apiDizionarioTerminiSinonimi(cleanQuery);
  if (dizionario) return dizionario;

  const paesi = await apiPaesi(cleanQuery);
  if (paesi) return paesi;

  const numeri = await apiCuriositaNumeri(cleanQuery);
  if (numeri) return numeri;

  const wiki = await apiWikipedia(cleanQuery);
  if (wiki) return wiki;

  return null;
}

function getAllFormFaqs() {
  return typeof appConfig !== "undefined" && Array.isArray(appConfig.faqs)
    ? appConfig.faqs.filter(f => f.id.startsWith("FORM_") || f.type === "form")
    : [];
}

function extractFormTitle(faq) {
  return (faq.responses[0] || "")
    .split(":")[0]
    .replace(/<[^>]*>?/gm, "")
    .replace(/\*\*/g, "")
    .trim();
}

function extractFormUrl(faq) {
  const match = (faq.responses[0] || "").match(/(https?:\/\/[^\s<]+)/);
  return match ? match[1] : "#";
}

function renderAllClickableForms() {
  const allForms = getAllFormFaqs();
  let html = `📋 Ecco i <strong>moduli digitali (Form)</strong> disponibili:<br><br>`;
  allForms.forEach((f) => {
    const titolo = extractFormTitle(f);
    const url = extractFormUrl(f);
    html += `👉 <a href='${url}' target='_blank' style='background: #1e3a8a; color: white; padding: 8px 14px; border-radius: 6px; display: inline-block; margin: 5px 0; text-decoration: none; font-weight: bold;'>${titolo}</a><br>`;
  });
  return html;
}

function getFaqResponse(faq) {
  if (!lastMatchedFaq || lastMatchedFaq.id !== faq.id) {
    lastResponseIndex = -1;
  }
  lastMatchedFaq = faq;

  if (!faq.responses || faq.responses.length === 0) return "";
  if (faq.responses.length === 1) {
    lastResponseIndex = 0;
    return faq.responses[0];
  }

  if (faq.random) {
    if (!usedRandomIndices[faq.id] || usedRandomIndices[faq.id].length >= faq.responses.length) {
      usedRandomIndices[faq.id] = lastResponseIndex >= 0 ? [lastResponseIndex] : [];
    }
    const availableIndices = faq.responses
      .map((_, idx) => idx)
      .filter(idx => !usedRandomIndices[faq.id].includes(idx));
    const pool = availableIndices.length > 0 ? availableIndices : faq.responses.map((_, idx) => idx);
    const randomPick = pool[Math.floor(Math.random() * pool.length)];
    usedRandomIndices[faq.id].push(randomPick);
    lastResponseIndex = randomPick;
    return faq.responses[randomPick];
  }

  let nextIndex = (lastResponseIndex + 1) % faq.responses.length;
  lastResponseIndex = nextIndex;
  return faq.responses[nextIndex];
}

function formatOrgDocsHtml(docs, intestazione) {
  let html = `${intestazione}<br><br>`;
  docs.forEach(doc => {
    html += `👉 <a href='${doc.url}' target='_blank' style='background: #1e3a8a; color: white; padding: 7px 12px; border-radius: 6px; display: inline-block; margin: 4px 0; text-decoration: none; font-weight: bold;'>📥 ${doc.title}</a><br>`;
  });
  return html;
}

function formatAllFunzioniStrumentali() {
  return (
    `🎯 <strong>Funzioni Strumentali (FS) — IIS "Arturo Checchi":</strong><br><br>` +
    `• <strong>FS Inclusione (Referenti H):</strong> Testa – Cillerai<br>` +
    `• <strong>FS PTOF:</strong> Freschi – Tamberi<br>` +
    `• <strong>FS Orientamento in entrata:</strong> Tafi<br>` +
    `• <strong>FS FLS:</strong> Gennai – Palmieri`
  );
}

function formatAllResponsabiliPlesso() {
  return (
    `🏫 <strong>Responsabili di Plesso — IIS "Arturo Checchi":</strong><br><br>` +
    `• <strong>Sede Viale Gramsci:</strong> Lalli<br>` +
    `• <strong>Sede Via Padre Checchi:</strong> Frediani – Frati – Canu<br>` +
    `• <strong>Sede Piazza Vittorio Veneto:</strong> Galleni – Palmieri`
  );
}

function formatLabsBySede(sedeFilter) {
  const filterNorm = normalizeFormText(sedeFilter || "");
  const gruppi = [
    { nome: "Sede V. Veneto (Piazza Vittorio Veneto)", key: "v veneto" },
    { nome: "Sede Checchi (Via Padre Checchi)", key: "checchi" },
    { nome: "Sede Gramsci (Viale Gramsci)", key: "gramsci" }
  ];

  const selezionati = filterNorm
    ? gruppi.filter(g => g.key.includes(filterNorm) || filterNorm.includes(g.key.split(" ").pop()))
    : gruppi;

  let html = `🔬 <strong>Responsabili di Laboratorio:</strong><br><br>`;
  selezionati.forEach(g => {
    const labs = schoolLabsData.filter(item => normalizeFormText(item.sede) === g.key);
    html += `<strong>${g.nome}:</strong><br>`;
    labs.forEach(l => {
      html += `• <strong>${l.lab}:</strong> ${l.responsabile}<br>`;
    });
    html += `<br>`;
  });
  return html.trim();
}

function buildAssembleaClassePrompt() {
  const formFaq = typeof appConfig !== "undefined" && Array.isArray(appConfig.faqs)
    ? appConfig.faqs.find(f => f.id === "FORM_ASSEMBLEA_CLASSE")
    : null;
  const verbaleDoc = schoolDocuments.find(d =>
    normalizeFormText(d.title).includes("verbale assemblea di classe")
  );
  if (!formFaq || !verbaleDoc) return null;

  activeTopicContext = {
    candidates: [
      { label: "Richiesta Assemblea di Classe (Modulo digitale / Form)", matchWords: ["form", "digitale", "richiesta", "compilare", "1"], faqId: "FORM_ASSEMBLEA_CLASSE" },
      { label: `${verbaleDoc.title} (PDF)`, matchWords: ["verbale", "pdf", "scaricare", "studenti", "2"], responses: [`📄 Ecco il modulo **${verbaleDoc.title}**:<br><br>👉 <a href='${verbaleDoc.url}' target='_blank' style='background: #1e3a8a; color: white; padding: 8px 14px; border-radius: 6px; display: inline-block; text-decoration: none; font-weight: bold;'>📥 Scarica / Apri ${verbaleDoc.title}</a>`] }
    ]
  };

  return (
    `🗣️ Per **assemblea di classe**, cosa ti serve?<br><br>` +
    `<strong>1.</strong> Richiesta Assemblea di Classe (Modulo digitale / Form)<br>` +
    `<strong>2.</strong> ${verbaleDoc.title} (PDF)<br><br>` +
    `Scrivimi <strong>1</strong> oppure <strong>2</strong>.`
  );
}

function gestisciAssembleaClasse(cleanQuery) {
  const q = normalizeFormText(cleanQuery);
  const hasAssembleaClasse = /\bassemblea\s+(di\s+)?classe\b/.test(q);
  if (!hasAssembleaClasse) return null;
  if (/\b(form|modulo\s+digitale|verbale)\b/.test(q)) return null;
  return buildAssembleaClassePrompt();
}

function valutaSimilitudiniPrimaDiRispondere(cleanQuery) {
  const q = normalizeFormText(cleanQuery);

  if (q === "segreteria" || q === "ufficio segreteria") {
    activeTopicContext = {
      candidates: [
        { label: "Orari di apertura al pubblico degli Uffici di Segreteria", matchWords: ["orari", "orario", "uffici", "apertura", "pubblico", "1"], faqId: "SEGRETERIE" },
        { label: "Direttore dei servizi generali e amministrativi (DSGA)", matchWords: ["dsga", "direttore", "pepe", "alessandro", "2"], faqId: "DSGA" }
      ]
    };
    return `🏢 Per <strong>segreteria</strong>, quale informazione ti serve?<br><br><strong>1.</strong> Orari di apertura al pubblico degli Uffici di Segreteria<br><strong>2.</strong> Chi è il Direttore dei servizi generali e amministrativi (DSGA)<br><br>Scrivimi <strong>1</strong> oppure <strong>2</strong>.`;
  }

  if (/\b(piano\s+(di\s+)?lavoro|piano\s+annuale)\b/.test(q) && !/\b(liceo|ite|itt|ipia|prime)\b/.test(q)) {
    activeTopicContext = {
      candidates: [
        { label: "Piano di Lavoro Annuale Docenti Indirizzo Liceo, ITE e ITT", matchWords: ["liceo", "ite", "itt", "1"], faqId: "FORM_PIANO_LAVORO_LICEO" },
        { label: "Piano di Lavoro Annuale Docenti IPIA e Classi Prime ITE/ITT", matchWords: ["ipia", "prime", "2"], faqId: "FORM_PIANO_LAVORO_IPIA" }
      ]
    };
    return `📋 Ci sono <strong>due moduli</strong> per il Piano di Lavoro Annuale. Quale ti serve?<br><br><strong>1.</strong> Docenti Indirizzo Liceo, ITE e ITT<br><strong>2.</strong> Docenti IPIA e Classi Prime ITE/ITT<br><br>Scrivimi <strong>1</strong> oppure <strong>2</strong>.`;
  }

  if (/\bassemblea\b/.test(q) && !/\b(classe|istituto|verbale|form)\b/.test(q)) {
    const docRichiestaIst = schoolDocuments.find(d => d.title === "Richiesta assemblea istituto");
    const docVerbaleIst = schoolDocuments.find(d => d.title === "Modello verbale assemblea di istituto");
    const docIndicazioniIst = schoolDocuments.find(d => d.title === "Indicazioni richiesta assemblea di istituto");
    const classePrompt = buildAssembleaClassePrompt();

    activeTopicContext = {
      candidates: [
        { label: "Assemblea di classe (Form digitale o PDF verbale)", matchWords: ["classe", "1"], responses: [classePrompt || ""] },
        {
          label: "Assemblea di istituto (richiesta, indicazioni e modello verbale)",
          matchWords: ["istituto", "2"],
          responses: [
            `🏫 <strong>Documenti Assemblea di Istituto:</strong><br><br>` +
            (docRichiestaIst ? `• <a href="${docRichiestaIst.url}" target="_blank" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">${docRichiestaIst.title} (PDF)</a><br>` : "") +
            (docIndicazioniIst ? `• <a href="${docIndicazioniIst.url}" target="_blank" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">${docIndicazioniIst.title} (PDF)</a><br>` : "") +
            (docVerbaleIst ? `• <a href="${docVerbaleIst.url}" target="_blank" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">${docVerbaleIst.title} (PDF)</a>` : "")
          ]
        }
      ]
    };
    return `🗣️ Per <strong>assemblea</strong>, a quale tipologia ti riferisci?<br><br><strong>1.</strong> Assemblea di classe<br><strong>2.</strong> Assemblea di istituto<br><br>Scrivimi <strong>1</strong> oppure <strong>2</strong>.`;
  }

  if (/\b(passaggio|trasferimento|cambiare|cambio)\b/.test(q) && !/\b(indirizzo|sezione|istituto|scuola|posti|disponibilita)\b/.test(q)) {
    activeTopicContext = {
      candidates: [
        { label: "Passaggio interno a diverso indirizzo di studio o sezione", matchWords: ["interno", "indirizzo", "sezione", "1"], faqId: "FORM_PASSAGGIO_INDIRIZZO" },
        { label: "Trasferimento da altro istituto (verifica disponibilità posti)", matchWords: ["trasferimento", "altro", "istituto", "scuola", "posti", "2"], faqId: "FORM_TRASFERIMENTO_ISTITUTO" }
      ]
    };
    return `🔄 Per darti il modulo esatto, a quale situazione ti riferisci?<br><br><strong>1.</strong> Passaggio interno a diverso indirizzo di studio o sezione<br><strong>2.</strong> Trasferimento da altro istituto (verifica disponibilità posti)<br><br>Scrivimi <strong>1</strong> oppure <strong>2</strong>.`;
  }

  if (q === "orientamento" || q === "orientamento in entrata") {
    const openDayFaq = typeof appConfig !== "undefined" && Array.isArray(appConfig.faqs)
      ? appConfig.faqs.find(f => f.id === "ORIENTAMENTO_OPENDAY")
      : null;
    const fsOrient = schoolRolesData.find(r => r.id === "FS_ORIENTAMENTO_ENTRATA");
    const commOrient = schoolRolesData.find(r => r.id === "COMM_ORIENTAMENTO_ENTRATA");

    activeTopicContext = {
      candidates: [
        { label: "Orientamento e Open Day (pagina informativa per famiglie e studenti)", matchWords: ["open", "day", "pagina", "famiglie", "1"], responses: [openDayFaq ? openDayFaq.responses[0] : ""] },
        { label: "Referente FS e Commissione Orientamento in entrata", matchWords: ["referente", "fs", "commissione", "docenti", "2"], responses: [`${fsOrient ? fsOrient.html : ""}<br><br>${commOrient ? commOrient.html : ""}`] }
      ]
    };
    return `🧭 Per <strong>${cleanQuery}</strong>, cosa stai cercando?<br><br><strong>1.</strong> Pagina informativa Orientamento e Open Day<br><strong>2.</strong> Referente FS (Tafi) e Commissione Orientamento in entrata<br><br>Scrivimi <strong>1</strong> oppure <strong>2</strong>.`;
  }

  if (q === "fsl" || q === "fls") {
    const fsFls = schoolRolesData.find(r => r.id === "FS_FLS");
    const commFsl = schoolRolesData.find(r => r.id === "COMM_FSL");
    const docTutorFsl = schoolOrganizationDocs.find(d => d.id === "TUTOR_FSL_26_27");

    return (
      `💼 <strong>Riferimenti FSL / FLS — IIS "Arturo Checchi":</strong><br><br>` +
      `${fsFls ? fsFls.html : ""}<br><br>` +
      `${commFsl ? commFsl.html : ""}<br><br>` +
      (docTutorFsl ? `👉 <a href='${docTutorFsl.url}' target='_blank' style='background: #1e3a8a; color: white; padding: 7px 12px; border-radius: 6px; display: inline-block; margin: 4px 0; text-decoration: none; font-weight: bold;'>📥 ${docTutorFsl.title} (PDF)</a>` : "")
    );
  }

  if (q === "formazione") {
    const refForm = schoolRolesData.find(r => r.id === "REF_FORMAZIONE");
    const refFormAdss = schoolRolesData.find(r => r.id === "REF_FORMAZIONE_ADSS");
    return `${refForm ? refForm.html : ""}<br><br>${refFormAdss ? refFormAdss.html : ""}`;
  }

  if (q === "sicurezza") {
    const figSic = schoolRolesData.find(r => r.id === "FIGURE_SICUREZZA");
    const docSic = schoolDocuments.find(d => normalizeFormText(d.title).includes("sicurezza"));
    return (
      `${figSic ? figSic.html : ""}<br><br>` +
      (docSic ? `📄 Documento correlato:<br>👉 <a href='${docSic.url}' target='_blank' style='background: #1e3a8a; color: white; padding: 7px 12px; border-radius: 6px; display: inline-block; margin: 4px 0; text-decoration: none; font-weight: bold;'>📥 ${docSic.title}</a>` : "")
    );
  }

  if (q === "palestra" || q === "palestre" || q === "responsabile palestra") {
    return `🏟️ <strong>Responsabili Palestre e Palazzetto:</strong><br><br>• <strong>Palestra (Sede Gramsci):</strong> Grassini<br>• <strong>Palestra nuova (Sede Checchi):</strong> Schiera<br>• <strong>Palazzetto (Sede Checchi):</strong> Angelini`;
  }

  if (/\b(laboratorio\s+informatic[ao]|lab\s+informatic[ao]|informatico)\b/.test(q) && !/\b(1|2|veneto|checchi|galleni|turini)\b/.test(q)) {
    return `💻 <strong>Responsabili Laboratori di Informatica:</strong><br><br>• <strong>Informatica (Sede V. Veneto):</strong> Galleni<br>• <strong>Informatico 1 (Sede Checchi):</strong> Turini<br>• <strong>Informatico 2 (Sede Checchi):</strong> Turini`;
  }

  if (q === "green" || q === "laboratorio green") {
    return `🌿 <strong>Responsabili Spazi Green (Sede Gramsci):</strong><br><br>• <strong>Linguistico / Green:</strong> D'Avico<br>• <strong>Aula Green:</strong> Canneri`;
  }

  if (q === "modellistica" || q === "laboratorio modellistica") {
    return `🧵 <strong>Responsabili Laboratori di Modellistica (Sede V. Veneto):</strong><br><br>• <strong>Modellistica 1:</strong> Mazza<br>• <strong>Modellistica 2:</strong> Desideri`;
  }

  return null;
}

function gestisciRuoliELaboratori(cleanQuery) {
  const q = normalizeFormText(cleanQuery);

  if (/\b(funzioni\s+strumentali|funzione\s+strumentale)\b/.test(q) && !/\b(inclusione|ptof|orientamento|fls|fsl)\b/.test(q)) {
    return formatAllFunzioniStrumentali();
  }

  if (/\b(responsabili\s+(di\s+)?plesso|responsabile\s+(di\s+)?plesso)\b/.test(q) && !/\b(gramsci|checchi|liceo|veneto|moda)\b/.test(q)) {
    return formatAllResponsabiliPlesso();
  }

  if (/\b(responsabili\s+(di\s+)?laboratorio|responsabile\s+(di\s+)?laboratorio|laboratori)\b/.test(q)) {
    if (/\b(veneto|moda)\b/.test(q)) return formatLabsBySede("v veneto");
    if (/\b(checchi|liceo)\b/.test(q)) return formatLabsBySede("checchi");
    if (/\b(gramsci|centrale)\b/.test(q)) return formatLabsBySede("gramsci");
    return formatLabsBySede("");
  }

  for (const item of schoolRolesData) {
    const matched = item.triggers.some(tr => {
      const trNorm = normalizeFormText(tr);
      return q === trNorm || new RegExp(`(^|\\s)${trNorm}($|\\s)`).test(q);
    });
    if (matched) return item.html;
  }

  for (const labItem of schoolLabsData) {
    const matched = labItem.keywords.some(kw => {
      const kwNorm = normalizeFormText(kw);
      return q === kwNorm || new RegExp(`(^|\\s)${kwNorm}($|\\s)`).test(q);
    });
    if (matched) {
      return `🔬 <strong>Responsabile Laboratorio ${labItem.lab}:</strong><br>• <strong>Responsabile:</strong> ${labItem.responsabile}<br>• <strong>Sede:</strong> ${labItem.sede}`;
    }
  }

  return null;
}

function gestisciRicercaPerCognome(cleanQuery) {
  const q = normalizeFormText(cleanQuery)
    .replace(/^(prof|profssa|professore|professoressa|dott|dottor|dottore|chi e|che ruolo ha|incarichi|ruoli)\s+/g, "")
    .trim();
  if (!q || q.length < 4 || q.includes(" ")) return null;
  if (typeof appConfig !== "undefined" && appConfig.dictionary && appConfig.dictionary[q]) return null;

  const incarichiTrovati = [];

  if (q === "pellitteri") incarichiTrovati.push("Dirigente Scolastica — Prof.ssa Genny Pellitteri (e componente NIV)");
  if (q === "pepe") incarichiTrovati.push("Direttore dei servizi generali e amministrativi (DSGA) — Dottor Alessandro Pepe");
  if (q === "donato") {
    incarichiTrovati.push("Collaboratore della Dirigente Scolastica (Vicepreside)");
    incarichiTrovati.push("Referente Onboarding nuovi docenti");
  }
  if (q === "frediani") incarichiTrovati.push("Collaboratrice della Dirigente Scolastica (Vicepreside)");
  if (q === "salvadori") incarichiTrovati.push("Sportello Didattico di Matematica (1ALS, 1BLSa, 1FLSp – Lunedì 13:00–14:00)");
  if (q === "mazzocchi") incarichiTrovati.push("Sportello Didattico di Matematica (1CLSa, 1ELSp – Martedì 13:00–14:00)");

  schoolRolesData.forEach(item => {
    const hasPerson = item.people.some(p => new RegExp(`(^|\\s)${q}($|\\s)`).test(normalizeFormText(p)));
    if (hasPerson) incarichiTrovati.push(item.role);
  });

  schoolLabsData.forEach(labItem => {
    if (new RegExp(`(^|\\s)${q}($|\\s)`).test(normalizeFormText(labItem.responsabile))) {
      incarichiTrovati.push(`Responsabile Laboratorio ${labItem.lab} (Sede ${labItem.sede})`);
    }
  });

  if (incarichiTrovati.length === 0 && typeof italianStateChargesData !== "undefined" && italianStateChargesData) {
    const s = italianStateChargesData;
    if (new RegExp(`(^|\\s)${q}($|\\s)`).test(normalizeFormText(s.presidenteRepubblica.titolare))) {
      incarichiTrovati.push(`${s.presidenteRepubblica.carica} — ${s.presidenteRepubblica.titolare} (${s.presidenteRepubblica.sede})`);
    }
    s.altreCariche.forEach(c => {
      if (new RegExp(`(^|\\s)${q}($|\\s)`).test(normalizeFormText(c.titolare))) {
        incarichiTrovati.push(`${c.carica} — ${c.titolare} (${c.sede})`);
      }
    });
  }

  if (incarichiTrovati.length === 0 && typeof italianGovernmentData !== "undefined" && italianGovernmentData) {
    const g = italianGovernmentData;
    if (new RegExp(`(^|\\s)${q}($|\\s)`).test(normalizeFormText(g.presidenteConsiglio.titolare))) {
      incarichiTrovati.push(`${g.presidenteConsiglio.carica} — ${g.presidenteConsiglio.titolare} (${g.presidenteConsiglio.partito})`);
    }
    if (new RegExp(`(^|\\s)${q}($|\\s)`).test(normalizeFormText(g.sottosegretarioPresidenza.titolare))) {
      incarichiTrovati.push(`${g.sottosegretarioPresidenza.carica} — ${g.sottosegretarioPresidenza.titolare}`);
    }
    g.vicepresidenti.forEach(v => {
      if (new RegExp(`(^|\\s)${q}($|\\s)`).test(normalizeFormText(v.titolare))) {
        incarichiTrovati.push(`Vicepresidente del Consiglio dei ministri — ${v.titolare} (${v.partito})`);
      }
    });
    g.ministriConPortafoglio.forEach(m => {
      if (new RegExp(`(^|\\s)${q}($|\\s)`).test(normalizeFormText(m.titolare))) {
        incarichiTrovati.push(`Ministro/a: ${m.dicastero} — ${m.titolare} (${m.partito})`);
      }
    });
    g.ministriSenzaPortafoglio.forEach(m => {
      if (new RegExp(`(^|\\s)${q}($|\\s)`).test(normalizeFormText(m.titolare))) {
        incarichiTrovati.push(`Ministro/a senza portafoglio: ${m.dicastero} — ${m.titolare} (${m.partito})`);
      }
    });
  }

  if (incarichiTrovati.length === 0) return null;

  const cognomeFormat = q.charAt(0).toUpperCase() + q.slice(1);
  let html = `👤 <strong>Incarichi censiti per ${cognomeFormat}:</strong><br><br>`;
  incarichiTrovati.forEach(inc => {
    html += `• ${inc}<br>`;
  });
  return html.trim();
}

function gestisciOrganigramma(cleanQuery) {
  const q = normalizeFormText(cleanQuery);

  if (/\b(cv|curriculum)\b/.test(q) && /\b(pellitteri|dirigente|preside)\b/.test(q)) {
    return formatOrgDocsHtml([schoolOrganizationDocs[6]], "📄 Ecco il <strong>CV della Dirigente Scolastica Prof.ssa Genny Pellitteri</strong>:");
  }
  if (/\b(tutor\s+fsl)\b/.test(q)) {
    return formatOrgDocsHtml([schoolOrganizationDocs[3]], "👥 Ecco il documento sui <strong>Tutor FSL (a.s. 2026-2027)</strong>:");
  }
  if (/\b(dipartimento|dipartimenti)\b/.test(q)) {
    return formatOrgDocsHtml([schoolOrganizationDocs[1]], "🗂️ Ecco l'elenco dei <strong>Coordinatori di Dipartimento (a.s. 2026-2027)</strong>:");
  }
  if (/\b(coordinatori\s+di\s+classe|coordinatore\s+di\s+classe|coordinatori\s+classe)\b/.test(q)) {
    return formatOrgDocsHtml([schoolOrganizationDocs[2]], "🏫 Ecco l'elenco dei <strong>Coordinatori di Classe ed Educazione Civica (a.s. 2026-2027)</strong>:");
  }
  if (/\bcoordinatori\b/.test(q)) {
    return formatOrgDocsHtml([schoolOrganizationDocs[1], schoolOrganizationDocs[2]], "📋 Ecco i documenti sui <strong>Coordinatori (a.s. 2026-2027)</strong>:");
  }
  if (/\bfunzionigramma\b/.test(q)) {
    return formatOrgDocsHtml([schoolOrganizationDocs[5], schoolOrganizationDocs[0]], "📑 Ecco il <strong>Funzionigramma</strong> e l'<strong>Organigramma aggiornato</strong>:");
  }
  if (/\borganigramma\b/.test(q)) {
    return formatOrgDocsHtml([schoolOrganizationDocs[0], schoolOrganizationDocs[4], schoolOrganizationDocs[5]], "🏛️ Ecco i documenti dell'<strong>Organigramma dell'IIS \"Arturo Checchi\"</strong>:");
  }
  return null;
}

function gestisciGovernoECaricheStato(cleanQuery) {
  const q = normalizeFormText(cleanQuery);

  if (typeof italianStateChargesData !== "undefined" && italianStateChargesData) {
    const s = italianStateChargesData;
    const pdr = s.presidenteRepubblica;

    if (pdr.triggers.some(tr => q === tr || new RegExp(`(^|\\s)${tr}($|\\s)`).test(q))) {
      return `🇮🇹 <strong>${pdr.carica}:</strong><br>• <strong>${pdr.titolare}</strong> (${pdr.sede})<br>• <em>${pdr.dettagli}</em>`;
    }
    for (const c of s.altreCariche) {
      if (c.triggers.some(tr => q === tr || new RegExp(`(^|\\s)${tr}($|\\s)`).test(q))) {
        return `🇮🇹 <strong>${c.carica}:</strong><br>• <strong>${c.titolare}</strong> (${c.sede})`;
      }
    }
    if (/\b(cariche\s+dello\s+stato|alte\s+cariche)\b/.test(q)) {
      let html = `🇮🇹 <strong>Principali Cariche dello Stato Italiano:</strong><br><br>`;
      html += `• <strong>${pdr.carica}:</strong> ${pdr.titolare} (${pdr.sede})<br>`;
      s.altreCariche.forEach(c => {
        html += `• <strong>${c.carica}:</strong> ${c.titolare} (${c.sede})<br>`;
      });
      return html.trim();
    }
  }

  if (typeof italianGovernmentData === "undefined" || !italianGovernmentData) return null;
  const g = italianGovernmentData;

  if (g.presidenteConsiglio.triggers.some(tr => q === tr || new RegExp(`(^|\\s)${tr}($|\\s)`).test(q))) {
    return `🇮🇹 <strong>${g.presidenteConsiglio.carica}:</strong><br>• <strong>${g.presidenteConsiglio.titolare}</strong> (${g.presidenteConsiglio.partito}) — <em>${g.nomeGoverno}</em>`;
  }

  if (/\b(vicepresidente|vicepresidenti|vice\s+premier)\b/.test(q) && /\b(consiglio|governo|italia|italiano)\b/.test(q)) {
    const listaVp = g.vicepresidenti.map(v => `<strong>${v.titolare}</strong> (${v.partito})`).join(" e ");
    return `🇮🇹 <strong>Vicepresidenti del Consiglio dei ministri:</strong><br>• ${listaVp}`;
  }

  const tuttiMinistri = [
    ...g.ministriConPortafoglio.map(m => ({ ...m, tipo: "Ministro con portafoglio" })),
    ...g.ministriSenzaPortafoglio.map(m => ({ ...m, tipo: "Ministro senza portafoglio" }))
  ];

  for (const m of tuttiMinistri) {
    const matched = m.triggers.some(tr => {
      const trNorm = normalizeFormText(tr);
      return q === trNorm || new RegExp(`(^|\\s)${trNorm}($|\\s)`).test(q);
    });
    if (matched) {
      return `🇮🇹 <strong>${m.dicastero}</strong> (${m.tipo}):<br>• <strong>${m.titolare}</strong> (${m.partito})`;
    }
  }

  if (/\b(governo\s+attuale|governo\s+italiano|governo\s+in\s+italia|composizione\s+governo|composizione\s+del\s+governo|governo\s+meloni|ministri\s+attuali|elenco\s+ministri|chi\s+e\s+al\s+governo)\b/.test(q)) {
    let html = `🇮🇹 <strong>${g.nomeGoverno}</strong> <em>(Aggiornato a: ${g.ultimoAggiornamento})</em><br>`;
    if (typeof italianStateChargesData !== "undefined" && italianStateChargesData) {
      html += `• <strong>Presidente della Repubblica (Capo dello Stato):</strong> ${italianStateChargesData.presidenteRepubblica.titolare}<br>`;
    }
    html += `• <strong>Presidente del Consiglio:</strong> ${g.presidenteConsiglio.titolare} (${g.presidenteConsiglio.partito})<br>`;
    html += `• <strong>Vicepresidenti:</strong> ${g.vicepresidenti.map(v => `${v.titolare} (${v.partito})`).join(", ")}<br>`;
    html += `• <strong>Sottosegretario alla Presidenza:</strong> ${g.sottosegretarioPresidenza.titolare}<br><br>`;

    html += `<strong>Ministri con portafoglio:</strong><br>`;
    g.ministriConPortafoglio.forEach(m => {
      html += `• <strong>${m.dicastero}:</strong> ${m.titolare} (${m.partito})<br>`;
    });

    html += `<br><strong>Ministri senza portafoglio:</strong><br>`;
    g.ministriSenzaPortafoglio.forEach(m => {
      html += `• <strong>${m.dicastero}:</strong> ${m.titolare} (${m.partito})<br>`;
    });

    return html.trim();
  }

  return null;
}

function resolveTopicChoice(cleanQuery, candidates) {
  const numMatch = cleanQuery.match(/^(\d+)$/);
  if (numMatch) {
    const idx = parseInt(numMatch[1], 10) - 1;
    return candidates[idx] || null;
  }

  const tokens = normalizeFormText(cleanQuery).split(" ").filter(w => w.length >= 2);
  if (tokens.length === 0) return null;

  const matches = candidates.filter(item => {
    const pool = normalizeFormText(`${item.label || ""} ${(item.matchWords || []).join(" ")}`);
    return tokens.some(t => new RegExp(`(^|\\s)${t}($|\\s)`).test(pool));
  });

  return matches.length === 1 ? matches[0] : null;
}

function searchSchoolDocumentsIndex(cleanQuery) {
  const stopWords = new Set(["form", "modulo", "moduli", "documento", "documenti", "pdf", "file", "scarica", "scaricare", "cerca", "come", "dove", "per", "con", "del", "della", "dei", "delle"]);
  const terms = normalizeFormText(cleanQuery)
    .split(" ")
    .filter(w => w.length >= 3 && !stopWords.has(w));
  if (terms.length === 0) return [];

  return schoolDocuments.filter(doc => {
    const pool = normalizeFormText(`${doc.title} ${doc.category}`);
    return terms.some(t => new RegExp(`(^|\\s)${t}($|\\s)`).test(pool));
  });
}

function formatSchoolDocumentsHtml(docs, termine) {
  if (docs.length === 1) {
    const doc = docs[0];
    return (
      `📄 Ecco il modulo **${doc.title}** che stavi cercando:<br><br>` +
      `👉 <a href='${doc.url}' target='_blank' style='background: #1e3a8a; color: white; padding: 8px 14px; border-radius: 6px; display: inline-block; text-decoration: none; font-weight: bold;'>📥 Scarica / Apri ${doc.title}</a>`
    );
  }

  let html = `📄 Ho trovato <strong>${docs.length} moduli</strong> per <strong>"${termine}"</strong>:<br><br>`;
  docs.forEach(doc => {
    html += `👉 <a href='${doc.url}' target='_blank' style='background: #1e3a8a; color: white; padding: 7px 12px; border-radius: 6px; display: inline-block; margin: 4px 0; text-decoration: none; font-weight: bold;'>📥 ${doc.title}</a><br>`;
  });
  return html;
}

function searchMatchingForms(searchTermClean) {
  const termNorm = normalizeFormText(searchTermClean);
  if (!termNorm || termNorm === "form" || termNorm === "modulo" || termNorm === "moduli") return [];
  const allForms = getAllFormFaqs();
  return allForms.filter(faq => {
    const titleNorm = normalizeFormText(extractFormTitle(faq));
    const kwNorm = (faq.keywords || []).map(k => normalizeFormText(k));
    return titleNorm.includes(termNorm) || kwNorm.some(k => k.includes(termNorm));
  });
}

function findNonFormFaqMatches(cleanQuery) {
  if (typeof appConfig === "undefined" || !Array.isArray(appConfig.faqs)) return [];
  const nonFormFaqs = appConfig.faqs.filter(f => !f.id.startsWith("FORM_") && f.type !== "form" && f.id !== "MICROSOFT365");
  const exactMatches = [];
  for (const faq of nonFormFaqs) {
    const matched = (faq.keywords || []).some(kw => {
      const kwClean = normalizeBasic(kw);
      if (!kwClean) return false;
      const escaped = kwClean.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return cleanQuery === kwClean || new RegExp(`(^|\\s)${escaped}($|\\s)`).test(cleanQuery);
    });
    if (matched) exactMatches.push(faq);
  }
  return exactMatches;
}

async function processUserQuery(query) {
  const rawQuery = (query || "").trim();
  const cleanQuery = normalizeBasic(rawQuery);
  if (!cleanQuery) {
    rispondiBot("🤔 La domanda non sembra formulata in modo chiaro. Prova a scrivermi una parola chiave o una richiesta breve (es. *dirigenza*, *DSGA*, *organigramma*, *orari segreteria* o *moduli*).");
    return;
  }

  if (cleanQuery === "form" || cleanQuery === "moduli" || cleanQuery === "moduli digitali" || cleanQuery === "elenco form") {
    activeTopicContext = null;
    rispondiBot(renderAllClickableForms());
    return;
  }

  if (activeTopicContext && Array.isArray(activeTopicContext.candidates) && activeTopicContext.candidates.length > 0) {
    const chosen = resolveTopicChoice(cleanQuery, activeTopicContext.candidates);
    const candidates = activeTopicContext.candidates;
    activeTopicContext = null;

    if (chosen) {
      if (chosen.faqId && typeof appConfig !== "undefined" && Array.isArray(appConfig.faqs)) {
        const targetFaq = appConfig.faqs.find(f => f.id === chosen.faqId);
        if (targetFaq) {
          rispondiBot(getFaqResponse(targetFaq));
          return;
        }
      }
      if (chosen.responses && chosen.responses.length > 0) {
        rispondiBot(chosen.responses[0]);
        return;
      }
    } else if (/^\d+$/.test(cleanQuery)) {
      rispondiBot(`🔢 Scegli un numero tra <strong>1</strong> e <strong>${candidates.length}</strong>.`);
      return;
    }
  }

  const rispostaSimili = valutaSimilitudiniPrimaDiRispondere(cleanQuery);
  if (rispostaSimili) {
    rispondiBot(rispostaSimili);
    return;
  }

  const rispostaAssembleaClasse = gestisciAssembleaClasse(cleanQuery);
  if (rispostaAssembleaClasse) {
    rispondiBot(rispostaAssembleaClasse);
    return;
  }

  const rispostaRuoliLabs = gestisciRuoliELaboratori(cleanQuery);
  if (rispostaRuoliLabs) {
    rispondiBot(rispostaRuoliLabs);
    return;
  }

  const rispostaOrganigramma = gestisciOrganigramma(cleanQuery);
  if (rispostaOrganigramma) {
    rispondiBot(rispostaOrganigramma);
    return;
  }

  const rispostaIstituzioni = gestisciGovernoECaricheStato(cleanQuery);
  if (rispostaIstituzioni) {
    rispondiBot(rispostaIstituzioni);
    return;
  }

  const exactFaqMatches = findNonFormFaqMatches(cleanQuery);
  if (exactFaqMatches.length === 1) {
    rispondiBot(getFaqResponse(exactFaqMatches[0]));
    return;
  }

  const formMatches = searchMatchingForms(cleanQuery);
  if (formMatches.length === 1) {
    rispondiBot(getFaqResponse(formMatches[0]));
    return;
  }

  const rispostaCognome = gestisciRicercaPerCognome(cleanQuery);
  if (rispostaCognome) {
    rispondiBot(rispostaCognome);
    return;
  }

  const matchedDocs = searchSchoolDocumentsIndex(cleanQuery);
  if (matchedDocs.length > 0) {
    rispondiBot(formatSchoolDocumentsHtml(matchedDocs, cleanQuery));
    return;
  }

  if (typeof appConfig !== "undefined" && appConfig.dictionary && appConfig.dictionary[cleanQuery]) {
    rispondiBot(appConfig.dictionary[cleanQuery]);
    return;
  }

  const rispostaEsterna = await gestisciModuliEsterni(rawQuery, cleanQuery);
  if (rispostaEsterna) {
    rispondiBot(rispostaEsterna);
    return;
  }

  rispondiBot("🤔 La domanda non è stata formulata in modo chiaro oppure non ho ancora una risposta registrata per questa richiesta.<br><br>Prova a riformularla usando parole chiave semplici (ad esempio: <strong>dirigenza</strong>, <strong>DSGA</strong>, <strong>orari segreteria</strong>, <strong>organigramma</strong>, <strong>funzioni strumentali</strong>, <strong>laboratori</strong>, <strong>moduli</strong>, <strong>presidente della repubblica</strong>, <strong>governo italiano</strong>, <strong>meteo</strong>, <strong>valute</strong>, <strong>ricette</strong> o <strong>sinonimi</strong>).");
}

function formatLinksInText(text) {
  if (text.includes("<a href=")) return text;
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.replace(urlRegex, (url) => {
    return `<a href='${url}' target='_blank' style='color: #1e3a8a; font-weight: bold; text-decoration: underline;'>🔗 Clicca qui per aprire</a>`;
  });
}

function rispondiBot(text) {
  appendMessage(formatLinksInText(text), "bot");
}

function appendMessage(text, sender) {
  const chatBox = getChatContainer();
  if (!chatBox) return;

  captureInitialWelcomeBubble();

  const formattedText = text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br>");

  const templateNode = chatBox.firstElementChild;
  if (templateNode) {
    const clone = templateNode.cloneNode(true);
    if (sender === "user") {
      clone.classList.remove("bot-message", "bot");
      clone.classList.add("user-message", "user");
    } else {
      clone.classList.remove("user-message", "user");
      clone.classList.add("bot-message", "bot");
    }

    const innerContainer = clone.querySelector("p, span, div");
    if (innerContainer) {
      innerContainer.innerHTML = formattedText;
    } else {
      clone.innerHTML = `<span>${formattedText}</span>`;
    }

    chatBox.appendChild(clone);
    chatBox.scrollTop = chatBox.scrollHeight;
    return;
  }

  const msgDiv = document.createElement("div");
  msgDiv.className = `message ${sender}-message`;
  msgDiv.innerHTML = `<span>${formattedText}</span>`;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
  const inputField = document.getElementById("user-input");
  if (!inputField) return;
  const message = inputField.value.trim();
  if (message === "") return;
  appendMessage(message, "user");
  inputField.value = "";
  setTimeout(() => {
    processUserQuery(message);
  }, 200);
}

function quickAction(actionId) {
  activeTopicContext = null;
  waitingForFormSelection = false;

  if (actionId === "MICROSOFT365") {
    appendMessage("Moduli Digitali (Form)", "user");
    setTimeout(() => {
      rispondiBot(renderAllClickableForms());
    }, 200);
    return;
  }

  const btnObj = typeof appConfig !== "undefined" && Array.isArray(appConfig.quickButtons)
    ? appConfig.quickButtons.find(b => b.id === actionId)
    : null;
  const label = btnObj ? btnObj.label.replace(/^[^\w\s]+\s*/, "").trim() : actionId;
  appendMessage(label, "user");
  setTimeout(() => {
    processUserQuery(label);
  }, 200);
}

function resetChat() {
  captureInitialWelcomeBubble();
  activeTopicContext = null;
  waitingForFormSelection = false;
  lastMatchedFaq = null;
  lastResponseIndex = -1;
  usedRandomIndices = {};
  const chatBox = getChatContainer();
  if (!chatBox) return;

  if (initialWelcomeBubbleHTML) {
    chatBox.innerHTML = initialWelcomeBubbleHTML;
  } else {
    chatBox.innerHTML = `<div class="message bot-message"><span>👋 Ciao! Sono <strong>Arturo</strong>, l'assistente digitale dell'IIS "Arturo Checchi" di Fucecchio. Come posso aiutarti oggi?</span></div>`;
  }
}

function renderQuickButtons() {
  const container = document.getElementById("faq-buttons-container");
  if (!container || typeof appConfig === "undefined" || !Array.isArray(appConfig.quickButtons)) return;
  container.innerHTML = "";
  appConfig.quickButtons.forEach(btn => {
    const buttonEl = document.createElement("button");
    buttonEl.className = "quick-btn";
    buttonEl.innerHTML = `<i class="${btn.icon}"></i> ${btn.label}`;
    buttonEl.onclick = () => quickAction(btn.id);
    container.appendChild(buttonEl);
  });
}

function setupEventListeners() {
  const chatForm = document.getElementById("chat-form");
  if (chatForm) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      sendMessage();
    });
  }
  const sendBtn = document.getElementById("send-btn");
  if (sendBtn) {
    sendBtn.addEventListener("click", (e) => {
      e.preventDefault();
      sendMessage();
    });
  }
  const newChatBtn = document.getElementById("new-chat-btn");
  if (newChatBtn) {
    newChatBtn.addEventListener("click", resetChat);
  }
}

function startClock() {
  const clockElement = document.getElementById("live-clock");
  if (!clockElement) return;
  function updateClock() {
    const now = new Date();
    const optionsDate = { weekday: "short", day: "2-digit", month: "2-digit", year: "numeric" };
    const dateStr = now.toLocaleDateString("it-IT", optionsDate);
    const timeStr = now.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    clockElement.innerHTML = `📅 ${dateStr} | ⏰ ${timeStr}`;
  }
  updateClock();
  setInterval(updateClock, 1000);
}

document.addEventListener("DOMContentLoaded", () => {
  captureInitialWelcomeBubble();
  renderQuickButtons();
  setupEventListeners();
  startClock();
});
