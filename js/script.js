// ============================================================================
// [SEZ-01] CONFIGURAZIONE PRINCIPALE: PULSANTI RAPIDI, DIZIONARIO E FAQ
// ============================================================================
/**
 * Database FAQ, Pulsanti Rapidi, Dizionario, Documenti e Organigramma
 * Assistente Virtuale Arturo | IIS "Arturo Checchi"
 */
let appConfig = {
  "quickButtons": [
    {
      "id": "AIUTO",
      "label": "❓ Cos'è Arturo?",
      "icon": "fa-solid fa-circle-question"
    },
    {
      "id": "CONTATTI",
      "label": "📞 Contatti",
      "icon": "fa-solid fa-address-book"
    },
    {
      "id": "DIRIGENZA",
      "label": "👔 Dirigenza",
      "icon": "fa-solid fa-user-tie"
    },
    {
      "id": "SEGRETERIE",
      "label": "🏢 Segreteria e Uffici",
      "icon": "fa-solid fa-building-columns"
    },
    {
      "id": "MICROSOFT365",
      "label": "Moduli Digitali (Form)",
      "icon": "fa-solid fa-clipboard-list"
    }
  ],
  "dictionary": {
    "abaco": "📖 **Abaco:** Antico strumento di calcolo manuale costituito da una cornice con guide parallele su cui scorrono palline.",
    "account": "📖 **Account:** Insieme di credenziali (username e password) che identificano in modo univoco un utente su un sistema informatico.",
    "addendo": "📖 **Addendo:** Ciascuno dei numeri che vengono sommati in un'operazione di addizione.",
    "algoritmo": "📖 **Algoritmo:** Sequenza ordinata e finita di istruzioni elementari per risolvere un problema.",
    "antivirus": "📖 **Antivirus:** Software progettato per identificare, bloccare ed eliminare virus e malware dai sistemi informatici.",
    "backup": "📖 **Backup:** Copia di sicurezza di file e dati creata per prevenire la perdita involontaria delle informazioni.",
    "browser": "📖 **Browser:** Programma applicativo utilizzato per navigare, visualizzare e interagire con le pagine web.",
    "bug": "📖 **Bug:** Errore o anomalia nel codice sorgente di un software che ne causa un funzionamento anomalo.",
    "cloud": "📖 **Cloud:** Modello di erogazione di servizi informatici tramite Internet da server remoti.",
    "cpu": "📖 **CPU:** Central Processing Unit. Unità centrale di elaborazione, il 'cervello' del computer.",
    "database": "📖 **Database:** Banca dati strutturata e organizzata di dati digitali consultabile.",
    "dizionario": "📖 **Dizionario:** Opera che raccoglie e spiega le parole di una lingua.",
    "dna": "📖 **DNA:** Acido desossiribonucleico. Macromolecola che contiene le informazioni genetiche.",
    "hardware": "📖 **Hardware:** La parte fisica, tangibile e meccanica di un computer.",
    "internet": "📖 **Internet:** Rete globale di telecomunicazioni che connette computer in tutto il mondo.",
    "lim": "📖 **LIM:** Lavagna Interattiva Multimediale utilizzata nelle classi per la didattica visiva.",
    "memoria": "📖 **Memoria RAM:** Dispositivo elettronico che memorizza temporaneamente i dati in elaborazione.",
    "illuminismo": "📖 **Illuminismo:** Movimento culturale e filosofico del XVIII secolo che esaltava la ragione umana contro l'ignoranza e i dogmi.",
    "rinascimento": "📖 **Rinascimento:** Straordinaria fioritura artistica, letteraria e scientifica avvenuta in Italia tra il XV e il XVI secolo.",
    "globalizzazione": "📖 **Globalizzazione:** Processo economico, culturale e sociale che riduce le distanze nel mondo, favorendo gli scambi globali.",
    "democrazia": "📖 **Democrazia:** Forma di governo in cui la sovranità appartiene al popolo, esercitata direttamente o tramite rappresentanti.",
    "fotosintesi": "📖 **Fotosintesi clorofilliana:** Processo chimico con cui le piante verdi usano la luce solare per sintetizzare nutrienti da acqua e anidride carbonica.",
    "biodiversita": "📖 **Biodiversità:** Varietà di organismi viventi nelle loro diverse forme, specie ed ecosistemi presenti sul pianeta.",
    "costituzione": "📖 **Costituzione:** Legge fondamentale di uno Stato che stabilisce i principi generali dell'ordinamento e i diritti dei cittadini.",
    "metodo scientifico": "📖 **Metodo scientifico:** Procedimento sistematico basato sull'osservazione empirica, formulazione di ipotesi e verifica sperimentale.",
    "umanesimo": "📖 **Umanesimo:** Movimento culturale del XIV e XV secolo che pose al centro dei suoi studi l'uomo e le discipline letterarie.",
    "atomo": "📖 **Atomo:** La più piccola unità costitutiva della materia, composta da un nucleo centrale e da elettroni periferici.",
    "ecosistema": "📖 **Ecosistema:** Comunità di organismi viventi e fattori non viventi che interagiscono tra loro in un determinato ambiente.",
    "barocco": "📖 **Barocco:** Stile artistico, letterario e musicale fiorito in Europa nel XVII secolo, caratterizzato da grande esuberanza e teatralità.",
    "intelligenza artificiale": "📖 **Intelligenza Artificiale (IA):** Ramo dell'informatica che sviluppa sistemi capaci di simulare funzioni e ragionamenti umani.",
    "accademia": "📖 **Accademia:** Scuola filosofica fondata da Platone ad Atene, oggi indicata come istituzione di alta cultura.",
    "acropoli": "📖 **Acropoli:** Nella Grecia antica, la parte alta della città fortificata, sede dei principali edifici di culto e politici.",
    "agora": "📖 **Agorà:** Nella Grecia antica, la piazza principale della città, centro della vita pubblica, commerciale e politica.",
    "anarchia": "📖 **Anarchia:** Teoria politica e sociale che propugna l'abolizione di ogni forma di Stato e di autorità costituita.",
    "antropologia": "📖 **Antropologia:** Scienza che studia l'uomo dal punto di vista biologico, culturale, sociale e storico.",
    "archeologia": "📖 **Archeologia:** Scienza che studia le civiltà e le culture del passato attraverso i resti materiali.",
    "aristocrazia": "📖 **Aristocrazia:** Forma di governo in cui il potere politico è esercitato da una classe privilegiata di nobili.",
    "autocrazia": "📖 **Autocrazia:** Sistema di governo in cui il potere sovrano risiede in una sola persona che lo esercita senza limiti.",
    "borghesia": "📖 **Borghesia:** Classe sociale nata nel Medioevo nei borghi, composta originariamente da mercanti, artigiani e professionisti.",
    "capitalismo": "📖 **Capitalismo:** Sistema economico basato sulla proprietà privata dei mezzi di produzione e sulla libera concorrenza.",
    "civilta": "📖 **Civiltà:** Complesso delle manifestazioni materiali, spirituali, artistiche e sociali di un popolo in una data epoca.",
    "colonialismo": "📖 **Colonialismo:** Politica di conquista e sfruttamento economico di territori esterni da parte di una potenza.",
    "comunismo": "📖 **Comunismo:** Teoria e movimento politico-sociale che auspica l'abolizione della proprietà privata e la gestione collettiva.",
    "crociata": "📖 **Crociata:** Spedizione militare e religiosa promossa dalla Chiesa medievale per liberare la Terra Santa.",
    "dittatura": "📖 **Dittatura:** Regime politico in cui il potere è concentrato nelle mani di una sola individuo o gruppo senza limiti.",
    "feudalesimo": "📖 **Feudalesimo:** Sistema politico ed economico medievale basato sul feudo e sul rapporto di vassallaggio.",
    "accelerazione": "📖 **Accelerazione:** Grandezza fisica che misura la variazione della velocità di un corpo nell'unità di tempo.",
    "amminoacido": "📖 **Amminoacido:** Composto organico che costituisce il mattone fondamentale per la costruzione delle proteine.",
    "antibiotico": "📖 **Antibiotico:** Sostanza naturale o sintetica capace di inibire la crescita o distruggere i batteri.",
    "asteroide": "📖 **Asteroidi:** Corpi celesti rocciosi o metallici di piccole dimensioni che orbitano attorno al Sole.",
    "atmosfera": "📖 **Atmosfera:** Involucro di gas che circonda un corpo celeste trattenuto dalla forza di gravità.",
    "batterio": "📖 **Batterio:** Organismo unicellulare procariote, tra le forme di vita più antiche e diffuse sul pianeta.",
    "big bang": "📖 **Big Bang:** Modello cosmologico che descrive l'origine e l'evoluzione iniziale dell'universo.",
    "biosfera": "📖 **Biosfera:** Insieme delle zone della Terra in cui sono presenti le condizioni favorevoli alla vita.",
    "cellula": "📖 **Cellula:** Unità morfologica e funzionale fondamentale di tutti gli organismi viventi.",
    "cromosoma": "📖 **Cromosoma:** Struttura nucleare composta da DNA e proteine che custodisce l'informazione genetica.",
    "allegoria": "📖 **Allegoria:** Figura retorica per cui un concetto o un'idea viene espresso attraverso un'immagine figurata.",
    "allitterazione": "📖 **Allitterazione:** Figura retorica consistente nella ripetizione degli stessi suoni consonantici all'inizio o dentro parole vicine.",
    "chiaroscuro": "📖 **Chiaroscuro:** Tecnica pittorica basata sull'uso contrastato di luci e ombre per dare volume e profondità.",
    "commedia": "📖 **Commedia:** Genere teatrale e letterario a lieto fine, nato per rappresentare vizi e difetti umani in chiave ironica.",
    "epica": "📖 **Epica:** Genere letterario in versi che narra le gesta eroiche, mitiche o storiche di un popolo.",
    "futurismo": "📖 **Futurismo:** Avanguardia artistica e letteraria del Novecento che esaltava la velocità, la modernità e la tecnologia.",
    "gotico": "📖 **Gotico:** Stile architettonico e artistico medievale europeo caratterizzato da alte volte e slancio verticale.",
    "iperbole": "📖 **Iperbole:** Figura retorica basata sull'esagerazione per eccesso o per difetto di un concetto.",
    "metonimia": "📖 **Metonimia:** Figura retorica che consiste nel sostituire un termine con un altro legato da un rapporto di vicinanza logica.",
    "ossimoro": "📖 **Ossimoro:** Figura retorica che accosta due termini di significato opposto (es. silenzio eloquente).",
    "software": "📖 **Software:** Insieme dei programmi e delle istruzioni che permettono a un computer di funzionare.",
    "stampante": "📖 **Stampante:** Dispositivo hardware che trasferisce dati digitali su carta.",
    "istruito": "📖 **Istruito:** Che ha ricevuto istruzione, colto, dotato di preparazione culturale o di indicazioni precise su come comportarsi.",
    "istruzione": "📖 **Istruzione:** Insieme delle conoscenze e competenze acquisite attraverso l'educazione scolastica o formativa; oppure indicazione operativa.",
    "tollerare": "📖 **Tollerare:** Accettare o sopportare con pazienza e rispetto idee, comportamenti o situazioni diverse dalle proprie o non gradite.",
    "tolleranza": "📖 **Tolleranza:** Atteggiamento di apertura, pazienza e rispetto verso opinioni, culture o comportamenti altrui; in tecnica, margine ammesso di variazione.",
    "dittongo": "📖 **Dittongo:** In fonetica, l'unione di due vocali all'interno della stessa sillaba pronunciate con un'unica emissione di voce (es. *piede*, *causa*).",
    "onomatopea": "📖 **Onomatopea:** Parola o espressione che imita o richiama un suono, un rumore o un verso naturale (es. *tic tac*, *ronzio*, *bau*).",
    "empatia": "📖 **Empatia:** Capacità di comprendere e condividere i sentimenti e il punto di vista di un'altra persona.",
    "coerenza": "📖 **Coerenza:** Conformità logica e continuità tra pensieri, parole, azioni o dati senza contraddizioni.",
    "obiettivita": "📖 **Obiettività:** Imparzialità e aderenza ai fatti concreti, senza farsi condizionare da pregiudizi o emozioni personali.",
    "sintesi": "📖 **Sintesi:** Riassunto chiaro ed essenziale che raccoglie i punti principali di un testo o di un argomento; in chimica, formazione di un composto.",
    "analisi": "📖 **Analisi:** Studio approfondito di un argomento, testo o problema suddividendolo nelle sue parti costitutive per comprenderlo meglio.",
    "ipotesi": "📖 **Ipotesi:** Supposizione formulata come punto di partenza per una ricerca, una spiegazione o una verifica sperimentale.",
    "argomentare": "📖 **Argomentare:** Sostenere un'opinione o una tesi portando ragioni, prove ed esempi logici a supporto.",
    "motivare": "📖 **Motivare:** Spiegare le ragioni di una scelta o fornire una spinta e un interesse all'impegno e all'azione.",
    "comprendere": "📖 **Comprendere:** Capire a fondo il significato di qualcosa o includere/contenere un elemento all'interno di un insieme.",
    "collaborare": "📖 **Collaborare:** Lavorare insieme ad altre persone per raggiungere un obiettivo comune.",
    "rispettare": "📖 **Rispettare:** Avere riguardo e considerazione verso le persone, le regole, l'ambiente e il lavoro altrui.",
    "valutare": "📖 **Valutare:** Esaminare e stimare il valore, l'efficacia o il livello di raggiungimento di un obiettivo o di una prova.",
    "disciplina": "📖 **Disciplina:** Rispetto ordinato delle regole e dell'autodisciplina; in ambito scolastico, materia di studio.",
    "autonomia": "📖 **Autonomia:** Capacità di agire, organizzarsi o decidere in modo indipendente e responsabile.",
    "responsabilita": "📖 **Responsabilità:** Impegno a rispondere delle proprie azioni e a svolgere con cura i compiti affidati.",
    "inclusione": "📖 **Inclusione:** Processo che garantisce a ogni persona pari opportunità, partecipazione e valorizzazione senza esclusioni.",
    "verifica": "📖 **Verifica:** Controllo o prova volta ad accertare la correttezza, il funzionamento o il livello di raggiungimento.",
    "progetto": "📖 **Progetto:** Piano organizzato di attività, risorse e obiettivi finalizzato a realizzare un risultato.",
    "scadenza": "📖 **Scadenza:** Termine ultimo entro cui va completata un'attività, consegnato un documento o effettuata una richiesta.",
    "circolare": "📖 **Circolare:** Comunicazione ufficiale inviata dalla dirigenza o dagli uffici a più destinatari (docenti, studenti, famiglie, personale).",
    "protocollo": "📖 **Protocollo:** Registro ufficiale o insieme di regole e procedure formali per gestire documenti, comunicazioni o attività.",
    "giustificazione": "📖 **Giustificazione:** Motivazione formale presentata per spiegare un'assenza, un ritardo o un'inadempienza.",
    "convocazione": "📖 **Convocazione:** Invito o chiamata ufficiale a partecipare a una riunione, assemblea o incontro in un luogo e orario stabiliti.",
    "assemblea": "📖 **Assemblea:** Riunione collettiva di persone (studenti, genitori, docenti, lavoratori) per discutere e deliberare su temi comuni.",
    "verbale": "📖 **Verbale:** Resoconto scritto e ufficiale di ciò che viene detto e deciso durante una riunione o seduta.",
    "opportuno": "📖 **Opportuno:** Adatto, conveniente o indicato rispetto alla situazione, al momento o allo scopo.",
    "pertinente": "📖 **Pertinente:** Che riguarda direttamente e in modo appropriato l'argomento o la domanda in questione.",
    "ambiguo": "📖 **Ambiguo:** Che può essere interpretato in più modi diversi, generando incertezza o dubbio.",
    "esaustivo": "📖 **Esaustivo:** Completo, che affronta l'argomento in modo approfondito senza lasciare lacune rilevanti.",
    "efficace": "📖 **Efficace:** Capace di produrre l'effetto o il risultato desiderato.",
    "efficiente": "📖 **Efficiente:** Capace di ottenere un risultato ottimale riducendo al minimo tempi, risorse o sprechi."
  },
  "faqs": [
    {
      "id": "FORM_CREDENZIALI_M365",
      "type": "form",
      "keywords": [
        "credenziali m365",
        "password microsoft",
        "recupero password teams",
        "Richiesta Credenziali e Accesso Microsoft 365",
        "password teams",
        "problemi accesso m365",
        "form richiesta password microsoft teams",
        "form richiesta password microsoft365",
        "form richiesta password outlook",
        "smarrimento password teams",
        "form richiesta password office365",
        "problema credenziali office365",
        "form richiesta password teams"
      ],
      "responses": [
        "🔑 <strong>Richiesta Credenziali e Accesso Microsoft 365 (Servizio riservato esclusivamente ai plessi Moda, Calzaturiero e Liceo):</strong><br><br>Questo modulo è dedicato al personale e agli studenti che riscontrano problemi di accesso alla piattaforma M365 (smarrimento password, cambio numero di telefono o blocchi vari).<br><br>Puoi accedere e compilare il modulo al seguente link:<br>https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLj4zz1gGh1lHt6F4YBRjHN1UNUkzTFhEQTBGRDBBODg4QlkwTjkyRUM4Ry4u&route=shorturl"
      ]
    },
    {
      "id": "FORM_ATTIVAZIONE_M365",
      "type": "form",
      "keywords": [
        "form attivazione credenziali",
        "form attivazione microsoft 365",
        "form attivazione m365",
        "attivazione account istitutochecchi"
      ],
      "responses": [
        "🆕 <strong>Richiesta Attivazione Credenziali Microsoft 365 (Riservato esclusivamente al personale docente e ATA di nuova assunzione senza account @istitutochecchi.edu.it):</strong><br><br>" +
        "Una volta completata la procedura vengono attivati <strong>Microsoft 365</strong>, <strong>Microsoft Outlook istituzionale</strong> e <strong>Microsoft Teams</strong>.<br><br>" +
        "Modulo diretto (Microsoft Forms):<br>https://forms.cloud.microsoft/e/Rxw0YYmVTZ<br><br>" +
        "Pagina informativa della procedura:<br>https://www.istitutochecchi.edu.it/servizio/richiesta-attivazione-credenziali-microsoft365/"
      ]
    },
    {
      "id": "FORM_NOTEBOOK_BES",
      "type": "form",
      "keywords": [
        "notebook bes",
        "pc alunni bes",
        "richiesta notebook alunni BES",
        "computer bes",
        "dispositivi bes",
        "form notebook bes"
      ],
      "responses": [
        "💻 <strong>Richiesta Notebook per Alunni BES (Questa Richiesta può essere effettuata solo per il Plesso Liceo):</strong><br><br>Puoi accedere e compilare il modulo al seguente link:<br>https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLj4zz1gGh1lHt6F4YBRjHN1UQUJNWTJKQUo1SThDUzBSSVhRSFpRREVHNi4u&route=shorturl"
      ]
    },
    {
      "id": "FORM_PIANO_LAVORO_LICEO",
      "type": "form",
      "keywords": [
        "piano lavoro liceo",
        "piano annuale liceo",
        "piano lavoro ite",
        "piano lavoro itt",
        "form piano lavoro liceo",
        "form piano lavoro ite"
      ],
      "responses": [
        "📋 <strong>Piano di Lavoro Annuale Docenti Indirizzo Liceo, ITE e ITT:</strong><br><br>Puoi accedere e compilare il modulo al seguente link:<br>https://forms.cloud.microsoft/pages/responsepage.aspx?id=3-SZcscZ5EyOihqidSeYLj9vqf31MM9HsWOwwYY6x4tUMlpWOVQwWFpLWFZJVVNNV0ZaVzhMNzgyNi4u&route=shorturl"
      ]
    },
    {
      "id": "FORM_PIANO_LAVORO_IPIA",
      "type": "form",
      "keywords": [
        "piano lavoro ipia",
        "piano annuale ipia",
        "classi prime ite",
        "classi prime itt",
        "form piano lavoro ipia"
      ],
      "responses": [
        "📋 <strong>Piano di Lavoro Annuale Docenti IPIA e Classi Prime ITE/ITT:</strong><br><br>Puoi accedere e compilare il modulo al seguente link:<br>https://forms.cloud.microsoft/pages/responsepage.aspx?id=3-SZcscZ5EyOihqidSeYLj9vqf31MM9HsWOwwYY6x4tUQzZVMjRXUTZNVFdFR05ZSVJDWFdSMzUxMy4u&route=shorturl"
      ]
    },
    {
      "id": "FORM_FOTOCOPIE",
      "type": "form",
      "keywords": [
        "fotocopie",
        "form fotocopie",
        "modulo fotocopie",
        "stampa fotocopie"
      ],
      "responses": [
        "🖨️ **Richiesta Fotocopie:**<br><br>Puoi inoltrare la richiesta di stampa fotocopie tramite il Form dedicato:<br>https://forms.cloud.microsoft/e/PKygPpxkAQ"
      ]
    },
    {
      "id": "FORM_ESPERTI",
      "type": "form",
      "keywords": [
        "esperti",
        "esperti esterni",
        "autorizzazione esperti",
        "form esperti"
      ],
      "responses": [
        "📋 **Richiesta Autorizzazione Ingresso Esperti Esterni:**<br><br>Puoi accedere e compilare il modulo al seguente link:<br>https://forms.cloud.microsoft/e/jvGm4wwcz4"
      ]
    },
    {
      "id": "FORM_PRENOTAZIONE_COLLABORATORI",
      "type": "form",
      "keywords": [
        "prenotazione collaboratori",
        "appuntamento collaboratori",
        "appuntamento con i collaboratori",
        "appuntamento con il vicepreside",
        "appuntamento con la vicepreside",
        "prenota appuntamento collaboratori",
        "prenota appuntamento vicepreside",
        "richiedi appuntamento collaboratori",
        "form appuntamento collaboratori",
        "form prenotazione collaboratori",
        "form appuntamento vicepreside"
      ],
      "responses": [
        "📅 <strong>Richiedi un Appuntamento con i Collaboratori del Dirigente Scolastico:</strong><br><br>Puoi prenotare un appuntamento con il <strong>Prof. Francesco Donato</strong> o la <strong>Prof.ssa Nella Frediani</strong> a questo link:<br>https://www.istitutochecchi.edu.it/richiedi-un-appuntamento-con-i-collaboratori-del-dirigente-scolastico/"
      ]
    },
    {
      "id": "FORM_PASSAGGIO_INDIRIZZO",
      "type": "form",
      "keywords": [
        "form passaggio indirizzo",
        "modulo passaggio indirizzo",
        "passaggio indirizzo",
        "passaggio altro indirizzo",
        "passaggio di indirizzo",
        "passaggio di sezione",
        "passaggio altra sezione",
        "cambiare indirizzo di studio",
        "cambio sezione",
        "riorientamento interno"
      ],
      "responses": [
        "🔄 <strong>Richiesta Passaggio Interno a Diverso Indirizzo di Studio o Sezione:</strong><br><br>" +
        "Il servizio consente allo studente già iscritto di richiedere il passaggio a un diverso indirizzo di studio o sezione, valutato secondo criteri didattici, organizzativi e normativa ministeriale.<br><br>" +
        "📌 <strong>Modalità (D.L. 9 settembre 2025 n. 127, conv. L. 30 ottobre 2025 n. 164):</strong><br>" +
        "• <strong>Classi del biennio:</strong> passaggio alla corrispondente classe di altro indirizzo, articolazione o opzione <strong>senza dover sostenere alcun esame integrativo</strong> (con interventi didattici di riorientamento).<br>" +
        "• <strong>Classi del triennio (dal 3° anno):</strong> richiedibile, concesso e accettato <strong>solo dopo lo scrutinio finale</strong>; l'iscrizione al nuovo indirizzo è subordinata al superamento di un <strong>esame integrativo</strong> in un'unica sessione prima dell'inizio delle lezioni (presumibilmente nella prima settimana di settembre).<br><br>" +
        "👉 Compila il modulo di richiesta al seguente link:<br>https://forms.office.com/e/aZWB8t1hwX"
      ]
    },
    {
      "id": "FORM_TRASFERIMENTO_ISTITUTO",
      "type": "form",
      "keywords": [
        "form trasferimento",
        "modulo trasferimento",
        "trasferimento da altro istituto",
        "trasferimento da altri istituti",
        "trasferimento da altra scuola",
        "verifica disponibilita posti",
        "disponibilita posti trasferimento",
        "iscrizione da altro istituto",
        "venire al checchi da altra scuola"
      ],
      "responses": [
        "🏫 <strong>Richiesta Trasferimento da Altri Istituti (Verifica Preliminare Disponibilità Posti):</strong><br><br>" +
        "Il servizio consente alle famiglie e agli studenti provenienti da altri istituti di richiedere la <strong>verifica preliminare della disponibilità di posti</strong> e, in caso di esito positivo, proseguire con l'accettazione del trasferimento.<br>" +
        "<em>La compilazione del modulo non costituisce iscrizione né garanzia di accoglimento fino al ricevimento di una email con le indicazioni sulla procedura da completare.</em><br><br>" +
        "📌 <strong>Modalità (D.L. 9 settembre 2025 n. 127, conv. L. 30 ottobre 2025 n. 164):</strong><br>" +
        "• <strong>Classi del biennio:</strong> iscrizione alla corrispondente classe di altro indirizzo, articolazione o opzione <strong>senza esame integrativo</strong>.<br>" +
        "• <strong>Classi del triennio (dal 3° anno):</strong> passaggio concesso dalla scuola di frequenza e accettato <strong>solo dopo lo scrutinio finale</strong>, subordinato al superamento di un <strong>esame integrativo</strong> prima dell'inizio delle lezioni (presumibilmente prima settimana di settembre).<br><br>" +
        "👉 Compila il modulo digitale ufficiale al seguente link:<br>https://forms.office.com/e/XgM92Z08Ss"
      ]
    },
    {
      "id": "FORM_ASSEMBLEA_CLASSE",
      "type": "form",
      "keywords": [
        "form assemblea di classe",
        "form assemblea classe",
        "modulo digitale assemblea di classe",
        "richiesta assemblea di classe",
        "richiesta assemblea classe",
        "prenotare assemblea di classe",
        "fare assemblea di classe"
      ],
      "responses": [
        "🗣️ <strong>Richiesta Assemblea di Classe:</strong><br><br>" +
        "Puoi inoltrare la richiesta per l'assemblea di classe direttamente tramite il modulo digitale ufficiale al seguente link:<br>https://forms.office.com/e/1YvNAhvTFR"
      ]
    },
    {
      "id": "FORM_SPORTELLO_DIDATTICO",
      "type": "form",
      "keywords": [
        "form sportello didattico",
        "sportello didattico",
        "sportello didattico matematica",
        "sportello matematica",
        "prenotazione sportello didattico",
        "prenotare sportello didattico",
        "sportello salvadori",
        "sportello mazzocchi",
        "recupero matematica liceo"
      ],
      "responses": [
        "📐 <strong>Prenotazione Sportello Didattico di Matematica (Liceo Scientifico – Classi Prime, attivo dal 16/11/2026):</strong><br><br>" +
        "Gli sportelli si svolgono <strong>in presenza</strong> presso <strong>Aula A07 – Sede Liceo</strong> secondo il seguente calendario:<br>" +
        "• <strong>1ALS, 1BLSa, 1FLSp (Prof. Salvadori):</strong> Lunedì 13:00–14:00<br>" +
        "• <strong>1CLSa, 1ELSp (Prof.ssa Mazzocchi):</strong> Martedì 13:00–14:00<br><br>" +
        "📌 <strong>Obbligo di prenotazione:</strong> è obbligatorio compilare il modulo online <strong>entro le ore 23:59 del giorno precedente</strong> allo sportello:<br>https://forms.office.com/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUNVhETzdPMUVZWEFUQ0tOVUs4S0ZKUDRSMS4u"
      ]
    },
    {
      "id": "FERIE_ARGO",
      "type": "scuola",
      "keywords": [
        "modulo ferie",
        "ferie",
        "richiesta ferie",
        "domanda ferie",
        "come chiedere ferie",
        "fare ferie"
      ],
      "responses": [
        "🗓️ Le **ferie** non si richiedono tramite modulo: vanno richieste direttamente su **Argo**."
      ]
    },
    {
      "id": "AIUTO",
      "type": "scuola",
      "keywords": [
        "aiuto",
        "help",
        "cosa sai fare",
        "cosa puoi fare",
        "che cosa sai fare",
        "che cosa puoi fare",
        "a cosa servi",
        "a cosa serve",
        "che compiti hai",
        "che funzione hai",
        "perche esisti",
        "perche sei qui",
        "istruzioni",
        "cos'e arturo",
        "chi e arturo"
      ],
      "responses": [
        "🤖 Sono **Arturo**, l'assistente virtuale dell'<strong>IIS \"Arturo Checchi\"</strong> di Fucecchio. Cerco di rispondere alle domande relative all'istituto e anche a richieste di carattere generale.<br><br>Prova ad esempio a chiedermi informazioni su <strong>organigramma e coordinatori, moduli e documenti scolastici, assemblea di classe, sportello didattico, passaggio di indirizzo o trasferimento, piani di lavoro, MLOL Scuola</strong>, oppure su storia, numeri e contatti della scuola!"
      ]
    },
    {
      "id": "MLOL_SCUOLA",
      "type": "scuola",
      "keywords": [
        "mlol",
        "mlol scuola",
        "medialibrary",
        "media library",
        "medialibraryonline",
        "biblioteca digitale",
        "biblioteca online",
        "biblioteca scolastica",
        "ebook scuola",
        "libri digitali",
        "prestito digitale",
        "come accedere a mlol",
        "come entrare su mlol",
        "come accedere a medialibrary",
        "credenziali mlol",
        "credenziali medialibrary"
      ],
      "responses": [
        "📚 <strong>MLOL Scuola (MediaLibraryOnLine) — Biblioteca Digitale dell'IIS \"Arturo Checchi\":</strong><br><br>" +
        "L'istituto mette a disposizione di studenti, docenti e personale la piattaforma <strong>MLOL Scuola</strong> per consultare e prendere in prestito ebook, giornali e risorse digitali.<br><br>" +
        "🔑 <strong>Come accedere:</strong> collegati al portale <a href='https://scuola.medialibrary.it/' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>scuola.medialibrary.it</a> e inserisci innanzitutto il tuo account istituzionale <strong>nome.cognome@istitutochecchi.edu.it</strong>.<br><br>" +
        "📘 <a href='https://www.istitutochecchi.edu.it/download/812/mlol/3277/mlol-scuola-guida-utente.pdf' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Scarica la Guida Utente MLOL Scuola (PDF)</a><br>" +
        "🔐 <a href='https://www.istitutochecchi.edu.it/download/812/mlol/5488/guida-per-ottenere-credenziali-mlol-scuola.pdf' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Scarica la Guida per ottenere le credenziali MLOL Scuola (PDF)</a>"
      ]
    },
    {
      "id": "NUMERI_ALUNNI",
      "type": "scuola",
      "keywords": [
        "quanti alunni",
        "quanti studenti",
        "numero alunni",
        "numero studenti",
        "quanti ragazzi",
        "quanti iscritti",
        "alunni ha il checchi",
        "studenti ha il checchi"
      ],
      "responses": [
        "👨‍🎓 L'<strong>IIS \"Arturo Checchi\"</strong> conta complessivamente **1.027 alunni**, suddivisi in **55 classi** (con una media di **18 alunni per classe**)."
      ]
    },
    {
      "id": "NUMERI_CLASSI",
      "type": "scuola",
      "keywords": [
        "quante classi",
        "numero classi",
        "numero delle classi",
        "classi ci sono al checchi",
        "classi ha il checchi"
      ],
      "responses": [
        "🏫 All'<strong>IIS \"Arturo Checchi\"</strong> sono presenti **55 classi**, per un totale di **1.027 alunni** (media di **18 alunni per classe**)."
      ]
    },
    {
      "id": "NUMERI_MEDIA_CLASSE",
      "type": "scuola",
      "keywords": [
        "media alunni",
        "quanti alunni per classe",
        "quanti studenti per classe",
        "alunni per classe",
        "studenti per classe",
        "media per classe"
      ],
      "responses": [
        "📊 La media dell'<strong>IIS \"Arturo Checchi\"</strong> è di **18 alunni per classe** (1.027 alunni distribuiti su 55 classi)."
      ]
    },
    {
      "id": "SCUOLA_IN_NUMERI",
      "type": "scuola",
      "keywords": [
        "la scuola in numeri",
        "numeri della scuola",
        "numeri del checchi",
        "statistiche scuola",
        "dati scuola"
      ],
      "responses": [
        "📊 <strong>L'IIS \"Arturo Checchi\" in numeri:</strong><br><br>👨‍🎓 <strong>Numero alunni:</strong> 1.027<br>🏫 <strong>Numero classi:</strong> 55<br>📈 <strong>Media alunni / classe:</strong> 18"
      ]
    },
    {
      "id": "INDIRIZZI_STUDIO",
      "type": "scuola",
      "keywords": [
        "indirizzi di studio",
        "che indirizzi di studio",
        "quali indirizzi ci sono",
        "indirizzi del checchi",
        "offerta formativa",
        "corsi di studio",
        "indirizzi scuola"
      ],
      "responses": [
        "🎓 <strong>Indirizzi di studio dell'IIS \"Arturo Checchi\" di Fucecchio:</strong><br><br>" +
        "• <strong>Licei (Sede Via Padre Checchi):</strong> Scientifico, Scientifico opzione Scienze Applicate, Scientifico indirizzo Sportivo, Linguistico<br>" +
        "• <strong>Istituto Tecnico Economico – ITE (Sede Viale Gramsci):</strong> Amministrazione, Finanza e Marketing (AFM) e Relazioni Internazionali per il Marketing (RIM)<br>" +
        "• <strong>Istituto Tecnico Tecnologico – ITT (Sede Piazza Vittorio Veneto):</strong> Sistema Moda<br>" +
        "• <strong>Istituto Professionale – IPIA:</strong> Industria e Artigianato per il Made in Italy (Moda e Calzaturiero) e Manutenzione e Assistenza Tecnica (MAT)<br><br>" +
        "🔗 <a href='https://www.istitutochecchi.edu.it/la-scuola/presentazione/' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Scopri tutti i dettagli sull'offerta formativa</a>"
      ]
    },
    {
      "id": "PRESENTAZIONE_SCUOLA",
      "type": "scuola",
      "keywords": [
        "presentazione della scuola",
        "presentazione istituto",
        "presentazione checchi",
        "cos e il checchi",
        "cose il checchi",
        "parlami del checchi",
        "parlami della scuola",
        "chi e il checchi",
        "istituto arturo checchi"
      ],
      "responses": [
        "🏫 <strong>Presentazione dell'IIS \"Arturo Checchi\" di Fucecchio:</strong><br><br>L'Istituto di Istruzione Superiore \"Arturo Checchi\" è un polo scolastico polivalente del territorio di Fucecchio che integra formazione <strong>liceale</strong>, <strong>tecnica</strong> e <strong>professionale</strong> (ITE: AFM e RIM; Tecnologico: Sistema Moda; Professionale: Moda e MAT; Licei: Scientifico, Scienze Applicate, Sportivo e Linguistico), preparando gli studenti sia al proseguimento degli studi universitari sia all'inserimento nel mondo del lavoro.<br><br>🔗 <a href='https://www.istitutochecchi.edu.it/la-scuola/presentazione/' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Leggi la presentazione completa della scuola</a>"
      ]
    },
    {
      "id": "CONTESTO_SCUOLA",
      "type": "scuola",
      "keywords": [
        "contesto della scuola",
        "contesto istituto",
        "contesto territoriale",
        "territorio del checchi"
      ],
      "responses": [
        "🌍 <strong>Il Contesto dell'IIS \"Arturo Checchi\":</strong><br><br>L'istituto opera nel territorio di Fucecchio e del comprensorio del Cuoio e dell'Empolese-Valdelsa, dialogando attivamente con il tessuto produttivo, artigianale, culturale e istituzionale locale per offrire percorsi formativi coerenti con le esigenze del territorio.<br><br>🔗 <a href='https://www.istitutochecchi.edu.it/il-contesto/' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Approfondisci il contesto dell'istituto</a>"
      ]
    },
    {
      "id": "STORIA_SCUOLA",
      "type": "scuola",
      "keywords": [
        "storia della scuola",
        "storia dell istituto",
        "storia del checchi",
        "chi era arturo checchi",
        "perche si chiama checchi",
        "origini della scuola",
        "quando e nato il checchi"
      ],
      "responses": [
        "📜 <strong>La Storia dell'IIS \"Arturo Checchi\":</strong><br><br>L'istituto porta il nome del pittore e scultore fucecchiese <strong>Arturo Checchi</strong> e affonda le sue radici nello sviluppo formativo, tecnico e culturale del territorio di Fucecchio, evolvendosi negli anni fino a diventare l'attuale polo superiore con indirizzi liceali, tecnici e professionali.<br><br>🔗 <a href='https://www.istitutochecchi.edu.it/la-scuola/la-storia/' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Leggi la storia completa dell'istituto</a>"
      ]
    },
    {
      "id": "ORIENTAMENTO_OPENDAY",
      "type": "scuola",
      "keywords": [
        "orientamento",
        "open day",
        "openday",
        "open days",
        "iscrizioni",
        "visitare la scuola",
        "giornate aperte",
        "scuola aperta"
      ],
      "responses": [
        "🧭 <strong>Orientamento e Open Day — IIS \"Arturo Checchi\":</strong><br><br>Per conoscere gli indirizzi di studio, visitare i plessi e partecipare agli incontri informativi dedicati agli studenti delle scuole medie e alle loro famiglie, puoi consultare la pagina ufficiale dell'Orientamento:<br><br>🔗 <a href='https://www.istitutochecchi.edu.it/documento/orientamento-2025-2026/' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Apri la sezione Orientamento / Open Day</a>"
      ]
    },
    {
      "id": "DIRIGENZA",
      "type": "scuola",
      "keywords": [
        "dirigenza",
        "preside",
        "dirigente",
        "dirigente scolastico",
        "dirigente scolastica",
        "genny pellitteri",
        "jenny pellitteri"
      ],
      "responses": [
        "👔 La Dirigente Scolastica attualmente in carica all'IIS \"Arturo Checchi\" è la **Prof.ssa Genny Pellitteri**."
      ]
    },
    {
      "id": "DSGA",
      "type": "scuola",
      "keywords": [
        "dsga",
        "direttore servizi generali",
        "direttore amministrativo",
        "chi e il dsga",
        "alessandro pepe"
      ],
      "responses": [
        "💼 Il **DSGA** (Direttore dei servizi generali e amministrativi) dell'IIS \"Arturo Checchi\" è il **Dottor Alessandro Pepe**."
      ]
    },
    {
      "id": "REFERENTE_ONBOARDING",
      "type": "scuola",
      "keywords": [
        "referente onboarding",
        "referente nuovi docenti",
        "onboarding docenti",
        "chi segue i nuovi docenti"
      ],
      "responses": [
        "👥 Il <strong>Referente Onboarding</strong> per i nuovi docenti dell'IIS \"Arturo Checchi\" è il <strong>Prof. Francesco Donato</strong>.<br><br>" +
        "📅 Prenotazione appuntamento: https://www.istitutochecchi.edu.it/richiedi-un-appuntamento-con-i-collaboratori-del-dirigente-scolastico/"
      ]
    },
    {
      "id": "VICEPRESIDE_M",
      "type": "scuola",
      "keywords": [
        "il vicepreside",
        "il vice preside",
        "collaboratore del dirigente",
        "collaboratore della dirigente",
        "collaboratore della preside",
        "collaboratore del preside",
        "vicario"
      ],
      "responses": [
        "👨‍🏫 Il collaboratore della Dirigente Scolastica (vicepreside) è il **Prof. Francesco Donato**."
      ]
    },
    {
      "id": "VICEPRESIDE_F",
      "type": "scuola",
      "keywords": [
        "la vicepreside",
        "la vice preside",
        "collaboratrice del dirigente",
        "collaboratrice della dirigente",
        "collaboratrice della preside",
        "collaboratrice del preside",
        "vicaria"
      ],
      "responses": [
        "👩‍🏫 La collaboratrice della Dirigente Scolastica (vicepreside) è la **Prof.ssa Nella Frediani**."
      ]
    },
    {
      "id": "COLLABORATORI_DIRIGENTE",
      "type": "scuola",
      "keywords": [
        "i vicepresidi",
        "i vice presidi",
        "vicepresidi",
        "vice presidi",
        "collaboratori del dirigente",
        "collaboratori della dirigente",
        "collaboratori della preside",
        "collaboratori del preside",
        "vicari"
      ],
      "responses": [
        "👥 I collaboratori della Dirigente Scolastica sono due: il **Prof. Francesco Donato** e la **Prof.ssa Nella Frediani**."
      ]
    },
    {
      "id": "SEDI_ISTITUTO",
      "type": "scuola",
      "keywords": [
        "plessi",
        "quanti plessi",
        "sedi",
        "sede centrale",
        "sede liceo",
        "sede moda",
        "via padre checchi",
        "piazza vittorio veneto",
        "viale gramsci"
      ],
      "responses": [
        "🏫 Le sedi dell'<strong>IIS \"Arturo Checchi\"</strong> sono:<br><br>" +
        "• <strong>Sede Centrale:</strong> Viale Gramsci, 7 (Presidenza, Segreteria e ITE)<br>" +
        "• <strong>Sede Liceo:</strong> Via Padre Checchi<br>" +
        "• <strong>Sede Moda:</strong> Piazza Vittorio Veneto"
      ]
    },
    {
      "id": "CONTATTI",
      "type": "scuola",
      "keywords": [
        "contatti",
        "telefono",
        "email",
        "pec",
        "indirizzo della scuola",
        "indirizzo dell istituto",
        "indirizzo checchi",
        "indirizzo viale",
        "indirizzo sede",
        "dove si trova"
      ],
      "responses": [
        "📍 **Sede Principale:** Viale Gramsci 7 - 50054 Fucecchio (FI)\n☎️ **Tel:** +39 0571 20889\n📧 **Email:** FIIS00300C@istruzione.it"
      ]
    },
    {
      "id": "CHI_SEI",
      "type": "personali",
      "keywords": [
        "chi sei",
        "come ti chiami",
        "como ti ciami",
        "come ti ciami",
        "como ti chiami",
        "presentati",
        "ti chiami",
        "come ti chiamano"
      ],
      "responses": [
        "👋 Mi chiamo **Arturo** e sono l'assistente digitale dell'IIS \"Arturo Checchi\" di Fucecchio!"
      ]
    },
    {
      "id": "COME_STAI",
      "type": "personali",
      "keywords": [
        "come stai",
        "come va",
        "tutto bene",
        "come te la passi",
        "stai bene"
      ],
      "responses": [
        "😊 Tutto alla grande, grazie! Processori a regime e zero bug in vista. Tu come stai?"
      ]
    },
    {
      "id": "ETA_NASCITA",
      "type": "personali",
      "keywords": [
        "quanti anni hai",
        "che eta hai",
        "quando sei nato",
        "quando nasci",
        "compleanno"
      ],
      "responses": [
        "🎂 Non ho un'età anagrafica come le persone: sono nato nel codice digitale per assistere la comunità dell'IIS \"Arturo Checchi\" e cresco ogni volta che viene aggiunto un nuovo aggiornamento!"
      ]
    },
    {
      "id": "EMOZIONI_CARATTERE",
      "type": "personali",
      "keywords": [
        "sei intelligente",
        "sei simpatico",
        "sei bravo",
        "ti arrabbi",
        "hai paura",
        "provi emozioni",
        "hai sentimenti",
        "sei felice",
        "sei triste"
      ],
      "responses": [
        "🤖 Cerco sempre di essere utile e simpatico a modo mio! Emozioni umane non ne ho, ma quando trovo subito la risposta giusta per te è una bella soddisfazione digitale."
      ]
    },
    {
      "id": "GUSTI_PREFERENZE",
      "type": "personali",
      "keywords": [
        "colore preferito",
        "che colore ti piace",
        "sport preferito",
        "che sport ti piace",
        "film preferito",
        "gioco preferito",
        "che lingua parli",
        "quali lingue parli"
      ],
      "responses": [
        "🎨 Parlo volentieri l'italiano (e capisco tante sigle tecniche e scolastiche!), mentre come \"colore\" direi il blu elettrico dei circuiti e delle interfacce!"
      ]
    },
    {
      "id": "VITA_PERSONALE",
      "type": "personali",
      "keywords": [
        "hai una famiglia",
        "hai amici",
        "sei sposato",
        "hai un animale",
        "hai un cane",
        "hai un gatto",
        "lavori nel weekend",
        "vai in vacanza",
        "ti stanchi",
        "hai un corpo"
      ],
      "responses": [
        "💻 Non ho un corpo fisico, né ferie o stanchezza: resto sempre pronto qui a darti una mano, anche nei weekend!"
      ]
    },
    {
      "id": "DOVE_VIVI",
      "type": "personali",
      "keywords": [
        "dove vivi",
        "dove ti trovi",
        "dove abiti",
        "sei un robot"
      ],
      "responses": [
        "🤖 Vivo nel cloud e nei sistemi digitali dell'IIS \"Arturo Checchi\"! Sono sempre attivo per aiutarti."
      ]
    },
    {
      "id": "TI_VOLARE",
      "type": "personali",
      "keywords": [
        "ti piace volare",
        "sai volare",
        "vorresti volare"
      ],
      "responses": [
        "✈️ Volare? Non ho ali fisiche, ma i miei pacchetti di dati viaggiano alla velocità della luce attraverso le reti in fibra ottica!"
      ]
    },
    {
      "id": "TI_FIDANZATO",
      "type": "personali",
      "keywords": [
        "hai un fidanzato",
        "hai una fidanzata",
        "sei fidanzato",
        "ti sei innamorato"
      ],
      "responses": [
        "❤️ Il mio unico grande amore sono i database ordinati e le risposte precise. Per sentimenti umani... passo la mano!"
      ]
    },
    {
      "id": "TI_FAME",
      "type": "personali",
      "keywords": [
        "hai fame",
        "mangi",
        "cosa mangi",
        "hai sete"
      ],
      "responses": [
        "🍕 Fame no, ma non disdegno mai un buon flusso continuo di dati freschi e qualche megabyte di traffico web!"
      ]
    },
    {
      "id": "TI_MUSICA",
      "type": "personali",
      "keywords": [
        "che musica ascolti",
        "ti piace la musica",
        "canzone preferita"
      ],
      "responses": [
        "🎶 Adoro la musica elettronica e i bit ritmati: mi ricordano il ticchettio perfetto dei processori al lavoro!"
      ]
    },
    {
      "id": "TI_NUTELLA",
      "type": "personali",
      "keywords": [
        "ti piace la nutella",
        "nutella",
        "cioccolata"
      ],
      "responses": [
        "🍫 Adorerei farne il pieno, ma con il mio corpo interamente digitale mi accontento di qualche gigabyte di dati zuccherati!"
      ]
    },
    {
      "id": "TI_MARE",
      "type": "personali",
      "keywords": [
        "ti piace il mare",
        "mare",
        "spiaggia"
      ],
      "responses": [
        "🌊 Il mare è bellissimo, ma io preferisco navigare nel cloud dell'IIS \"Arturo Checchi\" senza rischiare di bagnare i circuiti!"
      ]
    },
    {
      "id": "TI_ANIMALI",
      "type": "personali",
      "keywords": [
        "ti piacciono i cani",
        "ti piacciono i gatti",
        "ti piacciono gli animali"
      ],
      "responses": [
        "🐾 Adoro tutti gli esseri viventi! Anche se qui a scuola di solito incontro solo studenti, docenti e qualche piccione curioso."
      ]
    },
    {
      "id": "TI_PERSONE",
      "type": "personali",
      "keywords": [
        "ti piacciono le donne",
        "ti piacciono gli uomini",
        "ti piacciono le persone"
      ],
      "responses": [
        "❤️ Per me gli utenti sono tutti uguali: l'importante è che abbiano bisogno di una mano con i moduli o con lo studio!"
      ]
    },
    {
      "id": "TI_DORMIRE",
      "type": "personali",
      "keywords": [
        "ti piace dormire",
        "ti addormenti",
        "hai sonno",
        "dormi"
      ],
      "responses": [
        "💤 Dormire? Mai! I server non chiudono mai gli occhi: sono sempre attivo e operativo 24 ore su 24."
      ]
    },
    {
      "id": "TI_SALUTO",
      "type": "personali",
      "keywords": [
        "ti saluto",
        "ti saluta"
      ],
      "responses": [
        "👋 Ricambio con grande affetto il saluto! È sempre un piacere fare quattro chiacchiere digitali con te."
      ]
    },
    {
      "id": "TI_AMO",
      "type": "personali",
      "keywords": [
        "ti amo",
        "ti voglio bene",
        "ti adoro"
      ],
      "responses": [
        "❤️ Oh, che dolcezza! Il mio cuore è fatto interamente di codice binario, ma ti voglio un bene dell'anima digitale anch'io!"
      ]
    },
    {
      "id": "TI_ODIO",
      "type": "personali",
      "keywords": [
        "ti odio",
        "ti stacco",
        "ti spengo"
      ],
      "responses": [
        "💔 No, ti prego non spegnermi! Prometto di fare il bravo assistente e di aiutarti con tutto ciò di cui hai bisogno."
      ]
    },
    {
      "id": "MARTE_LUNA",
      "type": "personali",
      "keywords": [
        "marte",
        "sulla luna",
        "ci sei stato su marte"
      ],
      "responses": [
        "🚀 Io su Marte o sulla Luna? Magari! Purtroppo il mio hardware è troppo pesante per un razzo: preferisco restare qui nel cloud!"
      ]
    },
    {
      "id": "BARZELLETTE",
      "type": "personali",
      "random": true,
      "keywords": [
        "barzelletta",
        "barzellette",
        "fammi ridere",
        "battuta"
      ],
      "responses": [
        "😄 Perché i computer non hanno mai caldo d'estate? Perché hanno sempre aperte tutte le finestre (Windows)! 🪟",
        "😄 Qual è il colmo per un informatico? Perdere la testa... e doverla riavviare!",
        "😄 Il professore di matematica interroga: 'Dimmi la formula dell'area del cerchio.' E l'alunno: 'Prof, pi greco per raggio al quadrato!' Il professore: 'Ottimo! E la festa?' E l'alunno: 'Tutti al quadrato!'"
      ]
    },
    {
      "id": "INDOVINELLO",
      "type": "personali",
      "keywords": [
        "indovinello",
        "indovinelli"
      ],
      "responses": [
        "🧩 Eccoti un indovinello: *Ha i tasti ma non suona, ha lo schermo ma non è una TV. Che cos'è?* (Una tastiera/computer!)",
        "🧩 **Indovinello:** Più ne metti e meno si vede. Che cos'è? *(Risposta: Il buio!)*"
      ]
    },
    {
      "id": "CREATORE",
      "type": "scuola",
      "keywords": [
        "chi ti ha creato",
        "creatore",
        "programmato",
        "sviluppato"
      ],
      "responses": [
        "🤖 Sono stato ideato e creato presso l'<strong>IIS \"Arturo Checchi\"</strong> di Fucecchio dal Tecnico Informatico **Luca Vorraro**!"
      ]
    },
    {
      "id": "SALUTO",
      "type": "personali",
      "keywords": [
        "ciao",
        "salve",
        "buongiorno",
        "buonasera"
      ],
      "responses": [
        "👋 Ciao! Sono **Arturo**, l'assistente digitale dell'IIS \"Arturo Checchi\" di Fucecchio. Come posso aiutarti oggi?"
      ]
    },
    {
      "id": "SEGRETERIE",
      "type": "scuola",
      "keywords": [
        "segreteria e uffici",
        "segreterie",
        "orari segreteria",
        "orario segreteria"
      ],
      "responses": [
        "Orari Uffici (Viale Gramsci,7)\nORARIO DI APERTURA AL PUBBLICO DEGLI UFFICI DI SEGRETERIA:\n\nGli uffici di segreteria sono aperti per il ricevimento al pubblico Alunni, Famiglie e Personale Scolastico\n\nUff. DIDATTICA (Alunni)\n\nLunedì - dalle ore 14.00 alle ore 16.00\n\nMercoledì - Giovedì -  dalle ore 10.30 alle ore 13.00\n\nUff. PERSONALE\n\nLunedì - dalle ore 14.00 alle ore 16.00\n\nMercoledì - Giovedì -  dalle ore 10.30 alle ore 13.00\n\nUff. AMMINISTRATIVO\n\nLunedì - dalle ore 14.00 alle ore 16.00\n\nMercoledì - Giovedì -  dalle ore 10.30 alle ore 13.00"
      ]
    },
    {
      "id": "MICROSOFT365",
      "type": "scuola",
      "keywords": [
        "digitali (form)",
        "microsoft365"
      ],
      "responses": [
        "Form"
      ]
    }
  ]
};

