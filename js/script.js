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
    "verifica": "📖 **Verifica:** Controllo o prova volta ad accertare la correttezza, il funzionamento o il livello di apprendimento raggiunto.",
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

const schoolDocuments = [
  {
    "title": "MLOL Scuola - Guida Utente",
    "category": "MLOL / Biblioteca Digitale",
    "url": "https://www.istitutochecchi.edu.it/download/812/mlol/3277/mlol-scuola-guida-utente.pdf"
  },
  {
    "title": "Guida per ottenere credenziali MLOL Scuola",
    "category": "MLOL / Biblioteca Digitale",
    "url": "https://www.istitutochecchi.edu.it/download/812/mlol/5488/guida-per-ottenere-credenziali-mlol-scuola.pdf"
  },
  {
    "title": "Prime informazioni per i docenti a.s. 26-27",
    "category": "Guide nuovi docenti",
    "url": "https://www.istitutochecchi.edu.it/wp-content/uploads/2026/07/Prime-informazioni-per-i-docenti-a.s.-26-27.pdf"
  },
  {
    "title": "Check list per i docenti a.s. 26-27",
    "category": "Guide nuovi docenti",
    "url": "https://www.istitutochecchi.edu.it/wp-content/uploads/2026/07/Check-list-per-i-docenti-a.s.-26-27.pdf"
  },
  {
    "title": "Vademecum per i docenti a.s. 26-27",
    "category": "Guide nuovi docenti",
    "url": "https://www.istitutochecchi.edu.it/wp-content/uploads/2026/07/Vademecum-per-i-docenti-a.s.-26-27.pdf"
  },
  {
    "title": "Presa di servizio (modulo PDF editabile)",
    "category": "Presa di servizio",
    "url": "https://www.istitutochecchi.edu.it/wp-content/uploads/2026/07/presa-di-servizio-1-1.pdf"
  },
  {
    "title": "Procedura compilazione e invio presa di servizio A.S. 2026-27",
    "category": "Presa di servizio",
    "url": "https://www.istitutochecchi.edu.it/wp-content/uploads/2026/08/Procedura-compilazione-e-invio-presa-di-servizio-A.S.-2026-27.pdf"
  },
  {
    "title": "Relazione Finale Formazione Base Sicurezza",
    "category": "Salute e sicurezza",
    "url": "https://www.istitutochecchi.edu.it/wp-content/uploads/2026/10/1-Relazione.-F.BASE-NEOASSUNTO.doc"
  },
  {
    "title": "Verbale assemblea di classe studenti editabile",
    "category": "Modulistica studenti",
    "url": "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2939/verbale-assemblea-di-classe-studenti-editabile.pdf"
  },
  {
    "title": "Richiesta assemblea istituto",
    "category": "Modulistica studenti",
    "url": "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2940/richiesta_assemblea_istituto.pdf"
  },
  {
    "title": "Modello verbale assemblea di istituto",
    "category": "Modulistica studenti",
    "url": "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2943/modello-verbale-assemblea-di-istituto-2.pdf"
  },
  {
    "title": "Indicazioni richiesta assemblea di istituto",
    "category": "Modulistica studenti",
    "url": "https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2942/indicazioni-richiesta-assemblea-di-istituto.pdf"
  }
];

const schoolOrganizationDocs = [
  {
    "id": "ORG_26_27_COMPLETO",
    "title": "Organigramma a.s. 2026-2027 (Completo)",
    "url": "https://www.istitutochecchi.edu.it/download/821/organigramma/7168/organigramma-26-27-completo.pdf"
  },
  {
    "id": "COORDINATORI_DIPARTIMENTO_26_27",
    "title": "Coordinatori di Dipartimento a.s. 2026-2027",
    "url": "https://www.istitutochecchi.edu.it/download/821/organigramma/7167/coordinatori-dipartimento-a-s-26-27.pdf"
  },
  {
    "id": "COORDINATORI_CLASSE_ED_CIVICA_26_27",
    "title": "Coordinatori di Classe ed Educazione Civica a.s. 2026-2027",
    "url": "https://www.istitutochecchi.edu.it/download/821/organigramma/7169/coordinatori-di-classe-ed-civica-a-s-2026-2027.pdf"
  },
  {
    "id": "TUTOR_FSL_26_27",
    "title": "Tutor FSL a.s. 2026-2027",
    "url": "https://www.istitutochecchi.edu.it/download/821/organigramma/7166/tutor-fsl-2026-2027.pdf"
  },
  {
    "id": "ORG_GENERALE_ISTITUTO",
    "title": "Organigramma Generale dell'Istituto",
    "url": "https://www.istitutochecchi.edu.it/download/821/organigramma/3339/org_ist_organigramma-generale-dellistituto.pdf"
  },
  {
    "id": "FUNZIONIGRAMMA_25_26",
    "title": "Funzionigramma A. Checchi con nominativi a.s. 2025-2026",
    "url": "https://www.istitutochecchi.edu.it/download/821/organigramma/5730/funzionigramma-a-checchi-con-nominativi-a-s-2025-2026.pdf"
  },
  {
    "id": "CV_PELLITTERI_GENNY",
    "title": "Curriculum Vitae — Dirigente Scolastica Prof.ssa Genny Pellitteri",
    "url": "https://www.istitutochecchi.edu.it/download/821/organigramma/3336/cv-pellitteri-genny.pdf"
  }
];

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