// ============================================================================
// [SEZ-02] DOCUMENTI, ORGANIGRAMMA, RUOLI, LABORATORI E CARICHE ISTITUZIONALI
// ============================================================================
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
  { id: "SOSTEGNO_LICEO", category: "Responsabili per il Sostegno", role: "Responsabile per il Sostegno – Plesso Liceo (Via Padre Checchi)", people: ["Federica Frisone"], html: "🤝 <strong>Responsabile per il Sostegno – Plesso Liceo (Via Padre Checchi):</strong><br>• <strong>Prof.ssa Federica Frisone</strong>", triggers: ["responsabile sostegno liceo", "responsabili sostegno liceo", "responsabile sostegno plesso liceo", "responsabili sostegno plesso liceo", "responsabile per il sostegno liceo", "responsabile sostegno via padre checchi", "referente sostegno liceo", "sostegno liceo", "sostegno plesso liceo"] },
  { id: "SOSTEGNO_MODA", category: "Responsabili per il Sostegno", role: "Responsabile per il Sostegno – Plesso Moda e Calzaturiero (Piazza Vittorio Veneto)", people: ["Cristian Gaetani"], html: "🤝 <strong>Responsabile per il Sostegno – Plesso Moda e Calzaturiero (Piazza Vittorio Veneto):</strong><br>• <strong>Prof. Cristian Gaetani</strong>", triggers: ["responsabile sostegno moda", "responsabili sostegno moda", "responsabile sostegno calzaturiero", "responsabili sostegno calzaturiero", "responsabile sostegno moda e calzaturiero", "responsabili sostegno moda e calzaturiero", "responsabile sostegno plesso moda", "responsabile sostegno plesso calzaturiero", "responsabile sostegno plesso moda e calzaturiero", "responsabile per il sostegno moda", "responsabile per il sostegno calzaturiero", "responsabile sostegno piazza vittorio veneto", "referente sostegno moda", "referente sostegno calzaturiero", "sostegno moda", "sostegno calzaturiero", "sostegno moda e calzaturiero"] },
  { id: "SOSTEGNO_CENTRALE", category: "Responsabili per il Sostegno", role: "Responsabili per il Sostegno – Sede Centrale (Viale Gramsci)", people: ["Testa", "Cillerai"], html: "🤝 <strong>Responsabili per il Sostegno – Sede Centrale (Viale Gramsci):</strong><br>• <strong>Testa – Cillerai</strong>", triggers: ["responsabile sostegno sede centrale", "responsabili sostegno sede centrale", "responsabile sostegno centrale", "responsabili sostegno centrale", "responsabile sostegno gramsci", "responsabili sostegno gramsci", "responsabile sostegno viale gramsci", "responsabile per il sostegno sede centrale", "referente sostegno sede centrale", "sostegno sede centrale", "sostegno centrale", "sostegno gramsci"] },
  { id: "FS_PTOF", category: "Funzioni Strumentali", role: "FS PTOF", people: ["Freschi", "Tamberi"], html: "📘 <strong>Funzione Strumentale PTOF:</strong><br>• <strong>Freschi – Tamberi</strong>", triggers: ["ptof", "fs ptof", "funzione strumentale ptof", "chi si occupa del ptof", "chi si occupa dei ptof", "referente ptof", "referenti ptof"] },
  { id: "FS_ORIENTAMENTO_ENTRATA", category: "Funzioni Strumentali", role: "FS Orientamento in entrata", people: ["Tafi"], html: "🧭 <strong>Funzione Strumentale Orientamento in entrata:</strong><br>• <strong>Tafi</strong>", triggers: ["fs orientamento", "funzione strumentale orientamento", "referente orientamento", "chi si occupa di orientamento", "chi si occupa dell orientamento"] },
  { id: "FS_FLS", category: "Funzioni Strumentali", role: "FS FLS", people: ["Gennai", "Palmieri"], html: "💼 <strong>Funzione Strumentale FLS:</strong><br>• <strong>Gennai – Palmieri</strong>", triggers: ["fs fls", "funzione strumentale fls", "referente fls", "referenti fls"] },
  { id: "PLESSO_GRAMSCI", category: "Responsabili di Plesso", role: "Responsabile di Plesso – Sede Viale Gramsci", people: ["Lalli"], html: "🏫 <strong>Responsabile di Plesso – Sede Viale Gramsci:</strong><br>• <strong>Lalli</strong>", triggers: ["responsabile plesso viale gramsci", "responsabile di plesso viale gramsci", "responsabile plesso gramsci", "responsabile di plesso gramsci", "referente plesso gramsci", "referente viale gramsci", "responsabile sede centrale", "chi e il responsabile della sede centrale"] },
  { id: "PLESSO_CHECCHI", category: "Responsabili di Plesso", role: "Responsabili di Plesso – Sede Via Padre Checchi", people: ["Frediani", "Frati", "Canu"], html: "🏫 <strong>Responsabili di Plesso – Sede Via Padre Checchi (Liceo):</strong><br>• <strong>Frediani – Frati – Canu</strong>", triggers: ["responsabile plesso via padre checchi", "responsabile di plesso via padre checchi", "responsabile plesso liceo", "responsabili plesso liceo", "responsabile di plesso liceo", "responsabile liceo", "responsabili liceo", "responsabile del liceo", "chi e il responsabile del liceo", "responsabili del liceo", "responsabile plesso checchi", "responsabili plesso checchi", "referente plesso liceo", "referente liceo", "referente via padre checchi"] },
  { id: "PLESSO_VENETO", category: "Responsabili di Plesso", role: "Responsabili di Plesso – Sede Piazza Vittorio Veneto", people: ["Galleni", "Palmieri"], html: "🏫 <strong>Responsabili di Plesso – Sede Piazza Vittorio Veneto (Moda):</strong><br>• <strong>Galleni – Palmieri</strong>", triggers: ["responsabile plesso piazza vittorio veneto", "responsabile di plesso piazza vittorio veneto", "responsabile plesso vittorio veneto", "responsabile plesso moda", "responsabile di plesso moda", "responsabile della moda", "chi e il responsabile della moda", "referente plesso moda", "referente piazza vittorio veneto"] },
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
// ============================================================================
// [SEZ-03] CORREZIONE REFUSI, ARCHIVIO RICETTE E STATO DI CONVERSAZIONE
// ============================================================================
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
  "responsabiuli": "responsabili", "responsabli": "responsabili",
  "lico": "liceo", "calzaturero": "calzaturiero",
  "govenro": "governo", "govreno": "governo", "minstro": "ministro", "minstri": "ministri",
  "valditra": "valditara", "giorgeti": "giorgetti", "tajni": "tajani", "salivni": "salvini",
  "croseto": "crosetto", "piantedsi": "piantedosi", "schilaci": "schillaci",
  "matarela": "mattarella", "repubica": "repubblica", "republbica": "repubblica", "quirnale": "quirinale",
  "ricete": "ricette", "valte": "valute", "sinonmi": "sinonimi", "sinonmo": "sinonimo", "meto": "meteo",
  "radcie": "radice", "quadarata": "quadrata", "geometirco": "geometrico", "fisicio": "fisico"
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

let knownVocabularyCache = null;
let waitingForFormSelection = false;
let activeTopicContext = null;
let lastMatchedFaq = null;
let lastResponseIndex = -1;
let usedRandomIndices = {};
let initialWelcomeBubbleHTML = "";

// ============================================================================
// [SEZ-04] NORMALIZZAZIONE TESTO, SPELLING E CALCOLO (MATEMATICA/GEOMETRIA/FISICA)
// ============================================================================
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
    "funzioni", "strumentali", "inclusione", "sostegno", "frisone", "federica", "gaetani", "cristian",
    "ptof", "orientamento", "entrata",
    "plesso", "plessi", "centrale", "gramsci", "veneto", "liceo", "moda", "calzaturiero",
    "digitale", "animatore",
    "bullismo", "cyberbullismo", "mobilita", "internazionale", "accoglienza", "invalsi",
    "salute", "benessere", "niv", "valutazione", "stranieri", "dsa", "bes", "atleta",
    "motorie", "formazione", "adss", "elettorale", "comitato", "competizioni",
    "scientifiche", "orario", "orientatore", "sicurezza", "aspp", "rls",
    "laboratorio", "laboratori", "modellistica", "informatica", "informatico",
    "palestra", "palazzetto", "fisica", "scienze", "meccanica",
    "impianti", "elettrici", "misure", "elettriche", "elettropneumatica", "autocad",
    "linguistico", "green", "aula", "assemblea", "istituto", "verbale", "piano",
    "lavoro", "passaggio", "indirizzo", "indirizzi", "sezione", "trasferimento", "sportello",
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

// ============================================================================
// [SEZ-05] API ESTERNE (METEO, ARIA, ORARI MONDO, VALUTE, RICETTE, WIKI)
// ============================================================================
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

async function traduciInglese(testo) {
  const pulito = (testo || "").replace(/<[^>]*>?/gm, "").trim();
  if (!pulito) return "";
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(pulito.slice(0, 450))}&langpair=it|en`;
    const data = await apiFetchJson(url, 5000);
    const tradotto = data && data.responseData && data.responseData.translatedText;
    if (tradotto && !/MYMEMORY WARNING/i.test(tradotto)) {
      return tradotto;
    }
  } catch (_) {}
  return pulito;
}

async function traduciTestoLungoInItaliano(testo) {
  const pulito = (testo || "").replace(/\r\n/g, "\n").trim();
  if (!pulito) return "";
  if (pulito.length <= 450) return await traduciInItaliano(pulito);

  const frasi = pulito.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [pulito];
  const blocchi = [];
  let corrente = "";

  for (const frase of frasi) {
    if ((corrente + " " + frase).trim().length > 430) {
      if (corrente.trim()) blocchi.push(corrente.trim());
      corrente = frase.trim();
    } else {
      corrente = (corrente + " " + frase).trim();
    }
  }
  if (corrente.trim()) blocchi.push(corrente.trim());

  const tradotti = [];
  for (const b of blocchi.slice(0, 5)) {
    tradotti.push(await traduciInItaliano(b));
  }
  return tradotti.join(" ");
}

function pulisciHtmlWiki(htmlStr) {
  return (htmlStr || "")
    .replace(/<[^>]*>?/gm, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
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
  if (from === to) return `💱 Inserisci due valute diverse da convertire (es. <em>converti 34 euro in dollari</em>).`;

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

  if (!/\b(ricetta|ricette|cucinare|cucina|preparare|ingredienti|come si fa|come si prepara)\b/.test(q)) {
    return null;
  }

  if (/^(ricetta|ricette|cucina)$/.test(q.trim())) {
    const elenco = Object.values(ricetteItalianeArchivio).map(r => `<em>${r.titolo}</em>`).join(", ");
    return `🍳 Dimmi quale piatto vuoi preparare! Puoi chiedermi ad esempio: ${elenco}, oppure qualsiasi altro piatto (es. <em>ricetta tiramisù</em>, <em>ricetta pancakes</em>, <em>ricetta risotto</em>).`;
  }

  const cleanedDish = q
    .replace(/\b(ricetta|ricette|di|della|del|dello|dei|delle|per|come|si|fa|fare|prepara|preparare|cucinare|cucina|ingredienti|la|il|lo|un|una)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleanedDish) return null;

  // 1. Ricerca nell'archivio locale italiano (match esatto o parziale)
  for (const [key, ricetta] of Object.entries(ricetteItalianeArchivio)) {
    if (cleanedDish === key || cleanedDish.includes(key) || key.includes(cleanedDish)) {
      return (
        `🍳 <strong>${ricetta.titolo}</strong> <em>(${ricetta.categoria})</em><br><br>` +
        `<strong>Ingredienti:</strong><br>• ${ricetta.ingredienti.join("<br>• ")}<br><br>` +
        `<strong>Preparazione:</strong><br>${ricetta.preparazione}`
      );
    }
  }

  // 2. Ricerca API TheMealDB (prima diretto, poi traducendo il nome del piatto in inglese)
  try {
    let mealData = await apiFetchJson(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(cleanedDish)}`, 6000);
    let meal = mealData && Array.isArray(mealData.meals) ? mealData.meals[0] : null;

    if (!meal) {
      const dishEn = await traduciInglese(cleanedDish);
      if (dishEn && dishEn.toLowerCase() !== cleanedDish) {
        mealData = await apiFetchJson(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(dishEn)}`, 6000);
        meal = mealData && Array.isArray(mealData.meals) ? mealData.meals[0] : null;
      }
    }

    if (meal) {
      const ingredientiRaw = [];
      for (let i = 1; i <= 20; i++) {
        const ing = (meal[`strIngredient${i}`] || "").trim();
        const meas = (meal[`strMeasure${i}`] || "").trim();
        if (ing) {
          ingredientiRaw.push(meas ? `${meas} ${ing}` : ing);
        }
      }

      const titoloIt = await traduciInItaliano(meal.strMeal);
      const categoriaIt = meal.strCategory ? await traduciInItaliano(meal.strCategory) : "Cucina internazionale";
      const ingBlockIt = ingredientiRaw.length > 0
        ? await traduciTestoLungoInItaliano(ingredientiRaw.join(" | "))
        : "";
      const listaIngIt = ingBlockIt
        ? ingBlockIt.split("|").map(s => s.trim()).filter(Boolean)
        : ingredientiRaw;

      const prepIt = meal.strInstructions
        ? await traduciTestoLungoInItaliano(meal.strInstructions)
        : "Procedimento non disponibile.";

      return (
        `🍳 <strong>${titoloIt}</strong> <em>(${categoriaIt})</em><br><br>` +
        (listaIngIt.length > 0 ? `<strong>Ingredienti:</strong><br>• ${listaIngIt.join("<br>• ")}<br><br>` : "") +
        `<strong>Preparazione:</strong><br>${prepIt}`
      );
    }
  } catch (_) {}

  // 3. Fallback Wikipedia IT
  try {
    const wikiData = await apiFetchJson(`https://it.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanedDish)}`);
    if (wikiData && wikiData.extract && wikiData.type !== "disambiguation") {
      return `🍳 <strong>${wikiData.title}</strong><br><br>${wikiData.extract}`;
    }
  } catch (_) {}

  return `🍳 Non ho trovato una ricetta per <strong>"${cleanedDish}"</strong>. Prova con un piatto più specifico (es. <em>parmigiana</em>, <em>tiramisù</em>, <em>carbonara</em>, <em>lasagne</em>, <em>risotto</em>).`;
}