function normalizeBasic(str) {
  return (str || "")
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/[èé]/g, "e")
    .replace(/[àá]/g, "a")
    .replace(/[ìí]/g, "i")
    .replace(/[òó]/g, "o")
    .replace(/[ùú]/g, "u")
    .replace(/^[?.,!]+|[?.,!]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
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

function getAllFormFaqs() {
  return appConfig.faqs.filter(f => f.id.startsWith("FORM_") || f.type === "form");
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

function gestisciOrganigramma(cleanQuery) {
  const q = normalizeFormText(cleanQuery);

  if (/\b(cv|curriculum)\b/.test(q) && /\b(pellitteri|dirigente|preside)\b/.test(q)) {
    return formatOrgDocsHtml(
      [schoolOrganizationDocs[6]],
      "📄 Ecco il <strong>CV della Dirigente Scolastica</strong>:"
    );
  }

  if (/\b(fsl|tutor)\b/.test(q)) {
    return formatOrgDocsHtml(
      [schoolOrganizationDocs[3]],
      "👥 Ecco il documento sui <strong>Tutor FSL (a.s. 2026-2027)</strong>:"
    );
  }

  if (/\b(dipartimento|dipartimenti)\b/.test(q)) {
    return formatOrgDocsHtml(
      [schoolOrganizationDocs[1]],
      "🗂️ Ecco l'elenco dei <strong>Coordinatori di Dipartimento (a.s. 2026-2027)</strong>:"
    );
  }

  if (/\b(educazione\s+civica|ed\s+civica|coordinatori\s+di\s+classe|coordinatore\s+di\s+classe)\b/.test(q)) {
    return formatOrgDocsHtml(
      [schoolOrganizationDocs[2]],
      "🏫 Ecco l'elenco dei <strong>Coordinatori di Classe ed Educazione Civica (a.s. 2026-2027)</strong>:"
    );
  }

  if (/\bcoordinatori\b/.test(q)) {
    return formatOrgDocsHtml(
      [schoolOrganizationDocs[1], schoolOrganizationDocs[2]],
      "📋 Ecco i documenti sui <strong>Coordinatori (a.s. 2026-2027)</strong>:"
    );
  }

  if (/\bfunzionigramma\b/.test(q)) {
    return formatOrgDocsHtml(
      [schoolOrganizationDocs[5], schoolOrganizationDocs[0]],
      "📑 Ecco il <strong>Funzionigramma</strong> e l'<strong>Organigramma aggiornato</strong>:"
    );
  }

  if (/\borganigramma\b/.test(q)) {
    return formatOrgDocsHtml(
      [schoolOrganizationDocs[0], schoolOrganizationDocs[4], schoolOrganizationDocs[5]],
      "🏛️ Ecco i documenti dell'<strong>Organigramma dell'IIS \"Arturo Checchi\"</strong>:"
    );
  }

  return null;
}

function buildAssembleaClassePrompt() {
  const formFaq = appConfig.faqs.find(f => f.id === "FORM_ASSEMBLEA_CLASSE");
  const verbaleDoc = schoolDocuments.find(d =>
    normalizeFormText(d.title).includes("verbale assemblea di classe")
  );
  if (!formFaq || !verbaleDoc) return null;

  activeTopicContext = {
    candidates: [
      {
        label: "Richiesta Assemblea di Classe (Modulo digitale / Form)",
        matchWords: ["form", "digitale", "richiesta", "compilare", "1"],
        faqId: "FORM_ASSEMBLEA_CLASSE"
      },
      {
        label: `${verbaleDoc.title} (PDF)`,
        matchWords: ["verbale", "pdf", "scaricare", "studenti", "2"],
        responses: [
          `📄 Ecco il modulo **${verbaleDoc.title}**:<br><br>` +
          `👉 <a href='${verbaleDoc.url}' target='_blank' style='background: #1e3a8a; color: white; padding: 8px 14px; border-radius: 6px; display: inline-block; text-decoration: none; font-weight: bold;'>📥 Scarica / Apri ${verbaleDoc.title}</a>`
        ]
      }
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

  if (/\b(form|modulo\s+digitale|verbale)\b/.test(q)) {
    return null;
  }

  return buildAssembleaClassePrompt();
}

function valutaSimilitudiniPrimaDiRispondere(cleanQuery) {
  const q = normalizeFormText(cleanQuery);

  if (/\b(piano\s+(di\s+)?lavoro|piano\s+annuale)\b/.test(q) && !/\b(liceo|ite|itt|ipia|prime)\b/.test(q)) {
    activeTopicContext = {
      candidates: [
        {
          label: "Piano di Lavoro Annuale Docenti Indirizzo Liceo, ITE e ITT",
          matchWords: ["liceo", "ite", "itt", "1"],
          faqId: "FORM_PIANO_LAVORO_LICEO"
        },
        {
          label: "Piano di Lavoro Annuale Docenti IPIA e Classi Prime ITE/ITT",
          matchWords: ["ipia", "prime", "2"],
          faqId: "FORM_PIANO_LAVORO_IPIA"
        }
      ]
    };
    return (
      `📋 Ci sono <strong>due moduli</strong> per il Piano di Lavoro Annuale. Quale ti serve?<br><br>` +
      `<strong>1.</strong> Docenti Indirizzo Liceo, ITE e ITT<br>` +
      `<strong>2.</strong> Docenti IPIA e Classi Prime ITE/ITT<br><br>` +
      `Scrivimi <strong>1</strong> oppure <strong>2</strong>.`
    );
  }

  if (/\bassemblea\b/.test(q) && !/\b(classe|istituto|verbale|form)\b/.test(q)) {
    const docRichiestaIst = schoolDocuments.find(d => d.title === "Richiesta assemblea istituto");
    const docVerbaleIst = schoolDocuments.find(d => d.title === "Modello verbale assemblea di istituto");
    const docIndicazioniIst = schoolDocuments.find(d => d.title === "Indicazioni richiesta assemblea di istituto");
    const classePrompt = buildAssembleaClassePrompt();

    activeTopicContext = {
      candidates: [
        {
          label: "Assemblea di classe (Form digitale o PDF verbale)",
          matchWords: ["classe", "1"],
          responses: [classePrompt || ""]
        },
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

    return (
      `🗣️ Per <strong>assemblea</strong>, a quale tipologia ti riferisci?<br><br>` +
      `<strong>1.</strong> Assemblea di classe<br>` +
      `<strong>2.</strong> Assemblea di istituto<br><br>` +
      `Scrivimi <strong>1</strong> oppure <strong>2</strong>.`
    );
  }

  if (/\b(passaggio|trasferimento|cambiare|cambio)\b/.test(q) && !/\b(indirizzo|sezione|istituto|scuola|posti|disponibilita)\b/.test(q)) {
    activeTopicContext = {
      candidates: [
        {
          label: "Passaggio interno a diverso indirizzo di studio o sezione",
          matchWords: ["interno", "indirizzo", "sezione", "1"],
          faqId: "FORM_PASSAGGIO_INDIRIZZO"
        },
        {
          label: "Trasferimento da altro istituto (verifica disponibilità posti)",
          matchWords: ["trasferimento", "altro", "istituto", "scuola", "posti", "2"],
          faqId: "FORM_TRASFERIMENTO_ISTITUTO"
        }
      ]
    };

    return (
      `🔄 Per darti il modulo esatto, a quale situazione ti riferisci?<br><br>` +
      `<strong>1.</strong> Passaggio interno a diverso indirizzo di studio o sezione<br>` +
      `<strong>2.</strong> Trasferimento da altro istituto (verifica disponibilità posti)<br><br>` +
      `Scrivimi <strong>1</strong> oppure <strong>2</strong>.`
    );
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

function processUserQuery(query) {
  const cleanQuery = normalizeBasic(query);
  if (!cleanQuery) return;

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
      if (chosen.faqId) {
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

  const rispostaOrganigramma = gestisciOrganigramma(cleanQuery);
  if (rispostaOrganigramma) {
    rispondiBot(rispostaOrganigramma);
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

  const matchedDocs = searchSchoolDocumentsIndex(cleanQuery);
  if (matchedDocs.length > 0) {
    rispondiBot(formatSchoolDocumentsHtml(matchedDocs, cleanQuery));
    return;
  }

  if (appConfig.dictionary && appConfig.dictionary[cleanQuery]) {
    rispondiBot(appConfig.dictionary[cleanQuery]);
    return;
  }

  rispondiBot("🤖 Non ho trovato un riscontro certo su questa richiesta. Prova a riformularla in modo più specifico.");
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

  const btnObj = appConfig.quickButtons.find(b => b.id === actionId);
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
  if (!container) return;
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