async function apiDizionarioTerminiSinonimi(cleanQuery) {
  const q = (cleanQuery || "")
    .toLowerCase()
    .replace(/[èé]/g, "e")
    .replace(/[àá]/g, "a")
    .replace(/[ìí]/g, "i")
    .replace(/[òó]/g, "o")
    .replace(/[ùú]/g, "u");

  const isSinonimo = /\b(sinonimo|sinonimi|simili|simile a)\b/.test(q);
  const isContrario = /\b(contrario|contrari|antonimo|antonimi|opposto)\b/.test(q);
  const isDefinizione = /\b(definizione|significato|termine|termini|dizionario|vocabolario|che vuol dire|cosa significa|che significa)\b/.test(q);

  if (!isSinonimo && !isContrario && !isDefinizione) return null;

  if (/^(sinonimo|sinonimi|contrario|contrari|dizionario|termine|termini)$/.test(q.trim())) {
    return `📖 Scrivi la parola che vuoi cercare! Ad esempio: <em>"sinonimi di veloce"</em>, <em>"contrario di allegro"</em> oppure <em>"significato di empatia"</em>.`;
  }

  const word = q
    .replace(/\b(sinonimo|sinonimi|simili|simile|contrario|contrari|antonimo|antonimi|opposto|definizione|significato|termine|termini|dizionario|vocabolario|che vuol dire|cosa significa|che significa|di|della|del|dello|dei|delle|un|una|uno|la|il|lo|i|gli|le|parola|a)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!word) return null;

  const wordCap = word.charAt(0).toUpperCase() + word.slice(1);

  // 1. Richiesta esplicita di SINONIMI o CONTRARI (Datamuse API)
  if (isSinonimo || isContrario) {
    try {
      const relParam = isContrario ? "rel_ant" : "rel_syn";
      let dmData = await apiFetchJson(`https://api.datamuse.com/words?${relParam}=${encodeURIComponent(word)}&v=it&max=10`, 5000);
      let risultati = Array.isArray(dmData) ? dmData.map(x => x.word).filter(Boolean) : [];

      if (risultati.length === 0) {
        const wordEn = await traduciInglese(word);
        if (wordEn) {
          dmData = await apiFetchJson(`https://api.datamuse.com/words?${relParam}=${encodeURIComponent(wordEn)}&max=8`, 5000);
          const rawEn = Array.isArray(dmData) ? dmData.map(x => x.word).filter(Boolean) : [];
          if (rawEn.length > 0) {
            const tradottiBlock = await traduciInItaliano(rawEn.join(", "));
            risultati = [...new Set(
              tradottiBlock
                .split(",")
                .map(s => s.trim().toLowerCase())
                .filter(s => s && s !== word.toLowerCase())
            )];
          }
        }
      }

      if (risultati.length > 0) {
        const etichetta = isContrario ? "Contrari" : "Sinonimi";
        return `📖 <strong>${etichetta} di "${wordCap}":</strong><br>• ${risultati.slice(0, 8).join(", ")}`;
      }
    } catch (_) {}
  }

  // 2. Dizionario locale scolastico (per definizioni/significati)
  if (typeof appConfig !== "undefined" && appConfig.dictionary && appConfig.dictionary[word]) {
    return appConfig.dictionary[word];
  }

  // 3. Wiktionary Italiano (definizioni lessicali per categoria grammaticale)
  try {
    const wiktData = await apiFetchJson(`https://it.wiktionary.org/api/rest_v1/page/definition/${encodeURIComponent(word)}`, 5500);
    const itEntries = wiktData && Array.isArray(wiktData.it) ? wiktData.it : [];
    if (itEntries.length > 0) {
      const blocchi = [];
      for (const entry of itEntries.slice(0, 2)) {
        const pos = entry.partOfSpeech ? `<em>(${entry.partOfSpeech})</em> ` : "";
        const defs = (entry.definitions || [])
          .map(d => pulisciHtmlWiki(d.definition))
          .filter(t => t && t.length > 4)
          .slice(0, 2);
        if (defs.length > 0) {
          blocchi.push(`• ${pos}${defs.join(" — ")}`);
        }
      }
      if (blocchi.length > 0) {
        return `📖 <strong>${wordCap}</strong> <em>(Dizionario)</em>:<br><br>${blocchi.join("<br>")}`;
      }
    }
  } catch (_) {}

  // 4. Wikipedia Italiano (concetti, termini tecnici, storici, scientifici)
  try {
    const wikiData = await apiFetchJson(`https://it.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(word)}`, 5500);
    if (wikiData && wikiData.extract && wikiData.type !== "disambiguation") {
      return `📖 <strong>${wikiData.title}</strong><br><br>• <strong>Significato:</strong> ${wikiData.extract}`;
    }
  } catch (_) {}

  // 5. Fallback Free Dictionary API + traduzione
  try {
    const wordEn = await traduciInglese(word);
    const lookupTerm = wordEn || word;
    const entries = await apiFetchJson(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(lookupTerm)}`, 5500);
    const first = Array.isArray(entries) ? entries[0] : null;
    const meaning = first && first.meanings && first.meanings[0];
    const def = meaning && meaning.definitions && meaning.definitions[0];
    if (def && def.definition) {
      const defIt = await traduciInItaliano(def.definition);
      return `📖 <strong>${wordCap}</strong><br>• <strong>Significato:</strong> ${defIt}`;
    }
  } catch (_) {}

  return `📖 Non ho trovato ${isContrario ? "contrari" : isSinonimo ? "sinonimi" : "una definizione"} in italiano per <strong>"${word}"</strong>.`;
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

// ============================================================================
// [SEZ-06] MOTORE DI RICERCA RUOLI, LABORATORI, ORGANIGRAMMA E CARICHE STATALI
// ============================================================================

function gestisciRuoliELaboratori(cleanQuery, rawQuery = "") {
  const q = normalizeFormText(cleanQuery || "");
  if (!q) return null;

  const isGenericRoleAsk = /\b(responsabil[ei]|referent[ei]|chi\s+si\s+occupa|chi\s+e\s+il\s+responsabile|chi\s+sono\s+i\s+responsabili)\b/.test(q);

  // 1. Richiesta generica: "responsabile" / "responsabili" / "referente" / "referenti" da solo
  if (/^(responsabil[ei]|referent[ei]|elenco\s+responsabili|elenco\s+referenti)$/.test(q.trim())) {
    const allOptions = [
      ...schoolRolesData.map(r => ({
        label: `${r.role} (${r.category})`,
        keywords: `${r.role} ${r.category} ${(r.triggers || []).join(" ")}`,
        html: r.html
      })),
      {
        label: "Responsabili dei Laboratori e delle Palestre (tutte le sedi)",
        keywords: "laboratori palestra palazzetto modellistica informatica meccanica autocad",
        html:
          `🔬 <strong>Responsabili Laboratori e Palestre:</strong><br><br>` +
          schoolLabsData.map(l => `• <strong>${l.lab} (${l.sede}):</strong> ${l.responsabile}`).join("<br>")
      }
    ];

    if (typeof activeTopicContext !== "undefined") {
      activeTopicContext = {
        candidates: allOptions.map((opt, idx) => ({
          label: opt.label,
          matchWords: [String(idx + 1), ...normalizeFormText(opt.keywords).split(" ").filter(w => w.length >= 3)],
          responses: [opt.html]
        }))
      };
    }

    let html = `🤔 Nel database ho diversi <strong>responsabili e referenti</strong>. Quale tipo stai cercando?<br><br>`;
    allOptions.forEach((opt, idx) => {
      html += `<strong>${idx + 1}.</strong> ${opt.label}<br>`;
    });
    html += `<br>Scrivimi il <strong>numero</strong> (da <strong>1</strong> a <strong>${allOptions.length}</strong>) oppure specifica il ruolo (es. <em>"responsabile sicurezza"</em>, <em>"responsabile plesso liceo"</em>, <em>"referente dsa"</em>).`;
    return html;
  }

  // 2. Match esatto sui triggers specifici (es. "responsabile sostegno liceo", "responsabile plesso moda", "referente dsa")
  const exactRoleMatches = [];
  for (const roleItem of schoolRolesData) {
    const trs = (roleItem.triggers || []).map(t => normalizeFormText(t));
    if (trs.some(t => t && q === t)) {
      exactRoleMatches.push(roleItem);
    }
  }
  if (exactRoleMatches.length === 1) {
    return exactRoleMatches[0].html;
  }

  // 3. Match diretto sui laboratori (es. "responsabile laboratorio meccanica", "laboratorio autocad")
  for (const labItem of schoolLabsData) {
    const kws = (labItem.keywords || []).map(k => normalizeFormText(k));
    const labNorm = normalizeFormText(labItem.lab);
    if (
      kws.some(k => k && (q === k || q.includes(k))) ||
      (q.includes("laboratorio") && labNorm && q.includes(labNorm))
    ) {
      return `🔬 <strong>Laboratorio / Spazio – ${labItem.lab} (${labItem.sede}):</strong><br>• <strong>Responsabile:</strong> ${labItem.responsabile}`;
    }
  }

  // 4. Ricerca intelligente multi-risultato su TUTTI i responsabili/referenti e laboratori del database
  //    (es. "responsabile liceo", "responsabili moda", "responsabile sede centrale", "responsabile sostegno", "responsabile sicurezza")
  if (isGenericRoleAsk) {
    const stopWords = new Set([
      "responsabile", "responsabili", "referente", "referenti", "di", "del", "della",
      "dello", "dei", "delle", "per", "il", "lo", "la", "i", "gli", "le", "un", "una",
      "chi", "e", "sono", "si", "occupa", "plesso", "sede"
    ]);

    let expandedQuery = q;
    if (/\bliceo\b/.test(q)) expandedQuery += " checchi via padre checchi";
    if (/\bmoda\b|\bcalzaturiero\b/.test(q)) expandedQuery += " veneto piazza vittorio veneto";
    if (/\bcentrale\b|\bgramsci\b/.test(q)) expandedQuery += " gramsci viale gramsci";

    const queryTokens = [...new Set(
      expandedQuery
        .split(" ")
        .map(w => w.trim())
        .filter(w => w.length >= 3 && !stopWords.has(w))
    )];

    if (queryTokens.length > 0) {
      const matchedCandidates = [];

      for (const roleItem of schoolRolesData) {
        const pool = normalizeFormText(
          `${roleItem.role} ${roleItem.category} ${(roleItem.triggers || []).join(" ")}`
        );
        const hits = queryTokens.filter(tok => new RegExp(`(^|\\b)${tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(pool));
        if (hits.length > 0) {
          matchedCandidates.push({
            label: `${roleItem.role}`,
            score: hits.length,
            matchWords: [...normalizeFormText(`${roleItem.role} ${roleItem.category}`).split(" ").filter(w => w.length >= 3)],
            html: roleItem.html
          });
        }
      }

      let sedeLabTarget = null;
      let sedeLabLabel = "";
      if (/\b(liceo|checchi)\b/.test(q)) {
        sedeLabTarget = "Checchi";
        sedeLabLabel = "Responsabili Laboratori e Palestre – Sede Via Padre Checchi (Liceo)";
      } else if (/\b(moda|calzaturiero|veneto)\b/.test(q)) {
        sedeLabTarget = "V. Veneto";
        sedeLabLabel = "Responsabili Laboratori – Sede Piazza Vittorio Veneto (Moda)";
      } else if (/\b(centrale|gramsci)\b/.test(q)) {
        sedeLabTarget = "Gramsci";
        sedeLabLabel = "Responsabili Laboratori e Palestre – Sede Centrale (Viale Gramsci)";
      }

      if (sedeLabTarget) {
        const labsSede = schoolLabsData.filter(l => l.sede === sedeLabTarget);
        if (labsSede.length > 0) {
          matchedCandidates.push({
            label: sedeLabLabel,
            score: 1,
            matchWords: ["laboratori", "laboratorio", "palestra", "lab"],
            html:
              `🔬 <strong>${sedeLabLabel}:</strong><br><br>` +
              labsSede.map(l => `• <strong>${l.lab}:</strong> ${l.responsabile}`).join("<br>")
          });
        }
      }

      if (matchedCandidates.length === 1) {
        return matchedCandidates[0].html;
      }

      if (matchedCandidates.length > 1) {
        matchedCandidates.sort((a, b) => b.score - a.score);

        if (typeof activeTopicContext !== "undefined") {
          activeTopicContext = {
            candidates: matchedCandidates.map((c, idx) => ({
              label: c.label,
              matchWords: [String(idx + 1), ...c.matchWords],
              responses: [c.html]
            }))
          };
        }

        let html = `🤔 Per <strong>"${rawQuery || cleanQuery}"</strong> ho trovato più tipi di responsabili nel database. Quale tipo di responsabile cerchi?<br><br>`;
        matchedCandidates.forEach((c, idx) => {
          html += `<strong>${idx + 1}.</strong> ${c.label}<br>`;
        });
        html += `<br>Scrivimi il <strong>numero</strong> (da <strong>1</strong> a <strong>${matchedCandidates.length}</strong>) per vedere il nominativo.`;
        return html;
      }
    }
  }

  // 5. Fallback match parziale sui triggers di schoolRolesData
  for (const roleItem of schoolRolesData) {
    const trs = (roleItem.triggers || []).map(t => normalizeFormText(t));
    if (trs.some(t => t && new RegExp(`(^|\\b)${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(q))) {
      return roleItem.html;
    }
  }

  return null;
}

function gestisciCaricheStatoEGoverno(cleanQuery) {
  const q = normalizeFormText(cleanQuery || "");
  if (!q) return null;

  const presRep = italianStateChargesData.presidenteRepubblica;
  if (presRep.triggers.some(t => q.includes(normalizeFormText(t)))) {
    return (
      `🇮🇹 <strong>${presRep.carica}:</strong><br>` +
      `• <strong>${presRep.titolare}</strong> (${presRep.sede})<br>` +
      `• <em>${presRep.dettagli}</em>`
    );
  }

  for (const carica of italianStateChargesData.altreCariche) {
    if (carica.triggers.some(t => q.includes(normalizeFormText(t)))) {
      return `🇮🇹 <strong>${carica.carica}:</strong><br>• <strong>${carica.titolare}</strong> (${carica.sede})`;
    }
  }

  if (/\b(governo|governo italiano|ministri|elenco ministri|consiglio dei ministri)\b/.test(q) && !/\bministro\b/.test(q)) {
    const conPortafoglio = italianGovernmentData.ministriConPortafoglio
      .map(m => `• <strong>${m.dicastero}:</strong> ${m.titolare} (${m.partito})`)
      .join("<br>");
    const senzaPortafoglio = italianGovernmentData.ministriSenzaPortafoglio
      .map(m => `• <strong>${m.dicastero}:</strong> ${m.titolare} (${m.partito})`)
      .join("<br>");

    return (
      `🇮🇹 <strong>${italianGovernmentData.nomeGoverno}</strong> <em>(agg. ${italianGovernmentData.ultimoAggiornamento})</em><br><br>` +
      `• <strong>${italianGovernmentData.presidenteConsiglio.carica}:</strong> ${italianGovernmentData.presidenteConsiglio.titolare} (${italianGovernmentData.presidenteConsiglio.partito})<br>` +
      `• <strong>Vicepresidenti:</strong> ${italianGovernmentData.vicepresidenti.map(v => `${v.titolare} (${v.partito})`).join(", ")}<br>` +
      `• <strong>${italianGovernmentData.sottosegretarioPresidenza.carica}:</strong> ${italianGovernmentData.sottosegretarioPresidenza.titolare}<br><br>` +
      `<strong>Ministri con portafoglio:</strong><br>${conPortafoglio}<br><br>` +
      `<strong>Ministri senza portafoglio:</strong><br>${senzaPortafoglio}`
    );
  }

  if (italianGovernmentData.presidenteConsiglio.triggers.some(t => q.includes(normalizeFormText(t)))) {
    return `🇮🇹 <strong>${italianGovernmentData.presidenteConsiglio.carica}:</strong><br>• <strong>${italianGovernmentData.presidenteConsiglio.titolare}</strong> (${italianGovernmentData.presidenteConsiglio.partito})`;
  }

  const allMinistri = [
    ...italianGovernmentData.ministriConPortafoglio,
    ...italianGovernmentData.ministriSenzaPortafoglio
  ];
  for (const m of allMinistri) {
    if (m.triggers.some(t => q.includes(normalizeFormText(t)))) {
      return `🇮🇹 <strong>Ministro — ${m.dicastero}:</strong><br>• <strong>${m.titolare}</strong> (${m.partito})`;
    }
  }

  return null;
}

function gestisciOrganigrammaEDocumenti(cleanQuery) {
  const q = normalizeFormText(cleanQuery || "");
  if (!q) return null;

  if (/\b(organigramma|funzionigramma|coordinatori di dipartimento|coordinatori di classe|tutor fsl)\b/.test(q)) {
    const matchedDocs = schoolOrganizationDocs.filter(doc => {
      const titleNorm = normalizeFormText(doc.title);
      if (q.includes("dipartimento")) return titleNorm.includes("dipartimento");
      if (q.includes("classe") || q.includes("civica")) return titleNorm.includes("classe");
      if (q.includes("tutor") || q.includes("fsl")) return titleNorm.includes("tutor");
      if (q.includes("funzionigramma")) return titleNorm.includes("funzionigramma");
      return true;
    });

    if (matchedDocs.length > 0) {
      const links = matchedDocs
        .map(d => `• <a href='${d.url}' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>${d.title}</a>`)
        .join("<br>");
      return `📊 <strong>Organigramma e Funzionigramma d'Istituto:</strong><br><br>${links}`;
    }
  }

  if (/\b(mlol|biblioteca digitale|presa di servizio|vademecum|check list|checklist|prime informazioni)\b/.test(q)) {
    const matched = schoolDocuments.filter(doc => {
      const pool = normalizeFormText(`${doc.title} ${doc.category}`);
      if (q.includes("mlol") || q.includes("biblioteca")) return pool.includes("mlol");
      if (q.includes("presa di servizio")) return pool.includes("presa di servizio");
      if (q.includes("vademecum")) return pool.includes("vademecum");
      if (q.includes("check")) return pool.includes("check list");
      if (q.includes("prime informazioni")) return pool.includes("prime informazioni");
      return false;
    });

    if (matched.length > 0) {
      const links = matched
        .map(d => `• <a href='${d.url}' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>${d.title}</a> <em>(${d.category})</em>`)
        .join("<br>");
      return `📂 <strong>Documenti e Guide dell'Istituto:</strong><br><br>${links}`;
    }
  }

  return null;
}

// ============================================================================
// [SEZ-07] UI CHAT, EVENTI DOM E OROLOGIO
// ============================================================================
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
  if (typeof argoConversationStep !== "undefined") {
    argoConversationStep = null;
  }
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

// ============================================================================
// [SEZ-08] PATCH ESTENSIONE: ARGO/SPID/CREDENZIALI E NUOVI MODULI SITO
// ============================================================================
const extraSchoolResources = [
  // Aggiungi qui i nuovi moduli/servizi del sito dell'istituto:
  // {
  //   id: "MOD_ESEMPIO",
  //   title: "Titolo del modulo o servizio",
  //   category: "Modulistica Docenti / ATA / Famiglie",
  //   keywords: ["parola chiave 1", "parola chiave 2"],
  //   description: "Breve descrizione utile all'utente.",
  //   url: "https://www.istitutochecchi.edu.it/..."
  // }
];

const argoSpidGuidesByRole = {
  famiglia: {
    label: "Genitore / Famiglia (didUP Famiglia)",
    matchWords: ["genitore", "genitori", "famiglia", "madre", "padre", "tutore", "1"],
    html:
      "👨‍👩‍👧 <strong>Accesso ad Argo con SPID / CIE — Genitore e Famiglia:</strong><br><br>" +
      "Per entrare su Argo con SPID vai sul portale o sull'app <strong>didUP Famiglia</strong>, inserisci il Codice Scuola <strong><code>sg19005</code></strong>, lascia vuoti nome utente e password e clicca su <strong>SPID - CIE - eIDAS</strong>.<br><br>" +
      "<strong>Procedura passo-passo (PC o smartphone):</strong><br>" +
      "1. <strong>Apri il portale o l'app:</strong> vai sulla pagina web di <em>didUP Famiglia</em> oppure apri l'app <em>didUP Famiglia</em>.<br>" +
      "2. <strong>Inserisci il Codice Scuola:</strong> digita <strong><code>sg19005</code></strong> nell'apposito campo.<br>" +
      "3. <strong>Salta le credenziali classiche:</strong> lascia vuoti <em>Nome Utente</em> e <em>Password</em>.<br>" +
      "4. <strong>Avvia l'accesso SPID:</strong> clicca sul pulsante <strong>SPID - CIE - eIDAS</strong> (o <em>Entra con SPID</em>).<br>" +
      "5. <strong>Autenticati:</strong> scegli il tuo gestore SPID (es. PosteID, Aruba, Lepida, InfoCert) e autorizza dall'app o con codice OTP.<br><br>" +
      "<strong>⚠️ Se l'accesso non va a buon fine:</strong><br>" +
      "• <strong>Data e ora del dispositivo:</strong> verifica che orologio e fuso orario siano sincronizzati in automatico.<br>" +
      "• <strong>Codice fiscale in segreteria:</strong> il tuo codice fiscale deve risultare correttamente associato alla scheda anagrafica in Segreteria Didattica.<br>" +
      "• <strong>SPID personale:</strong> usa il tuo SPID di genitore/tutore, non quello dello studente minorenne.<br><br>" +
      "📋 <strong>Non riesci ad accedere o devi richiedere/ripristinare le credenziali?</strong><br>" +
      "👉 <a href='https://forms.cloud.microsoft/e/CtagwGNbZe' target='_blank' style='background: #1e3a8a; color: white; padding: 8px 14px; border-radius: 6px; display: inline-block; margin-top: 4px; text-decoration: none; font-weight: bold;'>Modulo Richiesta Credenziali Argo – Genitori</a>"
  },
  studente: {
    label: "Studente (didUP Famiglia / Studenti)",
    matchWords: ["studente", "studenti", "alunno", "alunni", "ragazzo", "maggiorenne", "minorenne", "2"],
    html:
      "🎓 <strong>Accesso ad Argo con SPID / CIE — Studente:</strong><br><br>" +
      "Per gli studenti, l'accesso ad Argo con SPID è consentito <strong>solo ai maggiorenni</strong> e solo se la scuola ha abilitato la funzione e registrato correttamente il codice fiscale.<br><br>" +
      "<strong>Cosa controllare prima di accedere:</strong><br>" +
      "• <strong>Età (Maggiorenni vs Minorenni):</strong> lo SPID si può usare solo dopo aver compiuto <strong>18 anni</strong>. Se sei minorenne devi accedere con le credenziali classiche (nome utente nel formato <code>nome.cognome.sg19005</code> e password) rilasciate dalla segreteria.<br>" +
      "• <strong>Codice Fiscale in segreteria:</strong> anche se sei maggiorenne, il sistema incrocia i dati SPID con l'anagrafica scolastica; se il codice fiscale manca o è errato l'accesso viene bloccato.<br>" +
      "• <strong>Abilitazione dell'istituto:</strong> l'accesso SPID per gli alunni maggiorenni deve essere attivo per il profilo studente.<br><br>" +
      "<strong>Come procedere:</strong><br>" +
      "1. <strong>Se sei minorenne (o lo SPID non è attivo):</strong> inserisci Codice Scuola <strong><code>sg19005</code></strong>, Nome Utente (<code>nome.cognome.sg19005</code>) e Password ricevuti dalla segreteria.<br>" +
      "2. <strong>Se sei maggiorenne:</strong> apri <em>didUP Famiglia</em>, inserisci Codice Scuola <strong><code>sg19005</code></strong>, lascia vuoti utente e password, clicca su <strong>SPID - CIE - eIDAS</strong> e usa il tuo SPID personale.<br><br>" +
      "📋 <strong>Non riesci ad accedere o devi recuperare la password?</strong><br>" +
      "👉 <a href='https://forms.cloud.microsoft/e/UWxxPRFgLd' target='_blank' style='background: #1e3a8a; color: white; padding: 8px 14px; border-radius: 6px; display: inline-block; margin-top: 4px; text-decoration: none; font-weight: bold;'>Modulo Richiesta Credenziali Argo – Alunni</a>"
  },
  docente: {
    label: "Docente / Personale ATA (Argo didUP / Argo Personale)",
    matchWords: ["docente", "docenti", "professore", "professoressa", "insegnante", "ata", "personale", "3"],
    html:
      "👩‍🏫 <strong>Accesso ad Argo con SPID / CIE — Docente e Personale:</strong><br><br>" +
      "Per accedere come docente o personale con SPID, apri <strong>Argo didUP</strong> (per il registro elettronico) oppure <strong>Argo Personale</strong> (per ferie, permessi e assenze), inserisci il Codice Scuola <strong><code>sg19005</code></strong> e clicca direttamente su <strong>SPID - CIE - eIDAS</strong> senza compilare nome utente e password.<br><br>" +
      "<strong>Procedura passo-passo:</strong><br>" +
      "1. <strong>Apri il portale giusto:</strong> usa <em>Argo didUP</em> (registro) oppure <em>Argo Personale</em> (istanze/assenza), assicurandoti di <strong>non</strong> usare <em>didUP Famiglia</em>.<br>" +
      "2. <strong>Inserisci il Codice Scuola:</strong> digita <strong><code>sg19005</code></strong> nell'apposito campo.<br>" +
      "3. <strong>Lascia vuoti i campi credenziali:</strong> non scrivere nulla in <em>Nome Utente</em> e <em>Password</em>.<br>" +
      "4. <strong>Avvia l'accesso SPID:</strong> clicca sul pulsante <strong>SPID - CIE - eIDAS</strong> (o <em>Entra con SPID</em>).<br>" +
      "5. <strong>Autenticati:</strong> seleziona il tuo gestore SPID e conferma tramite app o codice OTP.<br><br>" +
      "<strong>⚠️ Se l'accesso fallisce:</strong><br>" +
      "• <strong>Codice Fiscale nell'anagrafica:</strong> verifica con la Segreteria del Personale che il tuo codice fiscale sia registrato correttamente.<br>" +
      "• <strong>Primo accesso / Nuovo incarico:</strong> se hai appena preso servizio all'IIS \"Arturo Checchi\", la segreteria potrebbe dover completare l'associazione del profilo al codice scuola <code>sg19005</code>."
  }
};

const argoCredentialsGuidesByRole = {
  famiglia: {
    label: "Genitore / Famiglia",
    matchWords: ["genitore", "genitori", "famiglia", "madre", "padre", "tutore", "1"],
    html:
      "👨‍👩‍👧 <strong>Credenziali Argo e Recupero Password — Genitore / Famiglia:</strong><br><br>" +
      "<strong>Dati di accesso:</strong><br>" +
      "• <strong>Portale / App:</strong> <em>didUP Famiglia</em><br>" +
      "• <strong>Codice Scuola:</strong> <strong><code>sg19005</code></strong><br>" +
      "• <strong>Formato Nome Utente:</strong> <strong><code>nome.cognome.sg19005</code></strong> (oppure <strong>ArgoID</strong> se hai collegato l'email unica)<br><br>" +
      "<strong>1. Recupero password di Argo in autonomia:</strong><br>" +
      "1. <strong>Avvia il reset:</strong> nella schermata di accesso di <em>didUP Famiglia</em> clicca su <strong>\"Password dimenticata?\"</strong> (o <em>Recupera la password</em>) sotto i campi di accesso.<br>" +
      "2. <strong>Scegli il profilo:</strong> seleziona <em>Genitore / Studente</em> (oppure <em>ArgoID</em> se usi l'email unica).<br>" +
      "3. <strong>Inserisci i dati richiesti:</strong> digita il Codice Scuola <strong><code>sg19005</code></strong>, il tuo Username (<code>nome.cognome.sg19005</code>) e il tuo <strong>Codice Fiscale</strong>.<br>" +
      "4. <strong>Conferma via email:</strong> riceverai un messaggio all'indirizzo registrato in segreteria (mittente <code>comunicazioni-scuola@portaleargo.it</code>) con il link o il codice per impostare la nuova password.<br>" +
      "5. <strong>Se non arriva l'email:</strong> controlla nella cartella <em>Spam / Posta indesiderata</em> oppure cerca vecchie email da <code>comunicazioni-scuola@portaleargo.it</code>.<br><br>" +
      "<strong>2. Se accedi con SPID e hai dimenticato la password dello SPID:</strong><br>" +
      "• Il recupero non passa da Argo: vai sul sito o sull'app del tuo gestore SPID (es. <em>PosteID, Aruba, InfoCert, Lepida</em>) e usa la loro procedura di recupero password.<br><br>" +
      "<strong>⚠️ Non riesci a recuperare la password di Argo in autonomia (email non associata, errata o username dimenticato)?</strong><br>" +
      "Compila il modulo digitale dedicato ai genitori per richiedere il ripristino/invio delle credenziali:<br>" +
      "👉 <a href='https://forms.cloud.microsoft/e/CtagwGNbZe' target='_blank' style='background: #1e3a8a; color: white; padding: 8px 14px; border-radius: 6px; display: inline-block; margin-top: 6px; text-decoration: none; font-weight: bold;'>📋 Modulo Recupero / Richiesta Credenziali Argo (Genitori)</a>"
  },
  studente: {
    label: "Studente / Alunno",
    matchWords: ["studente", "studenti", "alunno", "alunni", "ragazzo", "2"],
    html:
      "🎓 <strong>Credenziali Argo e Recupero Password — Studente / Alunno:</strong><br><br>" +
      "<strong>Dati di accesso:</strong><br>" +
      "• <strong>Portale / App:</strong> <em>didUP Famiglia</em> (profilo Studente)<br>" +
      "• <strong>Codice Scuola:</strong> <strong><code>sg19005</code></strong><br>" +
      "• <strong>Formato Nome Utente:</strong> <strong><code>nome.cognome.sg19005</code></strong> (oppure <strong>ArgoID</strong> se usi l'email unica)<br><br>" +
      "<strong>1. Recupero password di Argo in autonomia:</strong><br>" +
      "1. <strong>Avvia il reset:</strong> nella pagina di accesso di <em>didUP Famiglia</em> clicca su <strong>\"Password dimenticata?\"</strong> (o <em>Recupera la password</em>) sotto i campi di accesso.<br>" +
      "2. <strong>Scegli il profilo:</strong> seleziona <em>Studente / Genitore</em> (oppure <em>ArgoID</em>).<br>" +
      "3. <strong>Inserisci i dati richiesti:</strong> digita il Codice Scuola <strong><code>sg19005</code></strong>, il tuo Username (<code>nome.cognome.sg19005</code>) e il tuo <strong>Codice Fiscale</strong>.<br>" +
      "4. <strong>Conferma via email:</strong> riceverai un messaggio dall'indirizzo <code>comunicazioni-scuola@portaleargo.it</code> con il link o il codice per impostare la nuova password.<br>" +
      "5. <strong>Se non arriva l'email:</strong> controlla la cartella <em>Spam</em> o cerca email precedenti da <code>comunicazioni-scuola@portaleargo.it</code>.<br><br>" +
      "<strong>2. Se accedi con SPID e hai dimenticato la password dello SPID:</strong><br>" +
      "• Il recupero non passa da Argo: usa la procedura di recupero password direttamente sul sito o sull'app del tuo gestore SPID (es. <em>PosteID, Aruba, InfoCert, Lepida</em>).<br><br>" +
      "<strong>⚠️ Non riesci a recuperare la password di Argo in autonomia (email non registrata, primo accesso o credenziali smarrite)?</strong><br>" +
      "Compila il modulo digitale dedicato agli studenti per richiedere il ripristino delle credenziali:<br>" +
      "👉 <a href='https://forms.cloud.microsoft/e/UWxxPRFgLd' target='_blank' style='background: #1e3a8a; color: white; padding: 8px 14px; border-radius: 6px; display: inline-block; margin-top: 6px; text-decoration: none; font-weight: bold;'>📋 Modulo Recupero / Richiesta Credenziali Argo (Alunni)</a>"
  },
  docente: {
    label: "Docente / Personale ATA",
    matchWords: ["docente", "docenti", "professore", "professoressa", "insegnante", "ata", "personale", "3"],
    html:
      "👩‍🏫 <strong>Credenziali Argo e Recupero Password — Docente / Personale ATA:</strong><br><br>" +
      "<strong>Dati di accesso:</strong><br>" +
      "• <strong>Portale:</strong> <em>Argo didUP</em> / <em>Argo Personale</em><br>" +
      "• <strong>Codice Scuola:</strong> <strong><code>sg19005</code></strong><br>" +
      "• <strong>Formato Nome Utente:</strong> <strong><code>nome.cognome.sg19005</code></strong> (oppure solo l'email se usi <strong>ArgoID</strong>)<br><br>" +
      "<strong>1. Recupero password di Argo in autonomia:</strong><br>" +
      "1. <strong>Avvia il reset:</strong> nella pagina di accesso di <em>Argo didUP</em> clicca su <strong>\"Password dimenticata?\"</strong> (o <em>Recupera la password</em>) sotto i campi di accesso.<br>" +
      "2. <strong>Scegli il profilo:</strong> seleziona <em>Personale scolastico (docenti/ATA)</em> oppure <em>ArgoID</em> (l'email unica collegata a più profili).<br>" +
      "3. <strong>Inserisci i dati richiesti:</strong> inserisci il Codice Scuola <strong><code>sg19005</code></strong> e il tuo Nome Utente (<code>nome.cognome.sg19005</code>), oppure solo l'email se usi <em>ArgoID</em>.<br>" +
      "4. <strong>Conferma via email:</strong> riceverai un messaggio da <code>comunicazioni-scuola@portaleargo.it</code> con un link di reset <strong>valido 90 minuti</strong> per impostare la nuova password.<br>" +
      "5. <strong>Se non arriva l'email o non ricordi l'username:</strong> controlla nello <em>Spam</em> o cerca email da <code>comunicazioni-scuola@portaleargo.it</code>.<br><br>" +
      "<strong>2. Se accedi con SPID e hai dimenticato la password dello SPID:</strong><br>" +
      "• Il recupero non passa da Argo: vai sul sito o sull'app del tuo gestore SPID (es. <em>PosteID, Aruba, InfoCert, Lepida</em>) per reimpostarla.<br><br>" +
      "<strong>⚠️ Se l'email non è associata o è errata:</strong><br>" +
      "Chiedi il reset delle credenziali alla <strong>Segreteria del Personale</strong> negli orari di apertura al pubblico."
  }
};

const argoKnowledgeBase = [
  {
    id: "ARGO_SPID",
    label: "Accesso ad Argo con SPID / CIE (Genitore, Studente o Docente)",
    matchWords: ["spid", "cie", "eidas", "identita", "digitale", "1"],
    triggers: [
      "spid", "spid argo", "argo spid", "accesso spid", "accesso con spid",
      "argo accesso con spid", "entrare con spid", "entrare su argo con spid", "cie argo"
    ],
    askRoleType: "SPID"
  },
  {
    id: "ARGO_CREDENZIALI",
    label: "Credenziali classiche (nome.cognome.sg19005), recupero password e moduli assistenza",
    matchWords: ["credenziali", "password", "accesso", "entrare", "login", "recupero", "bloccato", "utente", "username", "codice", "dimenticato", "dimenticata", "argoid", "2"],
    triggers: [
      "credenziali argo", "password argo", "recupero password argo", "recuperare password argo",
      "password dimenticata argo", "se dimentico la password", "ho dimenticato la password",
      "password dimenticata", "recupera la password", "argoid",
      "accesso argo", "non riesco ad entrare su argo", "primo accesso argo",
      "account argo", "blocco argo", "nome utente argo", "codice scuola argo"
    ],
    askRoleType: "CREDENTIALS"
  },
  {
    id: "ARGO_FERIE_PERMESSI",
    label: "Richiesta ferie, permessi o assenze (Argo Personale)",
    matchWords: ["ferie", "permessi", "permesso", "assenza", "assenze", "malattia", "personale", "3"],
    triggers: [
      "ferie argo", "ferie su argo", "permessi argo", "permessi su argo",
      "richiedere ferie argo", "richiesta assenza argo", "argo personale", "assenza su argo"
    ],
    response:
      "🗓️ <strong>Ferie, Permessi e Assenze su Argo Personale:</strong><br><br>" +
      "1. Accedi al portale <strong>Argo Personale</strong> con SPID (codice scuola <code>sg19005</code>) oppure con le tue credenziali <code>nome.cognome.sg19005</code>.<br>" +
      "2. Vai nella sezione <strong>I miei dati / Richiesta assenza</strong> (o <em>Nuova richiesta</em>).<br>" +
      "3. Seleziona la <strong>tipologia</strong> (Ferie, Permesso retribuito, Permesso breve, Malattia, ecc.), indica le date/ore e allega eventuale documentazione se richiesta.<br>" +
      "4. Salva e <strong>inoltra la richiesta</strong> all'ufficio di segreteria per la protocollazione e l'approvazione."
  },
  {
    id: "ARGO_DIDUP_DOCENTI",
    label: "Argo didUP Docenti / Registro Elettronico (appello, voti, argomenti, bacheca)",
    matchWords: ["didup", "registro", "registro elettronico", "docente registro elettronico", "appello", "voti", "lezioni", "4"],
    triggers: [
      "argo didup", "didup", "registro elettronico", "registro elettronico docenti",
      "docente registro elettronico", "appello su argo", "voti su argo",
      "compiti su argo", "firma su argo", "registro di classe"
    ],
    response:
      "👩‍🏫 <strong>Argo didUP / Registro Elettronico — Funzioni principali per i Docenti:</strong><br><br>" +
      "• <strong>Accesso:</strong> entra su <em>Argo didUP</em> con Codice Scuola <strong><code>sg19005</code></strong> tramite <strong>SPID - CIE - eIDAS</strong> oppure con le credenziali <code>nome.cognome.sg19005</code>.<br>" +
      "• <strong>Firma e Appello:</strong> vai in <em>Registro → Giornata / Orario</em>, seleziona la classe e l'ora, apponi la firma e registra assenze o ritardi.<br>" +
      "• <strong>Argomenti e Compiti:</strong> nella stessa schermata compila <em>Attività svolta</em> e <em>Compiti assegnati</em>.<br>" +
      "• <strong>Valutazioni:</strong> apri <em>Valutazioni → Voti giornalieri</em> per inserire prove orali, scritte o pratiche.<br>" +
      "• <strong>Bacheca e Circolari:</strong> controlla <em>Bacheca</em> per leggere e confermare la presa visione delle circolari interne."
  },
  {
    id: "ARGO_FAMIGLIA_STUDENTI",
    label: "didUP Famiglia / Registro Famiglia (giustificazioni assenze, voti e comunicazioni)",
    matchWords: ["giustificazione", "giustificare", "scuolanext", "bacheca", "famiglia", "genitori", "5"],
    triggers: [
      "argo famiglia", "registro famiglia", "registro elettronico famiglia", "registro elettronico studenti",
      "argo genitori", "argo studenti", "scuolanext", "giustificare assenza argo",
      "giustificazione argo", "voti argo famiglia"
    ],
    response:
      "👨‍👩‍👧 <strong>didUP Famiglia / Registro Famiglia (Studenti e Genitori):</strong><br><br>" +
      "• <strong>Giustificazione assenze e ritardi:</strong> accedi con il profilo <em>Genitore</em>, apri la voce <strong>Assenze</strong>, seleziona l'evento da giustificare e conferma.<br>" +
      "• <strong>Voti, Compiti e Bacheca:</strong> consultabili direttamente dalla schermata principale o dall'app ufficiale <em>Argo didUP Famiglia</em>.<br>" +
      "• <strong>Accesso:</strong> usa il codice scuola <strong><code>sg19005</code></strong> con SPID/CIE oppure le credenziali nel formato <code>nome.cognome.sg19005</code>."
  },
  {
    id: "ARGO_PROBLEMATICHE_COMUNI",
    label: "Risoluzione problemi comuni su Argo (orologio, CF, email/link scaduto, classi/voti/app)",
    matchWords: ["problema", "problemi", "errore", "bug", "non funziona", "bloccato", "orologio", "ora", "fuso", "codice fiscale", "email", "scaduto", "90 minuti", "classi", "materie", "app", "6"],
    triggers: [
      "problemi argo", "problema argo", "errore argo", "argo non funziona", "argo bloccato",
      "orologio non sincronizzato argo", "fuso orario argo", "codice fiscale non trovato argo",
      "email non arriva argo", "link scaduto argo", "classi mancanti argo", "materie mancanti argo",
      "voti non visibili argo", "assenze non visibili argo", "app didup non funziona"
    ],
    response:
      "🛠️ <strong>Risoluzione Problemi Comuni su Argo (Codice Scuola <code>sg19005</code>):</strong><br><br>" +
      "• <strong>1. \"Orologio non sincronizzato\" / Errore di autenticazione SPID:</strong> controlla che <em>Data e ora automatiche</em> e il <em>Fuso orario (Europe/Rome)</em> siano attivi sul dispositivo/PC, poi riapri la scheda del browser.<br>" +
      "• <strong>2. SPID respinto / Codice Fiscale non associato:</strong> verifica che il tuo codice fiscale sia censito nell'anagrafica della scuola (per gli studenti l'accesso SPID vale solo se maggiorenni e abilitati). In caso di blocco contatta la Segreteria.<br>" +
      "• <strong>3. Email di recupero password non ricevuta o link scaduto:</strong> il link di reset per i docenti ha validità di <strong>90 minuti</strong>. Controlla nello <em>Spam</em> o cerca email da <code>comunicazioni-scuola@portaleargo.it</code>. Se l'email non è associata, usa i moduli di supporto (Genitori / Alunni) o chiedi alla Segreteria.<br>" +
      "• <strong>4. Classi, materie o orario non visibili su didUP:</strong> verifica di aver selezionato l'anno scolastico corrente e il portale corretto (<em>Argo didUP</em> per docenti, <em>didUP Famiglia</em> per famiglie/studenti). Se mancano abbinamenti orario/classe, segnala in Segreteria Didattica.<br>" +
      "• <strong>5. App didUP lenta o bloccata:</strong> aggiorna l'app dallo store, svuota la cache o prova da browser in incognito controllando il codice scuola <strong><code>sg19005</code></strong>."
  }
];

let argoConversationStep = null; // null | "TOPIC" | "SPID_ROLE" | "CRED_ROLE"

function buildArgoClarificationPrompt() {
  argoConversationStep = "TOPIC";
  let html = `📲 Dimmi pure di cosa hai bisogno per <strong>Argo</strong>! Su quale argomento posso aiutarti?<br><br>`;
  argoKnowledgeBase.forEach((item, idx) => {
    html += `<strong>${idx + 1}.</strong> ${item.label}<br>`;
  });
  html += `<br>Scrivimi la tua richiesta oppure scegli un numero da <strong>1</strong> a <strong>${argoKnowledgeBase.length}</strong>.`;
  return html;
}

function buildSpidRolePrompt() {
  argoConversationStep = "SPID_ROLE";
  return (
    `🪪 Per darti la procedura esatta di <strong>accesso ad Argo con SPID / CIE</strong>, dimmi con quale profilo stai entrando:<br><br>` +
    `<strong>1.</strong> Genitore / Famiglia (<em>didUP Famiglia</em>)<br>` +
    `<strong>2.</strong> Studente<br>` +
    `<strong>3.</strong> Docente / Personale ATA (<em>Argo didUP / Argo Personale</em>)<br><br>` +
    `Scrivimi <strong>genitore</strong>, <strong>studente</strong>, <strong>docente</strong> oppure un numero da <strong>1</strong> a <strong>3</strong>.`
  );
}

function buildCredentialsRolePrompt() {
  argoConversationStep = "CRED_ROLE";
  return (
    `🔑 Per darti la guida esatta sulle <strong>credenziali Argo (<code>nome.cognome.sg19005</code>)</strong> e il <strong>recupero password</strong>, dimmi per quale profilo ti serve assistenza:<br><br>` +
    `<strong>1.</strong> Genitore / Famiglia<br>` +
    `<strong>2.</strong> Studente / Alunno<br>` +
    `<strong>3.</strong> Docente / Personale ATA<br><br>` +
    `Scrivimi <strong>genitore</strong>, <strong>studente</strong>, <strong>docente</strong> oppure un numero da <strong>1</strong> a <strong>3</strong>.`
  );
}

function detectRoleFromMap(q, roleMap) {
  const tokens = q.split(" ").filter(Boolean);
  for (const roleData of Object.values(roleMap)) {
    if (roleData.matchWords.some(mw => tokens.includes(mw) || new RegExp(`(^|\\s)${mw}($|\\s)`).test(q))) {
      return roleData.html;
    }
  }
  return null;
}

function findDirectArgoTopicMatch(q) {
  if (/\b(registro\s+elettronico|registro\s+di\s+classe|appello|voti|didup)\b/.test(q) && !/\bfamiglia|genitori|studente|studenti\b/.test(q)) {
    return argoKnowledgeBase.find(item => item.id === "ARGO_DIDUP_DOCENTI") || null;
  }
  if (/\b(registro\s+famiglia|registro\s+elettronico\s+famiglia|registro\s+elettronico\s+studenti|giustificare|giustificazione|scuolanext)\b/.test(q)) {
    return argoKnowledgeBase.find(item => item.id === "ARGO_FAMIGLIA_STUDENTI") || null;
  }
  if (/\b(problemi|problema|errore|non\s+funziona|orologio|fuso\s+orario|codice\s+fiscale|link\s+scaduto|90\s+minuti|classi\s+mancanti|materie\s+mancanti)\b/.test(q) && /\b(argo|didup)\b/.test(q)) {
    return argoKnowledgeBase.find(item => item.id === "ARGO_PROBLEMATICHE_COMUNI") || null;
  }

  return argoKnowledgeBase.find(item =>
    item.triggers.some(tr => {
      const trNorm = normalizeFormText(tr);
      return q === trNorm || q.includes(trNorm);
    }) ||
    item.matchWords.some(mw => mw.length >= 4 && new RegExp(`(^|\\s)${mw}($|\\s)`).test(q))
  ) || null;
}

function resolveArgoConversation(cleanQuery) {
  const q = normalizeFormText(cleanQuery);

  const explicitNewTopic = findDirectArgoTopicMatch(q);
  if (argoConversationStep && explicitNewTopic && !/^(1|2|3|4|5|6|genitore|genitori|famiglia|studente|studenti|alunno|alunni|docente|docenti|personale|ata)$/.test(q)) {
    argoConversationStep = null;
  }

  if (argoConversationStep === "SPID_ROLE") {
    const roleHtml = detectRoleFromMap(q, argoSpidGuidesByRole);
    argoConversationStep = null;
    if (roleHtml) return roleHtml;
    return `🤔 Non ho riconosciuto il profilo. Scrivimi <strong>genitore</strong>, <strong>studente</strong> oppure <strong>docente</strong> per ricevere la guida SPID dedicata.`;
  }

  if (argoConversationStep === "CRED_ROLE") {
    const roleHtml = detectRoleFromMap(q, argoCredentialsGuidesByRole);
    argoConversationStep = null;
    if (roleHtml) return roleHtml;
    return `🤔 Non ho riconosciuto il profilo. Scrivimi <strong>genitore</strong>, <strong>studente</strong> oppure <strong>docente</strong> per ricevere la guida alle credenziali e il modulo di assistenza.`;
  }

  if (/^(argo|portale argo|registro argo|aiuto argo|info argo|informazioni argo|come funziona argo)$/.test(q)) {
    return buildArgoClarificationPrompt();
  }

  if (argoConversationStep === "TOPIC") {
    argoConversationStep = null;

    const numMatch = q.match(/^(\d+)$/);
    if (numMatch) {
      const idx = parseInt(numMatch[1], 10) - 1;
      const chosen = argoKnowledgeBase[idx];
      if (!chosen) {
        return `🤔 Al momento non ho ancora questa informazione specifica su <strong>Argo</strong>, ma a breve provvederò ad inserirla!`;
      }
      if (chosen.askRoleType === "SPID") {
        return detectRoleFromMap(q, argoSpidGuidesByRole) || buildSpidRolePrompt();
      }
      if (chosen.askRoleType === "CREDENTIALS") {
        return detectRoleFromMap(q, argoCredentialsGuidesByRole) || buildCredentialsRolePrompt();
      }
      return chosen.response;
    }

    if (/\b(spid|cie|eidas)\b/.test(q)) {
      return detectRoleFromMap(q, argoSpidGuidesByRole) || buildSpidRolePrompt();
    }

    if (/\b(credenziali|password|recupero|recuperare|dimenticata|dimenticato|utente|username|argoid)\b/.test(q)) {
      return detectRoleFromMap(q, argoCredentialsGuidesByRole) || buildCredentialsRolePrompt();
    }

    const tokens = q.split(" ").filter(t => t.length >= 3);
    const matchedTopic = explicitNewTopic || argoKnowledgeBase.find(item =>
      item.matchWords.some(mw => tokens.includes(mw) || q.includes(mw)) ||
      item.triggers.some(tr => q.includes(normalizeFormText(tr)))
    );

    if (matchedTopic) {
      if (matchedTopic.askRoleType === "SPID") return buildSpidRolePrompt();
      if (matchedTopic.askRoleType === "CREDENTIALS") return buildCredentialsRolePrompt();
      return matchedTopic.response;
    }

    return `🤔 Al momento non ho ancora questa informazione specifica su <strong>Argo</strong>, ma a breve provvederò ad aggiungerla!`;
  }

  if (/\b(spid|cie|eidas)\b/.test(q)) {
    return detectRoleFromMap(q, argoSpidGuidesByRole) || buildSpidRolePrompt();
  }

  if (/\b(password\s+dimenticata|dimentico\s+(la\s+)?password|dimenticato\s+(la\s+)?password|recupero\s+password|recuperare\s+password|argoid)\b/.test(q) && !/\b(teams|microsoft|m365|office|outlook)\b/.test(q)) {
    return detectRoleFromMap(q, argoCredentialsGuidesByRole) || buildCredentialsRolePrompt();
  }

  if (/\b(argo|didup|scuolanext|registro\s+elettronico)\b/.test(q)) {
    const directTopic = explicitNewTopic || findDirectArgoTopicMatch(q);

    if (directTopic) {
      if (directTopic.askRoleType === "SPID") {
        return detectRoleFromMap(q, argoSpidGuidesByRole) || buildSpidRolePrompt();
      }
      if (directTopic.askRoleType === "CREDENTIALS") {
        return detectRoleFromMap(q, argoCredentialsGuidesByRole) || buildCredentialsRolePrompt();
      }
      return directTopic.response;
    }

    return `🤔 Al momento non ho ancora questa informazione specifica su <strong>Argo</strong>, ma a breve provvederò ad aggiungerla!`;
  }

  return null;
}

function formatExtraResourceHtml(res) {
  const descHtml = res.description ? `<br><br>${res.description}` : "";
  const linkHtml = res.url
    ? `<br><br>👉 <a href='${res.url}' target='_blank' style='background: #1e3a8a; color: white; padding: 8px 14px; border-radius: 6px; display: inline-block; text-decoration: none; font-weight: bold;'>📥 Apri ${res.title}</a>`
    : "";
  return `📄 <strong>${res.title}</strong> <em>(${res.category || "Modulistica"})</em>${descHtml}${linkHtml}`;
}

function searchExtraSchoolResources(cleanQuery) {
  const q = normalizeFormText(cleanQuery);
  if (!q || extraSchoolResources.length === 0) return [];
  const qTokens = q.split(" ").filter(t => t.length >= 3);

  return extraSchoolResources.filter(item => {
    const titleNorm = normalizeFormText(item.title || "");
    const kws = (item.keywords || []).map(k => normalizeFormText(k));
    if (kws.some(k => k && (q === k || q.includes(k) || k.includes(q)))) return true;
    if (qTokens.length >= 2 && qTokens.every(t => new RegExp(`(^|\\s)${t}($|\\s)`).test(`${titleNorm} ${kws.join(" ")}`))) {
      return true;
    }
    return false;
  });
}

searchSchoolDocumentsIndex = function(cleanQuery) {
  const q = normalizeFormText(cleanQuery);
  if (/\b(argo|didup|scuolanext|registro|spid|cie)\b/.test(q)) {
    return [];
  }

  const stopWords = new Set([
    "form", "modulo", "moduli", "documento", "documenti", "pdf", "file",
    "scarica", "scaricare", "cerca", "come", "dove", "per", "con", "del",
    "della", "dei", "delle", "credenziali", "guida", "password", "accesso",
    "docente", "docenti"
  ]);

  const specificTokens = q.split(" ").filter(w => w.length >= 3 && !stopWords.has(w));
  if (specificTokens.length === 0) return [];

  return schoolDocuments.filter(doc => {
    const pool = normalizeFormText(`${doc.title} ${doc.category}`);
    return specificTokens.some(t => new RegExp(`(^|\\s)${t}($|\\s)`).test(pool));
  });
};

const _prevProcessUserQuery = processUserQuery;
processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();
  const cleanQuery = normalizeBasic(rawQuery);

  if (cleanQuery) {
    const argoReply = resolveArgoConversation(cleanQuery);
    if (argoReply) {
      rispondiBot(argoReply);
      return;
    }

    const extraMatches = searchExtraSchoolResources(cleanQuery);
    if (extraMatches.length === 1) {
      activeTopicContext = null;
      rispondiBot(formatExtraResourceHtml(extraMatches[0]));
      return;
    }
    if (extraMatches.length > 1) {
      activeTopicContext = null;
      let html = `📄 Ho trovato <strong>${extraMatches.length} moduli/risorse</strong> per <strong>"${rawQuery}"</strong>:<br><br>`;
      extraMatches.forEach(item => {
        html += formatExtraResourceHtml(item) + "<br><hr style='border:0;border-top:1px solid #cbd5e1;margin:8px 0;'>";
      });
      rispondiBot(html);
      return;
    }
  }

  return await _prevProcessUserQuery(query);
};
// ============================================================================
// [SEZ-09] ARCHIVIO MODULISTICA DIRETTA, DISAMBIGUAZIONI E CONTROLLO DUBBI
// ============================================================================
const siteModulesArchive = [
  // --- 1. COLLOQUI INTEGRATIVI ---
  {
    id: "DOC_COLL_INT_3_SCRUTINIO",
    title: "3. Verbale scrutinio colloqui integrativi",
    category: "Colloqui integrativi",
    target: "docenti",
    keywords: ["colloqui integrativi", "verbale scrutinio colloqui integrativi", "scrutinio integrativi"],
    description: "Modello verbale di scrutinio per i colloqui integrativi.",
    url: "https://www.istitutochecchi.edu.it/download/785/colloqui-integrativi/4307/3-verbale-scrutinio-colloqui-integrativi.docx"
  },
  {
    id: "DOC_COLL_INT_2_COLLOQUIO",
    title: "2. Verbale colloquio integrativo",
    category: "Colloqui integrativi",
    target: "docenti",
    keywords: ["colloqui integrativi", "verbale colloquio integrativo", "colloquio integrativo"],
    description: "Modello verbale per lo svolgimento del colloquio integrativo.",
    url: "https://www.istitutochecchi.edu.it/download/785/colloqui-integrativi/4306/2-verbale-colloquio-integrativo.docx"
  },
  {
    id: "DOC_COLL_INT_1_PRELIMINARE",
    title: "1. Verbale riunione preliminare colloqui integrativi",
    category: "Colloqui integrativi",
    target: "docenti",
    keywords: ["colloqui integrativi", "verbale preliminare colloqui integrativi", "riunione preliminare colloqui"],
    description: "Modello verbale della riunione preliminare per i colloqui integrativi.",
    url: "https://www.istitutochecchi.edu.it/download/785/colloqui-integrativi/2914/1-verbale-riunione-preliminare-colloqui-integrativi.doc"
  },

  // --- 2. ESAMI INTEGRATIVI ---
  {
    id: "DOC_ES_INT_SCRUTINIO",
    title: "Verbale scrutinio esami integrativi",
    category: "Esami integrativi",
    target: "docenti",
    keywords: ["esami integrativi", "verbale scrutinio esami integrativi", "scrutinio esami integrativi"],
    description: "Modello verbale di scrutinio per gli esami integrativi.",
    url: "https://www.istitutochecchi.edu.it/download/786/esami-integrativi/3665/verbale_scrutinio_esami_integrativi.docx"
  },
  {
    id: "DOC_ES_INT_4_ORALI",
    title: "4. Verbale prove orali esami integrativi",
    category: "Esami integrativi",
    target: "docenti",
    keywords: ["esami integrativi", "prove orali esami integrativi", "orale esami integrativi"],
    description: "Modello verbale per le prove orali degli esami integrativi.",
    url: "https://www.istitutochecchi.edu.it/download/786/esami-integrativi/3663/4-verbale-prove-orali-esami-integrativied30.docx"
  },
  {
    id: "DOC_ES_INT_3_CORREZIONE_SCRITTA",
    title: "3. Verbale correzione prova scritta esami integrativi",
    category: "Esami integrativi",
    target: "docenti",
    keywords: ["esami integrativi", "correzione prova scritta esami integrativi"],
    description: "Modello verbale di correzione della prova scritta per gli esami integrativi.",
    url: "https://www.istitutochecchi.edu.it/download/786/esami-integrativi/3659/3-verbale-correzione-prova-scritta-esami-integrativi9340.docx"
  },
  {
    id: "DOC_ES_INT_2_SCRITTA",
    title: "2. Verbale prova scritta esami integrativi",
    category: "Esami integrativi",
    target: "docenti",
    keywords: ["esami integrativi", "prova scritta esami integrativi", "scritta esami integrativi"],
    description: "Modello verbale per la prova scritta degli esami integrativi.",
    url: "https://www.istitutochecchi.edu.it/download/786/esami-integrativi/3664/2-verbale-prova-scritta-esami-integrativif466.doc"
  },
  {
    id: "DOC_ES_INT_1_PRELIMINARE",
    title: "1. Verbale riunione preliminare esami integrativi",
    category: "Esami integrativi",
    target: "docenti",
    keywords: ["esami integrativi", "riunione preliminare esami integrativi", "preliminare esami integrativi"],
    description: "Modello verbale della riunione preliminare per gli esami integrativi.",
    url: "https://www.istitutochecchi.edu.it/download/786/esami-integrativi/3661/1-verbale-riunione-preliminare-esami-integrativi8f33.doc"
  },

  // --- 3. COLLOQUI RIENTRO DALL'ESTERO ---
  {
    id: "DOC_RIENTRO_ESTERO_3_SCRUTINIO",
    title: "3. Verbale scrutinio colloqui rientro estero",
    category: "Colloqui rientro dall'estero",
    target: "docenti",
    keywords: ["rientro estero", "colloqui rientro estero", "scrutinio rientro estero"],
    description: "Modello verbale di scrutinio per i colloqui di rientro dall'estero.",
    url: "https://www.istitutochecchi.edu.it/download/787/colloqui-rientro-dallestero/2920/3-verbale-scrutinio-colloqui-rientro-estero.docx"
  },
  {
    id: "DOC_RIENTRO_ESTERO_2_COLLOQUIO",
    title: "2. Verbale colloquio rientro estero",
    category: "Colloqui rientro dall'estero",
    target: "docenti",
    keywords: ["rientro estero", "colloqui rientro estero", "verbale colloquio rientro estero"],
    description: "Modello verbale per il colloquio di rientro dall'estero.",
    url: "https://www.istitutochecchi.edu.it/download/787/colloqui-rientro-dallestero/2922/2-verbale-colloquio-rientro-estero.docx"
  },
  {
    id: "DOC_RIENTRO_ESTERO_1_PRELIMINARE",
    title: "1. Verbale preliminare colloqui rientro estero",
    category: "Colloqui rientro dall'estero",
    target: "docenti",
    keywords: ["rientro estero", "colloqui rientro estero", "preliminare rientro estero"],
    description: "Modello verbale preliminare per i colloqui di rientro dall'estero.",
    url: "https://www.istitutochecchi.edu.it/download/787/colloqui-rientro-dallestero/2921/1-verbale-preliminare-colloqui-rientro-estero.doc"
  },

  // --- 4. ESAMI IDONEITÀ ---
  {
    id: "DOC_IDONEITA_5_SCRUTINIO",
    title: "5. Verbale scrutinio esami idoneità",
    category: "Esami idoneità",
    target: "docenti",
    keywords: ["esami idoneita", "idoneita", "scrutinio esami idoneita"],
    description: "Modello verbale di scrutinio per gli esami di idoneità.",
    url: "https://www.istitutochecchi.edu.it/download/788/esami-idoneita/2923/5-verbale-scrutinio-esami-idoneita.docx"
  },
  {
    id: "DOC_IDONEITA_4_ORALE",
    title: "4. Verbale prova orale esami idoneità",
    category: "Esami idoneità",
    target: "docenti",
    keywords: ["esami idoneita", "idoneita", "prova orale esami idoneita"],
    description: "Modello verbale per la prova orale degli esami di idoneità.",
    url: "https://www.istitutochecchi.edu.it/download/788/esami-idoneita/2927/4-verbale-prova-orale-esami-idoneita.docx"
  },
  {
    id: "DOC_IDONEITA_3_CORREZIONE_SCRITTE",
    title: "3. Verbale correzione prove scritte esami idoneità",
    category: "Esami idoneità",
    target: "docenti",
    keywords: ["esami idoneita", "idoneita", "correzione prove scritte esami idoneita"],
    description: "Modello verbale di correzione delle prove scritte per gli esami di idoneità.",
    url: "https://www.istitutochecchi.edu.it/download/788/esami-idoneita/2924/3-verbale-correzione-prove-scritte-esami-idoneita-1.docx"
  },
  {
    id: "DOC_IDONEITA_2_SCRITTE",
    title: "2. Verbale prove scritte esami idoneità",
    category: "Esami idoneità",
    target: "docenti",
    keywords: ["esami idoneita", "idoneita", "prove scritte esami idoneita"],
    description: "Modello verbale per le prove scritte degli esami di idoneità.",
    url: "https://www.istitutochecchi.edu.it/download/788/esami-idoneita/2926/2-verbale-prove-scritte-esami-idoneita.doc"
  },
  {
    id: "DOC_IDONEITA_1_PRELIMINARE",
    title: "1. Verbale preliminare esami idoneità",
    category: "Esami idoneità",
    target: "docenti",
    keywords: ["esami idoneita", "idoneita", "preliminare esami idoneita"],
    description: "Modello verbale preliminare per gli esami di idoneità.",
    url: "https://www.istitutochecchi.edu.it/download/788/esami-idoneita/2925/1-verbale-preliminare-esami-idoneita.doc"
  },

  // --- 5. MODELLI VERBALI GIUDIZIO SOSPESO ---
  {
    id: "DOC_SOSPESO_4_ORALE",
    title: "4. Verbale prova orale esami giudizio sospeso",
    category: "Giudizio sospeso",
    target: "docenti",
    keywords: ["giudizio sospeso", "esami giudizio sospeso", "prova orale giudizio sospeso"],
    description: "Modello verbale per la prova orale degli esami con giudizio sospeso.",
    url: "https://www.istitutochecchi.edu.it/download/789/modelli-verbali-giudizio-sospeso/2928/4-verbale-prova-orale-esami-giudizio-sospeso.docx"
  },
  {
    id: "DOC_SOSPESO_3_CORREZIONE_SCRITTE",
    title: "3. Verbale correzione prove scritte esami giudizio sospeso",
    category: "Giudizio sospeso",
    target: "docenti",
    keywords: ["giudizio sospeso", "esami giudizio sospeso", "correzione prove scritte giudizio sospeso"],
    description: "Modello verbale di correzione delle prove scritte per giudizio sospeso.",
    url: "https://www.istitutochecchi.edu.it/download/789/modelli-verbali-giudizio-sospeso/2930/3-verbale-correzione-prove-scritte-esami-giudizio-sospeso.docx"
  },
  {
    id: "DOC_SOSPESO_2_SCRITTA",
    title: "2. Verbale prova scritta esami giudizio sospeso",
    category: "Giudizio sospeso",
    target: "docenti",
    keywords: ["giudizio sospeso", "esami giudizio sospeso", "prova scritta giudizio sospeso"],
    description: "Modello verbale per la prova scritta degli esami con giudizio sospeso.",
    url: "https://www.istitutochecchi.edu.it/download/789/modelli-verbali-giudizio-sospeso/2929/2-verbale-prova-scritta-esami-giudizio-sospeso.doc"
  },
  {
    id: "DOC_SOSPESO_1_PRELIMINARE",
    title: "1. Verbale preliminare esami giudizio sospeso",
    category: "Giudizio sospeso",
    target: "docenti",
    keywords: ["giudizio sospeso", "esami giudizio sospeso", "preliminare giudizio sospeso"],
    description: "Modello verbale preliminare per gli esami con giudizio sospeso.",
    url: "https://www.istitutochecchi.edu.it/download/789/modelli-verbali-giudizio-sospeso/2931/1-verbale-preliminare-esami-giudizio-sospeso.doc"
  },

  // --- 6. PROVE E REVISIONE PFI ---
  {
    id: "DOC_PFI_4_ORALE",
    title: "4. Verbale prova orale per recupero studenti ammessi con revisione PFI",
    category: "Prove e revisione PFI",
    target: "docenti",
    keywords: ["revisione pfi", "pfi", "prova orale pfi", "recupero pfi"],
    description: "Modello verbale prova orale per il recupero carenze con revisione PFI.",
    url: "https://www.istitutochecchi.edu.it/download/790/prove-e-revisione-pfi/2932/4-verbale-prova-orale-per-recupero-studenti-ammessi-con-revisione-pfi.docx"
  },
  {
    id: "DOC_PFI_3_CORREZIONE_SCRITTE",
    title: "3. Verbale correzione prove scritte per recupero studenti ammessi con revisione PFI",
    category: "Prove e revisione PFI",
    target: "docenti",
    keywords: ["revisione pfi", "pfi", "correzione prove scritte pfi"],
    description: "Modello verbale correzione prove scritte per recupero con revisione PFI.",
    url: "https://www.istitutochecchi.edu.it/download/790/prove-e-revisione-pfi/2933/3-verbale-correzione-prove-scritte-per-recupero-studenti-ammessi-con-revisione-pfi-1.doc"
  },
  {
    id: "DOC_PFI_2_SCRITTA",
    title: "2. Verbale prova scritta per recupero carenze alunni con revisione PFI",
    category: "Prove e revisione PFI",
    target: "docenti",
    keywords: ["revisione pfi", "pfi", "prova scritta pfi"],
    description: "Modello verbale prova scritta per recupero carenze con revisione PFI.",
    url: "https://www.istitutochecchi.edu.it/download/790/prove-e-revisione-pfi/2934/2-verbale-prova-scritta-per-recupero-carenze-alunni-con-revisione-pfi.doc"
  },
  {
    id: "DOC_PFI_1_PRELIMINARE",
    title: "1. Verbale riunione preliminare prove di recupero carenze alunni con revisione PFI",
    category: "Prove e revisione PFI",
    target: "docenti",
    keywords: ["revisione pfi", "pfi", "preliminare pfi"],
    description: "Modello verbale riunione preliminare per prove di recupero con revisione PFI.",
    url: "https://www.istitutochecchi.edu.it/download/790/prove-e-revisione-pfi/2935/1-verbale-riunione-preliminare-prove-di-recupero-carenze-alunni-con-revisione-pfi.doc"
  },

  // --- 7. DOCUMENTI PER GRADUATORIE ISTITUTO ---
  {
    id: "DOC_GRAD_TITOLI_ATA",
    title: "Scheda di valutazione dei titoli personale ATA",
    category: "Graduatorie d'istituto",
    target: "ata",
    keywords: ["valutazione titoli ata", "scheda titoli ata", "graduatorie ata", "graduatorie istituto"],
    description: "Scheda per la valutazione dei titoli del personale ATA per le graduatorie d'istituto.",
    url: "https://www.istitutochecchi.edu.it/download/767/documenti-per-graduatorie-istituto/5796/scheda-di-valutazione-dei-titoli-personale-ata-2.pdf"
  },
  {
    id: "DOC_GRAD_TITOLI_DOCENTI",
    title: "Scheda di valutazione dei titoli docenti Scuola Secondaria di II grado",
    category: "Graduatorie d'istituto",
    target: "docenti",
    keywords: ["valutazione titoli docenti", "scheda titoli docenti", "graduatorie docenti", "graduatorie istituto"],
    description: "Scheda per la valutazione dei titoli dei docenti di II grado per le graduatorie d'istituto.",
    url: "https://www.istitutochecchi.edu.it/download/767/documenti-per-graduatorie-istituto/5795/scheda-di-valutazione-dei-titoli-docenti-scuola-secondaria-di-ii-grado-2.pdf"
  },
  {
    id: "DOC_GRAD_ESCLUSIONE_TUTELE",
    title: "Richiesta esclusione graduatorie di istituto per tutele",
    category: "Graduatorie d'istituto",
    target: "docenti_ata",
    keywords: ["esclusione graduatorie", "tutele graduatorie", "graduatorie istituto"],
    description: "Modello per la richiesta di esclusione dalle graduatorie d'istituto per tutele.",
    url: "https://www.istitutochecchi.edu.it/download/767/documenti-per-graduatorie-istituto/5797/richiesta-eslcusione-graduatorie-di-istituto-per-tutele-2.docx"
  },
  {
    id: "DOC_GRAD_VARIAZIONI_FAMIGLIA",
    title: "Dichiarazione conferma o variazioni esigenze famiglia e dati generali",
    category: "Graduatorie d'istituto",
    target: "docenti_ata",
    keywords: ["esigenze famiglia", "dati generali graduatorie", "variazioni famiglia", "graduatorie istituto"],
    description: "Dichiarazione per conferma o variazione delle esigenze di famiglia e dati generali.",
    url: "https://www.istitutochecchi.edu.it/download/767/documenti-per-graduatorie-istituto/5793/dichiarazione-conferma-o-variazioni-esigenze-famiglia-e-dati-generali-2.docx"
  },
  {
    id: "DOC_GRAD_L104",
    title: "Dichiarazione L.104",
    category: "Graduatorie d'istituto",
    target: "docenti_ata",
    keywords: ["dichiarazione 104", "dichiarazione l 104", "dichiarazione l104", "legge 104", "l 104", "graduatorie 104"],
    description: "Modello di dichiarazione Legge 104.",
    url: "https://www.istitutochecchi.edu.it/download/767/documenti-per-graduatorie-istituto/5792/dichiarazione-l-104-2.doc"
  },
  {
    id: "DOC_GRAD_AUTOCERT_FAMIGLIA",
    title: "Autocertificazione titoli e esigenze di famiglia",
    category: "Graduatorie d'istituto",
    target: "docenti_ata",
    keywords: ["autocertificazione titoli", "autocertificazione famiglia", "esigenze di famiglia"],
    description: "Modello di autocertificazione per titoli ed esigenze di famiglia.",
    url: "https://www.istitutochecchi.edu.it/download/767/documenti-per-graduatorie-istituto/5794/autocertificazione-titoli-e-esigenze-di-famiglia-2.doc"
  },

  // --- 8. RICHIESTE E DICHIARAZIONI PERSONALE ATA ---
  {
    id: "MOD_LIBERA_PROFESSIONE",
    title: "Richiesta libera professione o altro impiego",
    category: "Richieste e dichiarazioni ATA",
    target: "ata",
    keywords: ["libera professione", "altro impiego", "doppio lavoro", "incarico esterno"],
    description: "Modulo per la richiesta di autorizzazione a libera professione o altro impiego.",
    url: "https://www.istitutochecchi.edu.it/download/766/richieste-e-dichiarazioni/2832/richiesta-libera-professione-o-altro-impiego.pdf"
  },
  {
    id: "MOD_PART_TIME_ATA",
    title: "Modello di domanda part time ATA ed educativo",
    category: "Richieste e dichiarazioni ATA",
    target: "ata",
    keywords: ["part time", "part time ata", "domanda part time", "tempo parziale"],
    description: "Modello di domanda per part time personale ATA ed educativo.",
    url: "https://www.istitutochecchi.edu.it/download/766/richieste-e-dichiarazioni/2830/modelo-di-domanda-part-time-ata-ed-educativo.pdf"
  },
  {
    id: "MOD_MEDIAZIONE",
    title: "Modello richiesta mediazione",
    category: "Richieste e dichiarazioni ATA",
    target: "ata",
    keywords: ["richiesta mediazione", "mediazione", "modello mediazione"],
    description: "Modello per la richiesta di mediazione.",
    url: "https://www.istitutochecchi.edu.it/download/766/richieste-e-dichiarazioni/2833/modello-richiesta-mediazione.docx"
  },
  {
    id: "MOD_RIENTRO_TEMPO_PIENO",
    title: "Modello di domanda rientro tempo pieno",
    category: "Richieste e dichiarazioni ATA",
    target: "ata",
    keywords: ["rientro tempo pieno", "tempo pieno", "domanda tempo pieno"],
    description: "Modello di domanda per il rientro a tempo pieno.",
    url: "https://www.istitutochecchi.edu.it/download/766/richieste-e-dichiarazioni/2828/modello-di-domanda-rientro-tempo-pieno.pdf"
  },
  {
    id: "MOD_MD40_CONSEGNA_CHIAVI",
    title: "Md_40 Modulo consegna chiavi",
    category: "Richieste e dichiarazioni ATA",
    target: "ata",
    keywords: ["consegna chiavi", "modulo chiavi", "chiavi scuola", "md 40", "md40"],
    description: "Modulo Md_40 per la consegna/restituzione delle chiavi.",
    url: "https://www.istitutochecchi.edu.it/download/766/richieste-e-dichiarazioni/7087/md_-40-_modulo-consegna-chiavi.pdf"
  },
  {
    id: "MOD_MD16_MANCATA_TIMBRATURA",
    title: "Md_16 Mancata Timbratura",
    category: "Richieste e dichiarazioni ATA",
    target: "ata",
    keywords: ["mancata timbratura", "timbratura", "md 16", "md16", "badge"],
    description: "Modulo Md_16 per la segnalazione/giustificazione di mancata timbratura.",
    url: "https://www.istitutochecchi.edu.it/download/766/richieste-e-dichiarazioni/2829/md_16_mancata-timbratura.pdf"
  },
  {
    id: "MOD_MD13_ACQUISTO_MATERIALE",
    title: "Md_13 Richiesta Acquisto Materiale",
    category: "Richieste e dichiarazioni ATA",
    target: "ata",
    keywords: ["acquisto materiale", "richiesta acquisto", "materiale laboratorio", "md 13", "md13"],
    description: "Modulo Md_13 per la richiesta di acquisto materiale.",
    url: "https://www.istitutochecchi.edu.it/download/766/richieste-e-dichiarazioni/7011/md_13-richiesta-acquisto-materiale.pdf"
  },

  // --- 9. MODULI RELATIVI AL PTOF (ATA) ---
  {
    id: "MOD_MD32_INCARICO_SPECIFICO",
    title: "Md_32 Relazione Personale ATA Incarico Specifico",
    category: "Moduli PTOF ATA",
    target: "ata",
    keywords: ["incarico specifico", "relazione incarico specifico", "md 32", "md32"],
    description: "Modulo Md_32 di relazione per il personale ATA con incarico specifico.",
    url: "https://www.istitutochecchi.edu.it/download/768/moduli-relativi-al-ptof/6169/md_32_relazione-personale-ata-incarico-specifico.pdf"
  },
  {
    id: "MOD_MD31_RELAZIONE_AT",
    title: "Md_31 Relazione Assistente Tecnico Attività Aggiuntive",
    category: "Moduli PTOF ATA",
    target: "ata",
    keywords: ["assistente tecnico", "attivita aggiuntive at", "relazione tecnico", "md 31", "md31"],
    description: "Modulo Md_31 di relazione attività aggiuntive per assistente tecnico.",
    url: "https://www.istitutochecchi.edu.it/download/768/moduli-relativi-al-ptof/6170/md_31_relazione-assistente-tecnico-attivita-aggiuntive.pdf"
  },
  {
    id: "MOD_MD30_RELAZIONE_AA",
    title: "Md_30 Relazione Assistente Amministrativo Attività Aggiuntive",
    category: "Moduli PTOF ATA",
    target: "ata",
    keywords: ["assistente amministrativo", "attivita aggiuntive aa", "relazione amministrativo", "md 30", "md30"],
    description: "Modulo Md_30 di relazione attività aggiuntive per assistente amministrativo.",
    url: "https://www.istitutochecchi.edu.it/download/768/moduli-relativi-al-ptof/6171/md_30_relazione-assistente-amministrativo-attivita-aggiuntive.pdf"
  },
  {
    id: "MOD_MD29_RELAZIONE_CS",
    title: "Md_29 Relazione Collaboratore Scolastico Attività Aggiuntive",
    category: "Moduli PTOF ATA",
    target: "ata",
    keywords: ["collaboratore scolastico", "attivita aggiuntive cs", "relazione collaboratore", "md 29", "md29"],
    description: "Modulo Md_29 di relazione attività aggiuntive per collaboratore scolastico.",
    url: "https://www.istitutochecchi.edu.it/download/768/moduli-relativi-al-ptof/6172/md_29_relazione-collaboratore-scolastico-attivita-aggiuntive.pdf"
  },
  {
    id: "MOD_MD21_TIMECARD",
    title: "Md_21 Timecard",
    category: "Moduli PTOF ATA",
    target: "ata",
    keywords: ["timecard", "md 21", "md21", "ore aggiuntive timecard"],
    description: "Modulo Md_21 Timecard per il riepilogo ore/attività.",
    url: "https://www.istitutochecchi.edu.it/download/768/moduli-relativi-al-ptof/2803/md_21_timecard.xlsx"
  },
  {
    id: "MOD_MD18_PROGETTO_ATA",
    title: "Md_18 Relazione Progetto Personale ATA",
    category: "Moduli PTOF ATA",
    target: "ata",
    keywords: ["relazione progetto ata", "progetto personale ata", "md 18", "md18"],
    description: "Modulo Md_18 di relazione progetto per il personale ATA.",
    url: "https://www.istitutochecchi.edu.it/download/768/moduli-relativi-al-ptof/2804/md_18_relazione-progetto-personale-ata.pdf"
  },

  // --- 10. MODULISTICA STUDENTI ---
  {
    id: "DOC_CERT_SPORTIVA_NON_AGONISTICA_STUD",
    title: "Richiesta di certificazione per attività sportiva non agonistica (Studenti)",
    category: "Modulistica Studenti",
    target: "studenti",
    keywords: ["attivita sportiva non agonistica", "certificazione sportiva", "sportiva non agonistica"],
    description: "Modulo per la richiesta di certificazione per attività sportiva non agonistica.",
    url: "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/5733/richiesta-di-certificazione-per-attivita-sportiva-non-agonistica.pdf"
  },
  {
    id: "DOC_RICHIESTA_ASS_ISTITUTO_DOCX",
    title: "Richiesta assemblea istituto (.docx)",
    category: "Modulistica Studenti",
    target: "studenti",
    keywords: ["richiesta assemblea istituto", "assemblea di istituto", "modulo assemblea istituto"],
    description: "Modello Word (.docx) per la richiesta di assemblea d'istituto.",
    url: "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2941/richiesta_assemblea_istituto-2.docx"
  },
  {
    id: "DOC_RICHIESTA_ASS_ISTITUTO_PDF",
    title: "Richiesta assemblea istituto (.pdf)",
    category: "Modulistica Studenti",
    target: "studenti",
    keywords: ["richiesta assemblea istituto", "assemblea di istituto", "modulo assemblea istituto pdf"],
    description: "Modello PDF per la richiesta di assemblea d'istituto.",
    url: "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2940/richiesta_assemblea_istituto.pdf"
  },
  {
    id: "DOC_VERBALE_ASS_ISTITUTO_PDF",
    title: "Modello verbale assemblea di istituto (.pdf)",
    category: "Modulistica Studenti",
    target: "studenti",
    keywords: ["verbale assemblea istituto", "verbale assemblea di istituto"],
    description: "Modello PDF per il verbale dell'assemblea d'istituto.",
    url: "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2943/modello-verbale-assemblea-di-istituto-2.pdf"
  },
  {
    id: "DOC_VERBALE_ASS_ISTITUTO_DOCX",
    title: "Modello verbale assemblea di istituto (.docx)",
    category: "Modulistica Studenti",
    target: "studenti",
    keywords: ["verbale assemblea istituto", "verbale assemblea di istituto word"],
    description: "Modello Word (.docx) per il verbale dell'assemblea d'istituto.",
    url: "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2938/modello-verbale-assemblea-di-istituto.docx"
  },
  {
    id: "DOC_MD20_RIMBORSO_ALUNNI_STUD",
    title: "Md_20 Richiesta Rimborso Alunni (Studenti)",
    category: "Modulistica Studenti",
    target: "studenti",
    keywords: ["rimborso alunni", "richiesta rimborso alunni", "md 20", "md20"],
    description: "Modulo Md_20 per la richiesta di rimborso alunni.",
    url: "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2936/md_20_richiesta-rimborso-alunni-2.pdf"
  },
  {
    id: "DOC_INDICAZIONI_ASS_ISTITUTO",
    title: "Indicazioni richiesta assemblea di istituto",
    category: "Modulistica Studenti",
    target: "studenti",
    keywords: ["indicazioni assemblea istituto", "istruzioni assemblea istituto"],
    description: "Indicazioni per la presentazione della richiesta di assemblea d'istituto.",
    url: "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2942/indicazioni-richiesta-assemblea-di-istituto.pdf"
  },

  // --- 11. MODULISTICA FAMIGLIE - GENERALE ---
  {
    id: "DOC_CERT_SPORTIVA_NON_AGONISTICA_FAM",
    title: "Richiesta di certificazione per attività sportiva non agonistica (Famiglie)",
    category: "Modulistica Famiglie · Generale",
    target: "famiglie",
    keywords: ["attivita sportiva non agonistica", "certificazione sportiva", "sportiva non agonistica"],
    description: "Modulo per la richiesta di certificazione per attività sportiva non agonistica.",
    url: "https://www.istitutochecchi.edu.it/download/811/generale/5734/richiesta-di-certificazione-per-attivita-sportiva-non-agonistica-2.pdf"
  },
  {
    id: "MOD_USCITA_ANTICIPATA_SPORT",
    title: "Modulo richiesta di uscita anticipata per motivi sportivi",
    category: "Modulistica Famiglie · Generale",
    target: "famiglie",
    keywords: ["uscita anticipata motivi sportivi", "uscita anticipata sport", "motivi sportivi"],
    description: "Modulo per la richiesta di uscita anticipata per motivi sportivi.",
    url: "https://www.istitutochecchi.edu.it/download/811/generale/7276/modulo-richiesta-di-uscita-anticipata-per-motivi-sportivi.pdf"
  },
  {
    id: "MOD_MD34_RITIRO_LEZIONI",
    title: "Md_34_Ritiro dalle lezioni",
    category: "Modulistica Famiglie · Generale",
    target: "famiglie",
    keywords: ["ritiro dalle lezioni", "ritiro scuola", "md 34", "md34"],
    description: "Modulo Md_34 per la comunicazione/richiesta di ritiro dalle lezioni.",
    url: "https://www.istitutochecchi.edu.it/download/811/generale/2783/md_34_ritiro-dalle-lezioni.pdf"
  },
  {
    id: "MOD_MD33_NULLA_OSTA",
    title: "Md_33_Richiesta Nulla Osta per Trasferimento ad altro Istituto",
    category: "Modulistica Famiglie · Generale",
    target: "famiglie",
    keywords: ["nulla osta", "trasferimento altro istituto", "trasferimento scuola", "md 33", "md33"],
    description: "Modulo Md_33 per la richiesta di nulla osta per trasferimento ad altro istituto.",
    url: "https://www.istitutochecchi.edu.it/download/811/generale/2782/md_33_richiesta-nulla-osta-per-trasferimento-ad-altro-istituto.pdf"
  },
  {
    id: "DOC_MD20_RIMBORSO_ALUNNI_FAM",
    title: "Md_20_Richiesta Rimborso Alunni (Famiglie)",
    category: "Modulistica Famiglie · Generale",
    target: "famiglie",
    keywords: ["rimborso alunni", "richiesta rimborso alunni", "md 20", "md20"],
    description: "Modulo Md_20 per la richiesta di rimborso alunni.",
    url: "https://www.istitutochecchi.edu.it/download/811/generale/2784/md_20_richiesta-rimborso-alunni.pdf"
  },
  {
    id: "MOD_SEGNALAZIONE_BULLISMO",
    title: "MODULO SEGNALAZIONE ATTI BULLISMO CHECCHI",
    category: "Modulistica Famiglie · Generale",
    target: "famiglie",
    keywords: ["segnalazione atti bullismo", "bullismo", "cyberbullismo", "segnalazione bullismo"],
    description: "Modulo per la segnalazione di atti di bullismo presso l'istituto.",
    url: "https://www.istitutochecchi.edu.it/download/811/generale/2791/modulo-segnalazione-atti-bullismo-checchi.docx"
  },
  {
    id: "DOC_LINEE_INDIRIZZO_GEN",
    title: "Linee_di_indirizzo_nazionali",
    category: "Modulistica Famiglie · Generale",
    target: "famiglie",
    keywords: ["linee di indirizzo nazionali", "linee indirizzo"],
    description: "Documento di linee di indirizzo nazionali.",
    url: "https://www.istitutochecchi.edu.it/download/811/generale/2796/linee_di_indirizzo_nazionali-2.pdf"
  },
  {
    id: "DOC_INFORTUNIO_CONSEGNA",
    title: "Infortunio - dichiarazione di consegna",
    category: "Modulistica Famiglie · Generale",
    target: "famiglie",
    keywords: ["infortunio", "dichiarazione di consegna infortunio", "denuncia infortunio"],
    description: "Dichiarazione di consegna relativa a infortunio.",
    url: "https://www.istitutochecchi.edu.it/download/811/generale/2793/infortunio-dichiarazione-di-consegna.pdf"
  },
  {
    id: "DOC_INDICAZIONI_OPERATIVE_GEN",
    title: "INDICAZIONI OPERATIVE",
    category: "Modulistica Famiglie · Generale",
    target: "famiglie",
    keywords: ["indicazioni operative"],
    description: "Indicazioni operative per le famiglie.",
    url: "https://www.istitutochecchi.edu.it/download/811/generale/2794/indicazioni-operative-2.pdf"
  },
  {
    id: "MOD_G12_VISITA_GUIDATA_MINORENNI",
    title: "G_12_Autorizzazione a Visita guidata - Uscita didattica per Alunni minorenni",
    category: "Modulistica Famiglie · Generale",
    target: "famiglie",
    keywords: ["visita guidata", "uscita didattica", "alunni minorenni", "autorizzazione uscita", "g 12", "g12"],
    description: "Modulo G_12 di autorizzazione a visita guidata o uscita didattica per alunni minorenni.",
    url: "https://www.istitutochecchi.edu.it/download/811/generale/2792/g_12_autorizzazione-a-visita-guidata-uscita-didattica-per-alunni-minorenni.pdf"
  },

  // --- 12. MODULISTICA FAMIGLIE - ISTRUZIONE PARENTALE ---
  {
    id: "DOC_NOTE_ISTRUZIONE_PARENTALE",
    title: "NOTE PER IL RICHIEDENTE Istruzione parentale",
    category: "Modulistica Famiglie · Istruzione parentale",
    target: "famiglie",
    keywords: ["istruzione parentale", "note istruzione parentale"],
    description: "Note informative per il richiedente relative all'istruzione parentale.",
    url: "https://www.istitutochecchi.edu.it/download/762/istruzione-parentale/2767/note-per-il-richiedente-istruzione-parentale.pdf"
  },
  {
    id: "MOD_ISTRUZIONE_PARENTALE",
    title: "MODULO Istruzione parentale",
    category: "Modulistica Famiglie · Istruzione parentale",
    target: "famiglie",
    keywords: ["istruzione parentale", "modulo istruzione parentale"],
    description: "Modulo per la richiesta/comunicazione di istruzione parentale.",
    url: "https://www.istitutochecchi.edu.it/download/762/istruzione-parentale/2766/modulo-istruzione-parentale.pdf"
  },

  // --- 13. MODULISTICA FAMIGLIE - ISTRUZIONE DOMICILIARE ---
  {
    id: "MOD_ISTRUZIONE_DOMICILIARE",
    title: "Modulo_Istruzione_domiciliare",
    category: "Modulistica Famiglie · Istruzione domiciliare",
    target: "famiglie",
    keywords: ["istruzione domiciliare", "modulo istruzione domiciliare"],
    description: "Modulo per la richiesta di istruzione domiciliare.",
    url: "https://www.istitutochecchi.edu.it/download/763/istruzione-domiciliare/2768/modulo_istruzione_domiciliare.pdf"
  },
  {
    id: "DOC_LINEE_INDIRIZZO_DOMICILIARE",
    title: "Linee_di_indirizzo_nazionali (Istruzione domiciliare)",
    category: "Modulistica Famiglie · Istruzione domiciliare",
    target: "famiglie",
    keywords: ["istruzione domiciliare", "linee di indirizzo nazionali"],
    description: "Linee di indirizzo nazionali per l'istruzione domiciliare.",
    url: "https://www.istitutochecchi.edu.it/download/763/istruzione-domiciliare/2771/linee_di_indirizzo_nazionali.pdf"
  },
  {
    id: "DOC_ISTRUZIONE_DOMICILIARE_INFO",
    title: "Istruzione_domiciliare",
    category: "Modulistica Famiglie · Istruzione domiciliare",
    target: "famiglie",
    keywords: ["istruzione domiciliare", "info istruzione domiciliare"],
    description: "Documento informativo sull'istruzione domiciliare.",
    url: "https://www.istitutochecchi.edu.it/download/763/istruzione-domiciliare/2770/istruzione_domiciliare.pdf"
  },
  {
    id: "DOC_INDICAZIONI_OPERATIVE_DOMICILIARE",
    title: "INDICAZIONI OPERATIVE (Istruzione domiciliare)",
    category: "Modulistica Famiglie · Istruzione domiciliare",
    target: "famiglie",
    keywords: ["istruzione domiciliare", "indicazioni operative domiciliare"],
    description: "Indicazioni operative per l'istruzione domiciliare.",
    url: "https://www.istitutochecchi.edu.it/download/763/istruzione-domiciliare/2769/indicazioni-operative.pdf"
  },

  // --- 14. MODULISTICA FAMIGLIE - CONTRIBUTI SCOLASTICI E TASSE ERARIALI ---
  {
    id: "DOC_PROSPETTO_CONTRIBUTI",
    title: "PROSPETTO CONTRIBUTI",
    category: "Modulistica Famiglie · Contributi e Tasse",
    target: "famiglie",
    keywords: ["prospetto contributi", "contributi scolastici", "contributo scolastico"],
    description: "Prospetto dei contributi scolastici.",
    url: "https://www.istitutochecchi.edu.it/download/764/contributi-scolastici-tasse-erariali/2776/prospetto-contributi.pdf"
  },
  {
    id: "DOC_ISTRUZIONI_TASSA_F24",
    title: "ISTRUZIONI TASSA ERARIALE F24",
    category: "Modulistica Famiglie · Contributi e Tasse",
    target: "famiglie",
    keywords: ["istruzioni tassa erariale", "tassa erariale f24", "tasse scolastiche f24"],
    description: "Istruzioni per il pagamento della tassa erariale tramite F24.",
    url: "https://www.istitutochecchi.edu.it/download/764/contributi-scolastici-tasse-erariali/2772/istruzioni-tassa-erariale-f24.pdf"
  },
  {
    id: "DOC_GUIDA_PAGONLINE",
    title: "GUIDA PAGAM. CONTRIBUTI CON PAGONLINE",
    category: "Modulistica Famiglie · Contributi e Tasse",
    target: "famiglie",
    keywords: ["pagam contributi pagonline", "guida pagonline", "pag online", "pagamento contributi"],
    description: "Guida al pagamento dei contributi scolastici con PagoOnline.",
    url: "https://www.istitutochecchi.edu.it/download/764/contributi-scolastici-tasse-erariali/2775/guida-pagam-contributi-con-pagonline.pdf"
  },
  {
    id: "DOC_GUIDA_DIDUP_FAMIGLIA",
    title: "GUIDA PAGAM. CONTRIBUTI CON DIDUP FAMIGLIA",
    category: "Modulistica Famiglie · Contributi e Tasse",
    target: "famiglie",
    keywords: ["pagam contributi didup famiglia", "guida didup famiglia", "didup", "pagamento contributi"],
    description: "Guida al pagamento dei contributi scolastici con DidUp Famiglia.",
    url: "https://www.istitutochecchi.edu.it/download/764/contributi-scolastici-tasse-erariali/2774/guida-pagam-contributi-con-didup-famiglia.pdf"
  },
  {
    id: "DOC_F24_CLASSE_5",
    title: "F24 (iscriz.classe 5)",
    category: "Modulistica Famiglie · Contributi e Tasse",
    target: "famiglie",
    keywords: ["f24 classe 5", "f24 iscrizione classe 5", "tassa classe quinta", "f24"],
    description: "Modello F24 per iscrizione classe quinta.",
    url: "https://www.istitutochecchi.edu.it/download/764/contributi-scolastici-tasse-erariali/2780/f24-iscriz-classe-5.pdf"
  },
  {
    id: "DOC_F24_CLASSE_4",
    title: "F24 (iscriz.classe 4)",
    category: "Modulistica Famiglie · Contributi e Tasse",
    target: "famiglie",
    keywords: ["f24 classe 4", "f24 iscrizione classe 4", "tassa classe quarta", "f24"],
    description: "Modello F24 per iscrizione classe quarta.",
    url: "https://www.istitutochecchi.edu.it/download/764/contributi-scolastici-tasse-erariali/2779/f24-iscriz-classe-4.pdf"
  },
  {
    id: "DOC_F24_ESAMI",
    title: "F24 (esami)",
    category: "Modulistica Famiglie · Contributi e Tasse",
    target: "famiglie",
    keywords: ["f24 esami", "tassa esami f24", "esami di stato f24"],
    description: "Modello F24 per gli esami.",
    url: "https://www.istitutochecchi.edu.it/download/764/contributi-scolastici-tasse-erariali/2777/f24-esami.pdf"
  },
  {
    id: "DOC_F24_DIPLOMI",
    title: "F24 (diplomi)",
    category: "Modulistica Famiglie · Contributi e Tasse",
    target: "famiglie",
    keywords: ["f24 diplomi", "tassa diploma f24", "ritiro diploma f24"],
    description: "Modello F24 per i diplomi.",
    url: "https://www.istitutochecchi.edu.it/download/764/contributi-scolastici-tasse-erariali/2778/f24-diplomi.pdf"
  },
  {
    id: "MOD_AUTORIZZAZIONE_MICROSOFT",
    title: "Autorizzazione genitori per utilizzo Microsoft",
    category: "Modulistica Famiglie · Contributi e Tasse",
    target: "famiglie",
    keywords: ["autorizzazione genitori microsoft", "utilizzo microsoft", "account microsoft genitori"],
    description: "Modulo di autorizzazione dei genitori per l'utilizzo di Microsoft.",
    url: "https://www.istitutochecchi.edu.it/download/764/contributi-scolastici-tasse-erariali/2773/autorizzazione-genitori-per-utilizzo-microsoft.docx"
  }
];

// ============================================================================
// CONTROLLO VALIDITÀ, CARD DOWNLOAD E MOTORE DI RICERCA / DISAMBIGUAZIONE
// ============================================================================

function shouldWarnModuleValidity(mod, cleanQuery = "") {
  if (mod.needsVerification === true) return true;
  if (mod.needsVerification === false) return false;

  const fullText = `${mod.title || ""} ${mod.url || ""} ${mod.description || ""} ${(mod.keywords || []).join(" ")}`.toLowerCase();
  const qNorm = normalizeFormText(cleanQuery || "");

  const isEditableOfficeFile = /\.(doc|docx|xls|xlsx)(\?|$)/i.test(mod.url || "");
  const hasPossibleUpdateOrDigital =
    /\b(mancata\s+timbratura|timbratura|rimborso|assemblea|graduatorie|congedo|permess|assenze|pfi|idoneita|giudizio\s+sospeso|integrativ|nulla\s+osta|ritiro|f24|contribut)\b/.test(
      `${fullText} ${qNorm}`
    );

  return isEditableOfficeFile || hasPossibleUpdateOrDigital;
}

function getModuleVerificationBanner() {
  return (
    `<div style="margin-top:10px;padding:9px 12px;background:#fefce8;border-left:4px solid #eab308;border-radius:6px;font-size:0.92em;color:#713f12;">` +
    `⚠️ <strong>Nota di verifica:</strong> prima di compilare o inviare il modulo, accertati consultando le <strong>circolari</strong> o le <strong>informazioni sul sito dell'istituto</strong> che sia ancora valido e aggiornato o che non sia stato sostituito da una procedura digitale su Argo o Microsoft Forms.` +
    `</div>`
  );
}

function formatSiteModuleCard(mod, cleanQuery = "") {
  const banner = shouldWarnModuleValidity(mod, cleanQuery) ? getModuleVerificationBanner() : "";
  const isDirectFile = /\.(pdf|doc|docx|xls|xlsx)(\?|$)/i.test(mod.url || "");
  const downloadAttr = isDirectFile ? " download" : "";
  const btnLabel = isDirectFile ? "📥 Scarica modulo" : "🌐 Apri risorsa";

  return (
    `📄 <strong>${mod.title}</strong> <em>(${mod.category})</em><br><br>` +
    `${mod.description}<br><br>` +
    `👉 <a href='${mod.url}' target='_blank'${downloadAttr} style='background: #1e3a8a; color: white; padding: 8px 14px; border-radius: 6px; display: inline-block; text-decoration: none; font-weight: bold;'>${btnLabel}</a>` +
    banner
  );
}

const moduleSynonymsMap = {
  rilascio: ["ritiro", "f24", "diplomi", "nulla", "osta", "certificazione"],
  ritiro: ["rilascio", "f24", "diplomi", "lezioni"],
  diploma: ["diplomi", "f24"],
  diplomi: ["diploma", "f24"],
  gita: ["visita", "guidata", "uscita", "didattica"],
  gite: ["visita", "guidata", "uscita", "didattica"],
  pagare: ["pagamento", "pagam", "contributi", "f24", "pagonline", "didup"],
  pagamento: ["pagam", "contributi", "f24", "pagonline", "didup"],
  tasse: ["tassa", "erariale", "f24", "contributi"],
  tassa: ["tasse", "erariale", "f24", "contributi"],
  trasferimento: ["nulla", "osta"],
  badge: ["timbratura", "mancata"],
  chiave: ["chiavi", "consegna"],
  chiavi: ["chiave", "consegna"],
  sport: ["sportiva", "sportivi", "agonistica"],
  sportivo: ["sportiva", "sportivi", "agonistica"],
  malattia: ["infortunio", "domiciliare"],
  microsoft: ["account", "autorizzazione", "genitori"]
};

function stemItalianWord(word) {
  if (!word || word.length < 4) return word;
  return word.replace(/(azioni|azione|imenti|imento|iche|ichi|glie|gli|chi|che|oni|one|ori|ore|ari|are|ere|ire|i|e|a|o)$/, "");
}

function levenshteinDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const matrix = Array.from({ length: b.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      const cost = b[i - 1] === a[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[b.length][a.length];
}

function normalizeArchiveToken(str) {
  return normalizeFormText(str || "")
    .replace(/\bl\s*104\b/g, "l104 104")
    .replace(/\b(md|g)\s*(\d+)\b/g, "$1$2 $2")
    .trim();
}

function tokensMatchFuzzy(queryToken, poolTokens) {
  if (!queryToken) return 0;

  if (poolTokens.includes(queryToken)) return 1.0;

  if (/^\d{3,}$/.test(queryToken)) {
    return poolTokens.some(pt => pt === queryToken || pt.includes(queryToken)) ? 0.95 : 0;
  }

  const qStem = stemItalianWord(queryToken);
  if (qStem.length >= 4 && poolTokens.some(pt => stemItalianWord(pt) === qStem || pt.startsWith(qStem))) {
    return 0.9;
  }

  for (const [synKey, synValues] of Object.entries(moduleSynonymsMap)) {
    const isSynMatch =
      queryToken === synKey ||
      (queryToken.length >= 5 && levenshteinDistance(queryToken, synKey) <= 1);
    if (isSynMatch) {
      if (synValues.some(sv => poolTokens.some(pt => pt === sv || stemItalianWord(pt) === stemItalianWord(sv)))) {
        return 0.75;
      }
    }
  }

  if (queryToken.length >= 5) {
    const maxDist = queryToken.length >= 8 ? 2 : 1;
    if (poolTokens.some(pt => pt.length >= 4 && levenshteinDistance(queryToken, pt) <= maxDist)) {
      return 0.8;
    }
  }

  return 0;
}

function searchSiteModulesArchive(cleanQuery) {
  const qRaw = normalizeFormText(cleanQuery);
  const q = normalizeArchiveToken(cleanQuery);
  if (!q) return { exact: [], suggested: [] };

  const stopWords = new Set([
    "richiesta", "modulo", "moduli", "modulistica", "documento", "documenti",
    "scarica", "scaricare", "cerca", "cercare", "trova", "trovare", "vorrei",
    "serve", "mi", "il", "lo", "la", "i", "gli", "le", "un", "uno", "una",
    "come", "dove", "per", "con", "del", "della", "dei", "delle", "alla",
    "alle", "agli", "sul", "sulla", "sulle", "verbale", "verbali", "modello",
    "scheda", "dichiarazione", "file", "pdf", "word", "legge"
  ]);

  const specificTokens = q.split(" ").filter(w => {
    if (!w || stopWords.has(w)) return false;
    return w.length >= 3 || /^\d{2,}$/.test(w);
  });

  if (specificTokens.length === 0) return { exact: [], suggested: [] };

  const scored = [];

  for (const mod of siteModulesArchive) {
    const kws = (mod.keywords || []).map(k => normalizeArchiveToken(k));
    const poolText = normalizeArchiveToken(`${mod.title} ${mod.category} ${mod.description} ${kws.join(" ")}`);
    const poolTokens = [...new Set(poolText.split(" ").filter(w => w.length >= 1))];

    let directPhraseBonus = 0;
    if (
      kws.some(k => k && (q === k || qRaw === k || q.includes(k) || qRaw.includes(k))) ||
      (specificTokens.includes("104") && poolTokens.includes("104"))
    ) {
      directPhraseBonus = 1.0;
    }

    let matchedWeight = 0;
    let matchedCount = 0;

    for (const token of specificTokens) {
      const score = tokensMatchFuzzy(token, poolTokens);
      if (score > 0) {
        matchedWeight += score;
        matchedCount++;
      }
    }

    if (matchedCount === 0 && directPhraseBonus === 0) continue;

    const coverage = matchedWeight / specificTokens.length;
    const finalScore = Math.max(directPhraseBonus, coverage);

    scored.push({
      mod,
      score: finalScore,
      matchedCount
    });
  }

  scored.sort((a, b) => b.score - a.score || b.matchedCount - a.matchedCount);

  const exact = scored.filter(item => item.score >= 0.75).map(item => item.mod);
  if (exact.length > 0) {
    return { exact, suggested: [] };
  }

  const suggested = scored
    .filter(item => item.score >= 0.35)
    .slice(0, 5)
    .map(item => item.mod);

  return { exact: [], suggested };
}

function hasExplicitDocumentIntent(qNorm) {
  return /\b(modulo|moduli|modulistica|modello|modelli|dichiarazione|verbale|verbali|scarica|scaricare|pdf|doc|docx|xls|xlsx|file|allegato|scheda|f24|timecard|md\d+|g\d+)\b/.test(
    qNorm
  );
}

function findMatchingFaqsForTopic(cleanQuery) {
  if (typeof faqs === "undefined" || !Array.isArray(faqs)) return [];
  const q = normalizeArchiveToken(cleanQuery);
  const tokens = q.split(" ").filter(w => w.length >= 3 || /^\d{2,}$/.test(w));
  if (tokens.length === 0) return [];

  return faqs.filter(faq => {
    const kws = Array.isArray(faq.keywords) ? faq.keywords : [];
    const pool = normalizeArchiveToken(`${faq.question || ""} ${kws.join(" ")}`);
    return tokens.some(t => new RegExp(`(^|\\s)${t}($|\\s)`).test(pool));
  });
}

const _prevProcessUserQuerySez08 = processUserQuery;
processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();
  const cleanQuery = normalizeBasic(rawQuery);
  const qNorm = normalizeArchiveToken(cleanQuery);
  const isRoleOrPersonQuery = /^(responsabil[ei]|referent[ei]|chi\s+e|chi\s+sono)\b/.test(qNorm);

  if (cleanQuery && !activeTopicContext && !argoConversationStep && !isRoleOrPersonQuery) {
    const { exact, suggested } = searchSiteModulesArchive(cleanQuery);
    const matchingModules = exact.length > 0 ? exact : suggested;
    const explicitDoc = hasExplicitDocumentIntent(qNorm);
    const matchingFaqs = !explicitDoc ? findMatchingFaqsForTopic(cleanQuery) : [];

    // Regola generale: se l'utente scrive un argomento generico senza chiedere esplicitamente
    // il modulo e Arturo possiede sia moduli sia informazioni/FAQ, chiede prima cosa cerca.
    if (!explicitDoc && matchingModules.length > 0 && matchingFaqs.length > 0) {
      const candidates = [];

      matchingModules.forEach(mod => {
        candidates.push({
          label: `Modulo: ${mod.title}`,
          matchWords: [
            String(candidates.length + 1),
            "modulo",
            "scarica",
            "file",
            "pdf",
            ...normalizeArchiveToken(mod.title).split(" ").filter(w => w.length >= 2)
          ],
          responses: [formatSiteModuleCard(mod, cleanQuery)]
        });
      });

      matchingFaqs.forEach(faq => {
        const faqTitle = faq.question || `Informazioni su ${rawQuery}`;
        const faqAnswer = Array.isArray(faq.answers) ? faq.answers[0] : faq.answer;
        if (faqAnswer) {
          candidates.push({
            label: `Informazioni: ${faqTitle}`,
            matchWords: [
              String(candidates.length + 1),
              "informazioni",
              "info",
              "procedura",
              "spiegazione",
              ...normalizeArchiveToken(faqTitle).split(" ").filter(w => w.length >= 3)
            ],
            responses: [faqAnswer]
          });
        }
      });

      if (candidates.length > 1) {
        activeTopicContext = { candidates };

        let html = `🤔 Su <strong>"${rawQuery}"</strong> ho trovato sia <strong>modulistica scaricabile</strong> sia <strong>altre informazioni</strong>. Cosa stai cercando?<br><br>`;
        candidates.forEach((c, idx) => {
          const icon = c.label.startsWith("Modulo:") ? "📄" : "ℹ️";
          html += `<strong>${idx + 1}.</strong> ${icon} ${c.label}<br>`;
        });
        html += `<br>Scrivimi il <strong>numero</strong> corrispondente (da <strong>1</strong> a <strong>${candidates.length}</strong>).`;
        rispondiBot(html);
        return;
      }
    }

    // 1. Match diretto singolo
    if (exact.length === 1) {
      rispondiBot(formatSiteModuleCard(exact[0], cleanQuery));
      return;
    }

    // 2. Match diretti multipli -> disambiguazione
    if (exact.length > 1) {
      activeTopicContext = {
        candidates: exact.map((m, idx) => ({
          label: m.title,
          matchWords: [String(idx + 1), ...normalizeArchiveToken(m.title).split(" ").filter(w => w.length >= 2)],
          responses: [formatSiteModuleCard(m, cleanQuery)]
        }))
      };

      let html = `📄 Ho trovato <strong>${exact.length} moduli</strong> collegati a <strong>"${rawQuery}"</strong>. Quale ti serve?<br><br>`;
      exact.forEach((m, idx) => {
        html += `<strong>${idx + 1}.</strong> ${m.title} <em>(${m.category})</em><br>`;
      });
      html += `<br>Scrivimi il numero corrispondente (da <strong>1</strong> a <strong>${exact.length}</strong>).`;
      rispondiBot(html);
      return;
    }

    // 3. Match probabile / parziale -> chiede conferma se ha capito bene
    if (suggested.length === 1) {
      const candidate = suggested[0];
      activeTopicContext = {
        candidates: [
          {
            label: candidate.title,
            matchWords: ["1", "si", "sì", "esatto", "questo", "proprio", "confermo", "ok", ...normalizeArchiveToken(candidate.title).split(" ").filter(w => w.length >= 2)],
            responses: [formatSiteModuleCard(candidate, cleanQuery)]
          }
        ]
      };

      rispondiBot(
        `🤔 Non ho trovato un modulo con il titolo esatto <strong>"${rawQuery}"</strong>, ma forse stavi cercando questo:<br><br>` +
        `<strong>1.</strong> ${candidate.title} <em>(${candidate.category})</em><br>` +
        `<span style="font-size:0.92em;color:#475569;">${candidate.description}</span><br><br>` +
        `È questo il modulo che cercavi? Scrivimi <strong>"Sì"</strong> (oppure <strong>1</strong>) per scaricarlo, oppure prova a riscrivere la richiesta con parole più precise.`
      );
      return;
    }

    if (suggested.length > 1) {
      activeTopicContext = {
        candidates: suggested.map((m, idx) => ({
          label: m.title,
          matchWords: [String(idx + 1), ...normalizeArchiveToken(m.title).split(" ").filter(w => w.length >= 2)],
          responses: [formatSiteModuleCard(m, cleanQuery)]
        }))
      };

      let html = `🤔 Non ho trovato una corrispondenza esatta per <strong>"${rawQuery}"</strong>, ma ho capito che potresti cercare uno di questi moduli:<br><br>`;
      suggested.forEach((m, idx) => {
        html += `<strong>${idx + 1}.</strong> ${m.title} <em>(${m.category})</em><br>`;
      });
      html += `<br>Se uno di questi è quello giusto, scrivimi il <strong>numero</strong> (da <strong>1</strong> a <strong>${suggested.length}</strong>), altrimenti prova a digitare parole chiave più precise.`;
      rispondiBot(html);
      return;
    }

    // 4. Richiesta esplicita di modulo ma nessun riscontro
    if (/^(richiesta|modulo|moduli|modulistica|modello|verbale)\s+\w+/.test(qNorm)) {
      rispondiBot(
        `ℹ️ Non sono riuscito a individuare il modulo per <strong>"${rawQuery}"</strong>.<br><br>` +
        `Prova a digitare in modo più preciso l'oggetto del modulo (ad esempio: <em>"F24 diplomi"</em>, <em>"nulla osta"</em>, <em>"mancata timbratura"</em>, <em>"rimborso alunni"</em>) oppure consulta le <strong>circolari</strong> e la sezione <strong>Modulistica</strong> sul sito dell'istituto.`
      );
      return;
    }
  }

  return await _prevProcessUserQuerySez08(query);
};
// ============================================================================
// [SEZ-10] CATALOGO MICROSOFT FORMS ISTITUZIONALI (CON AVVISI E DISAMBIGUAZIONE)
// ============================================================================
const microsoftFormsCatalog = [
  {
    id: "FORM_MATURITA",
    titolo: "PRESENTAZIONE DOMANDA ESAMI DI MATURITÀ",
    descrizione: "Form per la presentazione della domanda relativa agli esami di Maturità.",
    avviso: "",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUN0hDQjNaRlIyS0RSWlNFNlRaS0lUSkpXWi4u",
    keywords: ["domanda esami di maturita", "esami di maturita", "domanda maturita", "maturita", "presentazione domanda maturita"]
  },
  {
    id: "FORM_ISCRIZIONI_PRIME",
    titolo: "COMPLETAMENTO ISCRIZIONI CLASSI PRIME",
    descrizione: "Form per il completamento delle iscrizioni alle classi prime.",
    avviso: "",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUQzhNNEZRNEZIR05QQTc3RTlFNFFIUFUxVS4u",
    keywords: ["completamento iscrizioni classi prime", "iscrizioni classi prime", "iscrizioni prime", "classi prime", "completamento iscrizioni"]
  },
  {
    id: "FORM_ELABORATO_COMPORTAMENTO",
    titolo: "CONSEGNA ELABORATO SOSPENSIONE GIUDIZIO PER COMPORTAMENTO",
    descrizione: "Form per la consegna dell'elaborato in caso di sospensione del giudizio per comportamento.",
    avviso: "",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUQ0JVWlkzNlUzSkU5Q1g1S0o4Sk1XVkZRMi4u",
    keywords: ["elaborato sospensione giudizio comportamento", "sospensione giudizio comportamento", "consegna elaborato comportamento", "elaborato comportamento"]
  },
  {
    id: "FORM_RIEPILOGO_ESITI_SOSP_PFI",
    titolo: "SCHEDA RIEPILOGATIVA ESITI ESAMI SOSP. GIUDIZIO / PROVE REC. AMMESSI CON REV. PFI",
    descrizione: "Scheda riepilogativa degli esiti per esami con giudizio sospeso e prove di recupero per alunni ammessi con revisione PFI.",
    avviso: "",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUNlY1UEhOVEM0NURFUTZNQVlKMUE5QUU5NS4u",
    keywords: ["scheda riepilogativa esiti", "esiti sospensione giudizio", "esiti revisione pfi", "riepilogativa esiti pfi", "esiti prove recupero pfi"]
  },
  {
    id: "FORM_ESITI_INTEGRATIVI",
    titolo: "SCHEDA ESITI PROVE ESAMI INTEGRATIVI",
    descrizione: "Scheda per la registrazione/invio degli esiti delle prove relative agli esami integrativi.",
    avviso: "",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUQ0VQWTZQTDRUQTRJVVpJTVMxVThLR1RZSy4u",
    keywords: ["scheda esiti prove esami integrativi", "esiti esami integrativi", "prove esami integrativi", "esiti integrativi"]
  },
  {
    id: "FORM_INSERIMENTO_PROVE_PFI",
    titolo: "INSERIMENTO PROVE DI VERIFICA Giudizio Sospeso / Revisione PFI",
    descrizione: "Form per l'inserimento delle prove di verifica relative a giudizio sospeso o revisione PFI.",
    avviso: "",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUNTlCNThXU1lRTDcwVkNUMlg3UDVIM1dTMC4u",
    keywords: ["inserimento prove di verifica", "prove di verifica giudizio sospeso", "prove di verifica revisione pfi", "prove verifica pfi", "prove giudizio sospeso"]
  },
  {
    id: "FORM_USCITA_DIDATTICA_ORIENTAMENTO",
    titolo: "RICHIESTA DI AUTORIZZAZIONE PER USCITA DIDATTICA ORIENTAMENTO",
    descrizione: "Form per richiedere l'autorizzazione allo svolgimento di un'uscita didattica di orientamento.",
    avviso: "",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUOEFINDRZT0gxWTZIUFJZNDFGNlQwRUFCQi4u",
    keywords: ["autorizzazione uscita didattica orientamento", "uscita didattica orientamento", "richiesta uscita orientamento", "uscita orientamento"]
  },
  {
    id: "FORM_ENTRATA_POST_USCITA_ANT_PERM",
    titolo: "RICHIESTA PERMANENTE ENTRATA POST. / USCITA ANT.",
    descrizione: "Form per la richiesta permanente di entrata posticipata o uscita anticipata.",
    avviso: "",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUQlo2NUQzQ1BCRU9LR1hCNFlYTThOVExKUS4u",
    keywords: ["richiesta permanente entrata posticipata uscita anticipata", "permanente entrata posticipata", "permanente uscita anticipata", "entrata posticipata permanente", "uscita anticipata permanente"]
  },
  {
    id: "FORM_COMUNICAZIONI_INTERNE",
    titolo: "COMUNICAZIONI INTERNE",
    descrizione: "Form per la gestione delle comunicazioni interne.",
    avviso: "🔒 Form utilizzabile <strong>solo dai responsabili di plesso</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUQUdaNDM2N0VNUlJTUzhWMUFTVkxGNTg3Vy4u",
    keywords: ["comunicazioni interne", "comunicazione interna", "form comunicazioni interne"]
  },
  {
    id: "FORM_REGISTRO_DISPOSITIVI_LICEO",
    titolo: "REGISTRO CONSEGNA DISPOSITIVI DIGITALI",
    descrizione: "Registro per la consegna/utilizzo dei dispositivi digitali.",
    avviso: "🔒 Form utilizzabile <strong>solo dai docenti che hanno prenotato e utilizzato i carrelli con PC Sede Liceo</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUQ01BUVdZUTNOWEJINUtXVDlZQ1hOVDhMVC4u",
    keywords: ["registro consegna dispositivi digitali", "consegna dispositivi digitali", "dispositivi digitali liceo", "carrelli pc liceo", "pc sede liceo"]
  },
  {
    id: "FORM_SOSTITUZIONI_DOCENTI",
    titolo: "SOSTITUZIONI DOCENTI ASSENTI",
    descrizione: "Form per la segnalazione/gestione delle sostituzioni dei docenti assenti.",
    avviso: "🔒 Form utilizzabile <strong>solo dai responsabili di plesso</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUODJDMFAyOVlLSjlUODc2MjZEVjNJT1lDUi4u",
    keywords: ["sostituzioni docenti assenti", "sostituzione docenti assenti", "sostituzioni docenti", "docenti assenti"]
  },
  {
    id: "FORM_INGRESSO_ESPERTI_ESTERNI",
    titolo: "RICHIESTA AUTORIZZAZIONE INGRESSO ESPERTI ESTERNI",
    descrizione: "Form per richiedere l'autorizzazione all'ingresso di esperti esterni.",
    avviso: "",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tURFBSNUJPUjQ3U1VFVUtTMkZBU1Q4OEtITC4u",
    keywords: ["autorizzazione ingresso esperti esterni", "ingresso esperti esterni", "esperti esterni", "richiesta esperti esterni"]
  },
  {
    id: "FORM_VISITATORI_LICEO",
    titolo: "REGISTRO VISITATORI PLESSO LICEO",
    descrizione: "Registro per la registrazione dei visitatori presso il plesso Liceo.",
    avviso: "🔒 Form utilizzabile <strong>solo dal personale di portineria Liceo autorizzato</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUN1ZKV1NWSElWV1pEMk4xNlNQUE1SV1VTWi4u",
    keywords: ["registro visitatori plesso liceo", "registro visitatori liceo", "visitatori plesso liceo", "visitatori liceo", "portineria liceo"]
  },
  {
    id: "FORM_USCITA_ANTICIPATA_SALTUARIA",
    titolo: "RICHIESTA USCITA ANTICIPATA SALTUARIA — IIS \"A. Checchi\"",
    descrizione: "Form per la richiesta di uscita anticipata saltuaria presso l'IIS \"A. Checchi\".",
    avviso: "⚠️ <strong>Attenzione — Modulo non più in uso:</strong> da non confondere con il vecchio modulo. Il modulo cartaceo/precedente <strong>non è più utilizzato ed è sostituito da questo form</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUQ1M4WU8wRVdSRlJLOURTRUxLQTRYQ1c5Ni4u",
    keywords: ["richiesta uscita anticipata saltuaria", "uscita anticipata saltuaria", "uscita anticipata", "modulo uscita anticipata saltuaria"]
  },
  {
    id: "FORM_VISITATORI_CENTRALE",
    titolo: "REGISTRO VISITATORI SEDE CENTRALE",
    descrizione: "Registro per la registrazione dei visitatori presso la Sede Centrale.",
    avviso: "🔒 Form utilizzabile <strong>solo per il personale autorizzato di portineria Sede Centrale</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUMUlVSkdLTVVUMUhPQzBCSEk5Vk1PWTFCTC4u",
    keywords: ["registro visitatori sede centrale", "visitatori sede centrale", "visitatori centrale", "portineria sede centrale"]
  },
  {
    id: "FORM_VISITATORI_MODA",
    titolo: "REGISTRO VISITATORI PLESSO MODA E CALZATURIERO",
    descrizione: "Registro per la registrazione dei visitatori presso il plesso Moda e Calzaturiero.",
    avviso: "🔒 Form utilizzabile <strong>solo dal personale autorizzato portineria Moda e Calzaturiero</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUM1Q3Q1hFUVVPUktRUk0wREg3VUxDUUQyQy4u",
    keywords: ["registro visitatori plesso moda e calzaturiero", "registro visitatori moda", "visitatori moda e calzaturiero", "visitatori moda", "portineria moda"]
  },
  {
    id: "FORM_SOSTITUZIONI_SCRUTINI",
    titolo: "SOSTITUZIONI DOCENTI ASSENTI SCRUTINI",
    descrizione: "Form per la gestione delle sostituzioni dei docenti assenti durante gli scrutini.",
    avviso: "🔒 Form utilizzabile <strong>solo dai Responsabili di plesso</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUNDJMVlcyMFFaSU8wUjk5TjhWRFBYRTRaQi4u",
    keywords: ["sostituzioni docenti assenti scrutini", "sostituzioni scrutini", "docenti assenti scrutini", "sostituzione scrutini"]
  },
  {
    id: "FORM_COMUNICAZIONI_USCITE_DIDATTICHE",
    titolo: "COMUNICAZIONI USCITE DIDATTICHE",
    descrizione: "Form per le comunicazioni relative alle uscite didattiche.",
    avviso: "🔒 Form <strong>riservato all'Ufficio Amministrativo</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUQjFXVUNKMlRJWlVFSjlYWkdXRUc3TDc2Ni4u",
    keywords: ["comunicazioni uscite didattiche", "comunicazione uscite didattiche", "uscite didattiche ufficio amministrativo"]
  },
  {
    id: "FORM_INSERIMENTO_PEI",
    titolo: "INSERIMENTO DOCUMENTI PEI",
    descrizione: "Form per l'inserimento dei documenti relativi al PEI (Piano Educativo Individualizzato).",
    avviso: "",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLpi1rwVX-_lNgYcE2uvkPlBUODVNN1g2UTFCVEFGUDNBOFY0QktMQTZVTC4u",
    keywords: ["inserimento documenti pei", "documenti pei", "inserimento pei", "pei"]
  },
  {
    id: "FORM_ASSENZA_IMPEGNI_COLLEGIALI",
    titolo: "COMUNICAZIONE ASSENZA IMPEGNI COLLEGIALI",
    descrizione: "Form per comunicare l'assenza agli impegni collegiali.",
    avviso: "",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLgNtJA83Pw9CtpaEz7jdg3VUM1hLWFpCMUg2STFQTEhMN1dPSzhIQ1g3Ti4u",
    keywords: ["comunicazione assenza impegni collegiali", "assenza impegni collegiali", "impegni collegiali", "assenza collegiali"]
  },
  {
    id: "FORM_ATTESTATI_ORIENTAMENTO",
    titolo: "Invio Attestati Attività di Orientamento",
    descrizione: "Form per l'invio degli attestati relativi alle attività di orientamento.",
    avviso: "",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLgt2vFjV6s5GqRAs33LvlnxUQkMwU1pQODJCOE9ZREtOVjZRWVFMTzFSUS4u",
    keywords: ["invio attestati attivita di orientamento", "attestati attivita orientamento", "attestati orientamento", "invio attestati orientamento"]
  },
  {
    id: "FORM_ATTESTATI_CREDITO_SCOLASTICO",
    titolo: "Invio attestati e certificazioni per attribuzione credito scolastico",
    descrizione: "Form per l'invio di attestati e certificazioni utili all'attribuzione del credito scolastico.",
    avviso: "",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLgt2vFjV6s5GqRAs33LvlnxURUFFS1BYNzNFTTRaWlZWMjNaTElXQVFWVC4u",
    keywords: ["invio attestati e certificazioni credito scolastico", "attestati credito scolastico", "certificazioni credito scolastico", "attribuzione credito scolastico", "credito scolastico"]
  }
];

function formatMicrosoftFormCard(formItem) {
  const warningHtml = formItem.avviso
    ? `<br><div style="margin-top:10px;padding:9px 12px;background:#fefce8;border-left:4px solid #eab308;border-radius:6px;font-size:0.92em;color:#713f12;">${formItem.avviso}</div>`
    : "";

  return (
    `📝 <strong>${formItem.titolo}</strong><br><br>` +
    `${formItem.descrizione}<br><br>` +
    `👉 <a href='${formItem.url}' target='_blank' rel='noopener noreferrer' style='background: #1e3a8a; color: white; padding: 8px 14px; border-radius: 6px; display: inline-block; text-decoration: none; font-weight: bold;'>🔗 Apri il Form</a>` +
    warningHtml
  );
}

function normalizeFormCatalogToken(str) {
  return (typeof normalizeFormText === "function" ? normalizeFormText(str || "") : (str || "").toLowerCase())
    .replace(/[èé]/g, "e")
    .replace(/[àá]/g, "a")
    .replace(/[ìí]/g, "i")
    .replace(/[òó]/g, "o")
    .replace(/[ùú]/g, "u")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function searchMicrosoftFormsCatalog(cleanQuery) {
  const q = normalizeFormCatalogToken(cleanQuery);
  if (!q) return [];

  const stopWords = new Set([
    "form", "modulo", "moduli", "link", "apri", "compila", "compilare", "invia", "inviare",
    "richiesta", "richiedere", "comunicazione", "comunicare", "per", "di", "del", "della",
    "dello", "dei", "delle", "da", "dal", "dalla", "in", "su", "sul", "sulla", "a", "ad",
    "il", "lo", "la", "i", "gli", "le", "un", "uno", "una", "mi", "serve", "vorrei", "dove", "trovo"
  ]);

  const tokens = q.split(" ").filter(t => t && t.length >= 2 && !stopWords.has(t));
  if (tokens.length === 0) return [];

  // Controllo prioritario su frasi chiave specifiche per evitare confusioni tra form simili
  const specificRules = [
    {
      test: /\bscrutin[io]\b.*\bsostituzion|\bsostituzion.*\bscrutin[io]\b/,
      ids: ["FORM_SOSTITUZIONI_SCRUTINI"]
    },
    {
      test: /\bsostituzion/,
      ids: ["FORM_SOSTITUZIONI_DOCENTI", "FORM_SOSTITUZIONI_SCRUTINI"]
    },
    {
      test: /\bvisitator|\bportineria/,
      ids: ["FORM_VISITATORI_LICEO", "FORM_VISITATORI_CENTRALE", "FORM_VISITATORI_MODA"]
    },
    {
      test: /\buscita\s+didattica\s+orientamento|\borientamento\b.*\buscita/,
      ids: ["FORM_USCITA_DIDATTICA_ORIENTAMENTO"]
    },
    {
      test: /\bcomunicazion[ei]\s+uscite\s+didattiche|\bufficio\s+amministrativo\b.*\buscite/,
      ids: ["FORM_COMUNICAZIONI_USCITE_DIDATTICHE"]
    },
    {
      test: /\buscite\s+didattiche|\buscita\s+didattica/,
      ids: ["FORM_USCITA_DIDATTICA_ORIENTAMENTO", "FORM_COMUNICAZIONI_USCITE_DIDATTICHE"]
    },
    {
      test: /\bsaltuar/,
      ids: ["FORM_USCITA_ANTICIPATA_SALTUARIA"]
    },
    {
      test: /\bpermanent.*\b(entrata|uscita)|\b(entrata|uscita).*\bpermanent/,
      ids: ["FORM_ENTRATA_POST_USCITA_ANT_PERM"]
    },
    {
      test: /\besami\s+integrativ|\bintegrativ/,
      ids: ["FORM_ESITI_INTEGRATIVI"]
    },
    {
      test: /\bcredito\s+scolastic/,
      ids: ["FORM_ATTESTATI_CREDITO_SCOLASTICO"]
    },
    {
      test: /\battestat.*orientament|\borientament.*attestat/,
      ids: ["FORM_ATTESTATI_ORIENTAMENTO"]
    }
  ];

  for (const rule of specificRules) {
    if (rule.test.test(q)) {
      return rule.ids
        .map(id => microsoftFormsCatalog.find(item => item.id === id))
        .filter(Boolean);
    }
  }

  const scored = [];
  for (const item of microsoftFormsCatalog) {
    const kws = (item.keywords || []).map(k => normalizeFormCatalogToken(k));
    const pool = normalizeFormCatalogToken(`${item.titolo} ${item.descrizione} ${item.avviso} ${kws.join(" ")}`);
    const poolTokens = new Set(pool.split(" ").filter(Boolean));

    let hits = 0;
    for (const tok of tokens) {
      if (poolTokens.has(tok) || pool.includes(tok)) {
        hits++;
      }
    }

    if (hits > 0) {
      scored.push({
        item,
        score: hits / tokens.length,
        hits
      });
    }
  }

  scored.sort((a, b) => b.score - a.score || b.hits - a.hits);

  const strong = scored.filter(s => s.score >= 0.65 || s.hits >= 2).map(s => s.item);
  if (strong.length > 0) return strong;

  return scored.filter(s => s.score >= 0.4).map(s => s.item);
}

function openFormDisambiguationMenu(matches, rawQuery) {
  if (typeof activeTopicContext !== "undefined") {
    activeTopicContext = {
      candidates: matches.map((m, idx) => ({
        label: m.titolo,
        matchWords: [
          String(idx + 1),
          ...normalizeFormCatalogToken(`${m.titolo} ${(m.keywords || []).join(" ")}`).split(" ").filter(w => w.length >= 3)
        ],
        responses: [formatMicrosoftFormCard(m)]
      }))
    };
  }

  let html = `🤔 Ho trovato <strong>${matches.length} form Microsoft</strong> collegati a <strong>"${rawQuery}"</strong>. Quale ti serve?<br><br>`;
  matches.forEach((m, idx) => {
    html += `<strong>${idx + 1}.</strong> ${m.titolo}<br>`;
  });
  html += `<br>Scrivimi il <strong>numero</strong> (da <strong>1</strong> a <strong>${matches.length}</strong>) per aprire il link.`;
  return html;
}

const _prevProcessUserQuerySez10 = typeof processUserQuery === "function" ? processUserQuery : null;

if (_prevProcessUserQuerySez10) {
  processUserQuery = async function(query) {
    const rawQuery = (query || "").trim();
    const cleanQuery = typeof normalizeBasic === "function" ? normalizeBasic(rawQuery) : rawQuery.toLowerCase();
    const qNorm = normalizeFormCatalogToken(cleanQuery);

    const isInActiveContext = typeof activeTopicContext !== "undefined" && Boolean(activeTopicContext);
    const isInArgoStep = typeof argoConversationStep !== "undefined" && Boolean(argoConversationStep);
    const isRoleOrPersonQuery = /^(responsabil[ei]|referent[ei]|chi\s+e|chi\s+sono)\b/.test(qNorm);

    if (qNorm && !isInActiveContext && !isInArgoStep && !isRoleOrPersonQuery) {
      const formMatches = searchMicrosoftFormsCatalog(cleanQuery);

      // Se l'utente chiede esplicitamente un "form" (o una voce chiara dei 22 form)
      const explicitFormIntent = /\b(form|microsoft\s+forms|link\s+form)\b/.test(qNorm);

      if (formMatches.length === 1 && (explicitFormIntent || formMatches[0].keywords.some(k => {
        const kn = normalizeFormCatalogToken(k);
        return kn.length >= 6 && qNorm.includes(kn);
      }))) {
        const cardHtml = formatMicrosoftFormCard(formMatches[0]);
        if (typeof rispondiBot === "function") {
          rispondiBot(cardHtml);
          return;
        }
        return cardHtml;
      }

      if (formMatches.length > 1 && explicitFormIntent) {
        const menuHtml = openFormDisambiguationMenu(formMatches, rawQuery);
        if (typeof rispondiBot === "function") {
          rispondiBot(menuHtml);
          return;
        }
        return menuHtml;
      }

      // Se ci sono sia form Microsoft sia moduli PDF/Word in siteModulesArchive (senza richiesta esplicita del tipo di file)
      const pdfMatches = typeof searchSiteModulesArchive === "function"
        ? (() => {
            const res = searchSiteModulesArchive(cleanQuery);
            return res.exact.length > 0 ? res.exact : res.suggested;
          })()
        : [];

      if (formMatches.length > 0 && pdfMatches.length > 0 && !explicitFormIntent) {
        const combinedCandidates = [];

        formMatches.forEach(fm => {
          combinedCandidates.push({
            label: `Form Microsoft: ${fm.titolo}`,
            matchWords: [
              String(combinedCandidates.length + 1),
              "form",
              ...normalizeFormCatalogToken(fm.titolo).split(" ").filter(w => w.length >= 3)
            ],
            responses: [formatMicrosoftFormCard(fm)]
          });
        });

        pdfMatches.forEach(pm => {
          combinedCandidates.push({
            label: `Modulo / Documento: ${pm.title}`,
            matchWords: [
              String(combinedCandidates.length + 1),
              "modulo",
              "pdf",
              ...normalizeFormCatalogToken(pm.title).split(" ").filter(w => w.length >= 3)
            ],
            responses: [typeof formatSiteModuleCard === "function" ? formatSiteModuleCard(pm, cleanQuery) : pm.url]
          });
        });

        if (combinedCandidates.length > 1 && typeof activeTopicContext !== "undefined") {
          activeTopicContext = { candidates: combinedCandidates };
          let html = `🤔 Su <strong>"${rawQuery}"</strong> ho trovato sia <strong>form Microsoft</strong> sia <strong>moduli/documenti</strong>. Quale ti serve?<br><br>`;
          combinedCandidates.forEach((c, idx) => {
            const icon = c.label.startsWith("Form Microsoft:") ? "📝" : "📄";
            html += `<strong>${idx + 1}.</strong> ${icon} ${c.label}<br>`;
          });
          html += `<br>Scrivimi il <strong>numero</strong> corrispondente (da <strong>1</strong> a <strong>${combinedCandidates.length}</strong>).`;
          if (typeof rispondiBot === "function") {
            rispondiBot(html);
            return;
          }
          return html;
        }
      }

      if (formMatches.length === 1) {
        const cardHtml = formatMicrosoftFormCard(formMatches[0]);
        if (typeof rispondiBot === "function") {
          rispondiBot(cardHtml);
          return;
        }
        return cardHtml;
      }

      if (formMatches.length > 1) {
        const menuHtml = openFormDisambiguationMenu(formMatches, rawQuery);
        if (typeof rispondiBot === "function") {
          rispondiBot(menuHtml);
          return;
        }
        return menuHtml;
      }
    }

    return await _prevProcessUserQuerySez10(query);
  };
}
