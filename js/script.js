// ============================================================================
// [SEZ-01] CONFIGURAZIONE PRINCIPALE, PULSANTI RAPIDI E FAQ ISTITUTO
// ============================================================================
const appConfig = {
  botName: "Arturo",
  schoolName: "I.I.S. Arturo Checchi - Fucecchio",
  schoolCode: "SG19005",
  quickButtons: [
    { id: "MICROSOFT365", label: "Moduli Digitali (Form)", icon: "📋" },
    { id: "ARGO", label: "Argo / didUP", icon: "📲" },
    { id: "MODULISTICA", label: "Modulistica Sito", icon: "📄" },
    { id: "ORARI", label: "Orari e Sedi", icon: "🏫" },
    { id: "CONTATTI", label: "Contatti e Segreteria", icon: "📞" }
  ],
  faqs: [
    {
      id: "CHI_SEI",
      label: "Chi sei / Presentazione",
      keywords: [
        "chi sei", "chi sei tu", "come ti chiami", "como ti chiami", "como ti ciami",
        "come ti presenti", "cosa fai", "cosa sai fare", "presentati", "arturo"
      ],
      responses: [
        "👋 Ciao! Sono <strong>Arturo</strong>, l'assistente virtuale dell'<strong>I.I.S. Arturo Checchi</strong> di Fucecchio.<br><br>" +
        "Posso aiutarti a trovare rapidamente:<br>" +
        "• 📋 <strong>Moduli digitali Microsoft Forms</strong> (ferie, permessi, guasti, reset password, assemblee, ecc.)<br>" +
        "• 📄 <strong>Modulistica ufficiale del sito</strong> per docenti, personale ATA, studenti e famiglie<br>" +
        "• 📲 <strong>Guide per il Registro Elettronico Argo / didUP</strong> (SPID, credenziali, giustificazioni)<br>" +
        "• 🏫 <strong>Informazioni su sedi, orari, segreteria, organigramma e calcoli/ricerche rapide</strong>."
      ]
    },
    {
      id: "SEDI_ORARI",
      label: "Sedi e Orari dell'Istituto",
      keywords: [
        "sedi", "sede", "indirizzo", "indirizzi", "dove si trova", "plesso", "plessi",
        "sede centrale", "moda", "calzaturiero", "liceo", "orario lezioni", "orari"
      ],
      responses: [
        "🏫 <strong>Sedi dell'I.I.S. Arturo Checchi (Fucecchio - FI):</strong><br><br>" +
        "• <strong>Sede Centrale (Tecnico / Professionale / Uffici):</strong> Viale Gramsci, 75 — 50054 Fucecchio (FI)<br>" +
        "• <strong>Plesso Liceo:</strong> Piazza Vittorio Veneto — Fucecchio (FI)<br>" +
        "• <strong>Plesso Moda e Calzaturiero:</strong> Via Padre Checchi — Fucecchio (FI)<br><br>" +
        "👉 Per il quadro orario aggiornato delle campanelle e delle singole classi consulta la sezione dedicata sul sito ufficiale: " +
        "<a href='https://www.istitutochecchi.edu.it' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>www.istitutochecchi.edu.it</a>."
      ]
    },
    {
      id: "CONTATTI_SEGRETERIA",
      label: "Contatti, Telefono, Email e PEC",
      keywords: [
        "contatti", "telefono", "numero di telefono", "email", "mail", "pec",
        "segreteria", "orario segreteria", "sportello segreteria", "codice meccanografico"
      ],
      responses: [
        "📞 <strong>Contatti Ufficiali I.I.S. Arturo Checchi:</strong><br><br>" +
        "• <strong>Telefono Centralino / Segreteria:</strong>  +39 0571 20889 / 22292<br>" +
        "• <strong>Email:</strong> <code> FIIS00300C@istruzione.it </code><br>" +
        "• <strong>PEC:</strong> <code> FIIS00300C@pec.istruzione.it</code><br>" +
        "• <strong>Codice Meccanografico:</strong> <code>FIIS00300C</code> · <strong>Codice Scuola Argo:</strong> <code>sg19005</code><br>" +
        "• <strong>Sito Web:</strong> <a href='https://www.istitutochecchi.edu.it' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>www.istitutochecchi.edu.it</a>"
      ]
    },
    {
      id: "ORIENTAMENTO_OPENDAY",
      label: "Orientamento e Open Day 2026-2027",
      keywords: [
        "orientamento", "open day", "openday", "iscrizioni", "indirizzi di studio",
        "scuola aperta", "visitare la scuola"
      ],
      responses: [
        "🎓 <strong>Orientamento e Open Day a.s. 2026–2027:</strong><br><br>" +
        "Puoi consultare le date degli Open Day, i laboratori aperti e le informazioni su tutti gli indirizzi di studio (Licei, Tecnici, Professionali) nella pagina dedicata:<br><br>" +
        "👉 <a href='https://www.istitutochecchi.edu.it/orientamento-2026-2027/' target='_blank' style='background:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:6px;display:inline-block;text-decoration:none;font-weight:bold;'>🧭 Vai alla pagina Orientamento 2026–2027</a>"
      ]
    },
    {
      id: "FORM_SPORTELLO_DIDATTICO",
      label: "Sportello Didattico / Recupero",
      keywords: [
        "sportello didattico", "sportello", "prenotazione sportello", "recupero",
        "sportello studenti", "lezioni di recupero"
      ],
      responses: [
        "📚 <strong>Sportello Didattico (attivo dal 16/11/2026):</strong><br><br>" +
        "Gli studenti possono prenotare gli sportelli didattici di recupero/potenziamento tramite l'apposito modulo digitale o secondo le modalità indicate nelle circolari interne.<br><br>" +
        "👉 <a href='https://www.istitutochecchi.edu.it/circolari/' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Consulta le Circolari sullo Sportello Didattico</a>"
      ]
    },
    {
      id: "MICROSOFT365",
      label: "Moduli Digitali (Microsoft Forms)",
      keywords: [
        "moduli digitali", "microsoft forms", "elenco moduli",
        "tutti i moduli", "moduli online", "microsoft 365"
      ],
      responses: ["__RENDER_ALL_FORMS__"]
    }
  ]
};

// ============================================================================
// [SEZ-02] ELENCO MODULI DIGITALI (MICROSOFT FORMS) E RISORSE RAPIDE
// ============================================================================
const digitalFormsCatalog = [
  {
    id: "FORM_RESET_PASSWORD",
    title: "Reset Password / Recupero Credenziali Microsoft 365 & Teams",
    category: "Supporto IT · Studenti e Docenti",
    keywords: [
      "reset password", "password teams", "password microsoft", "password office",
      "credenziali teams", "account scolastico", "password dimenticata teams"
    ],
    description: "Modulo per richiedere il ripristino della password dell'account scolastico @istitutochecchi.edu.it.",
    url: "https://forms.office.com/e/reset-password-checchi"
  },
  {
    id: "FORM_SEGNALAZIONE_GUASTI",
    title: "Segnalazione Guasti Tecnici / Informatici e Manutenzione",
    category: "Supporto IT e Logistica · Personale",
    keywords: [
      "guasto", "guasti", "segnalazione guasti", "pc rotto", "lim non funziona",
      "proiettore", "stampante", "assistenza tecnica", "manutenzione"
    ],
    description: "Modulo per segnalare guasti a PC, LIM/Monitor interattivi, rete, stampanti o arredi nei plessi.",
    url: "https://forms.office.com/e/segnalazione-guasti-checchi"
  },
  {
    id: "FORM_ASSEMBLEA_CLASSE",
    title: "Richiesta Assemblea di Classe (Studenti)",
    category: "Studenti · Rappresentanti",
    keywords: [
      "richiesta assemblea di classe", "assemblea di classe", "form assemblea classe"
    ],
    description: "Modulo digitale per la richiesta mensile di assemblea di classe da parte dei rappresentanti.",
    url: "https://forms.office.com/e/1YvNAhvTFR"
  },
  {
    id: "FORM_ESPERTI_ESTERNI",
    title: "Richiesta Autorizzazione Ingresso Esperti Esterni",
    category: "Docenti · Progetti",
    keywords: [
      "esperti esterni", "ingresso esperti esterni", "autorizzazione esperti esterni",
      "ospite esterno", "relatore esterno"
    ],
    description: "Modulo digitale per richiedere l'autorizzazione all'ingresso di esperti esterni per attività didattiche.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tURFBSNUJPUjQ3U1VFVUtTMkZBU1Q4OEtITC4u"
  },
  {
    id: "FORM_ESAMI_MATURITA",
    title: "Presentazione Domanda Esami di Maturità",
    category: "Studenti e Segreteria · Esami di Stato",
    keywords: [
      "domanda esami maturita", "domanda maturita", "esami di maturita",
      "presentazione domanda esami", "iscrizione esame di stato", "domanda esame di stato"
    ],
    description: "Modulo digitale ufficiale per la presentazione della domanda agli Esami di Stato / Maturità.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUN0hDQjNaRlIyS0RSWlNFNlRaS0lUSkpXWi4u"
  },
  {
    id: "FORM_COMPLETAMENTO_ISCRIZIONI_PRIME",
    title: "Completamento Iscrizioni Classi Prime",
    category: "Famiglie · Iscrizioni",
    keywords: [
      "completamento iscrizioni", "completamento iscrizioni classi prime",
      "perfezionamento iscrizione", "iscrizioni classi prime form"
    ],
    description: "Modulo digitale per il completamento/perfezionamento delle iscrizioni alle classi prime.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUQzhNNEZRNEZIR05QQTc3RTlFNFFIUFUxVS4u"
  },
  {
    id: "FORM_ELABORATO_COMPORTAMENTO",
    title: "Consegna Elaborato Sospensione Giudizio per Comportamento",
    category: "Studenti · Valutazione e Recupero",
    keywords: [
      "consegna elaborato", "elaborato comportamento", "sospensione giudizio comportamento",
      "elaborato sospensione giudizio", "voto condotta elaborato"
    ],
    description: "Modulo digitale per la consegna dell'elaborato relativo alla sospensione del giudizio per comportamento.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUQ0JVWlkzNlUzSkU5Q1g1S0o4Sk1XVkZRMi4u"
  },
  {
    id: "FORM_ESITI_SOSPENSIONE_PFI",
    title: "Scheda Riepilogativa Esiti Esami Sospensione Giudizio / Prove Recupero PFI",
    category: "Docenti · Scrutini ed Esami",
    keywords: [
      "scheda riepilogativa esiti", "esiti esami sospensione giudizio",
      "esiti prove recupero", "esiti revisione pfi", "scheda esiti giudizio sospeso"
    ],
    description: "Modulo per l'inserimento della scheda riepilogativa degli esiti degli esami di sospensione giudizio e prove di recupero ammessi con revisione PFI.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUNlY1UEhOVEM0NURFUTZNQVlKMUE5QUU5NS4u"
  },
  {
    id: "FORM_ESITI_ESAMI_INTEGRATIVI",
    title: "Scheda Esiti Prove Esami Integrativi",
    category: "Docenti · Esami Integrativi",
    keywords: [
      "scheda esiti esami integrativi", "esiti prove esami integrativi",
      "esiti esami integrativi", "risultati esami integrativi"
    ],
    description: "Modulo digitale per la registrazione della scheda esiti delle prove degli esami integrativi.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUQ0VQWTZQTDRUQTRJVVpJTVMxVThLR1RZSy4u"
  },
  {
    id: "FORM_INSERIMENTO_PROVE_VERIFICA_PFI",
    title: "Inserimento Prove di Verifica Giudizio Sospeso / Revisione PFI",
    category: "Docenti · Prove di Recupero",
    keywords: [
      "inserimento prove di verifica", "prove di verifica giudizio sospeso",
      "prove verifica revisione pfi", "caricamento prove giudizio sospeso"
    ],
    description: "Modulo per l'inserimento delle prove di verifica relative a Giudizio Sospeso / Revisione PFI.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUNTlCNThXU1lRTDcwVkNUMlg3UDVIM1dTMC4u"
  },
  {
    id: "FORM_USCITA_DIDATTICA_ORIENTAMENTO",
    title: "Richiesta di Autorizzazione per Uscita Didattica Orientamento",
    category: "Docenti · Orientamento e Uscite",
    keywords: [
      "uscita didattica orientamento", "autorizzazione uscita orientamento",
      "richiesta uscita orientamento", "form uscita orientamento"
    ],
    description: "Modulo digitale per la richiesta di autorizzazione per uscite didattiche legate all'orientamento.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUOEFINDRZT0gxWTZIUFJZNDFGNlQwRUFCQi4u"
  },
  {
    id: "FORM_PERMANENTE_ENTRATA_USCITA",
    title: "Richiesta Permanente Entrata Posticipata / Uscita Anticipata",
    category: "Famiglie e Studenti · Orario",
    keywords: [
      "richiesta permanente entrata", "entrata posticipata permanente",
      "uscita anticipata permanente", "permesso permanente entrata uscita",
      "entrata posticipata uscita anticipata"
    ],
    description: "Modulo digitale per la richiesta permanente di entrata posticipata o uscita anticipata.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUQlo2NUQzQ1BCRU9LR1hCNFlYTThOVExKUS4u"
  },
  {
    id: "FORM_USCITA_ANTICIPATA_SALTUARIA",
    title: "Richiesta Uscita Anticipata Saltuaria (Sostituisce il vecchio modulo)",
    category: "Famiglie e Studenti · Orario",
    keywords: [
      "uscita anticipata saltuaria", "modulo uscita anticipata", "uscita anticipata",
      "permesso uscita anticipata", "richiesta uscita anticipata"
    ],
    description: "⚠️ <strong>Attenzione:</strong> il vecchio modulo cartaceo/PDF di uscita anticipata saltuaria <strong>non è più utilizzato</strong> ed è stato sostituito da questo form digitale.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUQ1M4WU8wRVdSRlJLOURTRUxLQTRYQ1c5Ni4u"
  },
  {
    id: "FORM_INSERIMENTO_PEI",
    title: "Inserimento Documenti PEI",
    category: "Docenti · Inclusione e Sostegno",
    keywords: [
      "inserimento documenti pei", "documenti pei", "caricamento pei",
      "form pei", "consegna pei", "pei"
    ],
    description: "Modulo digitale dedicato al caricamento e inserimento dei documenti PEI.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLpi1rwVX-_lNgYcE2uvkPlBUODVNN1g2UTFCVEFGUDNBOFY0QktMQTZVTC4u"
  },
  {
    id: "FORM_ASSENZA_IMPEGNI_COLLEGIALI",
    title: "Comunicazione Assenza Impegni Collegiali",
    category: "Docenti · Organi Collegiali",
    keywords: [
      "assenza impegni collegiali", "comunicazione assenza collegio",
      "assenza consiglio di classe", "assenza riunione", "impegni collegiali"
    ],
    description: "Modulo digitale per comunicare l'assenza agli impegni collegiali.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLgNtJA83Pw9CtpaEz7jdg3VUM1hLWFpCMUg2STFQTEhMN1dPSzhIQ1g3Ti4u"
  },
  {
    id: "FORM_ATTESTATI_ORIENTAMENTO",
    title: "Invio Attestati Attività di Orientamento",
    category: "Studenti · Orientamento",
    keywords: [
      "attestati orientamento", "invio attestati orientamento",
      "attestati attivita orientamento", "form attestati orientamento"
    ],
    description: "Modulo digitale per l'invio degli attestati relativi alle attività di orientamento svolte.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLgt2vFjV6s5GqRAs33LvlnxUQkMwU1pQODJCOE9ZREtOVjZRWVFMTzFSUS4u"
  },
  {
    id: "FORM_ATTESTATI_CREDITO_SCOLASTICO",
    title: "Invio Attestati e Certificazioni per Attribuzione Credito Scolastico",
    category: "Studenti · Credito Scolastico",
    keywords: [
      "credito scolastico", "attestati credito scolastico", "certificazioni credito",
      "invio attestati credito", "credito formativo"
    ],
    description: "Modulo digitale per inviare attestati e certificazioni utili all'attribuzione del credito scolastico.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLgt2vFjV6s5GqRAs33LvlnxURUFFS1BYNzNFTTRaWlZWMjNaTElXQVFWVC4u"
  }
];

function renderAllClickableForms() {
  const extraForms = (typeof sez10DigitalForms !== "undefined" && Array.isArray(sez10DigitalForms))
    ? sez10DigitalForms
    : [];
  const allForms = [...digitalFormsCatalog, ...extraForms];

  let html = `📋 <strong>Elenco Moduli Digitali (Microsoft Forms) dell'Istituto (${allForms.length} moduli):</strong><br><br>`;
  allForms.forEach((f, idx) => {
    html +=
      `<strong>${idx + 1}. ${f.title}</strong> <em>(${f.category})</em><br>` +
      `<span style="color:#334155;">${f.description}</span><br>` +
      `👉 <a href='${f.url}' target='_blank' style='background:#1e3a8a;color:#ffffff;padding:6px 12px;border-radius:6px;display:inline-block;margin:5px 0 12px 0;text-decoration:none;font-weight:bold;'>🔗 Apri Modulo</a><br>`;
  });
  return html;
}
// ============================================================================
// [SEZ-03] UTILITY DI NORMALIZZAZIONE, SIMILARITÀ (LEVENSHTEIN) E CALCOLO
// ============================================================================
const commonTyposMap = {
  "segnalazzione": "segnalazione",
  "giustificazzione": "giustificazione",
  "certificazzione": "certificazione",
  "iscirzione": "iscrizione",
  "iscrizzione": "iscrizione",
  "segretria": "segreteria",
  "segretaria": "segreteria",
  "scutinio": "scrutinio",
  "scrutino": "scrutinio",
  "didup": "didup",
  "argo": "argo",
  "pasword": "password",
  "passwod": "password",
  "comodatto": "comodato",
  "timbrtura": "timbratura"
};

function normalizeBasic(str) {
  if (!str) return "";
  return String(str)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’'`]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeFormText(str) {
  const base = normalizeBasic(str)
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!base) return "";
  return base
    .split(" ")
    .map(tok => commonTyposMap[tok] || tok)
    .join(" ");
}

function levenshteinDistance(a, b) {
  const s1 = String(a || "");
  const s2 = String(b || "");
  const len1 = s1.length;
  const len2 = s2.length;

  if (len1 === 0) return len2;
  if (len2 === 0) return len1;

  const matrix = Array.from({ length: len1 + 1 }, () => new Array(len2 + 1).fill(0));
  for (let i = 0; i <= len1; i++) matrix[i][0] = i;
  for (let j = 0; j <= len2; j++) matrix[0][j] = j;

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[len1][len2];
}

function calcolaEspressioneMatematica(rawInput) {
  if (!rawInput) return null;
  let expr = String(rawInput)
    .toLowerCase()
    .replace(/^(quanto\s+fa|calcola|risolvi|risultato\s+di)\s+/i, "")
    .replace(/,/g, ".")
    .replace(/[x×]/g, "*")
    .replace(/[÷:]/g, "/")
    .replace(/\?/g, "")
    .trim();

  if (!/[0-9]/.test(expr) || !/[\+\-\*\/\(\)\^]/.test(expr)) return null;
  if (!/^[0-9\+\-\*\/\(\)\.\s\^]+$/.test(expr)) return null;
  if (/\d+\.\d+\./.test(expr) || /\*{3,}|\/{2,}|\+{2,}/.test(expr)) return null;

  let depth = 0;
  for (const ch of expr) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (depth < 0) return null;
  }
  if (depth !== 0) return null;

  const jsExpr = expr.replace(/\^/g, "**");
  try {
    const result = Function(`"use strict"; return (${jsExpr});`)();
    if (typeof result === "number" && Number.isFinite(result)) {
      const formatted = Number.isInteger(result) ? result : Number(result.toFixed(6));
      return `🧮 Il risultato di <strong>${expr}</strong> è <strong>${formatted}</strong>.`;
    }
  } catch (e) {
    return null;
  }
  return null;
}

// ============================================================================
// [SEZ-04] ORGANIGRAMMA 2026-2027, RUOLI, LABORATORI E CARICHE ISTITUZIONALI
// ============================================================================
const schoolOrganizationDocs = [
  { id: "ORG_26_27_COMPLETO", title: "Organigramma a.s. 2026-2027 (Completo)", url: "https://www.istitutochecchi.edu.it/download/821/organigramma/7168/organigramma-26-27-completo.pdf" },
  { id: "COORDINATORI_DIPARTIMENTO_26_27", title: "Coordinatori di Dipartimento a.s. 2026-2027", url: "https://www.istitutochecchi.edu.it/download/821/organigramma/7167/coordinatori-dipartimento-a-s-26-27.pdf" },
  { id: "COORDINATORI_CLASSE_ED_CIVICA_26_27", title: "Coordinatori di Classe ed Educazione Civica a.s. 2026-2027", url: "https://www.istitutochecchi.edu.it/download/821/organigramma/7169/coordinatori-di-classe-ed-civica-a-s-26-27.pdf" },
  { id: "TUTOR_FSL_26_27", title: "Tutor FSL a.s. 2026-2027", url: "https://www.istitutochecchi.edu.it/download/821/organigramma/7166/tutor-fsl-2026-2027.pdf" },
  { id: "ORG_GENERALE_ISTITUTO", title: "Organigramma Generale dell'Istituto", url: "https://www.istitutochecchi.edu.it/download/821/organigramma/3339/org_ist_organigramma-generale-dellistituto.pdf" },
  { id: "FUNZIONIGRAMMA_25_26", title: "Funzionigramma A. Checchi con nominativi a.s. 2025-2026", url: "https://www.istitutochecchi.edu.it/download/821/organigramma/5730/funzionigramma-a-checchi-con-nominativi-a-s-2025-2026.pdf" },
  { id: "CV_PELLITTERI_GENNY", title: "Curriculum Vitae — Dirigente Scolastica Prof.ssa Genny Pellitteri", url: "https://www.istitutochecchi.edu.it/download/821/organigramma/3336/cv-pellitteri-genny.pdf" }
];

const schoolRolesData = [
  { id: "DIRIGENTE_SCOLASTICO", category: "Dirigenza", role: "Dirigente Scolastica", people: ["Prof.ssa Genny Pellitteri"], html: "👩‍💼 <strong>Dirigente Scolastica:</strong><br>• <strong>Prof.ssa Genny Pellitteri</strong>", triggers: ["dirigente", "dirigente scolastica", "preside", "genny pellitteri", "pellitteri"] },
  { id: "DSGA", category: "Uffici Amministrativi", role: "Direttore dei Servizi Generali e Amministrativi (DSGA)", people: ["Dott. Alessandro Pepe"], html: "🧾 <strong>DSGA (Direttore dei Servizi Generali e Amministrativi):</strong><br>• <strong>Dott. Alessandro Pepe</strong>", triggers: ["dsga", "direttore servizi generali", "direttore amministrativo", "alessandro pepe", "pepe"] },
  { id: "VICEPRESIDENZA", category: "Collaboratori Dirigente", role: "Collaboratori del Dirigente Scolastico", people: ["Prof. Francesco Donato", "Prof.ssa Nella Frediani"], html: "👥 <strong>Collaboratori del Dirigente Scolastico:</strong><br>• <strong>Prof. Francesco Donato</strong><br>• <strong>Prof.ssa Nella Frediani</strong>", triggers: ["vicepreside", "vicepresidi", "collaboratori dirigente", "collaboratore dirigente", "donato", "frediani"] },
  { id: "PLESSO_LICEO", category: "Responsabili di Plesso", role: "Responsabili / Referenti Plesso Liceo", people: ["Prof.ssa Canu", "Prof. Frati"], html: "🏫 <strong>Responsabili / Referenti – Plesso Liceo:</strong><br>• <strong>Prof.ssa Canu</strong><br>• <strong>Prof. Frati</strong>", triggers: ["responsabile plesso liceo", "responsabili plesso liceo", "referente plesso liceo", "referenti plesso liceo", "canu", "frati"] },
  { id: "PLESSO_MODA", category: "Responsabili di Plesso", role: "Responsabili / Referenti Plesso Moda e Calzaturiero", people: ["Prof. Galleni", "Prof. Palmieri"], html: "🏫 <strong>Responsabili / Referenti – Plesso Moda e Calzaturiero:</strong><br>• <strong>Prof. Galleni</strong><br>• <strong>Prof. Palmieri</strong>", triggers: ["responsabile plesso moda", "responsabili plesso moda", "responsabile plesso calzaturiero", "referente plesso moda", "referente plesso calzaturiero"] },
  { id: "PLESSO_CENTRALE", category: "Responsabili di Plesso", role: "Responsabile / Referente Sede Centrale", people: ["Prof.ssa Lalli"], html: "🏫 <strong>Responsabile / Referente – Sede Centrale:</strong><br>• <strong>Prof.ssa Lalli</strong>", triggers: ["responsabile sede centrale", "responsabili sede centrale", "responsabile plesso centrale", "referente sede centrale", "lalli"] },
  { id: "FS_INCLUSIONE", category: "Funzioni Strumentali", role: "FS Inclusione (Referenti H)", people: ["Testa", "Cillerai"], html: "🧩 <strong>Funzione Strumentale Inclusione (Referenti H):</strong><br>• <strong>Testa – Cillerai</strong>", triggers: ["fs inclusione", "referente h", "referenti h", "funzione strumentale inclusione", "chi si occupa di inclusione", "chi si occupa dell inclusione", "referente inclusione"] },
  { id: "SOSTEGNO_LICEO", category: "Responsabili per il Sostegno", role: "Responsabile per il Sostegno – Plesso Liceo", people: ["Prof.ssa Federica Frisone"], html: "🤝 <strong>Responsabile per il Sostegno – Plesso Liceo:</strong><br>• <strong>Prof.ssa Federica Frisone</strong>", triggers: ["responsabile sostegno liceo", "sostegno liceo", "frisone"] },
  { id: "SOSTEGNO_MODA", category: "Responsabili per il Sostegno", role: "Responsabile per il Sostegno – Plesso Moda e Calzaturiero", people: ["Prof. Cristian Gaetani"], html: "🤝 <strong>Responsabile per il Sostegno – Plesso Moda e Calzaturiero:</strong><br>• <strong>Prof. Cristian Gaetani</strong>", triggers: ["responsabile sostegno moda", "responsabile sostegno calzaturiero", "sostegno moda", "sostegno calzaturiero", "gaetani"] },
  { id: "SOSTEGNO_CENTRALE", category: "Responsabili per il Sostegno", role: "Responsabili per il Sostegno – Sede Centrale", people: ["Testa", "Cillerai"], html: "🤝 <strong>Responsabili per il Sostegno – Sede Centrale:</strong><br>• <strong>Testa – Cillerai</strong>", triggers: ["responsabile sostegno sede centrale", "responsabili sostegno sede centrale", "sostegno centrale"] },
  { id: "TEAM_DIGITALE", category: "Team Digitale", role: "Team Digitale e Animatore Digitale", people: ["Donato", "Frediani", "Bolzan", "Turini", "Vorraro", "Ziino"], html: "💻 <strong>Team Digitale:</strong><br>• <strong>Animatore Digitale:</strong> Donato<br>• <strong>Team Docenti:</strong> Frediani – Bolzan – Turini<br>• <strong>Personale ATA:</strong> Vorraro, Ziino", triggers: ["team digitale", "animatore digitale", "chi e l animatore digitale", "chi fa parte del team digitale"] },
  { id: "FIGURE_SICUREZZA", category: "Figure Sicurezza", role: "Figure Sicurezza (ASPP e RLS)", people: ["Palmieri (ASPP)", "Diazzi (RLS)"], html: "🦺 <strong>Figure Sicurezza:</strong><br>• <strong>ASPP:</strong> Palmieri<br>• <strong>RLS:</strong> Diazzi", triggers: ["figure sicurezza", "aspp", "rls", "responsabile sicurezza", "addetto sicurezza"] }
];

const schoolLabsData = [
  { lab: "Modellistica 1", sede: "V. Veneto", responsabile: "Mazza", keywords: ["modellistica 1"] },
  { lab: "Modellistica 2", sede: "V. Veneto", responsabile: "Desideri", keywords: ["modellistica 2"] },
  { lab: "Informatica", sede: "V. Veneto", responsabile: "Galleni", keywords: ["laboratorio informatica", "lab informatica", "informatica moda"] },
  { lab: "LIM / Calzaturiero", sede: "V. Veneto", responsabile: "Vaiani", keywords: ["lim calzaturiero", "laboratorio calzaturiero", "calzaturiero"] },
  { lab: "Palestra nuova", sede: "Checchi", responsabile: "Schiera", keywords: ["palestra nuova"] },
  { lab: "Palazzetto", sede: "Checchi", responsabile: "Angelini", keywords: ["palazzetto"] },
  { lab: "Fisica / Scienze", sede: "Checchi", responsabile: "Pennacchio", keywords: ["fisica scienze", "laboratorio fisica", "laboratorio scienze"] },
  { lab: "Informatico 1", sede: "Checchi", responsabile: "Turini", keywords: ["informatico 1", "laboratorio informatico 1"] },
  { lab: "Informatico 2", sede: "Checchi", responsabile: "Turini", keywords: ["informatico 2", "laboratorio informatico 2"] },
  { lab: "Meccanica", sede: "Gramsci", responsabile: "Picciolo", keywords: ["meccanica", "laboratorio meccanica"] },
  { lab: "Impianti elettrici", sede: "Gramsci", responsabile: "Cerrato", keywords: ["impianti elettrici", "laboratorio impianti elettrici"] },
  { lab: "Misure elettriche", sede: "Gramsci", responsabile: "Miatto", keywords: ["misure elettriche", "laboratorio misure"] },
  { lab: "Elettropneumatica", sede: "Gramsci", responsabile: "Miatto", keywords: ["elettropneumatica", "laboratorio elettropneumatica"] },
  { lab: "Autocad", sede: "Gramsci", responsabile: "Diazzi", keywords: ["autocad", "laboratorio autocad"] },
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
    triggers: ["presidente della repubblica", "presidente repubblica", "capo dello stato", "quirinale", "mattarella"]
  },
  altreCariche: [
    { carica: "Presidente del Senato della Repubblica", titolare: "Ignazio La Russa", sede: "Palazzo Madama", triggers: ["presidente del senato", "presidente senato", "la russa"] },
    { carica: "Presidente della Camera dei deputati", titolare: "Lorenzo Fontana", sede: "Palazzo Montecitorio", triggers: ["presidente della camera", "presidente camera", "fontana"] },
    { carica: "Presidente della Corte Costituzionale", titolare: "Giovanni Amoroso", sede: "Palazzo della Consulta", triggers: ["presidente corte costituzionale", "presidente della corte costituzionale", "amoroso"] }
  ]
};

const italianGovernmentData = {
  nomeGoverno: "Governo Meloni (XIX Legislatura)",
  ultimoAggiornamento: "Dicembre 2026",
  coalizione: "Centrodestra",
  presidenteConsiglio: {
    carica: "Presidente del Consiglio dei ministri",
    titolare: "Giorgia Meloni",
    partito: "FdI",
    triggers: ["presidente del consiglio", "premier", "capo del governo", "giorgia meloni", "meloni"]
  },
  ministriConPortafoglio: [
    { dicastero: "Affari esteri e cooperazione internazionale", titolare: "Antonio Tajani", partito: "FI", triggers: ["ministro esteri", "ministro affari esteri", "tajani"] },
    { dicastero: "Interno", titolare: "Matteo Piantedosi", partito: "Ind.", triggers: ["ministro interno", "ministro dell interno", "piantedosi"] },
    { dicastero: "Giustizia", titolare: "Carlo Nordio", partito: "FdI", triggers: ["ministro giustizia", "guardasigilli", "nordio"] },
    { dicastero: "Difesa", titolare: "Guido Crosetto", partito: "FdI", triggers: ["ministro difesa", "crosetto"] },
    { dicastero: "Economia e finanze", titolare: "Giancarlo Giorgetti", partito: "Lega", triggers: ["ministro economia", "ministro finanze", "mef", "giorgetti"] },
    { dicastero: "Istruzione e merito", titolare: "Giuseppe Valditara", partito: "Lega", triggers: ["ministro istruzione", "ministro scuola", "mim", "valditara"] },
    { dicastero: "Salute", titolare: "Orazio Schillaci", partito: "Ind.", triggers: ["ministro salute", "ministro sanita", "schillaci"] }
  ]
};
// ============================================================================
// [SEZ-05] UI CHAT, EVENTI DOM, OROLOGIO E CACHE RICERCHE ESTERNE
// ============================================================================
let activeTopicContext = null;
let initialWelcomeBubbleHTML = "";
const externalQueryCache = new Map();

function getChatContainer() {
  return document.getElementById("chat-messages") || document.getElementById("chat-box");
}

function captureInitialWelcomeBubble() {
  const chatBox = getChatContainer();
  if (chatBox && chatBox.firstElementChild && !initialWelcomeBubbleHTML) {
    initialWelcomeBubbleHTML = chatBox.firstElementChild.outerHTML;
  }
}

function formatLinksInText(text) {
  if (!text) return "";
  if (text.includes("<a href=")) return text;
  const urlRegex = /(https?:\/\/[^\s<]+)/g;
  return text.replace(urlRegex, (url) => {
    return `<a href='${url}' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>🔗 Clicca qui per aprire</a>`;
  });
}

function appendMessage(text, sender) {
  const chatBox = getChatContainer();
  if (!chatBox) return;

  captureInitialWelcomeBubble();

  const formattedText = String(text || "")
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

function rispondiBot(text) {
  appendMessage(formatLinksInText(text), "bot");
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
  }, 150);
}

function quickAction(actionId) {
  activeTopicContext = null;

  if (actionId === "MICROSOFT365") {
    appendMessage("Moduli Digitali (Form)", "user");
    setTimeout(() => {
      rispondiBot(renderAllClickableForms());
    }, 150);
    return;
  }

  if (actionId === "ARGO") {
    appendMessage("Argo / didUP", "user");
    setTimeout(() => {
      processUserQuery("argo");
    }, 150);
    return;
  }

  if (actionId === "MODULISTICA") {
    appendMessage("Modulistica Sito", "user");
    setTimeout(() => {
         rispondiBot(
        "📄 <strong>Modulistica Ufficiale I.I.S. Arturo Checchi:</strong><br><br>" +
        "Scrivimi pure il nome del modulo che cerchi (es. <em>\"mancata timbratura\"</em>, <em>\"nulla osta\"</em>, <em>\"delega ritiro\"</em>, <em>\"ferie\"</em>, <em>\"verbale scrutinio\"</em>) oppure consulta le sezioni sul sito:<br><br>" +
        "• <a href='https://www.istitutochecchi.edu.it/documento/modulistica-per-il-personale-scolastico/' target='_blank' rel='noopener noreferrer' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Modulistica Docenti</a><br>" +
        "• <a href='https://www.istitutochecchi.edu.it/documento/modulistica-personale-ata/' target='_blank' rel='noopener noreferrer' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Modulistica Personale ATA</a><br>" +
        "• <a href='https://www.istitutochecchi.edu.it/documento/modulistica-per-le-famiglie/' target='_blank' rel='noopener noreferrer' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Modulistica Famiglie</a><br>" +
        "• <a href='https://www.istitutochecchi.edu.it/documento/modulistica-studenti/' target='_blank' rel='noopener noreferrer' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Modulistica Studenti</a>"
      );
    }, 150);
    return;
  }

  if (actionId === "ORARI") {
    appendMessage("Orari e Sedi", "user");
    setTimeout(() => {
      processUserQuery("sedi e orari");
    }, 150);
    return;
  }

  if (actionId === "CONTATTI") {
    appendMessage("Contatti e Segreteria", "user");
    setTimeout(() => {
      processUserQuery("contatti");
    }, 150);
    return;
  }

  appendMessage(actionId, "user");
  setTimeout(() => {
    processUserQuery(actionId);
  }, 150);
}

function resetChat() {
  captureInitialWelcomeBubble();
  activeTopicContext = null;
  if (typeof argoConversationStep !== "undefined") argoConversationStep = null;
  if (typeof pendingDoubtSelection !== "undefined") pendingDoubtSelection = null;
  if (typeof pendingSez10Selection !== "undefined") pendingSez10Selection = null;

  const chatBox = getChatContainer();
  if (!chatBox) return;

  if (initialWelcomeBubbleHTML) {
    chatBox.innerHTML = initialWelcomeBubbleHTML;
  } else {
    chatBox.innerHTML = `<div class="message bot-message"><span>👋 Ciao! Sono <strong>Arturo</strong>, l'assistente virtuale dell'<strong>I.I.S. Arturo Checchi</strong> di Fucecchio. Come posso aiutarti oggi?</span></div>`;
  }
}

function renderQuickButtons() {
  const container = document.getElementById("faq-buttons-container");
  if (!container || typeof appConfig === "undefined" || !Array.isArray(appConfig.quickButtons)) return;
  container.innerHTML = "";
  appConfig.quickButtons.forEach(btn => {
    const buttonEl = document.createElement("button");
    buttonEl.className = "quick-btn";
    buttonEl.innerHTML = `${btn.icon ? btn.icon + " " : ""}${btn.label}`;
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
// [SEZ-06] MOTORE BASE PROCESSUSERQUERY (SALUTI, FAQ, FORM, RUOLI, WIKI PROTETTA)
// ============================================================================
function handleGreetingsAndSmallTalk(qNorm) {
  if (/^(ciao|ciao arturo|salve|buongiorno|buonasera|buon pomeriggio|ehi|hey|hola|eccomi)$/.test(qNorm)) {
    return (
      "👋 Ciao! Sono <strong>Arturo</strong>, l'assistente dell'<strong>I.I.S. Arturo Checchi</strong>.<br><br>" +
      "Dimmi pure cosa ti serve: puoi chiedermi di <strong>moduli digitali (Form)</strong>, <strong>modulistica del sito</strong>, <strong>Argo / didUP</strong>, <strong>sedi, orari, contatti</strong> oppure un <strong>calcolo rapido</strong>."
    );
  }
  if (/^(grazie|grazie mille|ti ringrazio|molte grazie|perfetto grazie|ok grazie)$/.test(qNorm)) {
    return "😊 Prego! Se ti serve altro su moduli, Argo o informazioni dell'Istituto sono qui.";
  }
  if (/^(ok|va bene|perfetto|capito|d accordo)$/.test(qNorm)) {
    return "👍 Perfetto! Scrivimi pure se hai bisogno di qualcos'altro.";
  }
  return null;
}

function shouldSkipWikipedia(qNorm) {
  if (!qNorm || qNorm.length < 4) return true;
  // Evita che parole scolastiche, di modulistica o comandi finiscano su Wikipedia
  const blockedPatterns = [
    /\b(form|forms|modulo|moduli|modello|modelli|verbale|verbali|circolare|circolari)\b/,
    /\b(argo|didup|spid|cie|password|credenziali|timbratura|ferie|permesso|permessi)\b/,
    /\b(segreteria|preside|dirigente|dsga|ata|docente|docenti|studente|studenti|plesso|plessi)\b/,
    /\b(checchi|fucecchio|istituto|scuola|classe|classi|scrutinio|diploma|nulla\s+osta)\b/,
    /^(come|dove|quando|perche|chi|cosa|quale|quali|quanto|posso|vorrei|serve|cerca|trova|dammi)\b/
  ];
  return blockedPatterns.some(rx => rx.test(qNorm));
}

async function fetchWikipediaSummaryCached(topic) {
  const key = normalizeFormText(topic);
  if (shouldSkipWikipedia(key)) return null;
  if (externalQueryCache.has(key)) return externalQueryCache.get(key);

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const resp = await fetch(`https://it.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`, {
      signal: controller.signal
    });
    clearTimeout(timer);

    if (!resp.ok) {
      externalQueryCache.set(key, null);
      return null;
    }
    const data = await resp.json();
    if (data && data.extract && data.type !== "disambiguation") {
      const linkHtml = data.content_urls && data.content_urls.desktop && data.content_urls.desktop.page
        ? `<br><br>🔗 <a href='${data.content_urls.desktop.page}' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Leggi su Wikipedia</a>`
        : "";
      const out = `📚 <strong>${data.title}</strong><br><br>${data.extract}${linkHtml}`;
      externalQueryCache.set(key, out);
      return out;
    }
  } catch (e) {
    return null;
  }
  externalQueryCache.set(key, null);
  return null;
}

function matchSchoolRolesAndLabs(qNorm) {
  for (const r of schoolRolesData) {
    if ((r.triggers || []).some(t => {
      const tn = normalizeFormText(t);
      return qNorm === tn || new RegExp(`(^|\\b)${tn.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(qNorm);
    })) {
      return r.html;
    }
  }

  for (const l of schoolLabsData) {
    if ((l.keywords || []).some(k => {
      const kn = normalizeFormText(k);
      return qNorm === kn || new RegExp(`(^|\\b)${kn.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(qNorm);
    })) {
      return `🔬 <strong>${l.lab}</strong> <em>(Sede ${l.sede})</em><br>• <strong>Responsabile:</strong> ${l.responsabile}`;
    }
  }

  const presRep = italianStateChargesData.presidenteRepubblica;
  if (presRep.triggers.some(t => qNorm.includes(normalizeFormText(t)))) {
    return `🇮🇹 <strong>${presRep.carica}:</strong> <strong>${presRep.titolare}</strong> (${presRep.sede})<br><em>${presRep.dettagli}</em>`;
  }
  for (const c of italianStateChargesData.altreCariche) {
    if (c.triggers.some(t => qNorm.includes(normalizeFormText(t)))) {
      return `🇮🇹 <strong>${c.carica}:</strong> <strong>${c.titolare}</strong> (${c.sede})`;
    }
  }

  const govPres = italianGovernmentData.presidenteConsiglio;
  if (govPres.triggers.some(t => qNorm.includes(normalizeFormText(t)))) {
    return `🇮🇹 <strong>${govPres.carica}:</strong> <strong>${govPres.titolare}</strong> (${govPres.partito})`;
  }
  for (const m of italianGovernmentData.ministriConPortafoglio) {
    if (m.triggers.some(t => qNorm.includes(normalizeFormText(t)))) {
      return `🇮🇹 <strong>Ministro — ${m.dicastero}:</strong> <strong>${m.titolare}</strong> (${m.partito})`;
    }
  }

  if (/\b(organigramma|funzionigramma|coordinatori|tutor\s+fsl)\b/.test(qNorm)) {
    const links = schoolOrganizationDocs
      .map(d => `• <a href='${d.url}' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>${d.title}</a>`)
      .join("<br>");
    return `📊 <strong>Organigramma e Funzionigramma d'Istituto:</strong><br><br>${links}`;
  }

  return null;
}

function matchAppConfigFaq(qNorm) {
  if (typeof appConfig === "undefined" || !Array.isArray(appConfig.faqs)) return null;

  const asksGenericFormsList = /^(moduli\s+digitali|microsoft\s+forms|microsoft\s+365|elenco\s+moduli|tutti\s+i\s+moduli|moduli\s+online|form|forms)$/.test(qNorm);

  for (const faq of appConfig.faqs) {
    if (faq.id === "MICROSOFT365" && !asksGenericFormsList) {
      continue;
    }

    const kws = Array.isArray(faq.keywords) ? faq.keywords : [];
    const hit = kws.some(kw => {
      const kNorm = normalizeFormText(kw);
      if (!kNorm) return false;
      return qNorm === kNorm || new RegExp(`(^|\\b)${kNorm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(qNorm);
    });

    if (hit) {
      const resp = Array.isArray(faq.responses) ? faq.responses[0] : "";
      if (resp === "__RENDER_ALL_FORMS__") return renderAllClickableForms();
      if (resp) return resp;
    }
  }
  return null;
}

function matchDigitalFormsCatalog(qNorm) {
  const extraForms = (typeof sez10DigitalForms !== "undefined" && Array.isArray(sez10DigitalForms))
    ? sez10DigitalForms
    : [];
  const fullCatalog = [...digitalFormsCatalog, ...extraForms];

  const hits = fullCatalog.filter(f =>
    (f.keywords || []).some(kw => {
      const kNorm = normalizeFormText(kw);
      return kNorm && (qNorm === kNorm || new RegExp(`(^|\\b)${kNorm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(qNorm));
    })
  );

  if (hits.length === 1) {
    const f = hits[0];
    return (
      `📋 <strong>${f.title}</strong> <em>(${f.category})</em><br><br>` +
      `${f.description}<br><br>` +
      `👉 <a href='${f.url}' target='_blank' style='background:#1e3a8a;color:#ffffff;padding:7px 14px;border-radius:6px;display:inline-block;text-decoration:none;font-weight:bold;'>🔗 Compila il Modulo Digitale</a>`
    );
  }
  if (hits.length > 1) {
    let html = `📋 Ho trovato <strong>${hits.length} moduli digitali</strong> pertinenti:<br><br>`;
    hits.forEach((f, idx) => {
      html += `<strong>${idx + 1}. ${f.title}</strong> — <a href='${f.url}' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Apri modulo</a><br>`;
    });
    return html;
  }
  return null;
}
function arturoSomiglianzaMinima(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;

  let i = 0;
  let j = 0;
  let errori = 0;

  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      errori++;
      if (errori > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else {
        i++;
        j++;
      }
    }
  }

  if (i < a.length || j < b.length) errori++;
  return errori <= 1;
}

const ARTURO_PAROLE_SICURE = [
  "microsoft", "password", "credenziali", "account", "ripristino", "attivazione",
  "authenticator", "outlook", "onedrive", "sharepoint", "powerpoint",
  "appuntamento", "collaboratori", "dirigente", "vicepreside", "segreteria",
  "calzaturiero", "certificato", "iscrizione", "istruzione", "giustificazione",
  "autorizzazione", "viaggio", "relazione",
  "laboratorio", "stampante", "proiettore"
];
function recuperaDomandaPrudente(testo) {
  if (!testo || typeof testo !== "string") return testo;

  return testo.replace(/[A-Za-zÀ-ÿ0-9@._:/-]+/g, (parola) => {
    // Non tocca mai email, link, sigle o parole con numeri/trattini
    if (
      parola.includes("@") ||
      parola.includes("://") ||
      parola.startsWith("www.") ||
      /[0-9_-]/.test(parola)
    ) {
      return parola;
    }

    const min = parola.toLowerCase();
    // Solo parole di almeno 6 lettere
    if (min.length < 6) return parola;
    // Se è già una parola sicura nota, lasciala stare
    if (ARTURO_PAROLE_SICURE.includes(min)) return parola;

    for (const bersaglio of ARTURO_PAROLE_SICURE) {
      if (
        bersaglio.length >= 6 &&
        bersaglio[0] === min[0] &&
        arturoSomiglianzaMinima(min, bersaglio)
      ) {
        return bersaglio;
      }
    }

    return parola;
  });
}
const ARTURO_COMMON_TYPOS = {
  "mocrosoft": "microsoft",
  "mcrosoft": "microsoft",
  "micorsoft": "microsoft",
  "microsft": "microsoft",
  "pasword": "password",
  "passwrod": "password",
  "credenzali": "credenziali",
  "credensiali": "credenziali",
  "teems": "teams",
  "tems": "teams",
  "outlok": "outlook",
  "ofice": "office",
  "offcie": "office",
  "segrteria": "segreteria",
  "segretria": "segreteria",
  "appuntamneto": "appuntamento",
  "apuntamento": "appuntamento",
  "calzatureiro": "calzaturiero",
  "orari": "orario",
  "oraro": "orario"
};

function fixCommonTypos(text) {
  if (!text || typeof text !== "string") return text;
  return text.replace(/[A-Za-zÀ-ÿ]+/g, (word) => {
    const lower = word.toLowerCase();
    return ARTURO_COMMON_TYPOS[lower] || word;
  });
}
const MODULI_STRAORDINARIO_ATA = {
  keywords: [
    "prospetto per orario straordinario",
    "prospetto orario straordinario",
    "orario straordinario",
    "richiesta ore straordinario",
    "richieste ore straordinario",
    "ore straordinario ata",
    "straordinario ata",
    "richieste ore di recupero",
    "richiesta ore di recupero",
    "ore di recupero",
    "modulo recuperi ata",
    "recupero ore ata"
  ],
  html: `
    📄 <strong>Prospetto per orario straordinario — Personale ATA</strong><br><br>
    È disponibile il modulo <strong>“Prospetto per orario straordinario”</strong> (con campi per Dipendente, A.S., Mese, Data, Dalle/Alle ore, Motivazione, Autorizzazione DS/DSGA e Firma del dipendente).<br><br>
    👉 <a href="Prospetto_per_orario_straordinario.pdf" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Scarica il Prospetto per orario straordinario (PDF)</a><br><br>
    ⚠️ <strong>Nota:</strong> le ore di straordinario possono essere effettuate solo se <strong>preventivamente comunicate</strong> (anche verbalmente o telefonicamente) e <strong>concesse dal DSGA o dal Dirigente Scolastico</strong>.<br><br>
    🔍 <em>Nel dubbio: stavi cercando anche altri moduli simili (ad esempio una specifica richiesta di recupero ore o un'altra modulistica ATA)?</em> Se ti serve un modulo diverso, indicami pure quale pratica ti interessa.
  `
};

function matchModuloStraordinarioAta(testoNormalizzato) {
  if (!testoNormalizzato) return null;
  return MODULI_STRAORDINARIO_ATA.keywords.some((kw) => testoNormalizzato.includes(kw))
    ? MODULI_STRAORDINARIO_ATA.html
    : null;
}
// =========================================================
// UTILITY 1: CALENDARI SCOLASTICI REGIONALI (A.S. 2026/2027)
// =========================================================
const CALENDARI_SCOLASTICI_2026_2027 = {
  "abruzzo": { nome: "Abruzzo", inizio: "16 settembre 2026", fine: "9 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensione il 7 dicembre 2026; infanzia fino al 30 giugno 2027." },
  "basilicata": { nome: "Basilicata", inizio: "16 settembre 2026", fine: "8 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensioni 2 novembre, 7 dicembre, 8-9 febbraio 2027; infanzia fino al 30 giugno 2027." },
  "calabria": { nome: "Calabria", inizio: "15 settembre 2026", fine: "8 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensioni 2 novembre e 7 dicembre 2026; infanzia fino al 30 giugno 2027." },
  "campania": { nome: "Campania", inizio: "15 settembre 2026", fine: "8 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensioni 2 novembre, 7 dicembre e 8-9 febbraio 2027; infanzia fino al 30 giugno 2027." },
  "emilia romagna": { nome: "Emilia-Romagna", inizio: "15 settembre 2026", fine: "5 giugno 2027", natale: "24 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensione il 2 novembre 2026; infanzia fino al 30 giugno 2027." },
  "friuli venezia giulia": { nome: "Friuli Venezia Giulia", inizio: "14 settembre 2026", fine: "9 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensioni 7 dicembre e 8-10 febbraio 2027; infanzia fino al 26 giugno 2027." },
  "lazio": { nome: "Lazio", inizio: "15 settembre 2026", fine: "8 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Infanzia fino al 30 giugno 2027." },
  "liguria": { nome: "Liguria", inizio: "14 settembre 2026", fine: "8 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensioni 7 dicembre e 8-9 febbraio 2027; infanzia fino al 30 giugno 2027." },
  "lombardia": { nome: "Lombardia", inizio: "14 settembre 2026", fine: "8 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Infanzia dal 7 settembre 2026 al 30 giugno 2027." },
  "marche": { nome: "Marche", inizio: "14 settembre 2026", fine: "5 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Infanzia fino al 30 giugno 2027." },
  "molise": { nome: "Molise", inizio: "14 settembre 2026", fine: "9 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensioni 2 novembre, 7 dicembre, 8-10 febbraio e 31 maggio – 1 giugno 2027; infanzia fino al 30 giugno 2027." },
  "piemonte": { nome: "Piemonte", inizio: "14 settembre 2026", fine: "10 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensioni 7 dicembre e 6-10 febbraio 2027; infanzia fino al 30 giugno 2027." },
  "puglia": { nome: "Puglia", inizio: "17 settembre 2026", fine: "8 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensione il 7 dicembre 2026; infanzia fino al 30 giugno 2027." },
  "sardegna": { nome: "Sardegna", inizio: "16 settembre 2026", fine: "8 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensioni 9 febbraio e 28 aprile 2027 (Sa Die de sa Sardigna); infanzia fino al 30 giugno 2027." },
  "sicilia": { nome: "Sicilia", inizio: "15 settembre 2026", fine: "9 giugno 2027", natale: "23 dicembre 2026 – 7 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensioni 2 novembre e 7 dicembre 2026; rientro natalizio venerdì 8 gennaio 2027." },
  "toscana": { nome: "Toscana", inizio: "15 settembre 2026", fine: "10 giugno 2027", natale: "24 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Infanzia fino al 30 giugno 2027. Verificare sempre eventuali adattamenti deliberati dal Consiglio di Istituto." },
  "trento": { nome: "Provincia Autonoma di Trento", inizio: "10 settembre 2026", fine: "8 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 31 marzo 2027", note: "Sospensioni 2 novembre, 7 dicembre, 8-9 febbraio e 29-30 aprile 2027." },
  "bolzano": { nome: "Provincia Autonoma di Bolzano", inizio: "7 settembre 2026", fine: "16 giugno 2027", natale: "24 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensioni 31 ott – 8 nov, 5-8 dic, 6-14 feb e 15-17 mag 2027." },
  "umbria": { nome: "Umbria", inizio: "14 settembre 2026", fine: "8 giugno 2027", natale: "23 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensioni 2 novembre e 7 dicembre 2026; infanzia fino al 30 giugno 2027." },
  "valle d aosta": { nome: "Valle d'Aosta", inizio: "10 settembre 2026", fine: "9 giugno 2027", natale: "24 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensioni 2 novembre, 7 dicembre, 30 gennaio (Fiera di Sant'Orso) e 8-10 febbraio 2027." },
  "veneto": { nome: "Veneto", inizio: "10 settembre 2026", fine: "8 giugno 2027", natale: "24 dicembre 2026 – 6 gennaio 2027", pasqua: "25 – 30 marzo 2027", note: "Sospensioni 7 dicembre, 8-10 febbraio e 29-30 aprile 2027." }
};

function matchCalendarioScolastico(testoNormalizzato) {
  if (!testoNormalizzato) return null;
  const trigger = ["calendario scolastico", "inizio scuola", "fine scuola", "vacanze natale", "vacanze pasqua", "quando inizia la scuola", "quando finisce la scuola"];
  if (!trigger.some((t) => testoNormalizzato.includes(t))) return null;

  const pulito = testoNormalizzato.replace(/['-]/g, " ");
  for (const [chiave, dati] of Object.entries(CALENDARI_SCOLASTICI_2026_2027)) {
    if (pulito.includes(chiave)) {
      return `
        📅 <strong>Calendario Scolastico 2026/2027 — ${dati.nome}</strong><br><br>
        • <strong>Inizio lezioni:</strong> ${dati.inizio}<br>
        • <strong>Fine lezioni (primaria e secondaria):</strong> ${dati.fine}<br>
        • <strong>Vacanze di Natale:</strong> ${dati.natale}<br>
        • <strong>Vacanze di Pasqua:</strong> ${dati.pasqua}<br>
        • <strong>Altre sospensioni / note:</strong> ${dati.note}<br><br>
        ℹ️ <em>Nota: i singoli istituti possono disporre adattamenti del calendario nell'ambito della propria autonomia.</em>
      `;
    }
  }

  return `
    📅 <strong>Calendari Scolastici Regionali (A.S. 2026/2027)</strong><br><br>
    Specifica la regione che ti interessa scrivendo ad esempio:<br>
    • <em>"calendario scolastico Toscana"</em><br>
    • <em>"calendario scolastico Lombardia"</em><br>
    • <em>"calendario scolastico Lazio"</em><br><br>
    (Sono disponibili tutte le Regioni e le Province autonome di Trento e Bolzano).
  `;
}

// =========================================================
// UTILITY 2: SANTO DEL GIORNO (API GRATUITA + FALLBACK)
// =========================================================
async function matchSantoDelGiorno(testoNormalizzato) {
  if (!testoNormalizzato) return null;
  const trigger = ["che santo e oggi", "che santo è oggi", "santo del giorno", "santo di oggi", "chi si festeggia oggi", "santi di oggi"];
  if (!trigger.some((t) => testoNormalizzato.includes(t))) return null;

  const oggi = new Date();
  const dataFormattata = oggi.toLocaleDateString("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  try {
    const res = await fetch("https://www.santodelgiorno.it/santi.json", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      const lista = Array.isArray(data) ? data : (data.santi || [data]);
      const nomi = lista
        .map((item) => item.nome || item.name || item.title)
        .filter(Boolean);

      if (nomi.length > 0) {
        return `
          🕊️ <strong>Santo del giorno (${dataFormattata})</strong><br><br>
          Oggi si celebra: <strong>${nomi.join(", ")}</strong>.
        `;
      }
    }
  } catch (err) {
    // Fallback silenzioso se l'endpoint esterno non risponde o blocca CORS
  }

  return `
    🕊️ <strong>Santo del giorno (${dataFormattata})</strong><br><br>
    Al momento il servizio esterno del santo del giorno non è raggiungibile dal browser.<br>
    👉 Puoi consultarlo subito su <a href="https://www.santodelgiorno.it/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">santodelgiorno.it</a>.
  `;
}
async function processUserQuery(query, secondoTentativo = false) {
  const rawQuery = (query || "").trim();
  const cleanQuery = normalizeBasic(rawQuery);
  const qNorm = normalizeFormText(cleanQuery);

  if (!qNorm) return;

  // 1. Saluti e cortesia
  const greetingOut = handleGreetingsAndSmallTalk(qNorm);
  if (greetingOut) {
    rispondiBot(greetingOut);
    return;
  }

  // 2. Calcolo matematico rapido
  const calcOut = calcolaEspressioneMatematica(rawQuery);
  if (calcOut) {
    rispondiBot(calcOut);
    return;
  }

  // 3. FAQ principali dell'istituto
  const faqOut = matchAppConfigFaq(qNorm);
  if (faqOut) {
    rispondiBot(faqOut);
    return;
  }

  // 4. Moduli digitali Microsoft Forms
  const formOut = matchDigitalFormsCatalog(qNorm);
  if (formOut) {
    rispondiBot(formOut);
    return;
  }
const ataStraordinarioOut = matchModuloStraordinarioAta(qNorm);
  if (ataStraordinarioOut) {
    rispondiBot(ataStraordinarioOut);
    return;
  }
  // 5. Ruoli, laboratori, organigramma e cariche
  const calendarioOut = matchCalendarioScolastico(qNorm);
  if (calendarioOut) {
    rispondiBot(calendarioOut);
    return;
  }

  const santoOut = await matchSantoDelGiorno(qNorm);
  if (santoOut) {
    rispondiBot(santoOut);
    return;
  }
  const roleOut = matchSchoolRolesAndLabs(qNorm);
  if (roleOut) {
    rispondiBot(roleOut);
    return;
  }

  // 6. Fallback enciclopedico (solo su argomenti leciti, mai su saluti/refusi)
  const paroleDaIgnorareWiki = /^(?:ciao|cuao|cia|cioa|salve|buongiorno|buonasera|ehi|hey|hola|ok|va\s*bene|grazie|prego|si|no)$/;
  if (qNorm.length >= 4 && !paroleDaIgnorareWiki.test(qNorm)) {
    const wikiOut = await fetchWikipediaSummaryCached(qNorm);
    if (wikiOut) {
      rispondiBot(wikiOut);
      return;
    }
  }

   // 7. Risposta istituzionale quando un argomento/modulo non è ancora censito
  if (!secondoTentativo) {
    const domandaRecuperata = recuperaDomandaPrudente(rawQuery);
    if (domandaRecuperata && domandaRecuperata.toLowerCase() !== rawQuery.toLowerCase()) {
      return await processUserQuery(domandaRecuperata, true);
    }
  }
  rispondiBot(
    `ℹ️ <strong>Informazione non ancora disponibile</strong><br><br>` +
    `Al momento non dispongo di una scheda specifica per <strong>"${rawQuery}"</strong>.<br><br>` +
    `Ti ricordo che <strong>Arturo non è un'intelligenza artificiale</strong>, ma un <strong>assistente informativo basato su contenuti e procedure ufficiali dell'I.I.S. “Arturo Checchi”</strong>, costantemente aggiornato dal personale tecnico.<br><br>` +
    `• <strong>Suggerimento:</strong> prova a riformulare la richiesta utilizzando <strong>parole chiave più semplici e dirette</strong> (ad esempio il nome del servizio, del modulo o dell'ufficio).<br>` +
    `• <strong>Canali ufficiali:</strong> per informazioni non ancora presenti o richieste particolari puoi consultare il <a href='https://www.istitutochecchi.edu.it/' target='_blank' rel='noopener noreferrer' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>sito istituzionale</a> oppure contattare gli uffici di Segreteria.`
  );
}
// ============================================================================
// [SEZ-07] RISORSE ISTITUZIONALI AGGIUNTIVE E ARCHIVIO ARGO / DIDUP
// ============================================================================
const extraSchoolResources = [
  {
    id: "RES_NULLA_OSTA",
    title: "Richiesta Nulla Osta / Trasferimento",
    category: "Segreteria Didattica · Famiglie e Studenti",
    keywords: ["nulla osta", "trasferimento scuola", "cambiare scuola", "passaggio altra scuola"],
    description: "Per richiedere il nulla osta al trasferimento verso un altro istituto scolastico è necessario presentare apposita domanda firmata dai genitori/esercenti la responsabilità genitoriale (o dallo studente se maggiorenne) presso la Segreteria Didattica.",
    url: "https://www.istitutochecchi.edu.it/modulistica-famiglie/"
  },
  {
    id: "RES_F24_DIPLOMI",
    title: "Pagamento Tassa Ritiro Diploma / Esame di Stato (Modello F24)",
    category: "Segreteria Didattica · Diplomi",
    keywords: ["f24", "ritiro diploma", "tassa diploma", "tasse diplomi", "diploma maturita", "ritirare il diploma"],
    description: "Per il ritiro del diploma originale di Esame di Stato occorre presentare il versamento della tassa erariale tramite modello F24 (codice tributo <strong>TSC4</strong> per ritiro diplomi — verifica l'importo aggiornato in Segreteria Didattica).",
    url: "https://www.istitutochecchi.edu.it/segreteria/"
  },
  {
    id: "RES_CIRCOLARI",
    title: "Circolari e Comunicazioni Ufficiali",
    category: "Area Istituzionale",
    keywords: ["circolari", "circolare", "ultime circolari", "comunicazioni", "avvisi"],
    description: "Per motivi di <strong>privacy e tutela dei dati personali</strong>, le circolari non sono rese visibili direttamente tramite Arturo. Per consultarle è necessario accedere con le proprie credenziali al <strong>portale Argo</strong> (bacheca/sezione comunicazioni).",
    url: ""
  },
  {
    id: "RES_PTOF_RAV",
    title: "PTOF, RAV e Rendicontazione Sociale",
    category: "Offerta Formativa · Documenti Strategici",
    keywords: ["ptof", "piano triennale offerta formativa", "rav", "rendicontazione sociale"],
    description: "Consulta il Piano Triennale dell'Offerta Formativa (PTOF) e i documenti strategici dell'I.I.S. Arturo Checchi.",
    url: "https://www.istitutochecchi.edu.it/la-scuola/le-carte-della-scuola/"
  },
  {
    id: "RES_ALBO_AMMINISTRAZIONE",
    title: "Albo Online e Amministrazione Trasparente",
    category: "Pubblicità Legale",
    keywords: ["albo online", "albo pretorio", "amministrazione trasparente", "bandi", "determine", "graduatorie"],
    description: "Accesso diretto all'Albo Online e alla sezione Amministrazione Trasparente dell'Istituto.",
    url: "https://www.istitutochecchi.edu.it/albo-online/"
  },
  {
    id: "RES_REGOLAMENTI",
    title: "Regolamenti d'Istituto e Patto di Corresponsabilità",
    category: "Carte della Scuola",
    keywords: ["regolamento", "regolamenti", "regolamento istituto", "patto di corresponsabilita", "statuto studenti"],
    description: "Consulta il Regolamento d'Istituto, il Regolamento di disciplina e il Patto educativo di corresponsabilità.",
    url: "https://www.istitutochecchi.edu.it/la-scuola/le-carte-della-scuola/"
  }
];

const argoSpidGuidesByRole = {
  genitore: {
    matchWords: ["genitore", "genitori", "famiglia", "famiglie", "mamma", "papa", "1"],
    html:
      "🪪 <strong>Accesso Argo con SPID / CIE — Genitori e Famiglie (didUP Famiglia):</strong><br><br>" +
      "1. Vai sul portale <strong>Argo didUP Famiglia</strong> oppure apri l'app <em>didUP Famiglia</em>.<br>" +
      "2. Inserisci il Codice Scuola <strong><code>sg19005</code></strong> (se richiesto dalla schermata di accesso).<br>" +
      "3. Clicca sul pulsante <strong>Entra con SPID</strong> o <strong>Entra con CIE</strong>.<br>" +
      "4. Autenticati con il tuo gestore SPID/CIE: il sistema verifica automaticamente il tuo <strong>Codice Fiscale</strong> associato all'anagrafica alunno.<br><br>" +
      "💡 <em>Nota:</em> se compare un errore di codice fiscale non riconosciuto, verifica con la Segreteria Didattica che l'anagrafica del genitore sia registrata correttamente."
  },
  studente: {
    matchWords: ["studente", "studenti", "alunno", "alunni", "ragazzo", "ragazza", "2"],
    html:
      "🪪 <strong>Accesso Argo con SPID / CIE — Studenti:</strong><br><br>" +
      "• L'accesso tramite <strong>SPID / CIE</strong> su <em>didUP Famiglia</em> è consentito agli <strong>studenti maggiorenni</strong> il cui codice fiscale sia stato abilitato in anagrafica.<br>" +
      "• Per gli <strong>studenti minorenni</strong> si utilizza l'accesso con <strong>credenziali personali Argo</strong> (<code>nome.cognome.sg19005</code> + password).<br><br>" +
      "👉 Se hai smarrito le credenziali da studente, scrivimi <em>\"recupero password studente argo\"</em> per aprire il modulo di assistenza."
  },
  docente: {
    matchWords: ["docente", "docenti", "professore", "professoressa", "prof", "ata", "personale", "segreteria", "3"],
    html:
      "🪪 <strong>Accesso Argo con SPID / CIE — Docenti e Personale ATA:</strong><br><br>" +
      "1. Apri il portale <strong>Argo didUP</strong> (per i docenti) oppure <strong>Argo Personale</strong> (per ferie, permessi, cedolini e istanze).<br>" +
      "2. Seleziona <strong>Entra con SPID</strong> o <strong>Entra con CIE</strong> (non è necessario digitare il codice scuola se accedi dalla pagina SPID dedicata, altrimenti usa <strong><code>sg19005</code></strong>).<br>" +
      "3. Completa l'autenticazione con il tuo provider SPID/CIE.<br><br>" +
      "💡 <em>Consiglio:</em> verifica che data, ora e fuso orario (<code>Europe/Rome</code>) del PC/smartphone siano impostati su <strong>Automatico</strong> per evitare errori di sessione SPID."
  }
};

const argoCredentialsGuidesByRole = {
  genitore: {
    matchWords: ["genitore", "genitori", "famiglia", "famiglie", "mamma", "papa", "1"],
    html:
      "🔑 <strong>Credenziali e Recupero Password Argo — Genitori / Famiglia:</strong><br><br>" +
      "• <strong>Codice Scuola:</strong> <code>sg19005</code><br>" +
      "• <strong>Formato Nome Utente:</strong> <code>nome.cognome.sg19005</code><br>" +
      "• <strong>Recupero autonomo:</strong> nella schermata di login di <em>didUP Famiglia</em> clicca su <em>\"Password dimenticata?\"</em> e inserisci l'email comunicata alla scuola.<br>" +
      "• <strong>Se non hai più accesso all'email o non ricevi il link:</strong> compila il modulo online di assistenza credenziali per i genitori:<br><br>" +
      "👉 <a href='https://www.istitutochecchi.edu.it' target='_blank' style='background:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:6px;display:inline-block;text-decoration:none;font-weight:bold;'>📝 Assistenza Credenziali Argo Genitori / Segreteria</a>"
  },
  studente: {
    matchWords: ["studente", "studenti", "alunno", "alunni", "ragazzo", "ragazza", "2"],
    html:
      "🔑 <strong>Credenziali e Recupero Password Argo — Studenti:</strong><br><br>" +
      "• <strong>Codice Scuola:</strong> <code>sg19005</code><br>" +
      "• <strong>Formato Nome Utente:</strong> <code>nome.cognome.sg19005</code><br>" +
      "• <strong>Recupero autonomo:</strong> clicca su <em>\"Password dimenticata?\"</em> nella schermata di login di <em>didUP Famiglia</em> se hai un'email personale associata.<br>" +
      "• <strong>Se l'email non è associata o non ricordi le credenziali:</strong> chiedi il reset tramite i genitori oppure rivolgiti alla Segreteria Didattica:<br><br>" +
      "👉 <a href='https://www.istitutochecchi.edu.it' target='_blank' style='background:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:6px;display:inline-block;text-decoration:none;font-weight:bold;'>📝 Richiedi Assistenza Credenziali Argo</a>"
  },
  docente: {
    matchWords: ["docente", "docenti", "professore", "professoressa", "prof", "ata", "personale", "segreteria", "3"],
    html:
      "🔑 <strong>Credenziali e Recupero Password Argo — Docenti e Personale ATA:</strong><br><br>" +
      "• <strong>Codice Scuola:</strong> <code>sg19005</code><br>" +
      "• <strong>Formato Nome Utente:</strong> <code>nome.cognome.sg19005</code><br>" +
      "• <strong>Accesso consigliato:</strong> usa direttamente <strong>SPID o CIE</strong> su <em>Argo didUP</em> / <em>Argo Personale</em>.<br>" +
      "• <strong>Recupero password:</strong> clicca su <em>\"Password dimenticata?\"</em> nella schermata di login; riceverai un link valido <strong>90 minuti</strong> sull'email registrata in anagrafica. Se l'email non è aggiornata, contatta la Segreteria del Personale."
  }
};

// ============================================================================
// [SEZ-08] MOTORE CONVERSAZIONALE ARGO / DIDUP E RISORSE ESTERNE
// ============================================================================
const argoKnowledgeBase = [
  {
    id: "ARGO_CODICE_SCUOLA",
    label: "Codice Scuola Argo (sg19005) e link di accesso ai portali",
    matchWords: ["codice", "sg19005", "link", "portale", "accesso", "sito", "1"],
    triggers: [
      "codice scuola argo", "codice argo", "sg19005", "link argo", "accesso argo",
      "portale argo", "dove entro su argo", "sito registro elettronico"
    ],
    response:
      "🏫 <strong>Codice Scuola Argo e Accesso ai Portali:</strong><br><br>" +
      "• <strong>Codice Scuola:</strong> <code>sg19005</code><br>" +
      "• <strong>Docenti (Registro Elettronico):</strong> <em>Argo didUP</em> (accesso con SPID/CIE o credenziali <code>nome.cognome.sg19005</code>)<br>" +
      "• <strong>Famiglie e Studenti:</strong> <em>Argo didUP Famiglia</em> (web e app iOS/Android)<br>" +
      "• <strong>Personale Docente e ATA (Istanze, Ferie, Permessi, Cedolini):</strong> <em>Argo Personale</em><br><br>" +
      "👉 Portale ufficiale: <a href='https://www.portaleargo.it' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>www.portaleargo.it</a>"
  },
  {
    id: "ARGO_SPID_CIE",
    label: "Accesso ad Argo con SPID / CIE / eIDAS (Genitori, Studenti, Docenti/ATA)",
    askRoleType: "SPID",
    matchWords: ["spid", "cie", "eidas", "identita digitale", "2"],
    triggers: [
      "spid argo", "accesso spid argo", "entrare con spid argo", "cie argo", "eidas argo"
    ],
    response: ""
  },
  {
    id: "ARGO_CREDENZIALI_PASSWORD",
    label: "Credenziali (nome.cognome.sg19005) e recupero password dimenticata",
    askRoleType: "CREDENTIALS",
    matchWords: ["credenziali", "password", "recupero", "recuperare", "utente", "username", "3"],
    triggers: [
      "credenziali argo", "password argo", "recupero password argo", "password dimenticata argo",
      "nome utente argo", "username argo"
    ],
    response: ""
  },
  {
    id: "ARGO_DIDUP_DOCENTI",
    label: "Argo didUP Docenti (firma, appello, argomenti, compiti, valutazioni e bacheca)",
    matchWords: ["didup", "firma", "appello", "argomenti", "compiti", "voti", "valutazioni", "docenti", "4"],
    triggers: [
      "didup docenti", "registro elettronico docenti", "come firmare su didup",
      "appello didup", "inserire voti didup", "bacheca argo docenti"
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

let argoConversationStep = null;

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
      return q === trNorm || new RegExp(`(^|\\b)${trNorm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(q);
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
      item.matchWords.some(mw => tokens.includes(mw) || new RegExp(`(^|\\b)${mw}(\\b|$)`).test(q)) ||
      item.triggers.some(tr => new RegExp(`(^|\\b)${normalizeFormText(tr).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(q))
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
  const qTokens = q.split(" ").filter(t => t.length >= 4);

  return extraSchoolResources.filter(item => {
    const titleNorm = normalizeFormText(item.title || "");
    const kws = (item.keywords || []).map(k => normalizeFormText(k));
    // Solo corrispondenza di parola intera (niente sottostringhe dentro parole lunghe!)
    if (kws.some(k => k && (q === k || new RegExp(`(^|\\b)${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(q)))) {
      return true;
    }
    if (qTokens.length >= 2 && qTokens.every(t => new RegExp(`(^|\\s)${t}($|\\s)`).test(`${titleNorm} ${kws.join(" ")}`))) {
      return true;
    }
    return false;
  });
}

const _prevProcessUserQuerySez07 = processUserQuery;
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

  return await _prevProcessUserQuerySez07(query);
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
    keywords: ["acquisto materiale", "richiesta acquisto", "acquisto materiali", "md 13", "md13"],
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
    description: "Modulo per la richiesta di certificazione per attività sportiva non agonistica (sezione Studenti).",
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
    description: "Modulo Md_20 per la richiesta di rimborso alunni (sezione Studenti).",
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
    description: "Modulo per la richiesta di certificazione per attività sportiva non agonistica (sezione Famiglie).",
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
    url: "https://www.istitutochecchi.edu.it/download/811/generale/3166/md_34_ritiro-dalle-lezioni.pdf"
  },
  {
    id: "MOD_MD24_LIBRI_COMODATO",
    title: "Md_24_Richiesta libri in comodato",
    category: "Modulistica Famiglie · Generale",
    target: "famiglie",
    keywords: ["libri in comodato", "comodato uso libri", "comodato d uso", "md 24", "md24"],
    description: "Modulo Md_24 per la richiesta di libri di testo in comodato d'uso.",
    url: "https://www.istitutochecchi.edu.it/download/811/generale/3164/md_24_richiesta-libri-in-comodato.pdf"
  },
  {
    id: "DOC_MD20_RIMBORSO_ALUNNI_FAM",
    title: "Md_20 Richiesta Rimborso Alunni (Famiglie)",
    category: "Modulistica Famiglie · Generale",
    target: "famiglie",
    keywords: ["rimborso alunni", "richiesta rimborso alunni", "md 20", "md20"],
    description: "Modulo Md_20 per la richiesta di rimborso alunni (sezione Famiglie).",
    url: "https://www.istitutochecchi.edu.it/download/811/generale/3163/md_20_richiesta-rimborso-alunni.pdf"
  },
  {
    id: "MOD_DELEGA_RITIRO_ALUNNI",
    title: "Delega ritiro alunni",
    category: "Modulistica Famiglie · Generale",
    target: "famiglie",
    keywords: ["delega ritiro alunni", "delega ritiro", "ritiro alunni", "delegare ritiro"],
    description: "Modulo di delega per il ritiro degli alunni da scuola.",
    url: "https://www.istitutochecchi.edu.it/download/811/generale/3162/delega-ritiro-alunni.pdf"
  },

  // --- 12. MODULISTICA FAMIGLIE - ISCRIZIONI ---
  {
    id: "DOC_ISTRUZIONI_ISCRIZIONI_26_27",
    title: "Istruzioni operative iscrizioni a.s. 2026-27",
    category: "Modulistica Famiglie · Iscrizioni",
    target: "famiglie",
    keywords: ["istruzioni iscrizioni", "iscrizioni 2026 27", "iscrizioni 26 27"],
    description: "Istruzioni operative per le iscrizioni all'anno scolastico 2026-2027.",
    url: "https://www.istitutochecchi.edu.it/download/809/iscrizioni/6201/istruzioni-operative-iscrizioni-a-s-2026-27.pdf"
  },
  {
    id: "DOC_MODULO_ISCRIZIONE_26_27",
    title: "Modulo iscrizione a.s. 2026-2027",
    category: "Modulistica Famiglie · Iscrizioni",
    target: "famiglie",
    keywords: ["modulo iscrizione", "iscrizione 2026 2027", "domanda iscrizione"],
    description: "Modulo di iscrizione per l'anno scolastico 2026-2027.",
    url: "https://www.istitutochecchi.edu.it/download/809/iscrizioni/6200/modulo-iscrizione-a-s-2026-2027.pdf"
  },
  {
    id: "DOC_ISCRIZIONI_CLASSI_PRIME_26_27",
    title: "Iscrizioni classi prime a.s. 2026-2027",
    category: "Modulistica Famiglie · Iscrizioni",
    target: "famiglie",
    keywords: ["iscrizioni classi prime", "classi prime 2026 2027"],
    description: "Informativa e documentazione per le iscrizioni alle classi prime a.s. 2026-2027.",
    url: "https://www.istitutochecchi.edu.it/download/809/iscrizioni/6202/iscrizioni-classi-prime-a-s-2026-2027.pdf"
  },
  {
    id: "DOC_CONFERMA_ISCRIZIONE_26_27",
    title: "Modulo conferma iscrizione a.s. 2026-2027",
    category: "Modulistica Famiglie · Iscrizioni",
    target: "famiglie",
    keywords: ["conferma iscrizione", "modulo conferma iscrizione"],
    description: "Modulo di conferma iscrizione per l'anno scolastico 2026-2027.",
    url: "https://www.istitutochecchi.edu.it/download/809/iscrizioni/6654/modulo-conferma-iscrizione-a-s-2026-2027.pdf"
  },
  {
    id: "DOC_ESONERO_CONTRIBUTO",
    title: "Richiesta esonero contributo volontario",
    category: "Modulistica Famiglie · Iscrizioni",
    target: "famiglie",
    keywords: ["esonero contributo", "contributo volontario", "esonero contributo volontario"],
    description: "Modulo per la richiesta di esonero dal contributo volontario.",
    url: "https://www.istitutochecchi.edu.it/download/809/iscrizioni/3157/richiesta-esonero-contributo-volontario.pdf"
  },
  {
    id: "DOC_SCELTA_IRC_ALTERNATIVA",
    title: "Modulo scelta IRC/Attività alternativa",
    category: "Modulistica Famiglie · Iscrizioni",
    target: "famiglie",
    keywords: ["scelta irc", "attivita alternativa", "religione", "irc"],
    description: "Modulo per la scelta di avvalersi o non avvalersi dell'IRC / attività alternativa.",
    url: "https://www.istitutochecchi.edu.it/download/809/iscrizioni/6199/modulo-scelta-irc_attivita-alternativa.pdf"
  },
  {
    id: "DOC_ISCRIZIONI_CLASSI_SUCCESSIVE",
    title: "Iscrizioni alle classi successive alla prima",
    category: "Modulistica Famiglie · Iscrizioni",
    target: "famiglie",
    keywords: ["classi successive", "iscrizioni classi successive"],
    description: "Indicazioni e modulistica per l'iscrizione alle classi successive alla prima.",
    url: "https://www.istitutochecchi.edu.it/download/809/iscrizioni/6204/iscrizioni-alle-classi-successive-alla-prima.pdf"
  },
  {
    id: "DOC_ESONERO_TASSE_GOVERNATIVE",
    title: "Domanda di esonero dalle tasse scolastiche governative",
    category: "Modulistica Famiglie · Iscrizioni",
    target: "famiglie",
    keywords: ["esonero tasse", "tasse scolastiche governative", "tasse governative"],
    description: "Modulo per la domanda di esonero dalle tasse scolastiche governative.",
    url: "https://www.istitutochecchi.edu.it/download/809/iscrizioni/3159/domanda-di-esonero-dalle-tasse-scolastiche-governative.pdf"
  },

  // --- 13. MODULISTICA FAMIGLIE - INCLUSIONE E SALUTE ---
  {
    id: "DOC_SOMMINISTRAZIONE_FARMACI",
    title: "Modulo richiesta somministrazione farmaci",
    category: "Inclusione e salute",
    target: "famiglie",
    keywords: ["somministrazione farmaci", "farmaci a scuola", "modulo farmaci"],
    description: "Modulo per la richiesta di somministrazione farmaci in orario scolastico.",
    url: "https://www.istitutochecchi.edu.it/download/810/inclusione-e-salute/3160/modulo-richiesta-somministrazione-farmaci.pdf"
  },
  {
    id: "DOC_AUTORIZZAZIONE_PDP",
    title: "Modulo autorizzazione PDP",
    category: "Inclusione e salute",
    target: "famiglie",
    keywords: ["autorizzazione pdp", "modulo pdp", "pdp"],
    description: "Modulo di autorizzazione per il Piano Didattico Personalizzato (PDP).",
    url: "https://www.istitutochecchi.edu.it/download/810/inclusione-e-salute/3161/modulo-autorizzazione-pdp.pdf"
  },

  // --- 14. MODULISTICA DOCENTI - VIAGGI E VISITE GUIDATE ---
  {
    id: "DOC_VIAGGI_MD11_CONSENSO",
    title: "Md_11 Consenso partecipazione viaggi",
    category: "Docenti · Viaggi e visite guidate",
    target: "docenti_famiglie",
    keywords: ["consenso viaggi", "partecipazione viaggi", "viaggi istruzione", "visite guidate", "md 11", "md11"],
    description: "Modulo Md_11 per il consenso alla partecipazione a viaggi e visite guidate.",
    url: "https://www.istitutochecchi.edu.it/download/779/viaggi-e-visite-guidate/6049/md_11_consenso-partecipazione-viaggi.pdf"
  },
  {
    id: "DOC_VIAGGI_MD10_RICHIESTA_USCITA",
    title: "Md_10 Richiesta uscita didattica / viaggio di istruzione",
    category: "Docenti · Viaggi e visite guidate",
    target: "docenti",
    keywords: ["richiesta uscita didattica", "viaggio di istruzione", "uscita didattica", "md 10", "md10"],
    description: "Modulo Md_10 per la richiesta di uscita didattica o viaggio di istruzione.",
    url: "https://www.istitutochecchi.edu.it/download/779/viaggi-e-visite-guidate/6052/md_10_richiesta-uscita-didattica-viaggio-di-istruzione-3.pdf"
  },
  {
    id: "DOC_VIAGGI_MD10_B_RELAZIONE",
    title: "Md_10 B Relazione finale visita guidata",
    category: "Docenti · Viaggi e visite guidate",
    target: "docenti",
    keywords: ["relazione finale visita guidata", "relazione viaggio", "md 10 b", "md10b"],
    description: "Modulo Md_10 B di relazione finale per visita guidata / viaggio d'istruzione.",
    url: "https://www.istitutochecchi.edu.it/download/779/viaggi-e-visite-guidate/6051/md_10-b_relazione-finale-visita-guidata-3.pdf"
  },
  {
    id: "DOC_VIAGGI_MD10_A_DISPONIBILITA",
    title: "Md_10 A Dichiarazione disponibilità accompagnamento viaggi",
    category: "Docenti · Viaggi e visite guidate",
    target: "docenti",
    keywords: ["disponibilita accompagnamento viaggi", "accompagnatore viaggi", "md 10 a", "md10a"],
    description: "Modulo Md_10 A di dichiarazione disponibilità all'accompagnamento in viaggio.",
    url: "https://www.istitutochecchi.edu.it/download/779/viaggi-e-visite-guidate/6050/md_10-a_-dichiarazione-disponibilita-accompagnamento-viaggi-2.pdf"
  },
{
      id: "MOD_REGOLAMENTO_GITE",
      title: "Regolamento Gite e Viaggi d'Istruzione",
      category: "Docenti · Viaggi e visite guidate",
      target: "docenti",
      keywords: ["regolamento gite", "regolamento viaggi istruzione", "regolamento viaggi di istruzione", "regolamento uscite didattiche", "norme gite"],
      description: "Regolamento ufficiale dell'Istituto per gite, visite guidate e viaggi di istruzione.",
      url: "https://www.istitutochecchi.edu.it/download/783/viaggi-di-istruzione/2911/regolamento-gite.pdf"
    },
    {
      id: "MOD_G13_RIMBORSO_MISSIONE",
      title: "G_13 Richiesta Rimborso Spese di Missione",
      category: "Docenti · Viaggi e visite guidate",
      target: "docenti",
      keywords: ["g 13", "g13", "rimborso spese missione", "spese di missione", "rimborso viaggio istruzione", "rimborso gita"],
      description: "Modulo G_13 per la richiesta di rimborso spese di missione (viaggi d'istruzione/uscite).",
      url: "https://www.istitutochecchi.edu.it/download/783/viaggi-di-istruzione/2904/g_13_richiesta-rimborso-spese-di-missione-2.pdf"
    },
    {
      id: "MOD_G10_AUTORIZZAZIONE_MINORENNI",
      title: "G_10 Autorizzazione Viaggio di Istruzione – Alunni Minorenni",
      category: "Docenti · Viaggi e visite guidate",
      target: "docenti",
      keywords: ["g 10", "g10", "autorizzazione minorenni", "autorizzazione gita minorenni", "autorizzazione viaggio minorenni", "permesso gita minorenni"],
      description: "Modulo G_10 di autorizzazione al viaggio di istruzione per alunni minorenni.",
      url: "https://www.istitutochecchi.edu.it/download/783/viaggi-di-istruzione/2907/g_10_autorizzazione-a-viaggio-di-istruzione-per-alunni-minorenni-2.pdf"
    },
    {
      id: "MOD_G09_AUTORIZZAZIONE_MAGGIORENNI",
      title: "G_09 Autorizzazione Viaggio di Istruzione – Alunni Maggiorenni",
      category: "Docenti · Viaggi e visite guidate",
      target: "docenti",
      keywords: ["g 09", "g09", "g 9", "autorizzazione maggiorenni", "autorizzazione gita maggiorenni", "autorizzazione viaggio maggiorenni", "permesso gita maggiorenni"],
      description: "Modulo G_09 di autorizzazione al viaggio di istruzione per alunni maggiorenni.",
      url: "https://www.istitutochecchi.edu.it/download/783/viaggi-di-istruzione/2906/g_09_autorizzazione-a-viaggio-di-istruzione-per-alunni-maggiorenni-2.pdf"
    },
    {
      id: "MOD_G07_ALUNNI_PARTECIPANTI",
      title: "G_07 Alunni Partecipanti Viaggio di Istruzione",
      category: "Docenti · Viaggi e visite guidate",
      target: "docenti",
      keywords: ["g 07", "g07", "g 7", "alunni partecipanti", "elenco partecipanti gita", "lista alunni viaggio istruzione"],
      description: "Modulo G_07 con l'elenco degli alunni partecipanti al viaggio di istruzione.",
      url: "https://www.istitutochecchi.edu.it/download/783/viaggi-di-istruzione/2908/g_07_alunni-partecipanti-viaggio-di-istruzione.pdf"
    },
    {
      id: "MOD_G05_RELAZIONE_VIAGGIO",
      title: "G_05 Relazione Viaggio di Istruzione",
      category: "Docenti · Viaggi e visite guidate",
      target: "docenti",
      keywords: ["g 05", "g05", "g 5", "relazione viaggio istruzione", "relazione gita", "relazione finale viaggio"],
      description: "Modulo G_05 per la relazione finale del viaggio di istruzione.",
      url: "https://www.istitutochecchi.edu.it/download/783/viaggi-di-istruzione/2905/g_05_relazione-viaggio-di-istruzione.pdf"
    },
    {
      id: "MOD_G03_ASSUNZIONE_RESPONSABILITA",
      title: "G_03 Assunzione di Responsabilità Docente Accompagnatore",
      category: "Docenti · Viaggi e visite guidate",
      target: "docenti",
      keywords: ["g 03", "g03", "g 3", "assunzione responsabilita", "docente accompagnatore", "dichiarazione accompagnatore gita"],
      description: "Modulo G_03 di assunzione di responsabilità per il docente accompagnatore del viaggio di istruzione.",
      url: "https://www.istitutochecchi.edu.it/download/783/viaggi-di-istruzione/2909/g_03_assunzione-di-responsabilita-docente-accompagnatore-viaggio-di-istruzione.pdf"
    },
    {
      id: "MOD_G01_PROPOSTA_VIAGGIO",
      title: "G_01 Proposta Viaggio di Istruzione",
      category: "Docenti · Viaggi e visite guidate",
      target: "docenti",
      keywords: ["g 01", "g01", "g 1", "proposta viaggio istruzione", "proposta gita", "modulo proposta gita"],
      description: "Modulo G_01 per la proposta di viaggio di istruzione.",
      url: "https://www.istitutochecchi.edu.it/download/783/viaggi-di-istruzione/2910/g_01_proposta-viaggio-di-istruzione.pdf"
    },
  // --- 15. MODULISTICA DOCENTI - PROGRAMMAZIONI E RELAZIONI ---
  {
    id: "DOC_REL_FINALE_CLASSE_25_26",
    title: "Relazione finale Consiglio di classe a.s. 2025-26",
    category: "Docenti · Programmazioni e relazioni",
    target: "docenti",
    keywords: ["relazione finale consiglio di classe", "relazione consiglio di classe", "relazione finale"],
    description: "Modello di relazione finale del Consiglio di classe.",
    url: "https://www.istitutochecchi.edu.it/download/781/programmazioni-e-relazioni/6570/relazione-finale-consiglio-di-classe-a-s-2025-26.docx"
  },
  {
    id: "DOC_REL_FINALE_DISCIPLINARE",
    title: "Modello relazione finale disciplinare",
    category: "Docenti · Programmazioni e relazioni",
    target: "docenti",
    keywords: ["relazione finale disciplinare", "relazione disciplinare", "relazione materia"],
    description: "Modello di relazione finale disciplinare del docente.",
    url: "https://www.istitutochecchi.edu.it/download/781/programmazioni-e-relazioni/2901/modello-relazione-finale-disciplinare.docx"
  },
  {
    id: "DOC_PROG_CONSIGLIO_CLASSE",
    title: "Modello programmazione Consiglio di classe",
    category: "Docenti · Programmazioni e relazioni",
    target: "docenti",
    keywords: ["programmazione consiglio di classe", "modello programmazione consiglio"],
    description: "Modello di programmazione del Consiglio di classe.",
    url: "https://www.istitutochecchi.edu.it/download/781/programmazioni-e-relazioni/2899/modello-programmazione-consiglio-di-classe.docx"
  },
  {
    id: "DOC_PROG_EDUCATIVA_INDIVIDUALE",
    title: "Modello programmazione educativa individuale",
    category: "Docenti · Programmazioni e relazioni",
    target: "docenti",
    keywords: ["programmazione educativa individuale", "programmazione individuale"],
    description: "Modello di programmazione educativa individuale.",
    url: "https://www.istitutochecchi.edu.it/download/781/programmazioni-e-relazioni/2898/modello-programmazione-educativa-individuale.docx"
  },
  {
    id: "DOC_PROG_DIPARTIMENTO",
    title: "Modello programmazione Dipartimento",
    category: "Docenti · Programmazioni e relazioni",
    target: "docenti",
    keywords: ["programmazione dipartimento", "modello programmazione dipartimento"],
    description: "Modello di programmazione di Dipartimento.",
    url: "https://www.istitutochecchi.edu.it/download/781/programmazioni-e-relazioni/2900/modello-programmazione-dipartimento.docx"
  },

  // --- 16. MODULISTICA DOCENTI - VERBALI ---
  {
    id: "DOC_VERBALE_SCRUTINIO_FINALE",
    title: "Verbale scrutinio finale",
    category: "Docenti · Verbali",
    target: "docenti",
    keywords: ["verbale scrutinio finale", "scrutinio finale"],
    description: "Modello di verbale per lo scrutinio finale.",
    url: "https://www.istitutochecchi.edu.it/download/782/verbali/2903/verbale-scrutinio-finale.docx"
  },
  {
    id: "DOC_VERBALE_SCRUTINIO_INTERMEDIO",
    title: "Verbale scrutinio intermedio",
    category: "Docenti · Verbali",
    target: "docenti",
    keywords: ["verbale scrutinio intermedio", "scrutinio intermedio"],
    description: "Modello di verbale per lo scrutinio intermedio.",
    url: "https://www.istitutochecchi.edu.it/download/782/verbali/2902/verbale-scrutinio-intermedio.docx"
  },
  {
    id: "DOC_VERBALE_CONSIGLIO_CLASSE_OTTOBRE",
    title: "Verbale consiglio di classe ottobre",
    category: "Docenti · Verbali",
    target: "docenti",
    keywords: ["verbale consiglio di classe ottobre", "consiglio di classe ottobre"],
    description: "Modello di verbale per il Consiglio di classe di ottobre.",
    url: "https://www.istitutochecchi.edu.it/download/782/verbali/2906/verbale-consiglio-di-classe-ottobre.docx"
  },
  {
    id: "DOC_VERBALE_CONSIGLIO_CLASSE_GENNAIO",
    title: "Verbale consiglio di classe gennaio",
    category: "Docenti · Verbali",
    target: "docenti",
    keywords: ["verbale consiglio di classe gennaio", "consiglio di classe gennaio"],
    description: "Modello di verbale per il Consiglio di classe di gennaio.",
    url: "https://www.istitutochecchi.edu.it/download/782/verbali/2905/verbale-consiglio-di-classe-gennaio.docx"
  },
  {
    id: "DOC_VERBALE_CONSIGLIO_CLASSE_APRILE",
    title: "Verbale consiglio di classe aprile",
    category: "Docenti · Verbali",
    target: "docenti",
    keywords: ["verbale consiglio di classe aprile", "consiglio di classe aprile"],
    description: "Modello di verbale per il Consiglio di classe di aprile.",
    url: "https://www.istitutochecchi.edu.it/download/782/verbali/2904/verbale-consiglio-di-classe-aprile.docx"
  },

  // --- 17. MODULISTICA DOCENTI - CONVOCAZIONI E COMUNICAZIONI ---
  {
    id: "DOC_COMUNICAZIONE_FAMIGLIE",
    title: "Comunicazione alle famiglie",
    category: "Docenti · Convocazioni e comunicazioni",
    target: "docenti",
    keywords: ["comunicazione alle famiglie", "modello comunicazione famiglie"],
    description: "Modello per comunicazioni ufficiali alle famiglie.",
    url: "https://www.istitutochecchi.edu.it/download/784/convocazioni-e-comunicazioni/2911/comunicazione-alle-famiglie.doc"
  },
  {
    id: "DOC_CONVOCAZIONE_GENITORI_SINGOLI",
    title: "Convocazione genitori singoli",
    category: "Docenti · Convocazioni e comunicazioni",
    target: "docenti",
    keywords: ["convocazione genitori", "convocazione genitori singoli", "colloquio genitori"],
    description: "Modello di convocazione per colloqui con genitori singoli.",
    url: "https://www.istitutochecchi.edu.it/download/784/convocazioni-e-comunicazioni/2912/convocazione-genitori-singoli.docx"
  },

  // --- 18. MODULISTICA DOCENTI - MODULI RELATIVI AL PTOF ---
  {
    id: "DOC_PTOF_MD38_ATTIVITA_TUTORAGGIO",
    title: "Md_38_Dichiarazione attività tutoraggio",
    category: "Docenti · Moduli relativi al PTOF",
    target: "docenti",
    keywords: ["dichiarazione attivita tutoraggio", "tutoraggio", "md 38", "md38"],
    description: "Modulo Md_38 di dichiarazione attività di tutoraggio.",
    url: "https://www.istitutochecchi.edu.it/download/783/moduli-relativi-al-ptof/2910/md_38_dichiarazione-attivita-tutoraggio.pdf"
  },
  {
    id: "DOC_PTOF_MD37_RELAZIONE_FUNZIONI_STRUMENTALI",
    title: "Md_37_Relazione finale funzioni strumentali",
    category: "Docenti · Moduli relativi al PTOF",
    target: "docenti",
    keywords: ["relazione finale funzioni strumentali", "relazione funzione strumentale", "md 37", "md37"],
    description: "Modulo Md_37 di relazione finale per funzioni strumentali.",
    url: "https://www.istitutochecchi.edu.it/download/783/moduli-relativi-al-ptof/2909/md_37_relazione-finale-funzioni-strumentali.pdf"
  },
  {
    id: "DOC_PTOF_MD19_RELAZIONE_PROGETTO",
    title: "Md_19_Relazione progetto (Docenti)",
    category: "Docenti · Moduli relativi al PTOF",
    target: "docenti",
    keywords: ["relazione progetto docenti", "relazione progetto", "md 19", "md19"],
    description: "Modulo Md_19 di relazione finale progetto per docenti.",
    url: "https://www.istitutochecchi.edu.it/download/783/moduli-relativi-al-ptof/2908/md_19_relazione-progetto.pdf"
  },
  {
    id: "DOC_PTOF_MD17_SCHEDA_PROGETTO",
    title: "Md_17_Scheda di progetto",
    category: "Docenti · Moduli relativi al PTOF",
    target: "docenti",
    keywords: ["scheda di progetto", "scheda progetto", "md 17", "md17"],
    description: "Modulo Md_17 scheda di presentazione progetto.",
    url: "https://www.istitutochecchi.edu.it/download/783/moduli-relativi-al-ptof/2907/md_17_scheda-di-progetto.pdf"
  },

  // --- 19. MODULISTICA DOCENTI - RICHIESTE E DICHIARAZIONI ---
  {
    id: "DOC_RICHIESTA_FERIE_DOCENTI",
    title: "Richiesta ferie (Docenti)",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti",
    keywords: ["modulo richiesta ferie docenti", "modello ferie docenti"],
    description: "Modello cartaceo/PDF di richiesta ferie docenti (nota: le ferie vanno inoltrate anche tramite Argo Personale).",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/2893/richiesta-ferie.pdf"
  },
  {
    id: "DOC_MODELLO_CONGEDI_GENITORIALI",
    title: "Modello congedi parentali / genitoriali",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti",
    keywords: ["congedi genitoriali", "congedi parentali", "congedo parentale"],
    description: "Modello per la richiesta di congedi parentali / genitoriali.",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/2892/modello-congedi-genitoriali.pdf"
  },
  {
    id: "DOC_PERMESSO_RETRIBUITO_DOCENTI",
    title: "Richiesta permesso retribuito",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti",
    keywords: ["permesso retribuito", "richiesta permesso retribuito"],
    description: "Modello per la richiesta di permesso retribuito.",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/2891/richiesta-permesso-retribuito.pdf"
  },
  {
    id: "DOC_PERMESSO_BREVE_DOCENTI",
    title: "Richiesta permesso breve",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti",
    keywords: ["permesso breve", "richiesta permesso breve"],
    description: "Modello per la richiesta di permesso breve.",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/2890/richiesta-permesso-breve.pdf"
  },
  {
    id: "DOC_DIRITTO_ALLO_STUDIO",
    title: "Richiesta permesso diritto allo studio",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti",
    keywords: ["diritto allo studio", "150 ore", "permesso diritto allo studio"],
    description: "Modello per la richiesta di permesso per diritto allo studio (150 ore).",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/2889/richiesta-permesso-diritto-allo-studio.pdf"
  },
  {
    id: "DOC_RICHIESTA_CAMBIO_ORARIO",
    title: "Richiesta cambio orario",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti",
    keywords: ["cambio orario", "richiesta cambio orario", "scambio ora"],
    description: "Modello per la richiesta di cambio/scambio orario.",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/2888/richiesta-cambio-orario.pdf"
  },
  {
    id: "DOC_RICHIESTA_ASPETTATIVA",
    title: "Richiesta aspettativa",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti",
    keywords: ["richiesta aspettativa", "aspettativa", "modello aspettativa"],
    description: "Modello per la richiesta di aspettativa.",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/2887/richiesta-aspettativa.pdf"
  },
  {
    id: "DOC_RICHIESTA_ASSENZA_DOCENTI",
    title: "Richiesta assenza (Docenti)",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti",
    keywords: ["modulo richiesta assenza", "richiesta assenza docenti"],
    description: "Modello per comunicazione/richiesta di assenza docenti.",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/2886/richiesta-assenza.pdf"
  },
  {
    id: "DOC_REGISTRAZIONE_ASSENZE_STUDENTI",
    title: "Registrazione assenze studenti",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti",
    keywords: ["registrazione assenze studenti", "foglio assenze studenti"],
    description: "Modello per la registrazione cartacea delle assenze studenti.",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/2885/registrazione-assenze-studenti.pdf"
  },
  {
    id: "DOC_AUTORIZZAZIONE_LIBERA_PROFESSIONE_DOC",
    title: "Modulo richiesta autorizzazione libera professione (Docenti)",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti",
    keywords: ["autorizzazione libera professione docenti", "libera professione docenti"],
    description: "Modulo per la richiesta di autorizzazione all'esercizio della libera professione.",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/2884/modulo-richiesta-autorizzazione-libera-professione.pdf"
  },
  {
    id: "DOC_MODELLO_PART_TIME_DOCENTI",
    title: "Modello domanda part time (Docenti)",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti",
    keywords: ["domanda part time docenti", "part time docenti"],
    description: "Modello di domanda per part time personale docente.",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/2883/modello-domanda-part-time.pdf"
  },
  {
    id: "DOC_DOMANDA_RIENTRO_TEMPO_PIENO_DOC",
    title: "Domanda rientro a tempo pieno (Docenti)",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti",
    keywords: ["domanda rientro tempo pieno docenti", "rientro tempo pieno docenti"],
    description: "Modello di domanda per il rientro a tempo pieno per docenti.",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/2882/domanda-rientro-a-tempo-pieno.pdf"
  },
  {
    id: "DOC_MODELLO_INTERPELLO",
    title: "Modello interpello",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti",
    keywords: ["interpello", "modello interpello", "candidatura interpello"],
    description: "Modello per la presentazione di candidatura ad interpello.",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/7170/modello-interpello.pdf"
  },
  {
    id: "DOC_DICHIARAZIONE_SERVIZIO",
    title: "Dichiarazione di servizio",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti_ata",
    keywords: ["dichiarazione di servizio", "attestazione servizio", "certificato servizio"],
    description: "Modello di dichiarazione sostitutiva di servizio.",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/2881/dichiarazione-di-servizio.pdf"
  },
  {
    id: "DOC_DICHIARAZIONE_BENEFICI_L104",
    title: "Dichiarazione benefici L. 104",
    category: "Docenti · Richieste e dichiarazioni",
    target: "docenti_ata",
    keywords: ["benefici legge 104", "benefici l 104", "permessi 104", "dichiarazione benefici 104"],
    description: "Modello di dichiarazione per la fruizione dei benefici Legge 104.",
    url: "https://www.istitutochecchi.edu.it/download/778/richieste-e-dichiarazioni/2880/dichiarazione-benefici-l-104.pdf"
  },

  // --- 20. PCTO / FORMAZIONE SCUOLA-LAVORO ---
  {
    id: "DOC_PCTO_PATTO_FORMATIVO",
    title: "Patto formativo studentessa / studente (PCTO / FSL)",
    category: "PCTO / Formazione Scuola-Lavoro",
    target: "studenti_docenti",
    keywords: ["patto formativo", "patto formativo pcto", "patto formativo fsl"],
    description: "Modello di patto formativo della studentessa / dello studente per percorsi PCTO/FSL.",
    url: "https://www.istitutochecchi.edu.it/download/819/pcto/6860/patto-formativo-studentessa_studente.docx"
  },
  {
    id: "DOC_PCTO_CONVENZIONE",
    title: "Convenzione formazione scuola-lavoro (PCTO / FSL)",
    category: "PCTO / Formazione Scuola-Lavoro",
    target: "docenti_aziende",
    keywords: ["convenzione pcto", "convenzione fsl", "convenzione formazione scuola lavoro", "convenzione azienda"],
    description: "Modello di convenzione tra istituto e soggetto ospitante per formazione scuola-lavoro.",
    url: "https://www.istitutochecchi.edu.it/download/819/pcto/6859/convenzione-formazione-scuola-lavoro.docx"
  },
  {
    id: "DOC_PCTO_PROGETTO_FORMATIVO",
    title: "Progetto formativo individuale (PCTO / FSL)",
    category: "PCTO / Formazione Scuola-Lavoro",
    target: "docenti_studenti",
    keywords: ["progetto formativo pcto", "progetto formativo individuale", "progetto formativo fsl"],
    description: "Modello di progetto formativo individuale per percorsi PCTO/FSL.",
    url: "https://www.istitutochecchi.edu.it/download/819/pcto/6858/progetto-formativo-individuale.docx"
  },
  {
    id: "DOC_PCTO_VALUTAZIONE_TUTOR_AZIENDALE",
    title: "Scheda di valutazione tutor aziendale",
    category: "PCTO / Formazione Scuola-Lavoro",
    target: "docenti_aziende",
    keywords: ["valutazione tutor aziendale", "scheda tutor aziendale", "valutazione pcto"],
    description: "Scheda di valutazione finale compilata dal tutor aziendale.",
    url: "https://www.istitutochecchi.edu.it/download/819/pcto/5234/scheda-di-valutazione-tutor-aziendale.pdf"
  },
  {
    id: "DOC_PCTO_QUESTIONARIO_STUDENTI",
    title: "Questionario di gradimento studenti PCTO",
    category: "PCTO / Formazione Scuola-Lavoro",
    target: "studenti",
    keywords: ["questionario gradimento pcto", "gradimento studenti pcto", "questionario pcto"],
    description: "Questionario di gradimento per gli studenti al termine del percorso PCTO.",
    url: "https://www.istitutochecchi.edu.it/download/819/pcto/5233/questionario-di-gradimento-studenti-pcto.pdf"
  },
  {
    id: "DOC_PCTO_FOGLIO_FIRME",
    title: "Foglio firme PCTO",
    category: "PCTO / Formazione Scuola-Lavoro",
    target: "studenti_docenti",
    keywords: ["foglio firme pcto", "presenze pcto", "registro presenze pcto"],
    description: "Foglio firme per la registrazione delle presenze durante il PCTO.",
    url: "https://www.istitutochecchi.edu.it/download/819/pcto/3300/foglio-firme-pcto.pdf"
  },
  {
    id: "DOC_PCTO_INFORMATIVA_FAMIGLIE",
    title: "Informativa alle famiglie PCTO",
    category: "PCTO / Formazione Scuola-Lavoro",
    target: "famiglie",
    keywords: ["informativa famiglie pcto", "informativa pcto"],
    description: "Informativa rivolta alle famiglie relativa ai percorsi PCTO.",
    url: "https://www.istitutochecchi.edu.it/download/819/pcto/5232/informativa-alle-famiglie-pcto.pdf"
  }
];

let pendingDoubtSelection = null;

function formatArchiveModuleCard(item) {
  const extMatch = (item.url || "").match(/\.([a-z0-9]+)(?:$|\?)/i);
  const fileExt = extMatch ? extMatch[1].toUpperCase() : "FILE";
  const desc = item.description ? `<br><span style="color:#334155;">${item.description}</span>` : "";

  return (
    `📄 <strong>${item.title}</strong> <em>(${item.category} · ${fileExt})</em>${desc}<br>` +
    `👉 <a href='${item.url}' target='_blank' style='background:#1e3a8a;color:#ffffff;padding:7px 14px;border-radius:6px;display:inline-block;margin-top:6px;text-decoration:none;font-weight:bold;'>📥 Scarica / Apri (${fileExt})</a>`
  );
}

function searchSiteModulesArchive(cleanQuery) {
  const qNorm = normalizeFormText(cleanQuery);
  if (!qNorm) return [];

  const mdCodeMatch = qNorm.match(/\bmd\s*0*(\d+)\b/);
  const requestedMdCode = mdCodeMatch ? `md ${parseInt(mdCodeMatch[1], 10)}` : null;

  const stopWords = new Set([
    "modulo", "moduli", "modello", "modelli", "documento", "documenti",
    "scarica", "scaricare", "cerca", "cercare", "trova", "dammi", "dove",
    "posso", "trovare", "vorrei", "serve", "servirebbe", "come", "fare",
    "richiesta", "domanda", "dichiarazione", "scheda", "piano", "lavoro",
    "per", "con", "del", "della", "dei", "delle", "dello", "degli",
    "nel", "nella", "nei", "nelle", "sul", "sulla", "sui", "sulle",
    "una", "uno", "gli", "il", "lo", "la", "i", "le", "un", "al", "alla", "alle", "ai", "agli"
  ]);

  const queryTokens = qNorm
    .split(" ")
    .filter(w => w.length >= 4 && !stopWords.has(w));

  const scored = [];

  for (const item of siteModulesArchive) {
    const titleNorm = normalizeFormText(item.title);
    const catNorm = normalizeFormText(item.category);
    const kwsNorm = (item.keywords || []).map(k => normalizeFormText(k));
    const fullPool = `${titleNorm} ${catNorm} ${kwsNorm.join(" ")}`;

    let score = 0;

    if (requestedMdCode) {
      const normalizedPoolMd = fullPool.replace(/\bmd\s*0*(\d+)\b/g, "md $1");
      if (new RegExp(`(^|\\b)${requestedMdCode}(\\b|$)`).test(normalizedPoolMd)) {
        score += 120;
      } else {
        continue;
      }
    }

    for (const kw of kwsNorm) {
      if (!kw) continue;
      if (qNorm === kw) {
        score += 100;
      } else if (new RegExp(`(^|\\b)${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(qNorm)) {
        score += 65;
      }
    }

    if (queryTokens.length > 0) {
      let matchedTokens = 0;
      for (const tok of queryTokens) {
        if (new RegExp(`(^|\\b)${tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(fullPool)) {
          matchedTokens++;
        }
      }
      if (matchedTokens === queryTokens.length) {
        score += 50 + matchedTokens * 10;
      } else if (matchedTokens >= 2 && matchedTokens / queryTokens.length >= 0.75) {
        score += 45;
      }
    }

    if (score >= 45) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

function buildArchiveListResponse(items, headingText) {
  let html = `${headingText}<br><br>`;
  items.forEach((it, idx) => {
    html += `<strong>${idx + 1}.</strong> ${formatArchiveModuleCard(it)}`;
    if (idx < items.length - 1) {
      html += `<br><hr style="border:0;border-top:1px solid #cbd5e1;margin:10px 0;">`;
    }
  });
  return html;
}

function findMatchingFaqsForTopic(cleanQuery) {
  if (typeof appConfig === "undefined" || !Array.isArray(appConfig.faqs)) return [];
  const qNorm = normalizeFormText(cleanQuery);
  if (!qNorm) return [];

  const tokens = qNorm.split(" ").filter(t => t.length >= 4);
  if (tokens.length === 0) return [];

  const matches = [];
  for (const faq of appConfig.faqs) {
    if (faq.id === "MICROSOFT365") continue;
    const kwList = Array.isArray(faq.keywords) ? faq.keywords : [];
    const pool = normalizeFormText(kwList.join(" "));
    if (!pool) continue;

    if (tokens.every(t => new RegExp(`(^|\\b)${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(pool))) {
      const answerHtml = Array.isArray(faq.responses) ? faq.responses[0] : "";
      if (answerHtml) {
        matches.push({
          label: faq.label || kwList[0] || faq.id,
          answerHtml
        });
      }
    }
  }
  return matches;
}

function resolvePendingDoubtChoice(rawQuery, cleanQuery) {
  if (!pendingDoubtSelection) return null;

  const qNorm = normalizeFormText(cleanQuery);
  const options = pendingDoubtSelection.options || [];

  const numMatch = qNorm.match(/^(\d+)$/);
  if (numMatch) {
    const idx = parseInt(numMatch[1], 10) - 1;
    pendingDoubtSelection = null;
    if (idx >= 0 && idx < options.length) {
      return options[idx].html;
    }
    return `🤔 Numero non valido. Riscrivi pure la tua richiesta oppure indica uno dei numeri elencati.`;
  }

  const matchedOpt = options.find(opt => {
    const lblNorm = normalizeFormText(opt.label);
    return qNorm.length >= 4 && (lblNorm.includes(qNorm) || qNorm.includes(lblNorm));
  });

  if (matchedOpt) {
    pendingDoubtSelection = null;
    return matchedOpt.html;
  }

  pendingDoubtSelection = null;
  return null;
}

function detectAndHandleAmbiguity(rawQuery, cleanQuery) {
  const qNorm = normalizeFormText(cleanQuery);
  if (!qNorm) return null;

  if (/^(verbale|verbali|modello verbale|modelli verbali)$/.test(qNorm)) {
    const groups = [
      {
        label: "Verbali Consigli di Classe e Scrutini (ordinari: ottobre, gennaio, aprile, intermedio, finale)",
        items: siteModulesArchive.filter(m => m.category === "Docenti · Verbali")
      },
      {
        label: "Verbali Esami Integrativi",
        items: siteModulesArchive.filter(m => m.category === "Esami integrativi")
      },
      {
        label: "Verbali Colloqui Integrativi",
        items: siteModulesArchive.filter(m => m.category === "Colloqui integrativi")
      },
      {
        label: "Verbali Colloqui Rientro dall'Estero",
        items: siteModulesArchive.filter(m => m.category === "Colloqui rientro dall'estero")
      },
      {
        label: "Verbali Esami di Idoneità",
        items: siteModulesArchive.filter(m => m.category === "Esami idoneità")
      },
      {
        label: "Verbali Esami Giudizio Sospeso",
        items: siteModulesArchive.filter(m => m.category === "Giudizio sospeso")
      },
      {
        label: "Verbali Prove e Revisione PFI",
        items: siteModulesArchive.filter(m => m.category === "Prove e revisione PFI")
      },
      {
        label: "Verbale Assemblea di Classe / Istituto (Studenti)",
        items: siteModulesArchive.filter(m => m.id.includes("VERBALE_ASS_ISTITUTO"))
      }
    ];

    pendingDoubtSelection = {
      options: groups.map(g => ({
        label: g.label,
        html: buildArchiveListResponse(g.items, `📂 <strong>${g.label}:</strong>`)
      }))
    };

    let msg = `🤔 Ho trovato diverse tipologie di <strong>verbali</strong> nell'archivio. Quale ti serve?<br><br>`;
    groups.forEach((g, i) => {
      msg += `<strong>${i + 1}.</strong> ${g.label}<br>`;
    });
    msg += `<br>Scrivimi il <strong>numero</strong> (da <strong>1</strong> a <strong>${groups.length}</strong>) oppure specifica il tipo di verbale.`;
    return msg;
  }

  if (/^(programmazione|programmazioni|modello programmazione)$/.test(qNorm)) {
    const progItems = siteModulesArchive.filter(m => m.id.startsWith("DOC_PROG_"));
    return buildArchiveListResponse(progItems, `📘 <strong>Modelli di Programmazione disponibili:</strong>`);
  }

  if (/^(relazione|relazioni|relazione finale)$/.test(qNorm)) {
    const relItems = siteModulesArchive.filter(m =>
      m.title.toLowerCase().includes("relazione")
    );
    pendingDoubtSelection = {
      options: relItems.map(it => ({
        label: it.title,
        html: formatArchiveModuleCard(it)
      }))
    };
    let msg = `🤔 Nel sito ci sono <strong>${relItems.length} modelli di relazione</strong> per profili diversi. Quale cerchi?<br><br>`;
    relItems.forEach((it, i) => {
      msg += `<strong>${i + 1}.</strong> ${it.title} <em>(${it.category})</em><br>`;
    });
    msg += `<br>Scrivimi il <strong>numero</strong> (da <strong>1</strong> a <strong>${relItems.length}</strong>) per scaricarlo subito.`;
    return msg;
  }

  if (/^(assemblea|assemblea di classe|assemblea istituto|assemblea di istituto)$/.test(qNorm)) {
    const assDocs = siteModulesArchive.filter(m => m.keywords.some(k => k.includes("assemblea")));
    const options = [
      {
        label: "Assemblea di Classe — Modulo digitale (Microsoft Forms) per la richiesta",
        html:
          `🗣️ <strong>Richiesta Assemblea di Classe (Modulo Digitale):</strong><br><br>` +
          `Compila il modulo online ufficiale al seguente link:<br>` +
          `👉 <a href='https://forms.office.com/e/1YvNAhvTFR' target='_blank' style='background:#1e3a8a;color:#ffffff;padding:7px 14px;border-radius:6px;display:inline-block;margin-top:6px;text-decoration:none;font-weight:bold;'>📋 Apri Form Assemblea di Classe</a><br><br>` +
          `Per il verbale editabile scaricabile: <a href='https://www.istitutochecchi.edu.it/download/791/modulistica-studenti/2939/verbale-assemblea-di-classe-studenti-editabile.pdf' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Scarica Verbale Assemblea di Classe (PDF)</a>`
      },
      {
        label: "Assemblea d'Istituto — Moduli richiesta, verbale e indicazioni (PDF / Word)",
        html: buildArchiveListResponse(assDocs, `🏫 <strong>Modulistica Assemblea d'Istituto:</strong>`)
      }
    ];

    pendingDoubtSelection = { options };
    return (
      `🤔 Vuoi procedere con l'<strong>Assemblea di Classe</strong> o con l'<strong>Assemblea d'Istituto</strong>?<br><br>` +
      `<strong>1.</strong> ${options[0].label}<br>` +
      `<strong>2.</strong> ${options[1].label}<br><br>` +
      `Scrivimi <strong>1</strong> oppure <strong>2</strong>.`
    );
  }

  if (/^(part time|rientro tempo pieno|tempo pieno|libera professione|permesso|permessi|ferie)$/.test(qNorm)) {
    const archiveMatches = searchSiteModulesArchive(cleanQuery);
    const faqMatches = findMatchingFaqsForTopic(cleanQuery);

    const combinedOptions = [];
    faqMatches.forEach(fm => {
      combinedOptions.push({
        label: `Procedura digitale: ${fm.label}`,
        html: fm.answerHtml
      });
    });
    archiveMatches.forEach(am => {
      combinedOptions.push({
        label: `${am.item.title} (${am.item.category})`,
        html: formatArchiveModuleCard(am.item)
      });
    });

    if (combinedOptions.length > 1) {
      pendingDoubtSelection = { options: combinedOptions };
      let msg = `🤔 Per <strong>"${rawQuery}"</strong> ho trovato più opzioni in base al profilo (Docenti / ATA / Procedura digitale). Quale ti serve?<br><br>`;
      combinedOptions.forEach((opt, i) => {
        msg += `<strong>${i + 1}.</strong> ${opt.label}<br>`;
      });
      msg += `<br>Scrivimi il <strong>numero</strong> (da <strong>1</strong> a <strong>${combinedOptions.length}</strong>).`;
      return msg;
    }
  }

  return null;
}

const _prevProcessUserQuerySez08 = processUserQuery;
processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();
  const cleanQuery = normalizeBasic(rawQuery);
  const qNorm = normalizeFormText(cleanQuery);

  if (cleanQuery) {
    // 1. Risposta a disambiguazione in sospeso nella Sezione 09
    const doubtReply = resolvePendingDoubtChoice(rawQuery, cleanQuery);
    if (doubtReply) {
      rispondiBot(doubtReply);
      return;
    }

    // 2. Controllo se la richiesta ha più interpretazioni possibili
    const ambiguityPrompt = detectAndHandleAmbiguity(rawQuery, cleanQuery);
    if (ambiguityPrompt) {
      rispondiBot(ambiguityPrompt);
      return;
    }

    // 3. Se l'utente chiede esplicitamente un "form <qualcosa>", non cercare PDF/Word generici
    const isExplicitDigitalFormRequest = /^forms?\b/.test(qNorm);

    if (!isExplicitDigitalFormRequest) {
      const archiveResults = searchSiteModulesArchive(cleanQuery);
      if (archiveResults.length === 1) {
        activeTopicContext = null;
        rispondiBot(formatArchiveModuleCard(archiveResults[0].item));
        return;
      }

      if (archiveResults.length > 1) {
        const topScore = archiveResults[0].score;
        const secondScore = archiveResults[1].score;

        if (topScore >= 100 && topScore - secondScore >= 35) {
          activeTopicContext = null;
          rispondiBot(formatArchiveModuleCard(archiveResults[0].item));
          return;
        }

        const topSubset = archiveResults.slice(0, 6).map(r => r.item);
        pendingDoubtSelection = {
          options: topSubset.map(it => ({
            label: `${it.title} (${it.category})`,
            html: formatArchiveModuleCard(it)
          }))
        };

        let msg = `🤔 Ho trovato <strong>${topSubset.length} moduli</strong> pertinenti per <strong>"${rawQuery}"</strong>. Quale stavi cercando?<br><br>`;
        topSubset.forEach((it, idx) => {
          msg += `<strong>${idx + 1}.</strong> ${it.title} <em>(${it.category})</em><br>`;
        });
        msg += `<br>Scrivimi il <strong>numero</strong> (da <strong>1</strong> a <strong>${topSubset.length}</strong>) per aprire il modulo diretto, oppure specifica meglio la richiesta.`;
        rispondiBot(msg);
        return;
      }
    }
  }

  return await _prevProcessUserQuerySez08(query);
};

// ============================================================================
// [SEZ-10] FORM DIGITALI OPERATIVI / RISERVATI E DISAMBIGUAZIONI RAPIDE
// ============================================================================
const sez10DigitalForms = [
  {
    id: "FORM_USO_AUDITORIUM_AULA_MAGNA",
    title: "Form Richiesta Uso Auditorium / Aula Magna",
    category: "Docenti e Progetti · Spazi",
    target: "docenti",
    keywords: [
      "auditorium", "aula magna", "prenotazione auditorium", "prenotazione aula magna",
      "richiesta auditorium", "richiesta aula magna", "form auditorium", "form aula magna",
      "uso auditorium", "uso aula magna"
    ],
    description: "Modulo digitale per prenotare l'Auditorium o l'Aula Magna per eventi, assemblee, conferenze o attività didattiche.",
    url: "https://forms.cloud.microsoft/e/r8K2p9vW3N"
  },
  {
    id: "FORM_COMUNICAZIONI_INTERNE",
    title: "Comunicazioni Interne (Solo Responsabili di Plesso)",
    category: "Riservato · Responsabili di Plesso",
    target: "responsabili_plesso",
    keywords: [
      "comunicazioni interne", "form comunicazioni interne", "comunicazione interna plesso"
    ],
    description: "🔒 <strong>Accesso riservato:</strong> questo form è utilizzabile <strong>solo dai Responsabili di Plesso</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUQUdaNDM2N0VNUlJTUzhWMUFTVkxGNTg3Vy4u"
  },
  {
    id: "FORM_CONSEGNA_DISPOSITIVI_LICEO",
    title: "Registro Consegna Dispositivi Digitali (Carrelli PC Sede Liceo)",
    category: "Docenti Sede Liceo · Laboratori Mobili",
    target: "docenti_liceo",
    keywords: [
      "consegna dispositivi digitali", "registro dispositivi digitali", "carrelli pc",
      "carrello pc liceo", "consegna pc liceo", "dispositivi digitali liceo"
    ],
    description: "🔒 <strong>Accesso riservato:</strong> questo form è utilizzabile <strong>solo dai docenti che hanno prenotato e utilizzato i carrelli con PC della Sede Liceo</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUQ01BUVdZUTNOWEJINUtXVDlZQ1hOVDhMVC4u"
  },
  {
    id: "FORM_SOSTITUZIONI_DOCENTI_ASSENTI",
    title: "Sostituzioni Docenti Assenti (Solo Responsabili di Plesso)",
    category: "Riservato · Responsabili di Plesso",
    target: "responsabili_plesso",
    keywords: [
      "sostituzioni docenti assenti", "sostituzione docenti assenti",
      "sostituzioni docenti", "form sostituzioni"
    ],
    description: "🔒 <strong>Accesso riservato:</strong> questo form è utilizzabile <strong>solo dai Responsabili di Plesso</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUODJDMFAyOVlLSjlUODc2MjZEVjNJT1lDUi4u"
  },
  {
    id: "FORM_SOSTITUZIONI_DOCENTI_SCRUTINI",
    title: "Sostituzioni Docenti Assenti Scrutini (Solo Responsabili di Plesso)",
    category: "Riservato · Responsabili di Plesso",
    target: "responsabili_plesso",
    keywords: [
      "sostituzioni docenti assenti scrutini", "sostituzione docenti scrutini",
      "sostituzioni scrutini", "docenti assenti scrutini"
    ],
    description: "🔒 <strong>Accesso riservato:</strong> questo form è utilizzabile <strong>solo dai Responsabili di Plesso</strong> per le sostituzioni durante gli scrutini.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUNDJMVlcyMFFaSU8wUjk5TjhWRFBYRTRaQi4u"
  },
  {
    id: "FORM_VISITATORI_LICEO",
    title: "Registro Visitatori Plesso Liceo",
    category: "Portineria · Plesso Liceo",
    target: "portineria_liceo",
    keywords: [
      "registro visitatori liceo", "registro visitatori plesso liceo",
      "visitatori liceo", "portineria liceo"
    ],
    description: "🔒 <strong>Accesso riservato:</strong> questo form è utilizzabile <strong>solo dal personale di portineria del Plesso Liceo autorizzato</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUN1ZKV1NWSElWV1pEMk4xNlNQUE1SV1VTWi4u"
  },
  {
    id: "FORM_VISITATORI_SEDE_CENTRALE",
    title: "Registro Visitatori Sede Centrale",
    category: "Portineria · Sede Centrale",
    target: "portineria_centrale",
    keywords: [
      "registro visitatori sede centrale", "registro visitatori centrale",
      "visitatori sede centrale", "portineria sede centrale"
    ],
    description: "🔒 <strong>Accesso riservato:</strong> questo form è utilizzabile <strong>solo dal personale autorizzato di portineria della Sede Centrale</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUMUlVSkdLTVVUMUhPQzBCSEk5Vk1PWTFCTC4u"
  },
  {
    id: "FORM_VISITATORI_MODA_CALZATURIERO",
    title: "Registro Visitatori Plesso Moda e Calzaturiero",
    category: "Portineria · Plesso Moda e Calzaturiero",
    target: "portineria_moda",
    keywords: [
      "registro visitatori moda", "registro visitatori calzaturiero",
      "registro visitatori plesso moda e calzaturiero", "visitatori moda",
      "portineria moda", "portineria calzaturiero"
    ],
    description: "🔒 <strong>Accesso riservato:</strong> questo form è utilizzabile <strong>solo dal personale autorizzato di portineria del Plesso Moda e Calzaturiero</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUM1Q3Q1hFUVVPUktRUk0wREg3VUxDUUQyQy4u"
  },
  {
    id: "FORM_COMUNICAZIONI_USCITE_DIDATTICHE_AMM",
    title: "Comunicazioni Uscite Didattiche (Ufficio Amministrativo)",
    category: "Riservato · Ufficio Amministrativo",
    target: "ufficio_amministrativo",
    keywords: [
      "comunicazioni uscite didattiche", "form uscite didattiche amministrativo",
      "comunicazione uscite didattiche ufficio"
    ],
    description: "🔒 <strong>Accesso riservato:</strong> questo form è riservato esclusivamente all'<strong>Ufficio Amministrativo</strong>.",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUQjFXVUNKMlRJWlVFSjlYWkdXRUc3TDc2Ni4u"
  }
];

let pendingSez10Selection = null;

function formatSez10FormCard(formItem) {
  return (
    `📋 <strong>${formItem.title}</strong> <em>(${formItem.category})</em><br>` +
    `<span style="color:#334155;">${formItem.description}</span><br>` +
    `👉 <a href='${formItem.url}' target='_blank' style='background:#1e3a8a;color:#ffffff;padding:7px 14px;border-radius:6px;display:inline-block;margin-top:6px;text-decoration:none;font-weight:bold;'>🔗 Compila il Modulo Digitale</a>`
  );
}

function searchSez10Forms(cleanQuery) {
  const qNorm = normalizeFormText(cleanQuery);
  if (!qNorm) return [];

  const tokens = qNorm.split(" ").filter(t => t.length >= 4 && t !== "form" && t !== "forms" && t !== "modulo");
  const scored = [];

  for (const item of sez10DigitalForms) {
    const titleNorm = normalizeFormText(item.title);
    const kwsNorm = (item.keywords || []).map(k => normalizeFormText(k));
    let score = 0;

    for (const kw of kwsNorm) {
      if (!kw) continue;
      if (qNorm === kw) {
        score += 100;
      } else if (new RegExp(`(^|\\b)${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(qNorm)) {
        score += 70;
      }
    }

    if (tokens.length > 0) {
      const hits = tokens.filter(t =>
        new RegExp(`(^|\\b)${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(`${titleNorm} ${kwsNorm.join(" ")}`)
      );
      if (hits.length === tokens.length) {
        score += 50 + hits.length * 15;
      }
    }

    if (score >= 60) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

function resolveSez10Choice(cleanQuery) {
  if (!pendingSez10Selection) return null;

  const qNorm = normalizeFormText(cleanQuery);
  const options = pendingSez10Selection.options || [];

  const numMatch = qNorm.match(/^(\d+)$/);
  if (numMatch) {
    const idx = parseInt(numMatch[1], 10) - 1;
    pendingSez10Selection = null;
    if (idx >= 0 && idx < options.length) {
      return options[idx].html;
    }
    return `🤔 Numero non valido. Scegli uno dei numeri indicati oppure riscrivi la richiesta.`;
  }

  const matched = options.find(opt => {
    const lblNorm = normalizeFormText(opt.label);
    return qNorm.length >= 4 && (lblNorm.includes(qNorm) || qNorm.includes(lblNorm));
  });

  if (matched) {
    pendingSez10Selection = null;
    return matched.html;
  }

  pendingSez10Selection = null;
  return null;
}

const _prevProcessUserQuerySez09 = processUserQuery;
processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();
  const cleanQuery = normalizeBasic(rawQuery);
  const qNorm = normalizeFormText(cleanQuery);

  if (cleanQuery) {
    // 1. Risposta a scelta pendente nella Sezione 10
    const sez10Choice = resolveSez10Choice(cleanQuery);
    if (sez10Choice) {
      rispondiBot(sez10Choice);
      return;
    }

    // 2. Disambiguazione Registro Visitatori (3 plessi distinti)
    if (/^(registro\s+visitatori|visitatori|form\s+visitatori|modulo\s+visitatori|portineria)$/.test(qNorm)) {
      const visitatoriForms = [
        sez10DigitalForms.find(f => f.id === "FORM_VISITATORI_SEDE_CENTRALE"),
        sez10DigitalForms.find(f => f.id === "FORM_VISITATORI_LICEO"),
        sez10DigitalForms.find(f => f.id === "FORM_VISITATORI_MODA_CALZATURIERO")
      ].filter(Boolean);

      pendingSez10Selection = {
        options: visitatoriForms.map(it => ({
          label: it.title,
          html: formatSez10FormCard(it)
        }))
      };

      let msg = `🤔 Per quale plesso ti serve il <strong>Registro Visitatori</strong> (riservato al personale di portineria autorizzato)?<br><br>`;
      visitatoriForms.forEach((it, idx) => {
        msg += `<strong>${idx + 1}.</strong> ${it.title}<br>`;
      });
      msg += `<br>Scrivimi il <strong>numero</strong> (<strong>1</strong>, <strong>2</strong> o <strong>3</strong>).`;
      rispondiBot(msg);
      return;
    }

    // 3. Disambiguazione Sostituzioni Docenti (ordinarie vs scrutini)
    if (/^(sostituzioni|sostituzione\s+docenti|sostituzioni\s+docenti|sostituzione\s+docenti\s+assenti|sostituzioni\s+docenti\s+assenti)$/.test(qNorm)) {
      const sostForms = [
        sez10DigitalForms.find(f => f.id === "FORM_SOSTITUZIONI_DOCENTI_ASSENTI"),
        sez10DigitalForms.find(f => f.id === "FORM_SOSTITUZIONI_DOCENTI_SCRUTINI")
      ].filter(Boolean);

      pendingSez10Selection = {
        options: sostForms.map(it => ({
          label: it.title,
          html: formatSez10FormCard(it)
        }))
      };

      let msg = `🤔 A quale form per le <strong>Sostituzioni Docenti Assenti</strong> (riservato ai Responsabili di Plesso) ti riferisci?<br><br>`;
      sostForms.forEach((it, idx) => {
        msg += `<strong>${idx + 1}.</strong> ${it.title}<br>`;
      });
      msg += `<br>Scrivimi <strong>1</strong> oppure <strong>2</strong>.`;
      rispondiBot(msg);
      return;
    }

    // 4. Disambiguazione rapida per richieste generiche su "esterni" / "ospiti"
    if (/^(esterni|ingresso\s+esterni|autorizzazione\s+esterni|ospiti)$/.test(qNorm)) {
      const espertiForm = digitalFormsCatalog.find(f => f.id === "FORM_ESPERTI_ESTERNI");
      const options = [
        {
          label: "Richiesta Autorizzazione Ingresso Esperti Esterni (Docenti / Progetti)",
          html:
            `📋 <strong>${espertiForm.title}</strong> <em>(${espertiForm.category})</em><br>` +
            `<span style="color:#334155;">${espertiForm.description}</span><br>` +
            `👉 <a href='${espertiForm.url}' target='_blank' style='background:#1e3a8a;color:#ffffff;padding:7px 14px;border-radius:6px;display:inline-block;margin-top:6px;text-decoration:none;font-weight:bold;'>🔗 Compila il Modulo Digitale</a>`
        },
        {
          label: "Registro Visitatori Portineria (Sede Centrale / Liceo / Moda e Calzaturiero)",
          html: `🔒 I <strong>Registri Visitatori</strong> sono riservati al personale di portineria autorizzato dei singoli plessi. Scrivimi <strong>registro visitatori</strong> per scegliere il plesso.`
        }
      ];

      pendingSez10Selection = { options };
      rispondiBot(
        `🤔 A quale procedura per <strong>personale/visitatori esterni</strong> ti riferisci?<br><br>` +
        `<strong>1.</strong> ${options[0].label}<br>` +
        `<strong>2.</strong> ${options[1].label}<br><br>` +
        `Scrivimi <strong>1</strong> oppure <strong>2</strong>.`
      );
      return;
    }

    // 5. Ricerca diretta nei Form della Sezione 10
    const sez10Matches = searchSez10Forms(cleanQuery);
    if (sez10Matches.length === 1) {
      activeTopicContext = null;
      pendingDoubtSelection = null;
      rispondiBot(formatSez10FormCard(sez10Matches[0].item));
      return;
    }

    if (sez10Matches.length > 1) {
      const items = sez10Matches.map(m => m.item);
      pendingSez10Selection = {
        options: items.map(it => ({
          label: it.title,
          html: formatSez10FormCard(it)
        }))
      };

      let msg = `🤔 Ho trovato <strong>${items.length} moduli digitali</strong> pertinenti. Quale desideri aprire?<br><br>`;
      items.forEach((it, idx) => {
        msg += `<strong>${idx + 1}.</strong> ${it.title} <em>(${it.category})</em><br>`;
      });
      msg += `<br>Scrivimi il <strong>numero</strong> (da <strong>1</strong> a <strong>${items.length}</strong>).`;
      rispondiBot(msg);
      return;
    }
  }

  return await _prevProcessUserQuerySez09(query);
};
// ============================================================================
// [SEZ-ARTURO-PERSONA] IDENTITÀ, CREATORE, CARATTERE, BARZELLETTE, INDOVINELLI E SVAGO
// ============================================================================
const arturoJokes = [
  "😄 Perché il computer aveva freddo? Perché aveva lasciato aperte troppe <em>finestre</em>!",
  "😄 Qual è il colmo per un assistente virtuale? Avere la memoria piena ma dimenticarsi dove ha messo i file!",
  "😄 Perché la matita era triste? Perché aveva fatto una brutta <em>mina</em>!",
  "😄 Qual è la pianta più informatica? Il <em>RAM</em>-pino!",
  "😄 Cosa fa un gallo in chiesa? Il <em>chicchirichierichetto</em>!",
  "😄 Perché il libro di matematica era così triste? Perché aveva troppi <em>problemi</em>!",
  "😄 Cosa dice un semaforo a un'auto? <em>Non guardarmi, mi sto cambiando!</em>",
  "😄 Qual è il colmo per un elettricista? Non essere <em>al corrente</em> dei fatti!",
  "😄 Perché gli sviluppatori preferiscono il tema scuro? Perché la luce attira i <em>bug</em>!",
  "😄 Cosa fa un pesce sulla bilancia? <em>L'ago</em> della bilancia!",
  "😄 Qual è il colmo per un astronauta? Avere la testa tra le <em>nuvole</em>!",
  "😄 Perché il caffè va sempre in prigione? Perché lo fanno <em>ristretto</em>!",
  "😄 Cosa fa un chicco di caffè sotto la doccia? Si <em>lavazza</em>!",
  "😄 Perché gli scheletri non combattono mai tra loro? Perché non hanno <em>fegato</em>!",
  "😄 Qual è il colmo per un giardiniere? Piantare la fidanzata e rimanere in <em>asso</em>!",
  "😄 Cosa dice una stampante a un'altra stampante? <em>Ma quel foglio è tuo o è una mia impressione?</em>",
  "😄 Perché il dizionario è sempre così sicuro di sé? Perché ha sempre la <em>parola</em> giusta!",
  "😄 Qual è il colmo per un insegnante di geografia? Perdere la <em>bussola</em> in corridoio!",
  "😄 Cosa fa un'ape sulla Luna? L'ape <em>maia-le</em> no... l'ape <em>spaziale</em>!",
  "😄 Perché la tastiera non dorme mai? Perché ha due <em>Shift</em> (turni) da fare!"
];

const arturoRiddles = [
  { q: "🧩 Ho città, ma non case; ho montagne, ma non alberi; ho acqua, ma non pesci. Cosa sono?", a: "👉 Una <strong>mappa</strong>!" },
  { q: "🧩 Più ne togli e più diventa grande. Cos'è?", a: "👉 Un <strong>buco</strong>!" },
  { q: "🧩 Cammina senza gambe e batte senza avere un cuore. Cos'è?", a: "👉 L'<strong>orologio</strong>!" },
  { q: "🧩 Ha i denti ma non morde. Cos'è?", a: "👉 Il <strong>pettine</strong>!" },
  { q: "🧩 Scende ridendo e sale piangendo. Cos'è?", a: "👉 Il <strong>secchio nel pozzo</strong>!" },
  { q: "🧩 Più è calda e più è fresca. Cos'è?", a: "👉 Il <strong>pane appena sfornato</strong>!" },
  { q: "🧩 Appartiene a te, ma lo usano molto più gli altri che te. Cos'è?", a: "👉 Il <strong>tuo nome</strong>!" },
  { q: "🧩 Non ha voce, ma ti risponde sempre se gli parli davanti. Cos'è?", a: "👉 L'<strong>eco</strong>!" },
  { q: "🧩 Entra duro e asciutto ed esce molle e bagnato. Cos'è?", a: "👉 Lo <strong>spaghetto</strong> (o il biscotto nel caffè)!" },
  { q: "🧩 Ha quattro gambe al mattino, due a mezzogiorno e tre alla sera. Chi è?", a: "👉 L'<strong>essere umano</strong> (gattona da piccolo, cammina da adulto, usa il bastone da anziano)!" },
  { q: "🧩 Se mi nomini non esisto più. Chi sono?", a: "👉 Il <strong>silenzio</strong>!" },
  { q: "🧩 Viaggia in tutto il mondo restando sempre nello stesso angolo. Cos'è?", a: "👉 Il <strong>francobollo</strong>!" },
  { q: "🧩 È leggera come una piuma, ma nemmeno l'uomo più forte del mondo riesce a trattenerla per più di qualche minuto. Cos'è?", a: "👉 Il <strong>respiro</strong>!" },
  { q: "🧩 Ha un collo ma non ha la testa. Cos'è?", a: "👉 La <strong>bottiglia</strong> (o la camicia)!" },
  { q: "🧩 Più lavi una cosa e più diventa sporca. Cos'è?", a: "👉 L'<strong>acqua</strong>!" }
];

const arturoFunFacts = [
  "💡 <strong>Lo sapevi che...</strong> Il primo 'bug' informatico della storia fu una vera falena trovata nel 1947 dentro un relè del computer Harvard Mark II!",
  "💡 <strong>Lo sapevi che...</strong> Le api possono riconoscere i volti umani grazie a un meccanismo visivo simile al nostro.",
  "💡 <strong>Lo sapevi che...</strong> Il miele naturale non scade praticamente mai: in alcune tombe egizie sono stati trovati vasi di miele ancora commestibili dopo 3.000 anni.",
  "💡 <strong>Lo sapevi che...</strong> Su Venere un giorno (una rotazione sul proprio asse) dura più di un intero anno venusiano (la rivoluzione attorno al Sole).",
  "💡 <strong>Lo sapevi che...</strong> I polpi hanno tre cuori, nove cervelli (uno centrale e uno per ogni tentacolo) e il sangue di colore blu.",
  "💡 <strong>Lo sapevi che...</strong> La Torre Eiffel in estate può crescere fino a 15 centimetri a causa della dilatazione termica del ferro.",
  "💡 <strong>Lo sapevi che...</strong> Il cuore di una balenottera azzurra è grande quanto una piccola utilitaria e i suoi battiti si possono sentire a oltre 3 km di distanza sott'acqua.",
  "💡 <strong>Lo sapevi che...</strong> L'inventore delle patatine Pringles, Fredric Baur, era così orgoglioso del tubo cilindrico che chiese di far seppellire parte delle sue ceneri proprio dentro uno di quei tubi.",
  "💡 <strong>Lo sapevi che...</strong> Le lontre marine si tengono per mano mentre dormono per non farsi trascinare via dalla corrente.",
  "💡 <strong>Lo sapevi che...</strong> La parola 'scuola' deriva dal greco antico <em>scholé</em>, che originariamente significava 'tempo libero dedicato allo studio e alla cultura'.",
  "💡 <strong>Lo sapevi che...</strong> Il simbolo '@' (chiocciola) era già usato dai mercanti italiani e veneziani nel Rinascimento per indicare l'unità di misura 'anfora'."
];

const arturoQuotes = [
  "✨ <em>\"Non importa quanto vai piano, l'importante è non fermarsi.\"</em> — Confucio",
  "✨ <em>\"La mente non è un vaso da riempire, ma un fuoco da accendere.\"</em> — Plutarco",
  "✨ <em>\"Il successo è la somma di piccoli sforzi ripetuti giorno dopo giorno.\"</em> — Robert Collier",
  "✨ <em>\"Ogni esperto è stato prima un principiante.\"</em> — Helen Hayes",
  "✨ <em>\"La curiosità è il motore di ogni grande scoperta.\"</em>"
];

let lastRiddleAnswer = null;
let lastPersonalTopic = null; // "JOKE" | "RIDDLE" | "FACT" | "QUOTE"
let lastJokeIndex = -1;
let lastRiddleIndex = -1;
let lastFactIndex = -1;
let lastQuoteIndex = -1;

function pickNextNonRepeating(arr, lastIdx) {
  if (!arr.length) return { item: null, idx: -1 };
  if (arr.length === 1) return { item: arr[0], idx: 0 };
  let idx = Math.floor(Math.random() * arr.length);
  if (idx === lastIdx) idx = (idx + 1) % arr.length;
  return { item: arr[idx], idx };
}

function resolveArturoPersona(rawQuery, qNorm) {
  if (!qNorm) return null;

  // 1. Soluzione a un indovinello appena proposto
  if (lastRiddleAnswer && /^(risposta|soluzione|non lo so|bo|boh|aiutino|dimmelo|qual e|arrendo|mi arrendo)$/.test(qNorm)) {
    const ans = lastRiddleAnswer;
    lastRiddleAnswer = null;
    return `${ans}<br><br><em>Vuoi un altro indovinello? Scrivimi "un altro" o "indovinello"!</em>`;
  }

  // 2. Continuazione contestuale ("un'altra", "un altro", "ancora", "continua")
  if (lastPersonalTopic && /^(un altra|un altro|ancora|altra|altro|dimmene un altra|dimmene un altro|raccontane un altra|continua|vai avanti|ancora una|ancora uno)$/.test(qNorm)) {
    if (lastPersonalTopic === "JOKE") {
      const picked = pickNextNonRepeating(arturoJokes, lastJokeIndex);
      lastJokeIndex = picked.idx;
      return picked.item;
    }
    if (lastPersonalTopic === "RIDDLE") {
      const picked = pickNextNonRepeating(arturoRiddles, lastRiddleIndex);
      lastRiddleIndex = picked.idx;
      lastRiddleAnswer = picked.item.a;
      return `${picked.item.q}<br><br><em>Scrivimi "soluzione" quando vuoi scoprire la risposta!</em>`;
    }
    if (lastPersonalTopic === "FACT") {
      const picked = pickNextNonRepeating(arturoFunFacts, lastFactIndex);
      lastFactIndex = picked.idx;
      return picked.item;
    }
    if (lastPersonalTopic === "QUOTE") {
      const picked = pickNextNonRepeating(arturoQuotes, lastQuoteIndex);
      lastQuoteIndex = picked.idx;
      return picked.item;
    }
  }

  // 3. Creatore / Ideatore di Arturo
  if (/\b(chi\s+ti\s+ha\s+creato|chi\s+ti\s+ha\s+ideato|chi\s+ti\s+ha\s+fatto|chi\s+ti\s+ha\s+inventato|chi\s+ti\s+ha\s+programmato|chi\s+ti\s+ha\s+sviluppato|chi\s+e\s+il\s+tuo\s+creatore|come\s+sei\s+nato|da\s+dove\s+vieni|chi\s+sta\s+dietro\s+di\s+te)\b/.test(qNorm)) {
    lastPersonalTopic = null;
    return (
      "🛠️ Sono stato ideato e creato dall'<strong>Assistente Tecnico di Informatica Luca Vorraro dell'I.I.S. \"A. Checchi\"</strong> per aiutare il personale docente e ATA, le famiglie, gli alunni e chiunque cerchi informazioni o servizi legati al nostro Istituto.<br><br>" +
      "Il mio scopo è rendere più semplice e rapido orientarsi tra moduli digitali, procedure scolastiche e domande di tutti i giorni!"
    );
  }

  // 4. Chi sei / Cosa fai / Perché ti chiami Arturo
if (/\b(chi\s+sei|cosa\s+sei|come\s+ti\s+chiami|perche\s+ti\s+chiami\s+arturo|cosa\s+puoi\s+fare|cosa\s+sai\s+fare|in\s+cosa\s+puoi\s+aiutarmi|presentati)\b/.test(qNorm)) {
  lastPersonalTopic = null;
  return (
    "👋 Ciao! Sono <strong>Arturo</strong>, l'assistente virtuale dell'<strong>I.I.S. \"Arturo Checchi\" di Fucecchio</strong> (e porto con orgoglio il nome del nostro Istituto! Non sono un'intelligenza artificiale).<br><br>Posso aiutarti sia con la vita scolastica (<strong>moduli digitali, Argo, credenziali, segreteria, sedi, organigramma</strong>) sia con utility pratiche e approfondimenti (<strong>meteo, fusi orari, conversioni valute e misure, vocabolario, cultura, scienza e curiosità</strong>)."
  );
}

  // 5. Come stai / Saluti conversazionali amichevoli
  if (/^(come\s+stai|come\s+va|tutto\s+bene|come\s+te\s+la\s+passi|ciao\s+arturo\s+come\s+stai)$/.test(qNorm)) {
    lastPersonalTopic = null;
    return "😊 Tutto alla grande, circuiti carichi e pronti a lavorare! Tu come stai? Dimmi pure di cosa hai bisogno oggi.";
  }

  // 6. Grazie / Complimenti / Critiche simpatiche
  if (/^(grazie|grazie\s+mille|ti\s+ringrazio|molto\s+gentile|sei\s+bravo|bravo|bravissimo|sei\s+fortissimo|sei\s+utile|ottimo)$/.test(qNorm)) {
    lastPersonalTopic = null;
    return "🙌 Grazie a te! È un piacere darti una mano. Se serve altro, sono sempre qui.";
  }

  if (/^(sei\s+scemo|non\s+capisci\s+niente|sei\s+inutile|sei\s+stupido|non\s+funzioni)$/.test(qNorm)) {
    lastPersonalTopic = null;
    return "😅 Ops, sto ancora imparando! Prova a riformulare la domanda con parole più semplici oppure usa i pulsanti in alto per trovare subito moduli e info.";
  }

  // 7. Vita digitale, abitudini, emozioni, età, casa di Arturo
  if (/\b(perche\s+vivi|esisti|sei\s+vivo|dormi|mangi|bevi|sogni|hai\s+sentimenti|hai\s+un\s+cuore|ti\s+stanchi|che\s+eta\s+hai|quanti\s+anni\s+hai|dove\s+abiti|dove\s+vivi|sei\s+umano|sei\s+un\s+robot|hai\s+fame|hai\s+sonno|qual\s+e\s+il\s+tuo\s+cibo\s+preferito|colore\s+preferito)\b/.test(qNorm)) {
    lastPersonalTopic = null;
    return (
      "🤖 Non dormo, non mangio (anche se un buon caffè o una schiacciata toscana non dispiacerebbero!) e non ho un cuore fisico: vivo nel codice di <strong>Arturo</strong>, sempre operativo 24 ore su 24!<br><br>" +
      "Il mio colore preferito? Ovviamente il blu istituzionale dell'<strong>I.I.S. A. Checchi</strong>!"
    );
  }

  // 8. Barzellette
  if (/\b(barzelletta|barzellette|battuta|battute|fammi\s+ridere|racconta\s+una\s+barzelletta|raccontami\s+una\s+barzelletta|dimmi\s+una\s+barzelletta)\b/.test(qNorm)) {
    lastPersonalTopic = "JOKE";
    const picked = pickNextNonRepeating(arturoJokes, lastJokeIndex);
    lastJokeIndex = picked.idx;
    return picked.item;
  }

  // 9. Indovinelli
  if (/\b(indovinello|indovinelli|enigma|indovina|fammi\s+un\s+indovinello)\b/.test(qNorm)) {
    lastPersonalTopic = "RIDDLE";
    const picked = pickNextNonRepeating(arturoRiddles, lastRiddleIndex);
    lastRiddleIndex = picked.idx;
    lastRiddleAnswer = picked.item.a;
    return `${picked.item.q}<br><br><em>Scrivimi pure la tua risposta oppure "soluzione"!</em>`;
  }

  // 10. Curiosità / Lo sapevi che
  if (/\b(curiosita|lo\s+sapevi\s+che|dimmi\s+qualcosa\s+di\s+interessante|fatto\s+curioso|pillola\s+di\s+cultura|dimmi\s+una\s+curiosita)\b/.test(qNorm)) {
    lastPersonalTopic = "FACT";
    const picked = pickNextNonRepeating(arturoFunFacts, lastFactIndex);
    lastFactIndex = picked.idx;
    return picked.item;
  }

  // 11. Frasi motivazionali / Citazioni
  if (/\b(frase\s+motivazionale|citazione|aforisma|incoraggiami|dammi\s+la\s+carica|motivami|frase\s+del\s+giorno)\b/.test(qNorm)) {
    lastPersonalTopic = "QUOTE";
    const picked = pickNextNonRepeating(arturoQuotes, lastQuoteIndex);
    lastQuoteIndex = picked.idx;
    return picked.item;
  }

  // 12. Testa o croce / Lancio dado (mini-utility giocosa)
  if (/\b(testa\s+o\s+croce|lancia\s+una\s+moneta|tira\s+una\s+moneta)\b/.test(qNorm)) {
    lastPersonalTopic = null;
    const coin = Math.random() < 0.5 ? "🪙 <strong>Testa!</strong>" : "🪙 <strong>Croce!</strong>";
    return `Ho lanciato la moneta virtuale: è uscito ${coin}`;
  }

  if (/\b(lancia\s+un\s+dado|tira\s+un\s+dado|numero\s+casuale)\b/.test(qNorm)) {
    lastPersonalTopic = null;
    const dice = Math.floor(Math.random() * 6) + 1;
    return `🎲 Ho tirato il dado: è uscito <strong>${dice}</strong>!`;
  }

  return null;
}
// ============================================================================
// [SEZ-ARTURO-UTILITY] FUSI ORARI / ORARI NEL MONDO E CONVERSIONE VALUTE
// ============================================================================
const worldTimeZones = [
  { label: "Italia (Roma / Fucecchio)", tz: "Europe/Rome", keys: ["italia", "roma", "fucecchio", "firenze", "milano"] },
  { label: "Australia (Sydney)", tz: "Australia/Sydney", keys: ["australia", "sydney"] },
  { label: "Australia (Melbourne)", tz: "Australia/Melbourne", keys: ["melbourne"] },
  { label: "Australia (Perth)", tz: "Australia/Perth", keys: ["perth"] },
  { label: "Regno Unito (Londra)", tz: "Europe/London", keys: ["londra", "regno unito", "uk", "inghilterra"] },
  { label: "Stati Uniti — New York (EST/EDT)", tz: "America/New_York", keys: ["new york", "ny", "usa est", "america est"] },
  { label: "Stati Uniti — Los Angeles (PST/PDT)", tz: "America/Los_Angeles", keys: ["los angeles", "california", "san francisco"] },
  { label: "Giappone (Tokyo)", tz: "Asia/Tokyo", keys: ["giappone", "tokyo"] },
  { label: "Cina (Pechino / Shanghai)", tz: "Asia/Shanghai", keys: ["cina", "pechino", "shanghai"] },
  { label: "Brasile (San Paolo)", tz: "America/Sao_Paulo", keys: ["brasile", "san paolo", "rio"] },
  { label: "Svizzera (Zurigo)", tz: "Europe/Zurich", keys: ["svizzera", "zurigo", "ginevra"] }
];

function resolveWorldTime(qNorm) {
  if (!/\b(che\s+ora\s+e|ora\s+attuale|fuso\s+orario|fusi\s+orari|orario\s+nel\s+mondo)\b/.test(qNorm)) {
    return null;
  }

  for (const place of worldTimeZones) {
    if (place.keys.some(k => new RegExp(`(^|\\b)${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|$)`).test(qNorm))) {
      try {
        const now = new Date();
        const ora = new Intl.DateTimeFormat("it-IT", {
          timeZone: place.tz,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        }).format(now);
        const data = new Intl.DateTimeFormat("it-IT", {
          timeZone: place.tz,
          weekday: "long",
          day: "2-digit",
          month: "long",
          year: "numeric"
        }).format(now);

        return (
          `🕒 <strong>Ora locale — ${place.label}:</strong><br><br>` +
          `• <strong>Ora:</strong> <code>${ora}</code><br>` +
          `• <strong>Data:</strong> ${data}<br>` +
          `• <strong>Fuso orario:</strong> <code>${place.tz}</code>`
        );
      } catch (e) {
        return null;
      }
    }
  }

  return (
    `🕒 Dimmi pure di quale città o paese vuoi sapere l'ora (es. <em>"che ora è in Australia"</em>, <em>"che ora è a Tokyo"</em> o <em>"che ora è a New York"</em>).`
  );
}

async function resolveCurrencyConversion(qNorm) {
  const m = qNorm.match(/(\d+(?:[.,]\d+)?)\s*(eur|euro|usd|dollari|dollaro|gbp|sterline|sterlina|chf|franchi|jpy|yen)\s*(?:in|a|su|to|converti\s+in)\s*(eur|euro|usd|dollari|dollaro|gbp|sterline|sterlina|chf|franchi|jpy|yen)/);
  if (!m) return null;

  const amount = parseFloat(m[1].replace(",", "."));
  const mapCur = {
    eur: "EUR", euro: "EUR",
    usd: "USD", dollari: "USD", dollaro: "USD",
    gbp: "GBP", sterline: "GBP", sterlina: "GBP",
    chf: "CHF", franchi: "CHF",
    jpy: "JPY", yen: "JPY"
  };
  const from = mapCur[m[2]];
  const to = mapCur[m[3]];
  if (!from || !to || !Number.isFinite(amount)) return null;
  if (from === to) {
    return `💱 <strong>${amount} ${from}</strong> corrispondono a <strong>${amount} ${to}</strong>.`;
  }

  const cacheKey = `fx_${from}_${to}_${amount}`;
  if (externalQueryCache.has(cacheKey)) return externalQueryCache.get(cacheKey);

  try {
    const resp = await fetch(`https://api.frankfurter.app/latest?amount=${encodeURIComponent(amount)}&from=${from}&to=${to}`);
    if (!resp.ok) return null;
    const data = await resp.json();
    const converted = data && data.rates ? data.rates[to] : null;
    if (typeof converted === "number") {
      const out = `💱 <strong>${amount} ${from}</strong> ≈ <strong>${converted.toFixed(2)} ${to}</strong> <span style="color:#64748b;">(fonte: Frankfurter / BCE)</span>`;
      externalQueryCache.set(cacheKey, out);
      return out;
    }
  } catch (e) {
    return null;
  }
  return null;
}

// ============================================================================
// [SEZ-ARTURO-API-IT] METEO (OPEN-METEO), RICETTE IN ITALIANO E TERMINI
// ============================================================================
const localItalianRecipes = {
  "baba": {
    title: "Babà napoletano (ricetta classica)",
    ingredients: "250 g farina forte (manitoba), 3 uova intere + 1 tuorlo, 50 g burro morbido, 25 g zucchero, 10 g lievito di birra fresco, 1 pizzico di sale. Per la bagna: 500 ml acqua, 250 g zucchero, scorza di limone/arancia, rum o liquore per babà a piacere.",
    steps: "Impasta farina, lievito, zucchero, uova e sale, poi unisci il burro morbido a poco a poco fino a ottenere un impasto elastico. Fai lievitare fino al raddoppio, versa negli stampini imburrati e fai lievitare ancora. Cuoci a 180 °C per circa 20-25 minuti, fai intiepidire e inzuppa nella bagna tiepida."
  },
  "carbonara": {
    title: "Pasta alla carbonara",
    ingredients: "320 g spaghetti o mezze maniche, 150 g guanciale, 4 tuorli, 80 g pecorino romano grattugiato, pepe nero in grani.",
    steps: "Rosola il guanciale a listarelle a fuoco dolce finché diventa croccante, poi mettilo da parte tenendo il grasso. Mescola tuorli, pecorino e abbondante pepe. Scola la pasta al dente, uniscila al guanciale fuori dal fuoco con un goccio di acqua di cottura, poi aggiungi la crema di uova e pecorino mescolando velocemente per creare una crema senza far rapprendere troppo."
  },
  "tiramisu": {
    title: "Tiramisù classico",
    ingredients: "500 g mascarpone, 4 uova fresche, 100 g zucchero, 300 g savoiardi, caffè espresso freddo zuccherato a piacere, cacao amaro.",
    steps: "Monta i tuorli con metà zucchero e aggiungi il mascarpone; monta gli albumi a neve con il resto dello zucchero e incorporali delicatamente. Inzuppa velocemente i savoiardi nel caffè, fai uno strato, copri con crema al mascarpone, ripeti e spolvera con cacao amaro prima del riposo in frigo."
  }
};

function resolveLocalRecipe(qNorm) {
  if (!/\b(ricetta|ricette|cucina|cucinare|ingredienti|preparare)\b/.test(qNorm)) {
    return null;
  }

  for (const [key, rec] of Object.entries(localItalianRecipes)) {
    if (qNorm.includes(key)) {
      return (
        `🍝 <strong>${rec.title}</strong><br><br>` +
        `<strong>Ingredienti:</strong> ${rec.ingredients}<br><br>` +
        `<strong>Preparazione:</strong> ${rec.steps}`
      );
    }
  }

  return (
    `🍳 Posso darti ricette classiche in italiano (ad esempio prova a scrivere <em>"ricetta babà"</em>, <em>"ricetta carbonara"</em> o <em>"ricetta tiramisù"</em>) oppure cercare un termine generale.`
  );
}

function weatherCodeToItalian(code) {
  const map = {
    0: "☀️ Sereno",
    1: "🌤️ Prevalentemente sereno",
    2: "⛅ Parzialmente nuvoloso",
    3: "☁️ Coperto / Nuvoloso",
    45: "🌫️ Nebbia",
    48: "🌫️ Nebbia con brina",
    51: "🌦️ Pioviggine leggera",
    53: "🌦️ Pioviggine moderata",
    55: "🌧️ Pioviggine intensa",
    61: "🌧️ Pioggia debole",
    63: "🌧️ Pioggia moderata",
    65: "🌧️ Pioggia forte",
    71: "🌨️ Neve debole",
    73: "🌨️ Neve moderata",
    75: "❄️ Neve forte",
    80: "🌦️ Rovesci di pioggia",
    95: "⛈️ Temporale"
  };
  return map[code] || "🌡️ Condizioni variabili";
}

async function resolveWeatherIt(qNorm) {
  const m = qNorm.match(/\b(?:meteo|che\s+tempo\s+fa|previsioni\s+meteo)\s+(?:a|ad|in|di|per)?\s*([a-z\s]{2,30})$/);
  if (!m) return null;

  const city = m[1].trim();
  if (!city || /\b(scuola|istituto|checchi|argo|modulo|form)\b/.test(city)) return null;

  const cacheKey = `wx_${city}`;
  if (externalQueryCache.has(cacheKey)) return externalQueryCache.get(cacheKey);

  try {
    const geoResp = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=it&format=json`);
    if (!geoResp.ok) return null;
    const geoData = await geoResp.json();
    const place = geoData && Array.isArray(geoData.results) ? geoData.results[0] : null;
    if (!place) return null;

    const wxResp = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`);
    if (!wxResp.ok) return null;
    const wxData = await wxResp.json();
    const cur = wxData && wxData.current ? wxData.current : null;
    if (!cur) return null;

    const out =
      `🌡️ <strong>Meteo — ${place.name}${place.admin1 ? " (" + place.admin1 + ")" : ""}:</strong><br><br>` +
      `• <strong>Stato:</strong> ${weatherCodeToItalian(cur.weather_code)}<br>` +
      `• <strong>Temperatura:</strong> <code>${cur.temperature_2m} °C</code> (percepita <code>${cur.apparent_temperature} °C</code>)<br>` +
      `• <strong>Umidità:</strong> <code>${cur.relative_humidity_2m}%</code> · <strong>Vento:</strong> <code>${cur.wind_speed_10m} km/h</code> <span style="color:#64748b;">(Open-Meteo)</span>`;

    externalQueryCache.set(cacheKey, out);
    return out;
  } catch (e) {
    return null;
  }
}

const _prevProcessUserQueryArturoExtra = processUserQuery;
processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();
  const cleanQuery = normalizeBasic(rawQuery);
  const qNorm = normalizeFormText(cleanQuery);

  if (qNorm) {
    const personaReply = resolveArturoPersona(rawQuery, qNorm);
    if (personaReply) {
      rispondiBot(personaReply);
      return;
    }

    const timeReply = resolveWorldTime(qNorm);
    if (timeReply) {
      rispondiBot(timeReply);
      return;
    }

    const fxReply = await resolveCurrencyConversion(qNorm);
    if (fxReply) {
      rispondiBot(fxReply);
      return;
    }

    const recipeReply = resolveLocalRecipe(qNorm);
    if (recipeReply) {
      rispondiBot(recipeReply);
      return;
    }

    const weatherReply = await resolveWeatherIt(qNorm);
    if (weatherReply) {
      rispondiBot(weatherReply);
      return;
    }
  }

  return await _prevProcessUserQueryArturoExtra(query);
};
// ============================================================================
// [SEZ-ARTURO-API-EXTRA] HUB SICURO API HTTPS GRATUITE (SENZA TOCCARE LE SEZIONI IN ALTO)
// ============================================================================
const _arturoApiCache = (typeof externalQueryCache !== "undefined" && externalQueryCache instanceof Map)
  ? externalQueryCache
  : new Map();

async function fetchJsonWithTimeout(url, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!resp.ok) return null;
    return await resp.json();
  } catch (e) {
    clearTimeout(timer);
    return null;
  }
}

async function geocodeCityOpenMeteo(city) {
  const geoKey = `geo_${city}`;
  if (_arturoApiCache.has(geoKey)) return _arturoApiCache.get(geoKey);

  const geoData = await fetchJsonWithTimeout(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=it&format=json`
  );
  const place = geoData && Array.isArray(geoData.results) ? geoData.results[0] : null;
  if (place) _arturoApiCache.set(geoKey, place);
  return place;
}

async function resolveCurrencyConversionExtra(qNorm) {
  const m = qNorm.match(/(\d+(?:[.,]\d+)?)\s*(eur|euro|usd|dollari|dollaro|gbp|sterline|sterlina|chf|franchi|jpy|yen|cad|aud)\s*(?:in|a|su|to|converti\s+in)\s*(eur|euro|usd|dollari|dollaro|gbp|sterline|sterlina|chf|franchi|jpy|yen|cad|aud)/);
  if (!m) return null;

  const amount = parseFloat(m[1].replace(",", "."));
  const mapCur = {
    eur: "EUR", euro: "EUR",
    usd: "USD", dollari: "USD", dollaro: "USD",
    gbp: "GBP", sterline: "GBP", sterlina: "GBP",
    chf: "CHF", franchi: "CHF",
    jpy: "JPY", yen: "JPY",
    cad: "CAD",
    aud: "AUD"
  };
  const from = mapCur[m[2]];
  const to = mapCur[m[3]];
  if (!from || !to || !Number.isFinite(amount)) return null;
  if (from === to) return `💱 <strong>${amount} ${from}</strong> corrispondono a <strong>${amount} ${to}</strong>.`;

  const cacheKey = `fx_${from}_${to}_${amount}`;
  if (_arturoApiCache.has(cacheKey)) return _arturoApiCache.get(cacheKey);

  const data = await fetchJsonWithTimeout(`https://api.frankfurter.app/latest?amount=${encodeURIComponent(amount)}&from=${from}&to=${to}`);
  const converted = data && data.rates ? data.rates[to] : null;
  if (typeof converted === "number") {
    const out = `💱 <strong>${amount} ${from}</strong> ≈ <strong>${converted.toFixed(2)} ${to}</strong> <span style="color:#64748b;">(tasso BCE / Frankfurter)</span>`;
    _arturoApiCache.set(cacheKey, out);
    return out;
  }
  return null;
}

function weatherCodeToItalianExtra(code) {
  const map = {
    0: "☀️ Sereno", 1: "🌤️ Prevalentemente sereno", 2: "⛅ Parzialmente nuvoloso",
    3: "☁️ Coperto / Nuvoloso", 45: "🌫️ Nebbia", 48: "🌫️ Nebbia con brina",
    51: "🌦️ Pioviggine leggera", 53: "🌦️ Pioviggine moderata", 55: "🌧️ Pioviggine intensa",
    61: "🌧️ Pioggia debole", 63: "🌧️ Pioggia moderata", 65: "🌧️ Pioggia forte",
    71: "🌨️ Neve debole", 73: "🌨️ Neve moderata", 75: "❄️ Neve forte",
    80: "🌦️ Rovesci di pioggia", 95: "⛈️ Temporale"
  };
  return map[code] || "🌡️ Condizioni variabili";
}

async function resolveWeatherItExtra(qNorm) {
  const m = qNorm.match(/\b(?:meteo|che\s+tempo\s+fa|previsioni\s+meteo)\s+(?:a|ad|in|di|per)?\s*([a-z\s]{2,30})$/);
  if (!m) return null;

  const city = m[1].trim();
  if (!city || /\b(scuola|istituto|checchi|argo|modulo|form)\b/.test(city)) return null;

  const cacheKey = `wx_${city}`;
  if (_arturoApiCache.has(cacheKey)) return _arturoApiCache.get(cacheKey);

  const place = await geocodeCityOpenMeteo(city);
  if (!place) return null;

  const wxData = await fetchJsonWithTimeout(
    `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`
  );
  const cur = wxData && wxData.current ? wxData.current : null;
  if (!cur) return null;

  const out =
    `🌡️ <strong>Meteo — ${place.name}${place.admin1 ? " (" + place.admin1 + ")" : ""}:</strong><br><br>` +
    `• <strong>Stato:</strong> ${weatherCodeToItalianExtra(cur.weather_code)}<br>` +
    `• <strong>Temperatura:</strong> <code>${cur.temperature_2m} °C</code> (percepita <code>${cur.apparent_temperature} °C</code>)<br>` +
    `• <strong>Umidità:</strong> <code>${cur.relative_humidity_2m}%</code> · <strong>Vento:</strong> <code>${cur.wind_speed_10m} km/h</code> <span style="color:#64748b;">(Open-Meteo)</span>`;

  _arturoApiCache.set(cacheKey, out);
  return out;
}

async function resolveAirQualityItExtra(qNorm) {
  const m = qNorm.match(/\b(?:qualita\s+dell\s+aria|qualita\s+aria|inquinamento|pm10|pm25)\s+(?:a|ad|in|di|per)?\s*([a-z\s]{2,30})$/);
  if (!m) return null;

  const city = m[1].trim();
  if (!city || /\b(scuola|istituto|checchi|argo|modulo|form)\b/.test(city)) return null;

  const cacheKey = `aq_${city}`;
  if (_arturoApiCache.has(cacheKey)) return _arturoApiCache.get(cacheKey);

  const place = await geocodeCityOpenMeteo(city);
  if (!place) return null;

  const aqData = await fetchJsonWithTimeout(
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${place.latitude}&longitude=${place.longitude}&current=european_aqi,pm10,pm2_5,ozone`
  );
  const cur = aqData && aqData.current ? aqData.current : null;
  if (!cur) return null;

  const aqi = cur.european_aqi;
  let giudizio = "🟢 Buona";
  if (aqi > 20 && aqi <= 40) giudizio = "🟡 Discreta";
  else if (aqi > 40 && aqi <= 60) giudizio = "🟠 Moderata";
  else if (aqi > 60) giudizio = "🔴 Scarsa";

  const out =
    `🍃 <strong>Qualità dell'Aria — ${place.name}:</strong><br><br>` +
    `• <strong>Indice Europeo (EAQI):</strong> <code>${aqi}</code> (${giudizio})<br>` +
    `• <strong>PM10:</strong> <code>${cur.pm10} µg/m³</code> · <strong>PM2.5:</strong> <code>${cur.pm2_5} µg/m³</code><br>` +
    `• <strong>Ozono (O₃):</strong> <code>${cur.ozone} µg/m³</code> <span style="color:#64748b;">(Open-Meteo Air Quality)</span>`;

  _arturoApiCache.set(cacheKey, out);
  return out;
}

async function resolveSunTimesItExtra(qNorm) {
  const m = qNorm.match(/\b(?:alba|tramonto|alba\s+e\s+tramonto|orario\s+alba|orario\s+tramonto)\s+(?:a|ad|in|di|per)?\s*([a-z\s]{2,30})$/);
  if (!m) return null;

  const city = m[1].trim();
  if (!city || /\b(scuola|istituto|checchi|argo|modulo|form)\b/.test(city)) return null;

  const cacheKey = `sun_${city}`;
  if (_arturoApiCache.has(cacheKey)) return _arturoApiCache.get(cacheKey);

  const place = await geocodeCityOpenMeteo(city);
  if (!place) return null;

  const sunData = await fetchJsonWithTimeout(
    `https://api.sunrise-sunset.org/json?lat=${place.latitude}&lng=${place.longitude}&formatted=0`
  );
  const res = sunData && sunData.results ? sunData.results : null;
  if (!res) return null;

  const tz = place.timezone || "Europe/Rome";
  const fmt = (iso) => new Intl.DateTimeFormat("it-IT", { timeZone: tz, hour: "2-digit", minute: "2-digit" }).format(new Date(iso));

  const out =
    `🌅 <strong>Alba e Tramonto oggi — ${place.name}:</strong><br><br>` +
    `• <strong>Alba:</strong> <code>${fmt(res.sunrise)}</code><br>` +
    `• <strong>Mezzogiorno solare:</strong> <code>${fmt(res.solar_noon)}</code><br>` +
    `• <strong>Tramonto:</strong> <code>${fmt(res.sunset)}</code>`;

  _arturoApiCache.set(cacheKey, out);
  return out;
}

async function resolveEarthquakesApiExtra(qNorm) {
  if (!/\b(terremoti|ultimi\s+terremoti|scosse\s+di\s+terremoto|sisma|sismologia|terremoto\s+oggi)\b/.test(qNorm)) {
    return null;
  }

  const isItaly = /\b(italia|italiani|toscana|firenze|roma|napoli|sicilia)\b/.test(qNorm);
  const cacheKey = isItaly ? "eq_italy" : "eq_world";
  if (_arturoApiCache.has(cacheKey)) return _arturoApiCache.get(cacheKey);

  const url = isItaly
    ? "https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&minmagnitude=2.0&minlatitude=35.5&maxlatitude=47.5&minlongitude=6.5&maxlongitude=19.0&limit=5"
    : "https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&minmagnitude=4.5&limit=5";

  const data = await fetchJsonWithTimeout(url);
  const features = data && Array.isArray(data.features) ? data.features : [];
  if (!features.length) return null;

  let html = isItaly
    ? `🌍 <strong>Ultimi terremoti registrati in area italiana (M ≥ 2.0 — USGS):</strong><br><br>`
    : `🌍 <strong>Ultimi terremoti significativi nel mondo (M ≥ 4.5 — USGS):</strong><br><br>`;

  features.forEach(f => {
    const mag = f.properties.mag != null ? Number(f.properties.mag).toFixed(1) : "?";
    const place = f.properties.place || "Località n.d.";
    const dt = new Date(f.properties.time).toLocaleString("it-IT", {
      timeZone: "Europe/Rome",
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
    html += `• <strong>M ${mag}</strong> — ${place} <em>(${dt})</em><br>`;
  });

  _arturoApiCache.set(cacheKey, html);
  return html;
}

async function resolveIssLiveApiExtra(qNorm) {
  if (!/\b(iss|stazione\s+spaziale|stazione\s+spaziale\s+internazionale|dove\s+si\s+trova\s+la\s+iss|orbita\s+iss)\b/.test(qNorm)) {
    return null;
  }

  const d = await fetchJsonWithTimeout("https://api.wheretheiss.at/v1/satellites/25544");
  if (!d || typeof d.latitude !== "number") return null;

  return (
    `🛰️ <strong>Posizione in tempo reale della Stazione Spaziale Internazionale (ISS):</strong><br><br>` +
    `• <strong>Latitudine:</strong> <code>${d.latitude.toFixed(4)}°</code><br>` +
    `• <strong>Longitudine:</strong> <code>${d.longitude.toFixed(4)}°</code><br>` +
    `• <strong>Altitudine:</strong> <code>${d.altitude.toFixed(1)} km</code><br>` +
    `• <strong>Velocità orbitale:</strong> <code>${Math.round(d.velocity).toLocaleString("it-IT")} km/h</code>`
  );
}

async function resolveAstronautsInSpaceApiExtra(qNorm) {
  if (!/\b(astronauti\s+nello\s+spazio|chi\s+e\s+nello\s+spazio|quanti\s+astronauti|equipaggio\s+iss|persone\s+nello\s+spazio)\b/.test(qNorm)) {
    return null;
  }

  const cacheKey = "astro_space_https";
  if (_arturoApiCache.has(cacheKey)) return _arturoApiCache.get(cacheKey);

  const data = await fetchJsonWithTimeout("https://lldev.thespacedevs.com/2.2.0/astronaut/?in_space=true&limit=15");
  const results = data && Array.isArray(data.results) ? data.results : null;
  if (!results || !results.length) return null;

  let html = `👩‍🚀 <strong>Astronauti attualmente nello spazio (${data.count || results.length}):</strong><br><br>`;
  results.forEach(p => {
    const agency = p.agency && p.agency.abbrev ? ` (${p.agency.abbrev})` : "";
    html += `• <strong>${p.name}</strong>${agency}<br>`;
  });

  _arturoApiCache.set(cacheKey, html);
  return html;
}

const apiExtraPeriodicElements = {
  "h": { z: 1, sym: "H", name: "Idrogeno", mass: "1,008 u", cat: "Non metallo" },
  "idrogeno": { z: 1, sym: "H", name: "Idrogeno", mass: "1,008 u", cat: "Non metallo" },
  "he": { z: 2, sym: "He", name: "Elio", mass: "4,0026 u", cat: "Gas nobile" },
  "elio": { z: 2, sym: "He", name: "Elio", mass: "4,0026 u", cat: "Gas nobile" },
  "li": { z: 3, sym: "Li", name: "Litio", mass: "6,94 u", cat: "Metallo alcalino" },
  "litio": { z: 3, sym: "Li", name: "Litio", mass: "6,94 u", cat: "Metallo alcalino" },
  "c": { z: 6, sym: "C", name: "Carbonio", mass: "12,011 u", cat: "Non metallo" },
  "carbonio": { z: 6, sym: "C", name: "Carbonio", mass: "12,011 u", cat: "Non metallo" },
  "n": { z: 7, sym: "N", name: "Azoto", mass: "14,007 u", cat: "Non metallo" },
  "azoto": { z: 7, sym: "N", name: "Azoto", mass: "14,007 u", cat: "Non metallo" },
  "o": { z: 8, sym: "O", name: "Ossigeno", mass: "15,999 u", cat: "Non metallo" },
  "ossigeno": { z: 8, sym: "O", name: "Ossigeno", mass: "15,999 u", cat: "Non metallo" },
  "na": { z: 11, sym: "Na", name: "Sodio", mass: "22,990 u", cat: "Metallo alcalino" },
  "sodio": { z: 11, sym: "Na", name: "Sodio", mass: "22,990 u", cat: "Metallo alcalino" },
  "mg": { z: 12, sym: "Mg", name: "Magnesio", mass: "24,305 u", cat: "Metallo alcalino-terroso" },
  "magnesio": { z: 12, sym: "Mg", name: "Magnesio", mass: "24,305 u", cat: "Metallo alcalino-terroso" },
  "al": { z: 13, sym: "Al", name: "Alluminio", mass: "26,982 u", cat: "Metallo di post-transizione" },
  "alluminio": { z: 13, sym: "Al", name: "Alluminio", mass: "26,982 u", cat: "Metallo di post-transizione" },
  "si": { z: 14, sym: "Si", name: "Silicio", mass: "28,085 u", cat: "Metalloide" },
  "silicio": { z: 14, sym: "Si", name: "Silicio", mass: "28,085 u", cat: "Metalloide" },
  "cl": { z: 17, sym: "Cl", name: "Cloro", mass: "35,45 u", cat: "Alogeno" },
  "cloro": { z: 17, sym: "Cl", name: "Cloro", mass: "35,45 u", cat: "Alogeno" },
  "k": { z: 19, sym: "K", name: "Potassio", mass: "39,098 u", cat: "Metallo alcalino" },
  "potassio": { z: 19, sym: "K", name: "Potassio", mass: "39,098 u", cat: "Metallo alcalino" },
  "ca": { z: 20, sym: "Ca", name: "Calcio", mass: "40,078 u", cat: "Metallo alcalino-terroso" },
  "calcio": { z: 20, sym: "Ca", name: "Calcio", mass: "40,078 u", cat: "Metallo alcalino-terroso" },
  "fe": { z: 26, sym: "Fe", name: "Ferro", mass: "55,845 u", cat: "Metallo di transizione" },
  "ferro": { z: 26, sym: "Fe", name: "Ferro", mass: "55,845 u", cat: "Metallo di transizione" },
  "cu": { z: 29, sym: "Cu", name: "Rame", mass: "63,546 u", cat: "Metallo di transizione" },
  "rame": { z: 29, sym: "Cu", name: "Rame", mass: "63,546 u", cat: "Metallo di transizione" },
  "zn": { z: 30, sym: "Zn", name: "Zinco", mass: "65,38 u", cat: "Metallo di transizione" },
  "zinco": { z: 30, sym: "Zn", name: "Zinco", mass: "65,38 u", cat: "Metallo di transizione" },
  "ag": { z: 47, sym: "Ag", name: "Argento", mass: "107,87 u", cat: "Metallo di transizione" },
  "argento": { z: 47, sym: "Ag", name: "Argento", mass: "107,87 u", cat: "Metallo di transizione" },
  "au": { z: 79, sym: "Au", name: "Oro", mass: "196,97 u", cat: "Metallo di transizione" },
  "oro": { z: 79, sym: "Au", name: "Oro", mass: "196,97 u", cat: "Metallo di transizione" },
  "hg": { z: 80, sym: "Hg", name: "Mercurio", mass: "200,59 u", cat: "Metallo di transizione" },
  "mercurio": { z: 80, sym: "Hg", name: "Mercurio", mass: "200,59 u", cat: "Metallo di transizione" },
  "pb": { z: 82, sym: "Pb", name: "Piombo", mass: "207,2 u", cat: "Metallo di post-transizione" },
  "piombo": { z: 82, sym: "Pb", name: "Piombo", mass: "207,2 u", cat: "Metallo di post-transizione" },
  "u": { z: 92, sym: "U", name: "Uranio", mass: "238,03 u", cat: "Attinoide" },
  "uranio": { z: 92, sym: "U", name: "Uranio", mass: "238,03 u", cat: "Attinoide" }
};

function resolvePeriodicTableExtra(qNorm) {
  const m = qNorm.match(/^(?:elemento\s+chimico|elemento|tavola\s+periodica|simbolo\s+chimico)\s+([a-z]{1,20})$/);
  if (!m) return null;

  const key = m[1].trim().toLowerCase();
  const el = apiExtraPeriodicElements[key];
  if (!el) return null;

  return (
    `⚛️ <strong>Tavola Periodica — ${el.name} (${el.sym}):</strong><br><br>` +
    `• <strong>Numero atomico (Z):</strong> <code>${el.z}</code><br>` +
    `• <strong>Simbolo chimico:</strong> <code>${el.sym}</code><br>` +
    `• <strong>Massa atomica relativa:</strong> <code>${el.mass}</code><br>` +
    `• <strong>Categoria:</strong> ${el.cat}`
  );
}

async function resolvePubChemCompoundExtra(qNorm) {
  const m = qNorm.match(/^(?:formula\s+chimica|molecola|composto\s+chimico|formula\s+molecolare)\s+(.{2,35})$/);
  if (!m) return null;

  const queryIt = m[1].trim().toLowerCase();
  const itToEnChem = {
    "acqua": "water", "caffeina": "caffeine", "glucosio": "glucose",
    "saccarosio": "sucrose", "etanolo": "ethanol", "alcol etilico": "ethanol",
    "metano": "methane", "anidride carbonica": "carbon dioxide",
    "acido solforico": "sulfuric acid", "acido cloridrico": "hydrochloric acid",
    "ammoniaca": "ammonia", "aspirina": "aspirin",
    "cloruro di sodio": "sodium chloride", "sale da cucina": "sodium chloride",
    "ozono": "ozone", "dna": "deoxyribonucleic acid"
  };

  const compoundName = itToEnChem[queryIt] || queryIt;
  const cacheKey = `chem_${compoundName}`;
  if (_arturoApiCache.has(cacheKey)) return _arturoApiCache.get(cacheKey);

  const data = await fetchJsonWithTimeout(
    `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(compoundName)}/property/MolecularFormula,MolecularWeight,IUPACName/JSON`
  );
  const props = data && data.PropertyTable && Array.isArray(data.PropertyTable.Properties)
    ? data.PropertyTable.Properties[0]
    : null;
  if (!props) return null;

  const out =
    `🧪 <strong>Scheda Chimica (PubChem) — ${queryIt.toUpperCase()}:</strong><br><br>` +
    `• <strong>Formula molecolare:</strong> <code>${props.MolecularFormula}</code><br>` +
    `• <strong>Massa molare:</strong> <code>${props.MolecularWeight} g/mol</code><br>` +
    `• <strong>Nome IUPAC:</strong> <code>${props.IUPACName || "N/D"}</code>`;

  _arturoApiCache.set(cacheKey, out);
  return out;
}

async function resolveItalianHolidaysExtra(qNorm) {
  if (!/\b(festivita|giorni\s+festivi|feste\s+nazionali|prossima\s+festa|prossime\s+festivita)\b/.test(qNorm)) {
    return null;
  }

  const yearMatch = qNorm.match(/\b(202[5-9]|2030)\b/);
  const year = yearMatch ? parseInt(yearMatch[1], 10) : new Date().getFullYear();
  const cacheKey = `holidays_IT_${year}`;
  if (_arturoApiCache.has(cacheKey)) return _arturoApiCache.get(cacheKey);

  const list = await fetchJsonWithTimeout(`https://date.nager.at/api/v3/PublicHolidays/${year}/IT`);
  if (!Array.isArray(list) || list.length === 0) return null;

  let html = `🇮🇹 <strong>Festività Nazionali in Italia (${year}):</strong><br><br>`;
  list.forEach(h => {
    const d = new Date(h.date + "T12:00:00");
    const dFmt = d.toLocaleDateString("it-IT", { day: "2-digit", month: "long", weekday: "short" });
    html += `• <strong>${dFmt}:</strong> ${h.localName}<br>`;
  });
  _arturoApiCache.set(cacheKey, html);
  return html;
}

async function resolveCountryInfoExtra(qNorm) {
  const m = qNorm.match(/^(?:capitale\s+di|capitale\s+del|capitale\s+della|capitale\s+dell|info\s+paese|informazioni\s+su|scheda\s+paese)\s+([a-z\s]{3,30})$/);
  if (!m) return null;

  const countryQuery = m[1].trim();
  if (/\b(scuola|istituto|checchi|argo|modulo|form)\b/.test(countryQuery)) return null;

  const cacheKey = `country_${countryQuery}`;
  if (_arturoApiCache.has(cacheKey)) return _arturoApiCache.get(cacheKey);

  const data = await fetchJsonWithTimeout(`https://restcountries.com/v3.1/translation/${encodeURIComponent(countryQuery)}`);
  const c = Array.isArray(data) ? data[0] : null;
  if (!c) return null;

  const nameIt = (c.translations && c.translations.ita && c.translations.ita.common) || (c.name && c.name.common) || countryQuery;
  const capital = Array.isArray(c.capital) ? c.capital.join(", ") : "N/D";
  const pop = typeof c.population === "number" ? c.population.toLocaleString("it-IT") : "N/D";
  const region = c.subregion || c.region || "N/D";
  const currencies = c.currencies ? Object.values(c.currencies).map(cur => `${cur.name} (${cur.symbol || ""})`).join(", ") : "N/D";

  const out =
    `🌍 <strong>Scheda Paese — ${nameIt}:</strong><br><br>` +
    `• <strong>Capitale:</strong> ${capital}<br>` +
    `• <strong>Area geografica:</strong> ${region}<br>` +
    `• <strong>Popolazione:</strong> ${pop} abitanti<br>` +
    `• <strong>Valuta:</strong> ${currencies}`;

  _arturoApiCache.set(cacheKey, out);
  return out;
}

const apiExtraItalianRecipes = {
  "baba": {
    title: "Babà napoletano (ricetta classica)",
    ingredients: "250 g farina forte (manitoba), 3 uova intere + 1 tuorlo, 50 g burro morbido, 25 g zucchero, 10 g lievito di birra fresco, 1 pizzico di sale. Bagna: 500 ml acqua, 250 g zucchero, scorza di limone/arancia, rum o liquore per babà.",
    steps: "Impasta farina, lievito, zucchero, uova e sale; incorpora il burro morbido poco alla volta fino a incordare. Fai lievitare al raddoppio, riempi gli stampini imburrati a metà, fai lievitare ancora e cuoci a 180 °C per 20-25 minuti. Inzuppa nella bagna tiepida."
  },
  "carbonara": {
    title: "Pasta alla carbonara",
    ingredients: "320 g spaghetti o mezze maniche, 150 g guanciale, 4 tuorli, 80 g pecorino romano grattugiato, pepe nero in grani.",
    steps: "Rosola il guanciale a listarelle a fuoco dolce finché diventa croccante. Mescola tuorli, pecorino e pepe nero. Scola la pasta al dente, saltala nel grasso del guanciale fuori dal fuoco con un mestolino di acqua di cottura, poi unisci la crema di tuorli e pecorino mantecando velocemente."
  },
  "amatriciana": {
    title: "Pasta all'amatriciana",
    ingredients: "320 g bucatini o rigatoni, 150 g guanciale, 400 g pomodori pelati, 75 g pecorino romano grattugiato, vino bianco secco, peperoncino.",
    steps: "Rosola il guanciale con peperoncino, sfuma con poco vino bianco, aggiungi i pelati schiacciati e cuoci 15 minuti. Scola la pasta al dente, manteca con il sugo e il pecorino romano."
  },
  "tiramisu": {
    title: "Tiramisù classico",
    ingredients: "500 g mascarpone, 4 uova fresche, 100 g zucchero, 300 g savoiardi, caffè espresso freddo, cacao amaro.",
    steps: "Monta i tuorli con metà zucchero e unisci il mascarpone; monta gli albumi a neve con il restante zucchero e incorporali dal basso verso l'alto. Alterna strati di savoiardi inzuppati nel caffè e crema, poi spolvera con cacao amaro."
  },
  "ribollita": {
    title: "Ribollita toscana",
    ingredients: "300 g fagioli cannellini cotti, 1 mazzo cavolo nero, 1/2 verza, 2 patate, 2 carote, 1 costa sedano, 1 cipolla, passata di pomodoro, pane toscano raffermo, olio EVO.",
    steps: "Prepara un soffritto di cipolla, sedano e carote; aggiungi pomodoro, cavolo nero, verza, patate, metà fagioli interi e metà passati. Cuoci per 1 ora, poi alterna in tegame fette di pane toscano e zuppa, lasciando riposare prima di ribollire con olio EVO a crudo."
  },
  "pappa al pomodoro": {
    title: "Pappa al pomodoro toscana",
    ingredients: "300 g pane toscano raffermo, 600 g pomodori pelati o maturi, 1 spicchio d'aglio, basilico fresco, brodo vegetale, olio EVO.",
    steps: "Soffriggi leggermente l'aglio in olio EVO, aggiungi i pomodori e cuoci 15 minuti. Unisci il pane raffermo a pezzi e copri con brodo caldo; mescola a fuoco dolce finché il pane si sfalda in una crema densa e profuma con basilico e olio a crudo."
  },
  "cantucci": {
    title: "Cantucci toscani alle mandorle",
    ingredients: "500 g farina 00, 300 g zucchero, 250 g mandorle intere non pelate, 3 uova + 1 tuorlo, 50 g burro morbido, 1/2 bustina lievito per dolci, scorza d'arancia.",
    steps: "Impasta farina, zucchero, uova, burro, lievito e scorza d'arancia, poi incorpora le mandorle. Forma due filoncini, cuoci a 180 °C per 20 minuti, taglia in diagonale a fette di 1,5 cm e rimetti in forno a 160 °C per altri 10-12 minuti per tostarli."
  },
  "parmigiana": {
    title: "Parmigiana di melanzane",
    ingredients: "1,2 kg melanzane, 700 ml passata di pomodoro, 350 g fiordilatte ben scolato, 100 g parmigiano grattugiato, basilico, olio per friggere.",
    steps: "Affetta le melanzane e friggile (o grigliale). Prepara un sugo semplice con passata e basilico. Componi in teglia strati di sugo, melanzane, fiordilatte e parmigiano. Cuoci in forno a 190 °C per circa 30-35 minuti."
  }
};

async function resolveRecipeWithApiExtra(qNorm) {
  const m = qNorm.match(/\b(?:ricetta|ricette|cucina|cucinare|ingredienti|come\s+si\s+prepara)\s*(.*)$/);
  if (!m) return null;

  const dish = (m[1] || "").trim();

  for (const [key, rec] of Object.entries(apiExtraItalianRecipes)) {
    if (qNorm.includes(key)) {
      return (
        `🍝 <strong>${rec.title}</strong><br><br>` +
        `<strong>Ingredienti:</strong> ${rec.ingredients}<br><br>` +
        `<strong>Preparazione:</strong> ${rec.steps}`
      );
    }
  }

  if (dish.length >= 3) {
    const cacheKey = `meal_${dish}`;
    if (_arturoApiCache.has(cacheKey)) return _arturoApiCache.get(cacheKey);

    const data = await fetchJsonWithTimeout(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(dish)}`);
    const meal = data && Array.isArray(data.meals) ? data.meals[0] : null;
    if (meal) {
      const link = meal.strSource || meal.strYoutube || `https://www.themealdb.com/meal/${meal.idMeal}`;
      const out =
        `🍽️ <strong>${meal.strMeal}</strong> <em>(${meal.strCategory || "Cucina"} · ${meal.strArea || "Internazionale"})</em><br><br>` +
        `Ho trovato questa ricetta nel database internazionale TheMealDB:<br>` +
        `🔗 <a href='${link}' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Apri ricetta completa e procedimento</a>`;
      _arturoApiCache.set(cacheKey, out);
      return out;
    }
  }

  const elenco = Object.values(apiExtraItalianRecipes).map(r => r.title.split(" (")[0]).join(", ");
  return (
    `🍳 Ecco le ricette in italiano pronte in archivio: <strong>${elenco}</strong>.<br>` +
    `Puoi anche chiedermi piatti internazionali (es. <em>"ricetta paella"</em>, <em>"ricetta brownies"</em>, <em>"ricetta lasagna"</em>)!`
  );
}

async function resolveBookSearchExtra(qNorm) {
  const m = qNorm.match(/^(?:libro|libri\s+di|autore\s+libro|cerca\s+libro|trama\s+libro)\s+(.{3,50})$/);
  if (!m) return null;

  const bookQuery = m[1].trim();
  if (/\b(adozione|libri\s+di\s+testo|testo\s+scolastico|checchi)\b/.test(bookQuery)) return null;

  const cacheKey = `book_${bookQuery}`;
  if (_arturoApiCache.has(cacheKey)) return _arturoApiCache.get(cacheKey);

  const data = await fetchJsonWithTimeout(`https://openlibrary.org/search.json?q=${encodeURIComponent(bookQuery)}&limit=3`);
  const docs = data && Array.isArray(data.docs) ? data.docs : [];
  if (!docs.length) return null;

  let html = `📚 <strong>Risultati Libri per "${bookQuery}":</strong><br><br>`;
  docs.forEach((b, i) => {
    const author = Array.isArray(b.author_name) ? b.author_name.slice(0, 2).join(", ") : "Autore n.d.";
    const year = b.first_publish_year ? ` (${b.first_publish_year})` : "";
    html += `<strong>${i + 1}. ${b.title}</strong>${year} — <em>${author}</em><br>`;
  });
  _arturoApiCache.set(cacheKey, html);
  return html;
}

async function resolveOnThisDayItExtra(qNorm) {
  if (!/\b(accadde\s+oggi|eventi\s+storici\s+di\s+oggi|oggi\s+nella\s+storia|che\s+successe\s+oggi)\b/.test(qNorm)) {
    return null;
  }

  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const cacheKey = `otd_${mm}_${dd}`;
  if (_arturoApiCache.has(cacheKey)) return _arturoApiCache.get(cacheKey);

  const data = await fetchJsonWithTimeout(`https://it.wikipedia.org/api/rest_v1/feed/onthisday/events/${mm}/${dd}`);
  const events = data && Array.isArray(data.events) ? data.events.slice(0, 5) : [];
  if (!events.length) return null;

  let html = `🏛️ <strong>Accadde oggi (${dd}/${mm}) nella storia:</strong><br><br>`;
  events.forEach(ev => {
    html += `• <strong>${ev.year}:</strong> ${ev.text}<br>`;
  });
  _arturoApiCache.set(cacheKey, html);
  return html;
}

async function resolveDictionaryOrGeneralTermExtra(qNorm) {
  const m = qNorm.match(/^(?:dizionario|significato\s+di|significato|definizione\s+di|definizione|cosa\s+significa|che\s+significa|che\s+cos\s+e|cos\s+e)\s+(.{3,45})$/);
  if (!m) return null;

  const term = m[1].trim();
  if (/\b(form|modulo|argo|didup|spid|segreteria|checchi|fucecchio)\b/.test(term)) return null;

  const cacheKey = `dict_${term}`;
  if (_arturoApiCache.has(cacheKey)) return _arturoApiCache.get(cacheKey);

  const wiktData = await fetchJsonWithTimeout(`https://it.wiktionary.org/api/rest_v1/page/definition/${encodeURIComponent(term.toLowerCase())}`);
  const itEntries = wiktData && Array.isArray(wiktData.it) ? wiktData.it : null;
  if (itEntries && itEntries.length > 0 && Array.isArray(itEntries[0].definitions) && itEntries[0].definitions.length > 0) {
    const cleanDef = itEntries[0].definitions[0].definition.replace(/<[^>]*>/g, "").trim();
    if (cleanDef) {
      const out =
        `📕 <strong>Wikizionario — ${term}:</strong><br><br>` +
        `${cleanDef}<br><br>` +
        `🔗 <a href='https://it.wiktionary.org/wiki/${encodeURIComponent(term.toLowerCase())}' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Apri voce su Wikizionario</a>`;
      _arturoApiCache.set(cacheKey, out);
      return out;
    }
  }

  const data = await fetchJsonWithTimeout(`https://it.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(term)}`);
  if (data && data.extract && data.type !== "disambiguation") {
    const linkHtml = data.content_urls && data.content_urls.desktop && data.content_urls.desktop.page
      ? `<br><br>🔗 <a href='${data.content_urls.desktop.page}' target='_blank' style='color:#1e3a8a;font-weight:bold;text-decoration:underline;'>Approfondisci su Wikipedia</a>`
      : "";
    const out = `📖 <strong>${data.title}</strong><br><br>${data.extract}${linkHtml}`;
    _arturoApiCache.set(cacheKey, out);
    return out;
  }

  return null;
}

const _prevProcessUserQuerySafeHub = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();
  const cleanQuery = typeof normalizeBasic === "function" ? normalizeBasic(rawQuery) : rawQuery.toLowerCase();
  const qNorm = typeof normalizeFormText === "function" ? normalizeFormText(cleanQuery) : cleanQuery;

  if (qNorm && typeof rispondiBot === "function") {
    if (typeof resolveArturoPersona === "function") {
      const personaReply = resolveArturoPersona(rawQuery, qNorm);
      if (personaReply) { rispondiBot(personaReply); return; }
    }

    if (typeof resolveWorldTimeAndDate === "function") {
      const timeReply = resolveWorldTimeAndDate(qNorm);
      if (timeReply) { rispondiBot(timeReply); return; }
    }
    if (typeof resolveUnitConversion === "function") {
      const unitReply = resolveUnitConversion(qNorm);
      if (unitReply) { rispondiBot(unitReply); return; }
    }

    const fxReply = await resolveCurrencyConversionExtra(qNorm);
    if (fxReply) { rispondiBot(fxReply); return; }

    const weatherReply = await resolveWeatherItExtra(qNorm);
    if (weatherReply) { rispondiBot(weatherReply); return; }

    const airReply = await resolveAirQualityItExtra(qNorm);
    if (airReply) { rispondiBot(airReply); return; }

    const sunReply = await resolveSunTimesItExtra(qNorm);
    if (sunReply) { rispondiBot(sunReply); return; }

    const elemReply = resolvePeriodicTableExtra(qNorm);
    if (elemReply) { rispondiBot(elemReply); return; }

    const chemReply = await resolvePubChemCompoundExtra(qNorm);
    if (chemReply) { rispondiBot(chemReply); return; }

    const eqReply = await resolveEarthquakesApiExtra(qNorm);
    if (eqReply) { rispondiBot(eqReply); return; }

    const issReply = await resolveIssLiveApiExtra(qNorm);
    if (issReply) { rispondiBot(issReply); return; }

    const astroReply = await resolveAstronautsInSpaceApiExtra(qNorm);
    if (astroReply) { rispondiBot(astroReply); return; }

    const holidayReply = await resolveItalianHolidaysExtra(qNorm);
    if (holidayReply) { rispondiBot(holidayReply); return; }

    const countryReply = await resolveCountryInfoExtra(qNorm);
    if (countryReply) { rispondiBot(countryReply); return; }

    const recipeReply = await resolveRecipeWithApiExtra(qNorm);
    if (recipeReply) { rispondiBot(recipeReply); return; }

    const bookReply = await resolveBookSearchExtra(qNorm);
    if (bookReply) { rispondiBot(bookReply); return; }

    const otdReply = await resolveOnThisDayItExtra(qNorm);
    if (otdReply) { rispondiBot(otdReply); return; }

    const dictReply = await resolveDictionaryOrGeneralTermExtra(qNorm);
    if (dictReply) { rispondiBot(dictReply); return; }
  }

  if (_prevProcessUserQuerySafeHub) {
    return await _prevProcessUserQuerySafeHub(query);
  }
};
// ============================================================================
// [SEZ-ARTURO-API-PLUS] QR CODE, DIZIONARIO LINGUE, ARTE, MARE, ALTITUDINE, BIOLOGIA E MATEMATICA SIMBOLICA
// ============================================================================
const _arturoPlusCache = (typeof _arturoApiCache !== "undefined" && _arturoApiCache instanceof Map)
  ? _arturoApiCache
  : new Map();

async function fetchJsonPlus(url, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!resp.ok) return null;
    return await resp.json();
  } catch (e) {
    clearTimeout(timer);
    return null;
  }
}

async function geocodeCityPlus(city) {
  const key = `geo_plus_${city}`;
  if (_arturoPlusCache.has(key)) return _arturoPlusCache.get(key);
  const data = await fetchJsonPlus(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=it&format=json`
  );
  const place = data && Array.isArray(data.results) ? data.results[0] : null;
  if (place) _arturoPlusCache.set(key, place);
  return place;
}

// ----------------------------------------------------------------------------
// 1. GENERATORE QR CODE ISTANTANEO (QuickChart HTTPS)
// ----------------------------------------------------------------------------
function resolveQrCodePlus(rawQuery, qNorm) {
  const m = rawQuery.match(/^(?:genera\s+qr\s*code|genera\s+qr|crea\s+qr\s*code|crea\s+qr|qr\s*code|qr)\s+(.{1,300})$/i);
  if (!m) {
    if (/^(?:genera\s+qr\s*code|genera\s+qr|crea\s+qr\s*code|crea\s+qr|qr\s*code|qr)$/.test(qNorm)) {
      return `📱 Scrivimi il link o il testo da trasformare in QR Code (esempio: <em>"qr code https://istitutochecchi.edu.it"</em>).`;
    }
    return null;
  }

  const payload = m[1].trim();
  const qrUrl = `https://quickchart.io/qr?text=${encodeURIComponent(payload)}&size=220&margin=2`;
  const safeText = payload.replace(/</g, "&lt;").replace(/>/g, "&gt;");

  return (
    `📱 <strong>QR Code generato per:</strong> <code>${safeText}</code><br><br>` +
    `<img src="${qrUrl}" alt="QR Code" style="border:1px solid #cbd5e1;border-radius:8px;padding:6px;background:#ffffff;max-width:220px;"><br>` +
    `🔗 <a href="${qrUrl}" target="_blank" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri immagine QR Code</a>`
  );
}

// ----------------------------------------------------------------------------
// 2. DIZIONARIO MULTILINGUE CON AUDIO (Free Dictionary API - EN, ES, FR, DE)
// ----------------------------------------------------------------------------
async function resolveMultiLangDictionaryPlus(rawQuery, qNorm) {
  const m = rawQuery.match(/^(?:dizionario\s+)?(inglese|spagnolo|francese|tedesco)\s+([a-zA-ZÀ-ÿ'-]{2,35})$/i);
  if (!m) return null;

  const langIt = m[1].toLowerCase();
  const word = m[2].trim().toLowerCase();
  const langMap = {
    inglese: { code: "en", label: "Inglese 🇬🇧" },
    spagnolo: { code: "es", label: "Spagnolo 🇪🇸" },
    francese: { code: "fr", label: "Francese 🇫🇷" },
    tedesco: { code: "de", label: "Tedesco 🇩🇪" }
  };
  const lang = langMap[langIt];
  if (!lang) return null;

  const cacheKey = `dict_${lang.code}_${word}`;
  if (_arturoPlusCache.has(cacheKey)) return _arturoPlusCache.get(cacheKey);

  const data = await fetchJsonPlus(`https://api.dictionaryapi.dev/api/v2/entries/${lang.code}/${encodeURIComponent(word)}`);
  if (!Array.isArray(data) || !data[0]) {
    return `📘 Non ho trovato la parola <strong>"${word}"</strong> nel dizionario di <strong>${lang.label}</strong>. Controlla l'ortografia e riprova.`;
  }

  const entry = data[0];
  const phonetic = entry.phonetic ? ` <code>${entry.phonetic}</code>` : "";
  const audioObj = Array.isArray(entry.phonetics) ? entry.phonetics.find(p => p.audio) : null;
  const meaning = Array.isArray(entry.meanings) ? entry.meanings[0] : null;
  const defText = meaning && Array.isArray(meaning.definitions) && meaning.definitions[0]
    ? meaning.definitions[0].definition
    : "Definizione non disponibile.";
  const pos = meaning && meaning.partOfSpeech ? `<em>(${meaning.partOfSpeech})</em> ` : "";

  let html =
    `📘 <strong>Dizionario ${lang.label} — ${entry.word}</strong>${phonetic}<br><br>` +
    `• ${pos}${defText}`;

  if (audioObj && audioObj.audio) {
    html += `<br><br>🔊 <a href="${audioObj.audio}" target="_blank" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Ascolta la pronuncia audio</a>`;
  }

  _arturoPlusCache.set(cacheKey, html);
  return html;
}

// ----------------------------------------------------------------------------
// 3. STORIA DELL'ARTE — METROPOLITAN MUSEUM OF ART (Met Museum API)
// ----------------------------------------------------------------------------
async function resolveArtMuseumPlus(rawQuery, qNorm) {
  const m = rawQuery.match(/^(?:opera\s+d['\s]?arte|quadro|dipinto|scultura|museo|artista)\s+(.{3,45})$/i);
  if (!m) return null;

  const queryArt = m[1].trim();
  const cacheKey = `met_${queryArt.toLowerCase()}`;
  if (_arturoPlusCache.has(cacheKey)) return _arturoPlusCache.get(cacheKey);

  const searchData = await fetchJsonPlus(
    `https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=${encodeURIComponent(queryArt)}`
  );
  const ids = searchData && Array.isArray(searchData.objectIDs) ? searchData.objectIDs.slice(0, 3) : [];
  if (!ids.length) {
    return `🎨 Non ho trovato opere d'arte con immagine per <strong>"${queryArt}"</strong> nell'archivio del Metropolitan Museum.`;
  }

  const obj = await fetchJsonPlus(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${ids[0]}`);
  if (!obj || !obj.title) return null;

  const artist = obj.artistDisplayName || "Autore sconosciuto";
  const date = obj.objectDate ? ` (${obj.objectDate})` : "";
  const medium = obj.medium ? `<br>• <strong>Tecnica:</strong> ${obj.medium}` : "";
  const imgHtml = obj.primaryImageSmall
    ? `<br><br><img src="${obj.primaryImageSmall}" alt="${obj.title}" style="max-width:240px;border-radius:8px;border:1px solid #cbd5e1;">`
    : "";
  const linkHtml = obj.objectURL
    ? `<br><br>🔗 <a href="${obj.objectURL}" target="_blank" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Scheda completa al Met Museum</a>`
    : "";

  const out =
    `🎨 <strong>${obj.title}</strong>${date}<br>` +
    `• <strong>Artista:</strong> ${artist}${medium}${imgHtml}${linkHtml}`;

  _arturoPlusCache.set(cacheKey, out);
  return out;
}

// ----------------------------------------------------------------------------
// 4. ALTITUDINE LOCALITÀ / MONTAGNE (Open-Meteo Elevation)
// ----------------------------------------------------------------------------
async function resolveElevationPlus(qNorm) {
  const m = qNorm.match(/^(?:altitudine|quota|altezza\s+slm|quanti\s+metri\s+di\s+altitudine\s+ha)\s+(?:di|del|della|a)?\s*([a-z\s]{2,35})$/);
  if (!m) return null;

  const placeName = m[1].trim();
  if (!placeName || /\b(scuola|istituto|checchi|argo|modulo|form)\b/.test(placeName)) return null;

  const cacheKey = `elev_${placeName}`;
  if (_arturoPlusCache.has(cacheKey)) return _arturoPlusCache.get(cacheKey);

  const place = await geocodeCityPlus(placeName);
  if (!place || typeof place.elevation !== "number") {
    return `⛰️ Non sono riuscito a trovare l'altitudine esatta per <strong>"${placeName}"</strong>.`;
  }

  const out =
    `⛰️ <strong>Altitudine — ${place.name}${place.admin1 ? " (" + place.admin1 + ")" : ""}:</strong><br><br>` +
    `• <strong>Quota sul livello del mare:</strong> <code>${Math.round(place.elevation)} m s.l.m.</code>`;

  _arturoPlusCache.set(cacheKey, out);
  return out;
}

// ----------------------------------------------------------------------------
// 5. CONDIZIONI DEL MARE E ONDE (Open-Meteo Marine API)
// ----------------------------------------------------------------------------
async function resolveMarineWeatherPlus(qNorm) {
  const m = qNorm.match(/^(?:mare|condizioni\s+del\s+mare|condizioni\s+mare|onde|altezza\s+onde)\s+(?:a|ad|di|del|in)?\s*([a-z\s]{2,30})$/);
  if (!m) return null;

  const city = m[1].trim();
  if (!city || /\b(scuola|istituto|checchi|argo|modulo|form)\b/.test(city)) return null;

  const cacheKey = `marine_${city}`;
  if (_arturoPlusCache.has(cacheKey)) return _arturoPlusCache.get(cacheKey);

  const place = await geocodeCityPlus(city);
  if (!place) return null;

  const marine = await fetchJsonPlus(
    `https://marine-api.open-meteo.com/v1/marine?latitude=${place.latitude}&longitude=${place.longitude}&current=wave_height,wave_period,sea_surface_temperature`
  );
  const cur = marine && marine.current ? marine.current : null;
  if (!cur || cur.wave_height == null) {
    return `🌊 Nessun dato marino disponibile per <strong>${place.name}</strong> (verifica che sia una località costiera).`;
  }

  const waterTemp = cur.sea_surface_temperature != null
    ? `<br>• <strong>Temperatura superficiale acqua:</strong> <code>${cur.sea_surface_temperature} °C</code>`
    : "";

  const out =
    `🌊 <strong>Condizioni del Mare — ${place.name}:</strong><br><br>` +
    `• <strong>Altezza onde:</strong> <code>${cur.wave_height} m</code><br>` +
    `• <strong>Periodo onda:</strong> <code>${cur.wave_period} s</code>${waterTemp}`;

  _arturoPlusCache.set(cacheKey, out);
  return out;
}

// ----------------------------------------------------------------------------
// 6. BIODIVERSITÀ E TASSONOMIA (GBIF API - Piante e Animali)
// ----------------------------------------------------------------------------
async function resolveSpeciesGbifPlus(qNorm) {
  const m = qNorm.match(/^(?:nome\s+scientifico|classificazione|tassonomia|specie)\s+(?:di|del|della|dell)?\s*([a-z\s]{3,35})$/);
  if (!m) return null;

  const queryBio = m[1].trim();
  const cacheKey = `gbif_${queryBio}`;
  if (_arturoPlusCache.has(cacheKey)) return _arturoPlusCache.get(cacheKey);

  const data = await fetchJsonPlus(`https://api.gbif.org/v1/species/search?q=${encodeURIComponent(queryBio)}&limit=1`);
  const sp = data && Array.isArray(data.results) ? data.results[0] : null;
  if (!sp || !sp.scientificName) {
    return `🌿 Non ho trovato una scheda tassonomica precisa per <strong>"${queryBio}"</strong>.`;
  }

  const out =
    `🌿 <strong>Scheda Scientifica (GBIF) — ${queryBio}:</strong><br><br>` +
    `• <strong>Nome scientifico:</strong> <em>${sp.scientificName}</em><br>` +
    `• <strong>Regno:</strong> ${sp.kingdom || "N/D"} · <strong>Classe:</strong> ${sp.class || "N/D"}<br>` +
    `• <strong>Ordine:</strong> ${sp.order || "N/D"} · <strong>Famiglia:</strong> ${sp.family || "N/D"}`;

  _arturoPlusCache.set(cacheKey, out);
  return out;
}

// ----------------------------------------------------------------------------
// 7. MATEMATICA SIMBOLICA AVANZATA (Newton API - Derivate, Integrali, Fattorizzazione)
// ----------------------------------------------------------------------------
async function resolveSymbolicMathPlus(rawQuery, qNorm) {
  const m = rawQuery.match(/^(?:derivata|integrale|fattorizza|semplifica|zeri)\s+(?:di\s+)?([0-9a-zA-Z+\-*/^().\s]{1,50})$/i);
  if (!m) return null;

  const opWord = qNorm.split(" ")[0];
  const expr = m[1].trim();
  const opMap = {
    derivata: { api: "derive", label: "Derivata" },
    integrale: { api: "integrate", label: "Integrale" },
    fattorizza: { api: "factor", label: "Fattorizzazione" },
    semplifica: { api: "simplify", label: "Semplificazione" },
    zeri: { api: "zeroes", label: "Zeri della funzione" }
  };
  const op = opMap[opWord];
  if (!op || !expr) return null;

  const cacheKey = `math_${op.api}_${expr}`;
  if (_arturoPlusCache.has(cacheKey)) return _arturoPlusCache.get(cacheKey);

  const data = await fetchJsonPlus(`https://newton.now.sh/api/v2/${op.api}/${encodeURIComponent(expr)}`);
  if (!data || data.result == null) {
    return `📐 Non sono riuscito a calcolare <strong>${op.label.toLowerCase()}</strong> per <code>${expr}</code>. Controlla la sintassi (es. <code>x^3 + 2*x</code>).`;
  }

  const out =
    `📐 <strong>${op.label} di <code>${expr}</code>:</strong><br><br>` +
    `👉 <code>${data.result}</code>`;

  _arturoPlusCache.set(cacheKey, out);
  return out;
}

// ============================================================================
// AGGANCIO PROTETTO A processUserQuery + CONTROLLO ANTI-RISPOSTE A CASO
// ============================================================================
const _prevProcessUserQueryPlus = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();
  const cleanQuery = typeof normalizeBasic === "function" ? normalizeBasic(rawQuery) : rawQuery.toLowerCase();
  const qNorm = typeof normalizeFormText === "function" ? normalizeFormText(cleanQuery) : cleanQuery;

  if (qNorm && typeof rispondiBot === "function") {
    // 1. QR Code istantaneo
    const qrReply = resolveQrCodePlus(rawQuery, qNorm);
    if (qrReply) { rispondiBot(qrReply); return; }

    // 2. Dizionario multilingue (inglese, spagnolo, francese, tedesco)
    const langReply = await resolveMultiLangDictionaryPlus(rawQuery, qNorm);
    if (langReply) { rispondiBot(langReply); return; }

    // 3. Storia dell'Arte (Met Museum)
    const artReply = await resolveArtMuseumPlus(rawQuery, qNorm);
    if (artReply) { rispondiBot(artReply); return; }

    // 4. Altitudine località / montagne
    const elevReply = await resolveElevationPlus(qNorm);
    if (elevReply) { rispondiBot(elevReply); return; }

    // 5. Condizioni del mare e onde
    const marineReply = await resolveMarineWeatherPlus(qNorm);
    if (marineReply) { rispondiBot(marineReply); return; }

    // 6. Biologia / Tassonomia (GBIF)
    const bioReply = await resolveSpeciesGbifPlus(qNorm);
    if (bioReply) { rispondiBot(bioReply); return; }

    // 7. Matematica simbolica (derivata, integrale, fattorizza, semplifica)
    const mathReply = await resolveSymbolicMathPlus(rawQuery, qNorm);
    if (mathReply) { rispondiBot(mathReply); return; }
  }

  if (_prevProcessUserQueryPlus) {
    return await _prevProcessUserQueryPlus(query);
  }
};
// ============================================================================
// [SEZ-ARTURO-EDU] API DIDATTICHE E SCOLASTICHE (TESINE, CLASSICI, LINGUE, FONTI STORICHE, INFORMATICA)
// ============================================================================
const _arturoEduCache = (typeof _arturoPlusCache !== "undefined" && _arturoPlusCache instanceof Map)
  ? _arturoPlusCache
  : new Map();

async function fetchJsonEdu(url, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!resp.ok) return null;
    return await resp.json();
  } catch (e) {
    clearTimeout(timer);
    return null;
  }
}

// ----------------------------------------------------------------------------
// 1. RICERCA ACCADEMICA E TESINE (OpenAlex API - Pubblicazioni e Fonti)
// ----------------------------------------------------------------------------
async function resolveAcademicPapersEdu(qNorm) {
  const m = qNorm.match(/^(?:ricerca\s+accademica|articolo\s+scientifico|articoli\s+scientifici|paper|bibliografia|tesina\s+su|tesina)\s+(.{3,50})$/);
  if (!m) return null;

  const topic = m[1].trim();
  const cacheKey = `openalex_${topic}`;
  if (_arturoEduCache.has(cacheKey)) return _arturoEduCache.get(cacheKey);

  const data = await fetchJsonEdu(
    `https://api.openalex.org/works?search=${encodeURIComponent(topic)}&per-page=3&sort=cited_by_count:desc`
  );
  const works = data && Array.isArray(data.results) ? data.results : [];
  if (!works.length) {
    return `🎓 Non ho trovato pubblicazioni accademiche pertinenti per <strong>"${topic}"</strong> su OpenAlex.`;
  }

  let html = `🎓 <strong>Fonti Accademiche e Bibliografia per "${topic}" (OpenAlex):</strong><br><br>`;
  works.forEach((w, i) => {
    const authors = Array.isArray(w.authorships)
      ? w.authorships.slice(0, 2).map(a => a.author && a.author.display_name).filter(Boolean).join(", ")
      : "Autori n.d.";
    const year = w.publication_year ? ` (${w.publication_year})` : "";
    const link = w.doi || (w.primary_location && w.primary_location.landing_page_url) || w.id;
    html += `<strong>${i + 1}. ${w.title}</strong>${year}<br>• <em>${authors}</em> · <a href="${link}" target="_blank" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri scheda/fonte</a><br><br>`;
  });

  _arturoEduCache.set(cacheKey, html);
  return html;
}

// ----------------------------------------------------------------------------
// 2. CLASSICI DELLA LETTERATURA GRATUITI (Gutendex / Project Gutenberg)
// ----------------------------------------------------------------------------
async function resolveClassicBooksEdu(qNorm) {
  const m = qNorm.match(/^(?:classico|libro\s+classico|letteratura|opera\s+letteraria|testo\s+integrale)\s+(.{3,45})$/);
  if (!m) return null;

  const queryBook = m[1].trim();
  const cacheKey = `gutenberg_${queryBook}`;
  if (_arturoEduCache.has(cacheKey)) return _arturoEduCache.get(cacheKey);

  const data = await fetchJsonEdu(`https://gutendex.com/books/?search=${encodeURIComponent(queryBook)}`);
  const books = data && Array.isArray(data.results) ? data.results.slice(0, 3) : [];
  if (!books.length) {
    return `📜 Non ho trovato testi di pubblico dominio per <strong>"${queryBook}"</strong> nell'archivio Project Gutenberg.`;
  }

  let html = `📜 <strong>Classici della Letteratura (Project Gutenberg) per "${queryBook}":</strong><br><br>`;
  books.forEach((b, i) => {
    const authors = Array.isArray(b.authors) && b.authors.length
      ? b.authors.map(a => a.name).join(", ")
      : "Autore n.d.";
    const readUrl = (b.formats && (b.formats["text/html"] || b.formats["application/epub+zip"] || b.formats["text/plain; charset=utf-8"]))
      || `https://www.gutenberg.org/ebooks/${b.id}`;
    html += `<strong>${i + 1}. ${b.title}</strong> — <em>${authors}</em><br>• 🔗 <a href="${readUrl}" target="_blank" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Leggi / Scarica testo gratuito</a><br><br>`;
  });

  _arturoEduCache.set(cacheKey, html);
  return html;
}

// ----------------------------------------------------------------------------
// 3. SINONIMI, CONTRARI E RIME (Datamuse API - Italiano / Inglese / Spagnolo)
// ----------------------------------------------------------------------------
async function resolveThesaurusEdu(rawQuery, qNorm) {
  const m = rawQuery.match(/^(sinonimi|sinonimo|contrari|contrario|rime|rima)\s+(?:inglese\s+|spagnolo\s+)?(?:di\s+|con\s+|per\s+)?([a-zA-ZÀ-ÿ'-]{2,30})$/i);
  if (!m) return null;

  const mode = m[1].toLowerCase();
  const word = m[2].trim().toLowerCase();
  const isEn = /\binglese\b/i.test(rawQuery);
  const isEs = /\bspagnolo\b/i.test(rawQuery);
  const vocabParam = isEn ? "" : (isEs ? "&v=es" : "&v=it");

  let relParam = `ml=${encodeURIComponent(word)}`;
  let label = "Sinonimi e termini affini";
  if (mode.startsWith("contrari")) {
    relParam = `rel_ant=${encodeURIComponent(word)}`;
    label = "Contrari";
  } else if (mode.startsWith("rim")) {
    relParam = `rel_rhy=${encodeURIComponent(word)}`;
    label = "Parole in rima";
  }

  const cacheKey = `dm_${mode}_${isEn ? "en" : (isEs ? "es" : "it")}_${word}`;
  if (_arturoEduCache.has(cacheKey)) return _arturoEduCache.get(cacheKey);

  const list = await fetchJsonEdu(`https://api.datamuse.com/words?${relParam}${vocabParam}&max=10`);
  if (!Array.isArray(list) || !list.length) {
    return `✍️ Nessun risultato trovato per <strong>${label.toLowerCase()}</strong> di <strong>"${word}"</strong>.`;
  }

  const wordsStr = list.map(item => `<code>${item.word}</code>`).join(", ");
  const out = `✍️ <strong>${label} per "${word}":</strong><br><br>${wordsStr}`;

  _arturoEduCache.set(cacheKey, out);
  return out;
}

// ----------------------------------------------------------------------------
// 4. FONTI STORICHE E IMMAGINI DIDATTICHE (Wikimedia Commons API)
// ----------------------------------------------------------------------------
async function resolveEducationalMediaEdu(rawQuery, qNorm) {
  const m = rawQuery.match(/^(?:fonte\s+storica|immagine\s+didattica|schema\s+didattico|mappa\s+storica|illustrazione)\s+(?:di\s+|del\s+|della\s+|su\s+)?(.{3,45})$/i);
  if (!m) return null;

  const subject = m[1].trim();
  const cacheKey = `commons_${subject.toLowerCase()}`;
  if (_arturoEduCache.has(cacheKey)) return _arturoEduCache.get(cacheKey);

  const data = await fetchJsonEdu(
    `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(subject)}&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=320&format=json&origin=*`
  );
  const pages = data && data.query && data.query.pages ? Object.values(data.query.pages) : [];
  const page = pages[0];
  const info = page && Array.isArray(page.imageinfo) ? page.imageinfo[0] : null;

  if (!info || !info.thumburl) {
    return `🖼️ Non ho trovato immagini o fonti didattiche verificate per <strong>"${subject}"</strong> su Wikimedia Commons.`;
  }

  const cleanTitle = (page.title || "").replace(/^File:/i, "").replace(/\.[^.]+$/, "");
  const out =
    `🖼️ <strong>Risorsa Didattica (Wikimedia Commons) — ${cleanTitle}:</strong><br><br>` +
    `<img src="${info.thumburl}" alt="${cleanTitle}" style="max-width:260px;border-radius:8px;border:1px solid #cbd5e1;"><br><br>` +
    `🔗 <a href="${info.descriptionurl || info.url}" target="_blank" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri scheda e licenza didattica</a>`;

  _arturoEduCache.set(cacheKey, out);
  return out;
}

// ----------------------------------------------------------------------------
// 5. LABORATORIO INFORMATICA: CONVERSIONE BASI NUMERICHE & CODICE ASCII
// ----------------------------------------------------------------------------
function resolveComputerScienceEdu(rawQuery, qNorm) {
  // Decimale -> Binario / Esadecimale / Ottale
  const mDec = qNorm.match(/^(\d{1,9})\s+(?:in|to|converti\s+in)\s+(binario|esadecimale|hex|ottale)$/);
  if (mDec) {
    const num = parseInt(mDec[1], 10);
    const target = mDec[2];
    if (!Number.isSafeInteger(num)) return null;
    if (target === "binario") {
      return `💻 <strong>${num}</strong> (base 10) = <code>${num.toString(2)}</code> <strong>(binario, base 2)</strong>`;
    }
    if (target === "esadecimale" || target === "hex") {
      return `💻 <strong>${num}</strong> (base 10) = <code>0x${num.toString(16).toUpperCase()}</code> <strong>(esadecimale, base 16)</strong>`;
    }
    if (target === "ottale") {
      return `💻 <strong>${num}</strong> (base 10) = <code>${num.toString(8)}</code> <strong>(ottale, base 8)</strong>`;
    }
  }

  // Binario -> Decimale
  const mBin = qNorm.match(/^([01]{1,32})\s+(?:binario\s+)?(?:in|to|converti\s+in)\s+decimale$/);
  if (mBin) {
    const dec = parseInt(mBin[1], 2);
    return `💻 <code>${mBin[1]}</code> (binario) = <strong>${dec}</strong> <strong>(decimale, base 10)</strong>`;
  }

  // Codice ASCII di un carattere
  const mAscii = rawQuery.match(/^(?:codice\s+ascii|ascii)\s+(?:di\s+)?(.)$/i);
  if (mAscii) {
    const ch = mAscii[1];
    const code = ch.charCodeAt(0);
    return (
      `💻 <strong>Codice ASCII del carattere <code>${ch}</code>:</strong><br><br>` +
      `• <strong>Decimale:</strong> <code>${code}</code><br>` +
      `• <strong>Binario (8 bit):</strong> <code>${code.toString(2).padStart(8, "0")}</code><br>` +
      `• <strong>Esadecimale:</strong> <code>0x${code.toString(16).toUpperCase()}</code>`
    );
  }

  return null;
}

// ============================================================================
// AGGANCIO PROTETTO A processUserQuery
// ============================================================================
const _prevProcessUserQueryEdu = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();
  const cleanQuery = typeof normalizeBasic === "function" ? normalizeBasic(rawQuery) : rawQuery.toLowerCase();
  const qNorm = typeof normalizeFormText === "function" ? normalizeFormText(cleanQuery) : cleanQuery;

  if (qNorm && typeof rispondiBot === "function") {
    // 1. Laboratorio Informatica (Basi numeriche e ASCII)
    const csReply = resolveComputerScienceEdu(rawQuery, qNorm);
    if (csReply) { rispondiBot(csReply); return; }

    // 2. Ricerca Accademica e Tesine (OpenAlex)
    const paperReply = await resolveAcademicPapersEdu(qNorm);
    if (paperReply) { rispondiBot(paperReply); return; }

    // 3. Classici della Letteratura (Project Gutenberg)
    const classicReply = await resolveClassicBooksEdu(qNorm);
    if (classicReply) { rispondiBot(classicReply); return; }

    // 4. Sinonimi, Contrari e Rime (Datamuse)
    const thesaurusReply = await resolveThesaurusEdu(rawQuery, qNorm);
    if (thesaurusReply) { rispondiBot(thesaurusReply); return; }

    // 5. Fonti Storiche e Immagini Didattiche (Wikimedia Commons)
    const mediaReply = await resolveEducationalMediaEdu(rawQuery, qNorm);
    if (mediaReply) { rispondiBot(mediaReply); return; }
  }

  if (_prevProcessUserQueryEdu) {
    return await _prevProcessUserQueryEdu(query);
  }
};
// ============================================================================
// [SEZ-ARTURO-FORM-SCRUTINI] MODULI PROGRAMMI SVOLTI, RELAZIONI FINALI E PRESA VISIONE
// ============================================================================
const arturoFormsScrutini = [
  {
    id: "prog_svolto_1_5",
    title: "PROGRAMMA SVOLTO Classi I-II-III-IV-V",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLoOmjDQAcThAkSE4gOQ-9u9UQzhQVDgzWExKQ0o2NDE1UkJMSENTSlVJSy4u",
    keys: ["programma svolto", "programmi svolti", "programma classi", "programma 1 2 3 4 5", "programma i ii iii iv v"],
    note: "Modulo per l'invio del programma svolto delle classi I, II, III, IV e V."
  },
  {
    id: "prog_svolto_5",
    title: "PROGRAMMA SVOLTO CLASSI V",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLoOmjDQAcThAkSE4gOQ-9u9UNDVJT0tYUTZQWlZITEJCSU43U1VTTFpGTS4u",
    keys: ["programma svolto classi v", "programma svolto quinta", "programma quinta", "programma classi quinte", "programma v"],
    note: "Modulo specifico per il programma svolto delle classi quinte (Classi V)."
  },
  {
    id: "rel_finale_5",
    title: "RELAZIONE FINALE DEL DOCENTE CLASSI V",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLoOmjDQAcThAkSE4gOQ-9u9UQ1RIWUlPTkNaWjFKQkJCUlVQNDYzRzhMTS4u",
    keys: ["relazione finale classi v", "relazione finale docente classi v", "relazione finale quinta", "relazione classi quinte", "relazione finale v"],
    note: "Modulo per la relazione finale del docente riferita alle classi quinte (Classi V)."
  },
  {
    id: "rel_finale_1_4",
    title: "RELAZIONE FINALE CLASSI I - II - III - IV",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLoOmjDQAcThAkSE4gOQ-9u9UNldVT1ZHNFVVMFpJTFVNTFc2VUI5VUtYRy4u",
    keys: ["relazione finale", "relazioni finali", "relazione finale classi", "relazione 1 2 3 4", "relazione i ii iii iv"],
    note: "Modulo per la relazione finale delle classi I, II, III e IV."
  },
  {
    id: "presa_visione_prog",
    title: "FILE PRESA VISIONE PROGRAMMI SVOLTI",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLoOmjDQAcThAkSE4gOQ-9u9URVExNERQOUtSVDA3SENEQUw1MDgySk1IWS4u",
    keys: ["presa visione", "presa visione programmi", "presa visione programmi svolti", "file presa visione", "visione programmi"],
    note: "Modulo per il caricamento/presa visione dei programmi svolti."
  }
];

function formatScrutiniFormCard(item) {
  return (
    `📝 <strong>${item.title}</strong><br><br>` +
    `${item.note}<br><br>` +
    `🔗 <a href="${item.url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri il modulo Microsoft Forms</a>`
  );
}

function resolveScrutiniForms(qNorm) {
  if (!qNorm) return null;

  // Non intercettare richieste generiche "relazione finale" lasciate ai 10 modelli del sito
  const mentionsFormOrModulo = /\b(form|modulo|moduli|link\s+form|compila\s+form|invia\s+programma|invia\s+relazione|presa\s+visione|visione\s+programmi)\b/.test(qNorm);

  // 1. Presa visione programmi svolti
  if (/\b(presa\s+visione|file\s+presa\s+visione|visione\s+programmi)\b/.test(qNorm)) {
    return formatScrutiniFormCard(arturoFormsScrutini[4]);
  }

  // 2. Relazione finale docente Classi V (solo se esplicitamente legato a form/modulo/classi v/quinta)
  if (/\b(relazione\s+finale\s+(?:del\s+docente\s+)?classi\s*v|relazione\s+finale\s+quinta|relazione\s+finale\s+quinte)\b/.test(qNorm)) {
    return formatScrutiniFormCard(arturoFormsScrutini[2]);
  }

  // 3. Relazione finale Classi I - II - III - IV (solo se chiede esplicitamente il form/modulo per classi 1-4)
  if (mentionsFormOrModulo && /\b(relazione\s+finale|relazioni\s+finali)\b/.test(qNorm)) {
    const asksFifth = /\b(quinta|quinte|classe\s*v|classi\s*v)\b/.test(qNorm);
    return formatScrutiniFormCard(asksFifth ? arturoFormsScrutini[2] : arturoFormsScrutini[3]);
  }

  // 4. Programma svolto Classi V
  if (/\b(programma\s+svolto\s+classi\s*v|programma\s+svolto\s+quinta|programma\s+svolto\s+quinte|programmi\s+svolti\s+classi\s*v)\b/.test(qNorm)) {
    return formatScrutiniFormCard(arturoFormsScrutini[1]);
  }

  // 5. Programma svolto Classi I-II-III-IV-V
  if (/\b(programma\s+svolto|programmi\s+svolti|file\s+presa\s+visione\s+programmi\s+svolti)\b/.test(qNorm)) {
    return formatScrutiniFormCard(arturoFormsScrutini[0]);
  }

  return null;
}

const _prevProcessUserQueryScrutini = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();
  const cleanQuery = typeof normalizeBasic === "function" ? normalizeBasic(rawQuery) : rawQuery.toLowerCase();
  const qNorm = typeof normalizeFormText === "function" ? normalizeFormText(cleanQuery) : cleanQuery;

  if (qNorm && typeof rispondiBot === "function") {
    const formReply = resolveScrutiniForms(qNorm);
    if (formReply) {
      rispondiBot(formReply);
      return;
    }
  }

  if (_prevProcessUserQueryScrutini) {
    return await _prevProcessUserQueryScrutini(query);
  }
};
// ============================================================================
// [SEZ-ARTURO-PRIVACY-ORARIO] TUTELA PRIVACY PER L'ORARIO SCOLASTICO E CHIARIMENTO ORARI AMBIGUI
// ============================================================================
function resolveSchoolTimetablePrivacy(qNorm) {
  if (!qNorm) return null;

  // 1. Altri orari chiari: lascia passare alle altre sezioni (uffici, segreteria, portineria, meteo/astro, fusi orari)
  const isClearNonSchoolSchedule =
    /\b(segreteria|uffici|amministrativ[oa]|portineria|ricevimento|sportello|alba|tramonto|fuso|fusi|ora\s+in|che\s+ora\s+e|che\s+ore\s+sono)\b/.test(qNorm);

  if (isClearNonSchoolSchedule) {
    return null;
  }

  // 2. Orario scolastico esplicito -> risposta privacy
  const isExplicitSchoolTimetable =
    /\b(orario\s+scolastico|orario\s+delle\s+lezioni|orario\s+lezioni|orario\s+delle\s+classi|orario\s+classi|orario\s+dei\s+docenti|orario\s+docenti|orario\s+professor[ei]|orario\s+insegnanti|orario\s+settimanale|orario\s+provvisorio|orario\s+definitivo|a\s+che\s+ora\s+entrano|a\s+che\s+ora\s+escono)\b/.test(qNorm);

  if (isExplicitSchoolTimetable) {
    return (
      "🔒 Mi dispiace, ma l'<strong>orario scolastico</strong> non può essere reso pubblico tramite questo assistente per motivi di <strong>privacy</strong>.<br><br>" +
      "Per le comunicazioni ufficiali riservate all'Istituto puoi fare riferimento ai canali istituzionali autorizzati (come il registro elettronico o le circolari interne)."
    );
  }

  // 3. Caso ambiguo: menziona "orario" ma non è chiaro a quale si riferisca
  const isAmbiguousSchedule =
    /\borari[oa]?\b/.test(qNorm) &&
    !/\b(modulo|moduli|form|circolare|circolari|bando|bandi|graduatoria|menu|mensa|bus|trasporti)\b/.test(qNorm);

  if (isAmbiguousSchedule) {
    return (
      "🤔 A quale <strong>orario</strong> ti riferisci?<br><br>" +
      "Puoi specificarmi meglio se cerchi:<br>" +
      "• L'<strong>orario di segreteria / uffici</strong><br>" +
      "• L'<strong>orario scolastico</strong> (per il quale valgono le regole di privacy)<br>" +
      "• Oppure un altro tipo di orario (es. <strong>alba/tramonto</strong> o <strong>fuso orario</strong> in una città)"
    );
  }

  return null;
}

const _prevProcessUserQueryTimetablePrivacy = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();
  const cleanQuery = typeof normalizeBasic === "function" ? normalizeBasic(rawQuery) : rawQuery.toLowerCase();
  const qNorm = typeof normalizeFormText === "function" ? normalizeFormText(cleanQuery) : cleanQuery;

  if (qNorm && typeof rispondiBot === "function") {
    const privacyReply = resolveSchoolTimetablePrivacy(qNorm);
    if (privacyReply) {
      rispondiBot(privacyReply);
      return;
    }
  }

  if (_prevProcessUserQueryTimetablePrivacy) {
    return await _prevProcessUserQueryTimetablePrivacy(query);
  }
};
// ============================================================================
// [SEZ-ARTURO-FORM-DOCENTI-FIX] PROGRAMMI, PIANI DI LAVORO E RELAZIONI FINALI
// ============================================================================
const arturoDocentiHubData = {
  programmi1_5: {
    title: "PROGRAMMA SVOLTO Classi I-II-III-IV-V",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLoOmjDQAcThAkSE4gOQ-9u9UQzhQVDgzWExKQ0o2NDE1UkJMSENTSlVJSy4u",
    note: "Modulo Microsoft Forms per il programma svolto delle classi I, II, III, IV e V."
  },
  programmi5: {
    title: "PROGRAMMA SVOLTO CLASSI V",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLoOmjDQAcThAkSE4gOQ-9u9UNDVJT0tYUTZQWlZITEJCSU43U1VTTFpGTS4u",
    note: "Modulo Microsoft Forms specifico per il programma svolto delle classi V."
  },
  presaVisione: {
    title: "FILE PRESA VISIONE PROGRAMMI SVOLTI",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLoOmjDQAcThAkSE4gOQ-9u9URVExNERQOUtSVDA3SENEQUw1MDgySk1IWS4u",
    note: "Modulo Microsoft Forms per la presa visione dei programmi svolti."
  },
  pianoLiceoIteItt: {
    title: "PIANO LAVORO ANNUALE DOCENTE INDIRIZZO LICEO_ITE_ITT",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLoOmjDQAcThAkSE4gOQ-9u9UMlpWOVQwWFpLWFZJVVNNV0ZaVzhMNzgyNi4u",
    note: "Modulo Microsoft Forms per il piano di lavoro annuale dei docenti degli indirizzi Liceo, ITE e ITT."
  },
  pianoIpiaPrime: {
    title: "PIANO DI LAVORO ANNUALE DOCENTE IPIA e Classi Prime ITE/ITT",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLoOmjDQAcThAkSE4gOQ-9u9UQ1RIWUlPTkNaWjFKQkJCUlVQNDYzRzhMTS4u",
    note: "Modulo Microsoft Forms per il piano di lavoro annuale dei docenti IPIA e delle classi prime ITE/ITT."
  },
  relazione1_4: {
    title: "RELAZIONE FINALE CLASSI I - II - III - IV",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLoOmjDQAcThAkSE4gOQ-9u9UNldVT1ZHNFVVMFpJTFVNTFc2VUI5VUtYRy4u",
    note: "Modulo Microsoft Forms per la relazione finale delle classi I, II, III e IV."
  },
  relazione5: {
    title: "RELAZIONE FINALE DEL DOCENTE CLASSI V",
    url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLoOmjDQAcThAkSE4gOQ-9u9UQ1RIWUlPTkNaWjFKQkJCUlVQNDYzRzhMTS4u",
    note: "Modulo Microsoft Forms per la relazione finale del docente delle classi V."
  }
};

function arturoLinkHtml(item) {
  return (
    `📝 <strong>${item.title}</strong><br><br>` +
    `${item.note}<br><br>` +
    `🔗 <a href="${item.url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri il modulo Microsoft Forms</a>`
  );
}

function arturoHasFifthClass(text) {
  return /\b(?:quinta|quinte|classe\s*v|classi\s*v|5\s*[a-z]*|quinti)\b/.test(text);
}

function arturoHasFirstToFourthClass(text) {
  return /\b(?:prima|prime|seconda|seconde|terza|terze|quarta|quarte|classi\s*i\b|classi\s*1|1\s*-\s*4|i\s*-\s*iv|1\s*a\s*4|i\s*a\s*iv)\b/.test(text);
}

function resolveDocentiHubFix(qNorm) {
  if (!qNorm) return null;

  // Normalizza refusi frequenti e termini vicini
  const q = qNorm
    .replace(/\bdocen[ei]\b/g, "docente")
    .replace(/\bprogrammi\s+svolti\b/g, "programma svolto")
    .replace(/\bprogrammi\b/g, "programma")
    .replace(/\bpiani\s+di\s+lavoro\b/g, "piano di lavoro")
    .replace(/\bpiano\s+lavoro\b/g, "piano di lavoro")
    .replace(/\brelazioni\s+finali\b/g, "relazione finale");

  // --------------------------------------------------------------------------
  // 1. PRESA VISIONE PROGRAMMI SVOLTI
  // --------------------------------------------------------------------------
  if (/\b(?:presa\s+visione|visione\s+programma)\b/.test(q)) {
    return (
      arturoLinkHtml(arturoDocentiHubData.presaVisione) +
      `<br><br>💡 <em>Se invece devi compilare o inviare il programma svolto, dimmi se riguarda le <strong>Classi V</strong> o le <strong>Classi I–V</strong>.</em>`
    );
  }

  // --------------------------------------------------------------------------
  // 2. PROGRAMMI SVOLTI E RICERCHE VICINE AL CONTENUTO
  // --------------------------------------------------------------------------
  const asksProgramma =
    /\b(?:programma\s+svolto|inserimento\s+programma|inserisci\s+programma|carica\s+programma|caricare\s+programma|invia\s+programma|inviare\s+programma|compila\s+programma|compilare\s+programma|dove\s+metto\s+(?:il\s+|i\s+)?programma|dove\s+carico\s+(?:il\s+|i\s+)?programma|materiale\s+programma|programma\s+di\s+fine\s+anno)\b/.test(q) ||
    (/\bprogramma\b/.test(q) && /\b(?:form|modulo|moduli|caricare|inserire|inviare|compilare|fine\s+anno|scrutini)\b/.test(q));

  if (asksProgramma) {
    if (arturoHasFifthClass(q)) {
      return (
        arturoLinkHtml(arturoDocentiHubData.programmi5) +
        `<br><br>📌 <em>Nota: questo modulo è specifico per le <strong>Classi V</strong>. Per le altre classi esiste il modulo dedicato alle Classi I–V.</em>`
      );
    }
    if (arturoHasFirstToFourthClass(q) || /\b(?:classi\s*i\s*-\s*v|1\s*-\s*5|tutte\s+le\s+classi)\b/.test(q)) {
      return (
        arturoLinkHtml(arturoDocentiHubData.programmi1_5) +
        `<br><br>📌 <em>Nota: se devi inviare il programma per una <strong>Classe V</strong>, usa il form specifico per le Classi V.</em>`
      );
    }

    // Richiesta generica o "vicina" al tema: aiuta l'utente senza indovinare
    return (
      `📚 Ho trovato due moduli <strong>Microsoft Forms</strong> per i programmi svolti (più la presa visione). Quale ti serve?<br><br>` +
      `1. <strong>${arturoDocentiHubData.programmi5.title}</strong> → <a href="${arturoDocentiHubData.programmi5.url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri Form Classi V</a><br>` +
      `2. <strong>${arturoDocentiHubData.programmi1_5.title}</strong> → <a href="${arturoDocentiHubData.programmi1_5.url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri Form Classi I–V</a><br>` +
      `3. <strong>${arturoDocentiHubData.presaVisione.title}</strong> → <a href="${arturoDocentiHubData.presaVisione.url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri Form Presa Visione</a><br><br>` +
      `💡 <em>Dimmi pure la classe o cosa devi fare (es. "programma svolto classe V" o "presa visione") se vuoi che ti guidi meglio.</em>`
    );
  }

  // --------------------------------------------------------------------------
  // 3. PIANI DI LAVORO (LICEO_ITE_ITT vs IPIA e Classi Prime ITE/ITT + avviso PDF)
  // --------------------------------------------------------------------------
  const asksPianoLavoro =
    /\b(?:piano\s+di\s+lavoro|piano\s+annuale|modulo\s+piano|form\s+piano)\b/.test(q);

  if (asksPianoLavoro) {
    const isIpiaOrPrime = /\b(?:ipia|moda|calzaturiero|prime\s+ite|prime\s+itt|classi\s+prime|prima\s+ite|prima\s+itt|classe\s+prima)\b/.test(q);
    const isLiceoIteItt = /\b(?:liceo|ite|itt|linguistico|scientifico|sportivo|afm|cat|informatica)\b/.test(q) && !/\b(?:prime|prima)\b/.test(q);

    if (isIpiaOrPrime && !isLiceoIteItt) {
      return (
        arturoLinkHtml(arturoDocentiHubData.pianoIpiaPrime) +
        `<br><br>ℹ️ <em>Attenzione: per i piani di lavoro potrebbero esserci anche moduli/modelli in <strong>PDF</strong> sul sito. Se cerchi un file PDF anziché questo form online, fammelo sapere.</em>`
      );
    }

    if (isLiceoIteItt && !isIpiaOrPrime) {
      return (
        arturoLinkHtml(arturoDocentiHubData.pianoLiceoIteItt) +
        `<br><br>ℹ️ <em>Attenzione: per i piani di lavoro potrebbero esserci anche moduli/modelli in <strong>PDF</strong> sul sito. Se cerchi un file PDF anziché questo form online, fammelo sapere.</em>`
      );
    }

    // Se scrive "modulo piano di lavoro" o generico: avvisa della possibile presenza di PDF e chiede a quali moduli si riferisce
    return (
      `⚠️ Per i <strong>Piani di Lavoro</strong> esistono sia <strong>moduli/form online</strong> sia (eventualmente) <strong>moduli/modelli in PDF</strong> presenti sul sito: non voglio darti un link sbagliato. <strong>A quali moduli ti riferisci esattamente?</strong><br><br>` +
      `• <strong>Form online — ${arturoDocentiHubData.pianoLiceoIteItt.title}:</strong> <a href="${arturoDocentiHubData.pianoLiceoIteItt.url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri Form</a><br>` +
      `• <strong>Form online — ${arturoDocentiHubData.pianoIpiaPrime.title}:</strong> <a href="${arturoDocentiHubData.pianoIpiaPrime.url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri Form</a><br>` +
      `• <strong>Moduli/modelli in PDF:</strong> specificami se cerchi un documento PDF o quale indirizzo/classe ti interessa.`
    );
  }

  // --------------------------------------------------------------------------
  // 4. RELAZIONI FINALI (Classi I-IV vs Classi V, senza confondersi con i modelli del sito)
  // --------------------------------------------------------------------------
  const asksRelazione = /\b(?:relazione\s+finale|relazione\s+del\s+docente|relazione\s+docente)\b/.test(q);
  const mentionsModelOrAtaOrVisite = /\b(?:modello|modelli|pdf|word|ata|collaboratore|assistente|visita\s+guidata|consiglio\s+di\s+classe|disciplinare|funzioni\s+strumentali|progetto|md_)\b/.test(q);

  if (asksRelazione && !mentionsModelOrAtaOrVisite) {
    const mentionsFormOrDocente = /\b(?:form|modulo|moduli|link|compila|invia|docente|classi|classe|quinta|quinte)\b/.test(q);

    if (arturoHasFifthClass(q)) {
      return (
        arturoLinkHtml(arturoDocentiHubData.relazione5) +
        `<br><br>⚠️ <em>Controlla che sia questo il modulo giusto: esiste anche <strong>${arturoDocentiHubData.relazione1_4.title}</strong> per le classi I–IV (oltre ai modelli scaricabili del sito).</em>`
      );
    }

    if (arturoHasFirstToFourthClass(q)) {
      return (
        arturoLinkHtml(arturoDocentiHubData.relazione1_4) +
        `<br><br>⚠️ <em>Controlla che sia questo il modulo giusto: esiste anche <strong>${arturoDocentiHubData.relazione5.title}</strong> per le classi V (oltre ai modelli scaricabili del sito).</em>`
      );
    }

    // Se la richiesta è generica ("relazione finale" o "form relazione del docente") senza indicare la classe:
    // chiarisce la differenza tra i due form e avvisa della presenza dei modelli del sito
    if (mentionsFormOrDocente || q === "relazione finale") {
      return (
        `⚠️ I moduli per la <strong>Relazione Finale</strong> hanno titoli molto simili e sul sito sono presenti anche i <strong>modelli scaricabili</strong>. A quale ti riferisci esattamente?<br><br>` +
        `1. <strong>${arturoDocentiHubData.relazione5.title}</strong> → <a href="${arturoDocentiHubData.relazione5.url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri Form Classi V</a><br>` +
        `2. <strong>${arturoDocentiHubData.relazione1_4.title}</strong> → <a href="${arturoDocentiHubData.relazione1_4.url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri Form Classi I–IV</a><br><br>` +
        `💡 <em>Se invece cerchi i <strong>modelli del sito</strong> (es. Consiglio di classe, disciplinare, visite guidate, ATA o progetti), scrivimi <strong>"modelli relazione finale"</strong> così non c'è confusione.</em>`
      );
    }
  }

  return null;
}

const _prevProcessUserQueryDocentiHubFix = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();
  const cleanQuery = typeof normalizeBasic === "function" ? normalizeBasic(rawQuery) : rawQuery.toLowerCase();
  const qNorm = typeof normalizeFormText === "function" ? normalizeFormText(cleanQuery) : cleanQuery;

  if (qNorm && typeof rispondiBot === "function") {
    const hubReply = resolveDocentiHubFix(qNorm);
    if (hubReply) {
      rispondiBot(hubReply);
      return;
    }
  }

  if (_prevProcessUserQueryDocentiHubFix) {
    return await _prevProcessUserQueryDocentiHubFix(query);
  }
};
// ============================================================================
// [SEZ-ARTURO-MODULI-DIGITALI-PATCH] PULIZIA LISTA FORM, REGOLA O365 E MINIGUIDA
// ============================================================================
const ARTURO_O365_FORM_URL =
  "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLj4zz1gGh1lHt6F4YBRjHN1UNUkzTFhEQTBGRDBBODg4QlkwTjkyRUM4Ry4u";

const ARTURO_O365_RESET_PORTAL_URL =
  "https://passwordreset.microsoftonline.com/";

const ARTURO_O365_NOTE_HTML =
  `<div style="margin-top:8px;padding:10px 12px;background:#eff6ff;border-left:3px solid #1e3a8a;border-radius:4px;font-size:0.92em;line-height:1.5;">` +
  `⚠️ <strong>Validità per plesso:</strong> questo modulo è valido <strong>solo</strong> per studenti e docenti dei plessi <strong>Liceo</strong> e <strong>Moda e Calzaturiero</strong>.<br>` +
  `🏫 <strong>Sede Centrale:</strong> se appartieni alla Sede Centrale, prova prima in autonomia seguendo la ` +
  `<a href="${ARTURO_O365_RESET_PORTAL_URL}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">procedura online di ripristino password Microsoft 365</a> ` +
  `oppure apri la mini-guida qui sotto; se non riesci a risolvere, rivolgiti all'<strong>Assistente Tecnico della Sede Centrale</strong>.` +
  `<details style="margin-top:8px;background:#ffffff;border:1px solid #cbd5e1;border-radius:4px;padding:8px 10px;">` +
  `<summary style="cursor:pointer;font-weight:bold;color:#1e3a8a;">📖 Mini-guida: ripristino password Microsoft 365 Education in autonomia</summary>` +
  `<div style="margin-top:8px;color:#1e293b;">` +
  `1. Vai sul portale ufficiale <a href="${ARTURO_O365_RESET_PORTAL_URL}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">passwordreset.microsoftonline.com</a> (oppure clicca su <em>"Non riesci ad accedere al tuo account?"</em> nella schermata di accesso Office 365 / Teams).<br>` +
  `2. Inserisci il tuo indirizzo istituzionale completo (<strong>nome.cognome@istitutochecchi.edu.it</strong>) e trascrivi i caratteri di sicurezza mostrati a schermo.<br>` +
  `3. Scegli il metodo di verifica che avevi configurato in precedenza (<strong>SMS</strong>, <strong>email secondaria personale</strong> oppure <strong>app Microsoft Authenticator</strong>) e inserisci il codice ricevuto.<br>` +
  `4. Imposta una <strong>nuova password</strong> (almeno 8–12 caratteri, con lettere maiuscole, minuscole e numeri; evita nomi propri o password già usate in passato) e attendi circa 1–2 minuti prima di riaccedere.<br><br>` +
  `🔧 <strong>Non hai impostato metodi di recupero o il portale segnala che il ripristino non è abilitato?</strong> Rivolgiti direttamente all'<strong>Assistente Tecnico della Sede Centrale</strong> per il reset manuale.` +
  `</div>` +
  `</details>` +
  `</div>`;

function arturoPatchSingleBubble(bubbleEl) {
  if (!bubbleEl || bubbleEl.dataset.arturoFormsPatched === "1") return;
  const fullText = bubbleEl.textContent || "";
  if (!/Elenco Moduli Digitali \(Microsoft Forms\)/i.test(fullText)) return;

  bubbleEl.dataset.arturoFormsPatched = "1";

  let html = bubbleEl.innerHTML;

  // 1. Sostituisce il link e aggiunge le precisazioni + mini-guida sulla voce 1 (Credenziali / Reset Password Microsoft 365)
  html = html.replace(
    /(1\.\s*(?:<strong>|<b>)?Reset Password\s*\/\s*Recupero Credenziali Microsoft 365[^]*?)(?=(?:<br\s*\/?>\s*){1,3}(?:<strong>|<b>)?2\.)/i,
    function(match) {
      let updated = match.replace(/href\s*=\s*["'][^"']*["']/i, `href="${ARTURO_O365_FORM_URL}"`);
      if (!/Validità per plesso:/i.test(updated)) {
        updated += ARTURO_O365_NOTE_HTML;
      }
      return updated;
    }
  );

  // 2. Elimina completamente la voce 2 (Segnalazione Guasti Tecnici / Informatici e Manutenzione)
  html = html.replace(
    /(?:<br\s*\/?>\s*)*(?:<strong>|<b>)?2\.\s*Segnalazione Guasti Tecnici\s*\/\s*Informatici e Manutenzione[\s\S]*?(?=(?:<br\s*\/?>\s*)*(?:<strong>|<b>)?3\.)/i,
    ""
  );

  // 3. Elimina completamente la voce 18 (Form Richiesta Uso Auditorium / Aula Magna)
  html = html.replace(
    /(?:<br\s*\/?>\s*)*(?:<strong>|<b>)?18\.\s*Form Richiesta Uso Auditorium\s*\/\s*Aula Magna[\s\S]*?(?=(?:<br\s*\/?>\s*)*(?:<strong>|<b>)?19\.|$)/i,
    ""
  );

  // 4. Rinumerazione progressiva ordinata (1, 2, 3...) e aggiornamento conteggio moduli
  let counter = 0;
  html = html.replace(/(^|<br\s*\/?>\s*)(<strong>|<b>)?(\d+)\.(\s+)/gi, function(_, prefix, tag, _num, space) {
    counter += 1;
    return `${prefix}${tag || ""}${counter}.${space}`;
  });

  if (counter > 0) {
    html = html.replace(/\(\s*\d+\s+moduli\s*\)/i, `(${counter} moduli)`);
  }

  bubbleEl.innerHTML = html;
}

function arturoScanAllBubbles() {
  document.querySelectorAll("div, article, section, li").forEach(el => {
    if (
      el.children.length > 0 &&
      /Elenco Moduli Digitali \(Microsoft Forms\)/i.test(el.textContent || "") &&
      (el.textContent || "").length < 15000
    ) {
      const innerMatch = Array.from(el.querySelectorAll("div, article, section")).find(child =>
        /Elenco Moduli Digitali \(Microsoft Forms\)/i.test(child.textContent || "")
      );
      if (!innerMatch) {
        arturoPatchSingleBubble(el);
      }
    }
  });
}

// Intercetta anche le richieste dirette in chat (es. "reset password microsoft", "guida ripristino password")
const _prevProcessQueryModuliPatch = typeof processUserQuery === "function" ? processUserQuery : null;
processUserQuery = async function(query) {
  const raw = (query || "").trim();
  const norm = typeof normalizeBasic === "function" ? normalizeBasic(raw) : raw.toLowerCase();

  if (/\b(?:segnalazione\s+guasti|guasti\s+tecnici|guasti\s+informatici|uso\s+auditorium|aula\s+magna|prenotazione\s+auditorium)\b/.test(norm)) {
    if (typeof rispondiBot === "function") {
      rispondiBot("ℹ️ Questo modulo non è attualmente disponibile tra i moduli attivi dell'Istituto.");
      return;
    }
  }

  if (/\b(?:credenziali\s+office\s*365|credenziali\s+microsoft\s*365|reset\s+password|recupero\s+credenziali|ripristino\s+password|guida\s+ripristino)\b/.test(norm)) {
    if (typeof rispondiBot === "function") {
      rispondiBot(
        `🔑 <strong>Reset Password / Recupero Credenziali Microsoft 365 &amp; Teams</strong><br><br>` +
        `🔗 <a href="${ARTURO_O365_FORM_URL}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Compila il Modulo Digitale (Microsoft Forms)</a>` +
        ARTURO_O365_NOTE_HTML
      );
      return;
    }
  }

  if (_prevProcessQueryModuliPatch) {
    return await _prevProcessQueryModuliPatch(query);
  }
};

// Osservatore attivo su tutta la chat quando clicchi il pulsante in Accesso Rapido
if (typeof window !== "undefined" && typeof MutationObserver !== "undefined") {
  const obs = new MutationObserver(() => arturoScanAllBubbles());
  const initObs = () => {
    if (!document.body) return;
    arturoScanAllBubbles();
    obs.observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initObs);
  } else {
    initObs();
  }
}
// ============================================================================
// [SEZ-12-COERENZA-ARGO-RESPONSABILI] ARGO, DISAMBIGUAZIONE RESPONSABILI E LABORATORI
// ============================================================================
let arturoPendingResponsabiliContext = false;

function arturoEscapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function arturoNormalizeQuery12(raw) {
  let s = typeof normalizeBasic === "function" ? normalizeBasic(raw) : String(raw || "").toLowerCase();
  s = s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return s;
}

function arturoFindRoleHtml(roleId, fallbackHtml) {
  if (typeof schoolRolesData !== "undefined" && Array.isArray(schoolRolesData)) {
    const found = schoolRolesData.find(r => r.id === roleId);
    if (found && found.html) return found.html;
  }
  return fallbackHtml;
}

function arturoFormatLabsTable(labsList, titleLabel) {
  const rows = labsList
    .map(
      item =>
        `<tr>` +
        `<td style="padding:5px 8px;border-bottom:1px solid #e2e8f0;"><strong>${arturoEscapeHtml(item.lab)}</strong></td>` +
        `<td style="padding:5px 8px;border-bottom:1px solid #e2e8f0;">${arturoEscapeHtml(item.sede)}</td>` +
        `<td style="padding:5px 8px;border-bottom:1px solid #e2e8f0;">${arturoEscapeHtml(item.responsabile)}</td>` +
        `</tr>`
    )
    .join("");

  return (
    `🖥️ <strong>${titleLabel}</strong><br><br>` +
    `<table style="width:100%;border-collapse:collapse;font-size:0.92em;background:#ffffff;border:1px solid #cbd5e1;border-radius:4px;">` +
    `<thead><tr style="background:#eff6ff;color:#1e3a8a;text-align:left;">` +
    `<th style="padding:6px 8px;border-bottom:1px solid #cbd5e1;">Laboratorio</th>` +
    `<th style="padding:6px 8px;border-bottom:1px solid #cbd5e1;">Sede</th>` +
    `<th style="padding:6px 8px;border-bottom:1px solid #cbd5e1;">Responsabile</th>` +
    `</tr></thead>` +
    `<tbody>${rows}</tbody>` +
    `</table>`
  );
}

function resolveCoerenzaArgoResponsabili(qRaw) {
  const q = arturoNormalizeQuery12(qRaw);
  if (!q) return null;

  // --------------------------------------------------------------------------
  // 0. GESTIONE RISPOSTA BREVE DOPO DISAMBIGUAZIONE ("responsabili" -> "plesso" / "laboratori" / "sostegno")
  // --------------------------------------------------------------------------
  let effectiveQuery = q;
  if (arturoPendingResponsabiliContext && q.split(" ").length <= 4) {
    if (/\b(?:plesso|plessi|liceo|moda|calzaturiero|sede\s+centrale|centrale|gramsci)\b/.test(q)) {
      effectiveQuery = "responsabili plesso " + q;
    } else if (/\b(?:laboratorio|laboratori|lab|v\s*veneto|veneto|checchi)\b/.test(q)) {
      effectiveQuery = "responsabili laboratori " + q;
    } else if (/\b(?:sostegno|inclusione|h)\b/.test(q)) {
      effectiveQuery = "responsabili sostegno " + q;
    }
  }
  arturoPendingResponsabiliContext = false;

  // --------------------------------------------------------------------------
  // 1. CREDENZIALI / PASSWORD ARGO E DIDUP (Priorità assoluta: mai deviare su Office 365)
  // --------------------------------------------------------------------------
  const mentionsArgo = /\b(?:argo|didup|did\s*up|scuolanext)\b/.test(effectiveQuery);
  const asksCredenziali =
    /\b(?:credenziali|password|recupero|recuperare|ripristino|ripristinare|reset|resettare|dimenticata|dimenticato|accesso|login|sbloccare|sblocco|utente)\b/.test(
      effectiveQuery
    );

  if (mentionsArgo && asksCredenziali) {
    return (
      `🔐 <strong>Recupero Credenziali / Password Argo (didUP)</strong><br><br>` +
      `⚠️ <em>Nota: il registro elettronico Argo usa credenziali distinte rispetto all'account Microsoft 365 (@istitutochecchi.edu.it).</em><br><br>` +
      `• <strong>Recupero in autonomia:</strong> nella schermata di accesso di <strong>Argo / didUP</strong> clicca su <strong>"Password dimenticata?"</strong> (o <em>"Recupera password"</em>), inserisci il codice scuola e l'email personale registrata per ricevere il link di reimpostazione.<br>` +
      `• <strong>Email non aggiornata o account bloccato:</strong><br>` +
      `  – <strong>Studenti e Famiglie:</strong> rivolgersi alla <strong>Segreteria Didattica</strong>.<br>` +
      `  – <strong>Docenti e Personale ATA:</strong> rivolgersi alla <strong>Segreteria del Personale</strong>.`
    );
  }

  // --------------------------------------------------------------------------
  // 2. INTENTO "RESPONSABILE / REFERENTE" (Gerarchia anti-conflitto collegata a [SEZ-04])
  // --------------------------------------------------------------------------
  const asksResponsabile =
    /\b(?:responsabile|responsabili|referente|referenti|fiduciario|fiduciari)\b/.test(effectiveQuery);
  const asksSostegno = /\b(?:sostegno|inclusione)\b/.test(effectiveQuery);
  const asksLaboratorio = /\b(?:laboratorio|laboratori|lab)\b/.test(effectiveQuery);
  const asksPlessoWord = /\b(?:plesso|plessi)\b/.test(effectiveQuery);

  const isLiceo = /\bliceo\b/.test(effectiveQuery);
  const isModa = /\b(?:moda|calzaturiero)\b/.test(effectiveQuery);
  const isCentrale = /\b(?:sede\s+centrale|centrale|gramsci)\b/.test(effectiveQuery);

  const labsSource = typeof schoolLabsData !== "undefined" && Array.isArray(schoolLabsData) ? schoolLabsData : [];

  // 2A. SOSTEGNO (es. "responsabile sostegno liceo", "responsabili sostegno")
  if (asksSostegno && (asksResponsabile || isLiceo || isModa || isCentrale)) {
    const hLiceo = arturoFindRoleHtml(
      "SOSTEGNO_LICEO",
      "🤝 <strong>Responsabile per il Sostegno – Plesso Liceo:</strong><br>• <strong>Prof.ssa Federica Frisone</strong>"
    );
    const hModa = arturoFindRoleHtml(
      "SOSTEGNO_MODA",
      "🤝 <strong>Responsabile per il Sostegno – Plesso Moda e Calzaturiero:</strong><br>• <strong>Prof. Cristian Gaetani</strong>"
    );
    const hCentrale = arturoFindRoleHtml(
      "SOSTEGNO_CENTRALE",
      "🤝 <strong>Responsabili per il Sostegno – Sede Centrale:</strong><br>• <strong>Testa – Cillerai</strong>"
    );

    if (isLiceo) return hLiceo;
    if (isModa) return hModa;
    if (isCentrale) return hCentrale;
    return `${hLiceo}<br><br>${hModa}<br><br>${hCentrale}`;
  }

  // 2B. LABORATORI (es. "responsabili laboratori", "responsabile laboratorio informatica", "responsabili laboratori gramsci")
  const matchedSpecificLabs = labsSource.filter(item => {
    const labNorm = arturoNormalizeQuery12(item.lab);
    if (effectiveQuery.includes(labNorm)) return true;
    return Array.isArray(item.keywords) && item.keywords.some(kw => effectiveQuery.includes(arturoNormalizeQuery12(kw)));
  });
const asksPrenotazioneLab =
    /\b(?:prenot\w*|richied\w*\s+lab\w*|richiesta\s+lab\w*|uso\s+lab\w*|utilizz\w*\s+lab\w*|occup\w*\s+lab\w*)\b/.test(
      effectiveQuery
    );
  if (asksPrenotazioneLab) return null;
  const isOnlyGenericLab = /^(?:i\s+|gli\s+|il\s+)?laborator(?:i|io)$/.test(effectiveQuery.trim());
  if (isOnlyGenericLab) return null;
  if (asksLaboratorio || (asksResponsabile && matchedSpecificLabs.length > 0)) {
    if (matchedSpecificLabs.length > 0) {
      return arturoFormatLabsTable(matchedSpecificLabs, "Responsabile / Referente di Laboratorio");
    }

    if (/\b(?:v\s*veneto|veneto)\b/.test(effectiveQuery) || isModa) {
      const filtered = labsSource.filter(l => /veneto/i.test(l.sede));
      return arturoFormatLabsTable(filtered, "Responsabili di Laboratorio — Sede V. Veneto (Moda / Calzaturiero)");
    }
    if (/\bchecchi\b/.test(effectiveQuery) || isLiceo) {
      const filtered = labsSource.filter(l => /checchi/i.test(l.sede));
      return arturoFormatLabsTable(filtered, "Responsabili di Laboratorio — Sede Checchi (Liceo)");
    }
    if (isCentrale) {
      const filtered = labsSource.filter(l => /gramsci/i.test(l.sede));
      return arturoFormatLabsTable(filtered, "Responsabili di Laboratorio — Sede Gramsci (Centrale)");
    }

    if (labsSource.length > 0) {
      return arturoFormatLabsTable(labsSource, "Responsabili di Laboratorio dell'Istituto");
    }
  }

  // 2C. PLESSO ESPLICITO ("responsabile plesso liceo", "responsabile plesso moda", "responsabili di plesso")
  const pLiceoHtml = arturoFindRoleHtml(
    "PLESSO_LICEO",
    "🏫 <strong>Responsabili / Referenti – Plesso Liceo:</strong><br>• <strong>Prof.ssa Canu</strong><br>• <strong>Prof. Frati</strong>"
  );
  const pModaHtml = arturoFindRoleHtml(
    "PLESSO_MODA",
    "🏫 <strong>Responsabili / Referenti – Plesso Moda e Calzaturiero:</strong><br>• <strong>Prof. Galleni</strong><br>• <strong>Prof. Palmieri</strong>"
  );
  const pCentraleHtml = arturoFindRoleHtml(
    "PLESSO_CENTRALE",
    "🏫 <strong>Responsabile / Referente – Sede Centrale:</strong><br>• <strong>Prof.ssa Lalli</strong>"
  );

  if (asksResponsabile && asksPlessoWord) {
    if (isLiceo) return pLiceoHtml;
    if (isModa) return pModaHtml;
    if (isCentrale) return pCentraleHtml;
    return `${pLiceoHtml}<br><br>${pModaHtml}<br><br>${pCentraleHtml}`;
  }

  // 2D. DOMANDA NATURALE SUL PLESSO SENZA SPECIFICARE "PLESSO" O "SOSTEGNO"
  // Esempio: "chi è il responsabile di moda?" / "responsabile liceo" / "responsabile sede centrale"
  if (asksResponsabile && (isModa || isLiceo || isCentrale)) {
    if (isModa) {
      const sModaHtml = arturoFindRoleHtml(
        "SOSTEGNO_MODA",
        "🤝 <strong>Responsabile per il Sostegno – Plesso Moda e Calzaturiero:</strong><br>• <strong>Prof. Cristian Gaetani</strong>"
      );
      return `${pModaHtml}<br><br>${sModaHtml}`;
    }
    if (isLiceo) {
      const sLiceoHtml = arturoFindRoleHtml(
        "SOSTEGNO_LICEO",
        "🤝 <strong>Responsabile per il Sostegno – Plesso Liceo:</strong><br>• <strong>Prof.ssa Federica Frisone</strong>"
      );
      return `${pLiceoHtml}<br><br>${sLiceoHtml}`;
    }
    if (isCentrale) {
      const sCentraleHtml = arturoFindRoleHtml(
        "SOSTEGNO_CENTRALE",
        "🤝 <strong>Responsabili per il Sostegno – Sede Centrale:</strong><br>• <strong>Testa – Cillerai</strong>"
      );
      return `${pCentraleHtml}<br><br>${sCentraleHtml}`;
    }
  }

  // 2E. UTENTE SCRIVE SOLO "RESPONSABILI" / "RESPONSABILE" / "REFERENTI" (Disambiguazione senza tirare a indovinare)
  if (/^(?:chi\s+sono\s+i\s+|chi\s+e\s+il\s+|elenco\s+)?(?:responsabile|responsabili|referente|referenti)$/.test(effectiveQuery)) {
    arturoPendingResponsabiliContext = true;
    return (
      `👤 <strong>Quali responsabili o referenti stai cercando?</strong><br><br>` +
      `Puoi scrivermi direttamente una di queste opzioni:<br>` +
      `• <strong>Responsabili di Plesso</strong> <em>(Liceo, Moda e Calzaturiero, Sede Centrale)</em><br>` +
      `• <strong>Responsabili di Laboratorio</strong> <em>(V. Veneto, Checchi, Gramsci)</em><br>` +
      `• <strong>Responsabili per il Sostegno</strong> <em>(Liceo, Moda e Calzaturiero, Sede Centrale)</em>`
    );
  }

  return null;
}

const _prevProcessQueryCoerenza12 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply12 = resolveCoerenzaArgoResponsabili(rawQuery);
    if (reply12) {
      rispondiBot(reply12);
      return;
    }
  }

  if (_prevProcessQueryCoerenza12) {
    return await _prevProcessQueryCoerenza12(query);
  }
};
// ============================================================================
// [SEZ-13-INDIRIZZI-STUDIO] OFFERTA FORMATIVA E INDIRIZZI DI STUDIO (DA SITO UFFICIALE)
// ============================================================================
const schoolStudyTracksData = [
  {
    id: "LICEO_SCIENTIFICO",
    area: "Licei",
    title: "Liceo Scientifico",
    shortDesc: "Competenze avanzate negli studi scientifico-tecnologici, con particolare approfondimento delle scienze matematiche, fisiche e naturali accanto alla cultura umanistica.",
    url: "https://www.istitutochecchi.edu.it/indirizzo-di-studio/liceo-scientifico/",
    keywords: ["liceo scientifico"]
  },
  {
    id: "SCIENZE_APPLICATE",
    area: "Licei",
    title: "Liceo Scientifico – Opzione Scienze Applicate",
    shortDesc: "Favorisce l'acquisizione delle conoscenze e dei metodi propri della matematica, della fisica, delle scienze naturali e dell'informatica, con forte approccio laboratoriale.",
    url: "https://www.istitutochecchi.edu.it/indirizzo-di-studio/",
    keywords: ["scienze applicate", "opzione scienze applicate"]
  },
  {
    id: "LICEO_LINGUISTICO",
    area: "Licei",
    title: "Liceo Linguistico",
    shortDesc: "Consente di approfondire lo studio di tre lingue e culture straniere nel quadro delle tipiche materie liceali.",
    url: "https://www.istitutochecchi.edu.it/indirizzo-di-studio/",
    keywords: ["liceo linguistico", "linguistico"]
  },
  {
    id: "LICEO_SPORTIVO",
    area: "Licei",
    title: "Liceo Scientifico – Sezione ad indirizzo Sportivo",
    shortDesc: "Dà modo di approfondire le scienze motorie e le discipline sportive all'interno di una solida preparazione liceale.",
    url: "https://www.istitutochecchi.edu.it/indirizzo-di-studio/",
    keywords: ["liceo sportivo", "indirizzo sportivo", "sportivo"]
  },
  {
    id: "AFM",
    area: "Istituto Tecnico",
    title: "Amministrazione, Finanza e Marketing (AFM)",
    shortDesc: "Fornisce competenze generali nel campo dei macrofenomeni economici nazionali e internazionali, della normativa civilistica e fiscale e dei sistemi aziendali.",
    url: "https://www.istitutochecchi.edu.it/indirizzo-di-studio/",
    keywords: ["amministrazione finanza e marketing", "amministrazione finanza marketing", "afm", "ragioneria", "istituto tecnico"]
  },
  {
    id: "MANUTENZIONE",
    area: "Istituto Professionale",
    title: "Manutenzione e Assistenza Tecnica",
    shortDesc: "Prepara a gestire, organizzare ed effettuare interventi di installazione, manutenzione ordinaria, diagnostica e riparazione di apparati e impianti.",
    url: "https://www.istitutochecchi.edu.it/indirizzo-di-studio/",
    keywords: ["manutenzione e assistenza tecnica", "manutenzione assistenza tecnica", "manutenzione", "manutenzioni"]
  },
  {
    id: "PRODUZIONI_INDUSTRIALI",
    area: "Istituto Professionale",
    title: "Produzioni Industriali ed Artigianali",
    shortDesc: "Forma figure in grado di intervenire nei processi di lavorazione, fabbricazione, assemblaggio e commercializzazione di prodotti industriali e artigianali.",
    url: "https://www.istitutochecchi.edu.it/indirizzo-di-studio/",
    keywords: ["produzioni industriali ed artigianali", "produzioni industriali", "ipia"]
  },
  {
    id: "SISTEMA_MODA",
    area: "Istituto Tecnico / Sistema Moda",
    title: "Sistema Moda – Articolazione Calzaturiero",
    shortDesc: "Sviluppa competenze specifiche nell'ambito delle diverse realtà ideativo-creative, progettuali, produttive e di marketing del settore moda e calzaturiero.",
    url: "https://www.istitutochecchi.edu.it/indirizzo-di-studio/",
    keywords: ["sistema moda", "articolazione calzaturiero", "indirizzo moda", "indirizzo calzaturiero"]
  }
];

function arturoNormIndirizziStudio(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveIndirizziStudio(rawQuery) {
  const q = arturoNormIndirizziStudio(rawQuery);
  if (!q) return null;

  // Evita conflitto con gli indirizzi civici / sedi dell'Istituto o con i responsabili
  const isCivicOrRole =
    /\b(?:indirizzo\s+civico|indirizzi\s+civici|indirizzo\s+sede|indirizzi\s+sedi|dove\s+si\s+trova|dov\s+e|via\s+gramsci|piazza\s+vittorio|padre\s+checchi|mappa|indicazioni|responsabile|responsabili|referente|referenti|sostegno|laboratorio|laboratori)\b/.test(
      q
    ) || /^indirizzi(?:\s+delle\s+sedi|\s+dell\s+istituto)?$/.test(q);

  if (isCivicOrRole) return null;

  // Controllo se l'utente chiede informazioni su uno specifico percorso di studio
  const asksInfoOnTrack =
    /\b(?:cos\s+e|cosa\s+si\s+studia|come\s+funziona|info|informazioni|dettagli|descrizione|sbocchi|materie|indirizzo|percorso|corso)\b/.test(
      q
    );

  if (asksInfoOnTrack) {
    // Ordina per lunghezza keyword decrescente per evitare che "liceo scientifico" copra "scienze applicate"
    const sortedTracks = [...schoolStudyTracksData].sort((a, b) => {
      const maxA = Math.max(...a.keywords.map(k => k.length));
      const maxB = Math.max(...b.keywords.map(k => k.length));
      return maxB - maxA;
    });

    const specificTrack = sortedTracks.find(track =>
      track.keywords.some(kw => q.includes(arturoNormIndirizziStudio(kw)))
    );

    if (specificTrack) {
      return (
        `🎓 <strong>${specificTrack.title}</strong> <em>(${specificTrack.area})</em><br><br>` +
        `${specificTrack.shortDesc}<br><br>` +
        `🔗 Approfondisci quadro orario e dettagli sulla pagina ufficiale: ` +
        `<a href="${specificTrack.url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Scheda Percorso di Studio</a>`
      );
    }
  }

  // Richiesta elenco completo percorsi di studio / offerta formativa
  const isGeneralStudyList =
    /\b(?:indirizzi?\s+di\s+studio|indirizzo\s+scolastico|cosa\s+si\s+studia|che\s+si\s+studia|offerta\s+formativa|corsi\s+di\s+studio|percorsi\s+di\s+studio|percorsi\s+formativi|che\s+scuole?\s+ci\s+sono|quali\s+scuole|diplomi?|piano\s+di\s+studi)\b/.test(
      q
    ) ||
    (/\bindirizzi?\b/.test(q) && /\b(?:studio|studi|scuola|scuole|formativ\w+|liceo|tecnic\w+|professionale|moda|checchi)\b/.test(q));

  if (!isGeneralStudyList) return null;

  const itemsHtml = schoolStudyTracksData
    .map(
      t =>
        `• <strong>${t.title}</strong> <em>(${t.area})</em><br>` +
        `<span style="display:inline-block;margin:2px 0 8px 12px;color:#334155;">${t.shortDesc}</span>`
    )
    .join("<br>");

  return (
    `🎓 <strong>Percorsi di Studio e Offerta Formativa — I.I.S. "A. Checchi"</strong><br><br>` +
    `${itemsHtml}<br><br>` +
    `🔗 Consulta le schede complete, i quadri orari e gli sbocchi sul sito ufficiale: ` +
    `<a href="https://www.istitutochecchi.edu.it/indirizzo-di-studio/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Percorsi di Studio — Istituto Checchi</a>`
  );
}

const _prevProcessQueryIndirizzi13 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply13 = resolveIndirizziStudio(rawQuery);
    if (reply13) {
      rispondiBot(reply13);
      return;
    }
  }

  if (_prevProcessQueryIndirizzi13) {
    return await _prevProcessQueryIndirizzi13(query);
  }
};
// ============================================================================
// [SEZ-14-FORMAZIONE-SICUREZZA] FORMAZIONE OBBLIGATORIA E SICUREZZA SUL LAVORO
// (Separata da FIGURE_SICUREZZA in [SEZ-04] per evitare conflitti)
// ============================================================================
function arturoNormSicurezza14(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveFormazioneSicurezza(rawQuery) {
  const q = arturoNormSicurezza14(rawQuery);
  if (!q) return null;

  // Lascia passare le domande dirette sulle sole figure (ASPP / RLS / responsabile sicurezza) a [SEZ-04]
  const isOnlySafetyRoleQuery =
    /^(?:chi\s+(?:e|sono)\s+(?:il\s+|i\s+|le\s+)?)?(?:figure\s+sicurezza|aspp|rls|responsabile\s+sicurezza|addetto\s+sicurezza)$/.test(
      q
    );
  if (isOnlySafetyRoleQuery) return null;

  const isSafetyTrainingQuery =
    /\b(?:formazione\s+e\s+sicurezza|sicurezza\s+e\s+formazione|salute\s+e\s+sicurezza|sicurezza\s+sul\s+lavoro|formazione\s+sicurezza|corso\s+sicurezza|corsi\s+sicurezza|attestat\w+\s+sicurezza|d\s*lgs\s*81|81\s*2008|primo\s+soccorso|antincendio|bls\s*d|preposti?|piano\s+di\s+emergenza|evacuazione)\b/.test(
      q
    ) ||
    (/\b(?:formazione|corso|corsi|attestato|attestati|aggiornamento)\b/.test(q) &&
      /\b(?:sicurezza|obbligatoria|docenti|personale|ata|neoassunti)\b/.test(q));

  if (!isSafetyTrainingQuery) return null;

  // Legge direttamente FIGURE_SICUREZZA da [SEZ-04] senza duplicare i nomi
  let figureSicurezzaHtml = "";
  if (typeof schoolRolesData !== "undefined" && Array.isArray(schoolRolesData)) {
    const secRole = schoolRolesData.find(r => r.id === "FIGURE_SICUREZZA");
    if (secRole && secRole.html) {
      figureSicurezzaHtml =
        `• <strong>Figure di riferimento d'Istituto (da Organigramma):</strong><br>` +
        `${secRole.html.replace(/^.*?<br>/i, "")}<br><br>`;
    }
  }

  return (
    `🦺 <strong>Formazione e Salute e Sicurezza sul Lavoro (D.Lgs. 81/2008)</strong><br><br>` +
    figureSicurezzaHtml +
    `• <strong>Formazione obbligatoria e attestati:</strong><br>` +
    `  – Percorsi di formazione generale e specifica sulla sicurezza sul lavoro (D.Lgs. 81/2008), aggiornamenti quinquennali e corsi dedicati (Primo Soccorso / BLS-D, Antincendio, Preposti).<br>` +
    `  – Per il <strong>personale neoassunto / in presa di servizio</strong>: gli attestati già conseguiti (formazione generale, specifica, primo soccorso, ecc.) vanno consegnati/caricati secondo la procedura di presa di servizio.<br><br>` +
    `🔗 <strong>Approfondimenti sul sito ufficiale:</strong><br>` +
    `• <a href="https://www.istitutochecchi.edu.it/onboarding-nuovi-docenti-2/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Sezione Salute e Sicurezza / Onboarding Nuovi Docenti</a><br>` +
    `• <a href="https://www.istitutochecchi.edu.it/procedura-compilazione-e-invio-presa-di-servizio/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Procedura Presa di Servizio (consegna attestati sicurezza)</a>`
  );
}

const _prevProcessQuerySicurezza14 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply14 = resolveFormazioneSicurezza(rawQuery);
    if (reply14) {
      rispondiBot(reply14);
      return;
    }
  }

  if (_prevProcessQuerySicurezza14) {
    return await _prevProcessQuerySicurezza14(query);
  }
};
// ============================================================================
// [SEZ-15-ONBOARDING-NEOASSUNTI] ONBOARDING NUOVI DOCENTI E PERSONALE NEOASSUNTO
// ============================================================================
function arturoNormOnboarding15(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveOnboardingNeoassunti(rawQuery) {
  const q = arturoNormOnboarding15(rawQuery);
  if (!q) return null;

  const isOnboardingQuery =
    /\b(?:on\s*boarding|onboarding|neo\s*assunt\w*|neoassunt\w*|nuov\w+\s+docent\w*|nuov\w+\s+assunt\w*|presa\s+di\s+servizio|vademecum|checklist\s+docenti|prime\s+informazioni|referente\s+onboarding|accoglienza\s+docenti)\b/.test(
      q
    );

  if (!isOnboardingQuery) return null;

  return (
    `👋 <strong>Onboarding Nuovi Docenti e Personale Neoassunto — I.I.S. "A. Checchi"</strong><br><br>` +
    `Percorso di accoglienza pensato per accompagnare i nuovi docenti nei primi giorni di servizio e facilitare l'accesso a risorse, modulistica e piattaforme dell'Istituto:<br><br>` +
    `• <strong>Guide e Risorse:</strong> <em>Prime Informazioni</em>, <em>Checklist Docenti</em>, <em>Vademecum</em> e sezione <em>Conosci l'Istituto</em> (sedi, indirizzi di studio, servizi e strumenti digitali).<br>` +
    `• <strong>Presa di Servizio:</strong> procedura ufficiale e modulistica per completare correttamente l'ingresso in servizio.<br>` +
    `• <strong>Salute e Sicurezza sul Lavoro:</strong> formazione obbligatoria, aggiornamenti normativi e documentazione dedicata al personale neoassunto.<br>` +
    `• <strong>Strumenti Digitali:</strong> Microsoft 365, Microsoft Teams, Microsoft Outlook, Registro Elettronico Argo e Argo UNICA.<br>` +
    `• <strong>Contatti Utili:</strong> Referente Onboarding <strong>Prof. Francesco Donato</strong> — Ufficio Personale: <strong>fiis00300c@istruzione.it</strong>.<br><br>` +
    `🔗 <strong>Pagina ufficiale:</strong> ` +
    `<a href="https://www.istitutochecchi.edu.it/onboarding-nuovi-docenti-2/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Onboarding Nuovi Docenti — Istituto Checchi</a>`
  );
}

const _prevProcessQueryOnboarding15 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply15 = resolveOnboardingNeoassunti(rawQuery);
    if (reply15) {
      rispondiBot(reply15);
      return;
    }
  }

  if (_prevProcessQueryOnboarding15) {
    return await _prevProcessQueryOnboarding15(query);
  }
};
// ============================================================================
// [SEZ-16-ROUTING-E-DISAMBIGUAZIONE] COORDINATORE ANTI-CONFLITTO E SINONIMI
// ============================================================================
let arturoPendingTopic16 = null;

function arturoNormalize16(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function arturoExpandSynonyms16(q) {
  return q
    // Sinonimi credenziali / accesso
    .replace(/\b(?:non\s+riesco\s+ad\s+entrare|non\s+entro|ho\s+perso\s+la\s+password|ho\s+dimenticato\s+la\s+password|account\s+bloccato|sbloccare\s+account)\b/g, "recupero credenziali password")
    .replace(/\b(?:registro\s+elettronico|scuolanext|did\s*up)\b/g, "argo")
    .replace(/\b(?:teams|posta\s+istituzionale|email\s+scuola|account\s+microsoft|office)\b/g, "office 365")
    // Sinonimi onboarding
    .replace(/\bon\s+boarding\b/g, "onboarding")
    // Sinonimi ruoli / responsabili
    .replace(/\b(?:chi\s+si\s+occupa\s+di|chi\s+si\s+occupa\s+del|chi\s+gestisce|chi\s+coordina|chi\s+e\s+il\s+prof\s+di|chi\s+e\s+il\s+docente\s+di)\b/g, "responsabile")
    .replace(/\b(?:fiduciario|fiduciari|referente|referenti|responsabili)\b/g, "responsabile")
    .replace(/\b(?:lab|laboratori)\b/g, "laboratorio")
    .replace(/\b(?:plessi)\b/g, "plesso")
    // Sinonimi offerta formativa
    .replace(/\b(?:che\s+scuole\s+avete|quali\s+scuole\s+ci\s+sono|cosa\s+si\s+fa|che\s+indirizzo\s+scegliere|materie\s+di\s+studio|offerta\s+didattica)\b/g, "indirizzi di studio")
    // Sinonimi sicurezza
    .replace(/\b(?:corso\s+sulla\s+sicurezza|attestato\s+sicurezza|normativa\s+sicurezza|piano\s+evacuazione|prove\s+evacuazione)\b/g, "formazione e sicurezza")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveSmartRouting16(rawQuery) {
  const qClean = arturoNormalize16(rawQuery);
  if (!qClean) return null;

  const q = arturoExpandSynonyms16(qClean);

  // --------------------------------------------------------------------------
  // 0. RISOLUZIONE CONTESTO IN SOSPESO (se nel turno prima abbiamo chiesto chiarimento)
  // --------------------------------------------------------------------------
  if (arturoPendingTopic16 && qClean.split(" ").length <= 5) {
    const pending = arturoPendingTopic16;
    arturoPendingTopic16 = null;

    if (pending === "PASSWORD_AMBIGUA") {
      if (/\b(?:argo|registro)\b/.test(q)) {
        return typeof resolveCoerenzaArgoResponsabili === "function"
          ? resolveCoerenzaArgoResponsabili("recupero credenziali argo")
          : null;
      }
      if (/\b(?:office|365|microsoft|teams|posta|email)\b/.test(q)) {
        return { forwardQuery: "recupero credenziali office 365" };
      }
    }

    if (pending === "INDIRIZZI_AMBIGUI") {
      if (/\b(?:studio|studi|scuola|scuole|corsi|percorsi|offerta|liceo|tecnico|professionale)\b/.test(q)) {
        return typeof resolveIndirizziStudio === "function"
          ? resolveIndirizziStudio("indirizzi di studio")
          : null;
      }
      if (/\b(?:sedi|sede|civici|civico|via|dove|mappa|plesso|plessi)\b/.test(q)) {
        return { forwardQuery: "sedi dell istituto" };
      }
    }

    if (pending === "RESPONSABILI_AMBIGUI") {
      if (/\b(?:plesso|liceo|moda|calzaturiero|centrale|gramsci)\b/.test(q)) {
        return typeof resolveCoerenzaArgoResponsabili === "function"
          ? resolveCoerenzaArgoResponsabili("responsabili plesso " + qClean)
          : null;
      }
      if (/\b(?:laboratorio|veneto|checchi)\b/.test(q)) {
        return typeof resolveCoerenzaArgoResponsabili === "function"
          ? resolveCoerenzaArgoResponsabili("responsabili laboratorio " + qClean)
          : null;
      }
      if (/\b(?:sostegno|inclusione|h)\b/.test(q)) {
        return typeof resolveCoerenzaArgoResponsabili === "function"
          ? resolveCoerenzaArgoResponsabili("responsabili sostegno " + qClean)
          : null;
      }
    }

    if (pending === "UNICA_AMBIGUA") {
      if (/\b(?:mim|ministero|iscrizion\w*|orientamento|piattaforma|famiglie)\b/.test(q)) {
        return typeof resolvePiattaformaUnicaIscrizioni === "function"
          ? resolvePiattaformaUnicaIscrizioni("piattaforma unica iscrizioni")
          : null;
      }
      if (/\b(?:argo|registro|docenti|personale)\b/.test(q)) {
        return { forwardQuery: "argo" };
      }
    }

    if (pending === "ISCRIZIONI_AMBIGUE") {
      if (/\b(?:scuola|prima|prime|unica|mim|online|checchi|anno)\b/.test(q)) {
        return typeof resolvePiattaformaUnicaIscrizioni === "function"
          ? resolvePiattaformaUnicaIscrizioni("iscrizioni online piattaforma unica")
          : null;
      }
      if (/\b(?:corsi|corso|eventi|evento|open|form|moduli|attivita)\b/.test(q)) {
        return { forwardQuery: "moduli digitali" };
      }
    }

    if (pending === "PRENOTAZIONE_AMBIGUA") {
      if (/\b(?:open\s*day|openday|visita|orientamento)\b/.test(q)) {
        return typeof resolveOpenDay20 === "function"
          ? resolveOpenDay20("open day")
          : null;
      }
      if (/\b(?:laboratori\w*|lab|bibliotec\w*|aul\w*|cupol\w*|serra|sala|conferenz\w*|b03|teams|outlook|office)\b/.test(q)) {
        return typeof resolvePrenotazioneLaboratori === "function"
          ? resolvePrenotazioneLaboratori("come prenotare laboratori teams outlook")
          : null;
      }
    }
  }
  arturoPendingTopic16 = null;

  // --------------------------------------------------------------------------
  // 1. DISAMBIGUAZIONE PREVENTIVA SU DOMANDE TROPPO GENERICHE (ZERO CONFLITTI)
  // --------------------------------------------------------------------------

  // 1A. Password / credenziali generiche
  const asksGenericCredentials =
    /\b(?:credenziali|password|recupero|recuperare|ripristino|reset)\b/.test(q) &&
    !/\b(?:argo|office|365|microsoft|google|spid|cie)\b/.test(q);

  if (asksGenericCredentials && qClean.split(" ").length <= 6) {
    arturoPendingTopic16 = "PASSWORD_AMBIGUA";
    return (
      `🔐 <strong>Per quale servizio devi recuperare credenziali o password?</strong><br><br>` +
      `Scrivimi una delle due opzioni:<br>` +
      `• <strong>Argo</strong> <em>(Registro Elettronico / didUP — per studenti, famiglie, docenti e ATA)</em><br>` +
      `• <strong>Office 365</strong> <em>(Account istituzionale @istitutochecchi.edu.it e Microsoft Teams)</em>`
    );
  }

  // 1B. Parola "indirizzi" da sola
  if (/^(?:gli\s+|quali\s+sono\s+gli\s+)?indirizzi$/.test(qClean)) {
    arturoPendingTopic16 = "INDIRIZZI_AMBIGUI";
    return (
      `🧭 <strong>Quali indirizzi stai cercando?</strong><br><br>` +
      `Scrivimi una delle due opzioni:<br>` +
      `• <strong>Indirizzi di studio</strong> <em>(Licei, Istituto Tecnico, Professionale, Sistema Moda)</em><br>` +
      `• <strong>Indirizzi delle sedi</strong> <em>(Dove si trovano Sede Centrale, Liceo e Moda/Calzaturiero)</em>`
    );
  }

  // 1C. Parola "unica" da sola
  if (/^(?:cos\s+e\s+|che\s+cos\s+e\s+)?unica$/.test(qClean)) {
    arturoPendingTopic16 = "UNICA_AMBIGUA";
    return (
      `🔎 <strong>A quale piattaforma "Unica" ti riferisci?</strong><br><br>` +
      `Scrivimi una delle due opzioni:<br>` +
      `• <strong>Piattaforma Unica MIM</strong> <em>(Iscrizioni online, Scuola in Chiaro, Orientamento ed E-Portfolio)</em><br>` +
      `• <strong>Argo UNICA</strong> <em>(Area del registro elettronico Argo per il personale scolastico)</em>`
    );
  }

  // 1D. Parola "iscrizione" / "iscrizioni" da sola
  if (/^(?:come\s+fare\s+l\s+|fare\s+l\s+|info\s+|informazioni\s+)?iscrizion[ei]$/.test(qClean)) {
    arturoPendingTopic16 = "ISCRIZIONI_AMBIGUE";
    return (
      `📝 <strong>A quale tipo di iscrizione ti riferisci?</strong><br><br>` +
      `Scrivimi una delle due opzioni:<br>` +
      `• <strong>Iscrizione a scuola (Classi Prime)</strong> <em>(Piattaforma ministeriale Unica MIM e codice meccanografico)</em><br>` +
      `• <strong>Iscrizione a corsi, eventi o attività interne</strong> <em>(Moduli Digitali / Forms dell'Istituto)</em>`
    );
  }

  // 1E. Parola "prenotazione" / "prenotazioni" / "prenota" da sola
  if (/^(?:come\s+fare\s+(?:una\s+|la\s+)?|info\s+|informazioni\s+)?prenot(?:a|azion[ei])$/.test(qClean)) {
    arturoPendingTopic16 = "PRENOTAZIONE_AMBIGUA";
    return (
      `📅 <strong>Cosa devi prenotare?</strong><br><br>` +
      `Scrivimi una delle due opzioni:<br>` +
      `• <strong>Laboratori, Sala Conferenze B03, Biblioteca o Aule</strong> <em>(tramite Teams o Outlook)</em><br>` +
      `• <strong>Open Day 2026/27</strong> <em>(Modulo prenotazione visite per studenti e famiglie)</em>`
    );
  }

  // --------------------------------------------------------------------------
  // 2. PRIORITÀ ORDINATA TRA LE SEZIONI ESISTENTI
  // --------------------------------------------------------------------------

  // 2A. Argo / didUP (priorità massima, mai deviare su Office 365)
  if (/\bargo\b/.test(q) && /\b(?:credenziali|password|recupero|accesso|login|sbloccare|utente)\b/.test(q)) {
    if (typeof resolveCoerenzaArgoResponsabili === "function") {
      const rArgo = resolveCoerenzaArgoResponsabili("recupero credenziali argo");
      if (rArgo) return rArgo;
    }
  }

  // 2B-0. Presa di Servizio ([SEZ-17])
  if (
    /\b(?:presa\s+di\s+servizio|presadiservizio|compilazione\s+presa\s+di\s+servizio|invio\s+presa\s+di\s+servizio|modulo\s+presa\s+di\s+servizio|prendere\s+servizio)\b/.test(
      q
    )
  ) {
    if (typeof resolvePresaDiServizio === "function") {
      const rPresa = resolvePresaDiServizio(q);
      if (rPresa) return rPresa;
    }
  }

  // 2B. Onboarding Nuovi Docenti / Neoassunti ([SEZ-15])
  if (
    /\b(?:onboarding|neo\s*assunt\w*|neoassunt\w*|nuov\w+\s+docent\w*|vademecum|checklist\s+docenti|referente\s+onboarding)\b/.test(
      q
    )
  ) {
    if (typeof resolveOnboardingNeoassunti === "function") {
      const rOnb = resolveOnboardingNeoassunti(q);
      if (rOnb) return rOnb;
    }
  }

  // 2C. Formazione e Sicurezza ([SEZ-14] — esclude le sole figure ASPP/RLS gestite da [SEZ-04])
  if (
    /\b(?:formazione\s+e\s+sicurezza|sicurezza\s+sul\s+lavoro|salute\s+e\s+sicurezza|81\s*2008|primo\s+soccorso|antincendio|bls\s*d)\b/.test(q) ||
    (/\b(?:formazione|attestat\w+|cors\w+)\b/.test(q) && /\bsicurezza\b/.test(q))
  ) {
    if (typeof resolveFormazioneSicurezza === "function") {
      const rSic = resolveFormazioneSicurezza(q);
      if (rSic) return rSic;
    }
  }

  // 2C-bis. Prenotazione Laboratori, Sala Conferenze B03, Biblioteca e Aule ([SEZ-19])
  if (typeof resolvePrenotazioneLaboratori === "function") {
    const rPren = resolvePrenotazioneLaboratori(q);
    if (rPren && typeof rPren === "string") return rPren;
  }

  // 2D. Responsabili / Referenti / Laboratori / Sostegno ([SEZ-12] + [SEZ-04])
  if (/\b(?:responsabile|sostegno|laboratorio)\b/.test(q)) {
    if (typeof resolveCoerenzaArgoResponsabili === "function") {
      const rResp = resolveCoerenzaArgoResponsabili(q);
      if (rResp) {
        if (/Quali responsabili o referenti stai cercando/i.test(rResp)) {
          arturoPendingTopic16 = "RESPONSABILI_AMBIGUI";
        }
        return rResp;
      }
    }
  }

  // 2E. Indirizzi di studio / Offerta formativa ([SEZ-13])
  if (typeof resolveIndirizziStudio === "function") {
    const rStudio = resolveIndirizziStudio(q);
    if (rStudio) return rStudio;
  }

  // 2F. Piattaforma Unica MIM e Iscrizioni Online ([SEZ-18])
  if (typeof resolvePiattaformaUnicaIscrizioni === "function") {
    const rUnica = resolvePiattaformaUnicaIscrizioni(q);
    if (rUnica && typeof rUnica === "string") return rUnica;
  }

  // 2F-bis. Open Day 2026/27 ([SEZ-20])
  if (typeof resolveOpenDay20 === "function") {
    const rOpenDay = resolveOpenDay20(q);
    if (rOpenDay) return rOpenDay;
  }

  // 2G. Albo Pretorio Online e Amministrazione Trasparente ([SEZ-21])
  if (typeof resolveAlboETrasparenza21 === "function") {
    const rAlboTrasp = resolveAlboETrasparenza21(q);
    if (rAlboTrasp) return rAlboTrasp;
  }

  return null;
}

const _prevProcessQueryRouter16 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const routed = resolveSmartRouting16(rawQuery);
    if (routed) {
      if (typeof routed === "object" && routed.forwardQuery) {
        if (_prevProcessQueryRouter16) {
          return await _prevProcessQueryRouter16(routed.forwardQuery);
        }
        return;
      }
      rispondiBot(routed);
      return;
    }
  }

  if (_prevProcessQueryRouter16) {
    return await _prevProcessQueryRouter16(query);
  }
};
// ============================================================================
// [SEZ-17-PRESA-DI-SERVIZIO] PROCEDURA COMPILAZIONE E INVIO PRESA DI SERVIZIO
// ============================================================================
function arturoNormPresaServizio17(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolvePresaDiServizio(rawQuery) {
  const q = arturoNormPresaServizio17(rawQuery);
  if (!q) return null;

  const isPresaServizioQuery =
    /\b(?:presa\s+di\s+servizio|presadiservizio|compilazione\s+presa\s+di\s+servizio|invio\s+presa\s+di\s+servizio|modulo\s+presa\s+di\s+servizio|modulistica\s+presa\s+di\s+servizio|prendere\s+servizio)\b/.test(
      q
    );

  if (!isPresaServizioQuery) return null;

  return (
    `📋 <strong>Presa di Servizio — Sintesi Procedura (I.I.S. "A. Checchi")</strong><br><br>` +
    `• <strong>Compilazione e invio:</strong> il documento va compilato e inviato seguendo la procedura indicata nella pagina dedicata dell'Istituto.<br>` +
    `• <strong>Formato richiesto:</strong> non sono accettati moduli compilati a mano o documentazione cartacea.<br>` +
    `• <strong>In caso di difficoltà con l'invio via e-mail:</strong> se impossibilitati all'invio tramite e-mail, seguire le indicazioni previste per il giorno stesso della presa di servizio.<br><br>` +
    `🔗 <strong>Approfondimento e modulistica ufficiale:</strong> ` +
    `<a href="https://www.istitutochecchi.edu.it/procedura-compilazione-e-invio-presa-di-servizio/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Procedura Compilazione e Invio Presa di Servizio</a>`
  );
}

const _prevProcessQueryPresa17 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply17 = resolvePresaDiServizio(rawQuery);
    if (reply17) {
      rispondiBot(reply17);
      return;
    }
  }

  if (_prevProcessQueryPresa17) {
    return await _prevProcessQueryPresa17(query);
  }
};
// ============================================================================
// [SEZ-18-PIATTAFORMA-UNICA-ISCRIZIONI] PIATTAFORMA UNICA MIM E ISCRIZIONI ONLINE
// (Protezione anti-conflitto sulle parole generiche "unica" e "iscrizioni")
// ============================================================================
function arturoNormUnica18(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolvePiattaformaUnicaIscrizioni(rawQuery) {
  const q = arturoNormUnica18(rawQuery);
  if (!q) return null;

  // 1. Evita conflitto con "Argo UNICA"
  if (/\bargo\b/.test(q)) return null;

  // 2. Evita conflitto con iscrizioni ad altre attività/corsi/eventi interni
  const isOtherEnrollment =
    /\b(?:open\s*day|openday|cors\w*|sicurezza|fsl|pcto|esam\w*|git\w*|viagg\w*|progett\w*|laboratori\w*|event\w*|convegn\w*|certificazion\w*|lingu\w*|sportiv\w*|torne\w*|modul\w*|form)\b/.test(
      q
    );
  if (isOtherEnrollment) return null;

  // 3. Se l'utente scrive solo "unica", disambigua tra Unica MIM e Argo UNICA
  if (/^(?:cos\s+e\s+|che\s+cos\s+e\s+)?unica$/.test(q)) {
    return { disambiguateUnica: true };
  }

  // 4. Se l'utente scrive solo "iscrizione" / "iscrizioni" senza specificare a cosa, disambigua
  if (/^(?:come\s+fare\s+l\s+|fare\s+l\s+|info\s+|informazioni\s+)?iscrizion[ei]$/.test(q)) {
    return { disambiguateIscrizioni: true };
  }

  // 5. Trigger espliciti su Iscrizioni Scolastiche (Classi Prime), Codice Meccanografico e Piattaforma Unica MIM
  const isUnicaOrSchoolEnrollmentQuery =
    /\b(?:iscrizion\w*\s+on\s*line|iscrizion\w*\s+scolastic\w*|iscrizion\w*\s+class\w*\s+prim\w*|iscrizion\w*\s+al\s+checchi|iscrizion\w*\s+istituto|iscrizion\w*\s+superiori|come\s+iscriversi\s+a\s+scuola|come\s+iscriversi\s+al\s+checchi|domanda\s+di\s+iscrizione|gestione\s+iscrizioni|codice\s+meccanografico|codice\s+scuola|piattaforma\s+unica|unica\s+mim|unica\s+istruzione|portale\s+unica|scuola\s+in\s+chiaro|e\s*portfolio|comunica|docente\s+tutor|docente\s+orientatore)\b/.test(
      q
    ) ||
    (/\bunica\b/.test(q) &&
      /\b(?:iscrizion\w*|orientamento|ministero|mim|spid|cie|famiglie|genitori|studenti|portfolio|tutor)\b/.test(q));

  if (!isUnicaOrSchoolEnrollmentQuery) return null;

  return (
    `🏛️ <strong>Piattaforma Unica (MIM) e Iscrizioni Online — I.I.S. "A. Checchi"</strong><br><br>` +
    `<strong>Unica</strong> è la piattaforma digitale del Ministero dell'Istruzione e del Merito (MIM) dedicata a studenti e famiglie per orientamento, iscrizioni online e servizi scolastici.<br><br>` +
    `• <strong>Codice Meccanografico I.I.S. "A. Checchi":</strong> <strong>FIIS00300C</strong> <em>(utile in fase di domanda o tramite la ricerca "Trova scuola" / "Scuola in Chiaro")</em>.<br>` +
    `• <strong>Come accedere al servizio Iscrizioni Online:</strong> accedi con profilo <strong>Genitore / Esercente responsabilità genitoriale</strong> tramite <strong>SPID, CIE, CNS o eIDAS</strong> → menu <em>Servizi → Gestione iscrizioni</em> (servizio attivo 24 ore su 24, sabato e domenica compresi, nelle finestre stabilite annualmente dal MIM).<br>` +
    `• <strong>Chi deve presentare la domanda online:</strong> solo gli alunni che si iscrivono alla <strong>classe prima</strong>. Per le classi successive alla prima l'iscrizione avviene <strong>d'ufficio</strong> (per eventuali cambi scuola/indirizzo rivolgersi direttamente alla Segreteria Didattica).<br>` +
    `• <strong>Supporto alle famiglie:</strong> le segreterie scolastiche offrono assistenza nella compilazione e possono inserire la domanda online per conto della famiglia (anche in caso di genitori/alunni privi di codice fiscale).<br>` +
    `• <strong>Altri strumenti su Unica:</strong><br>` +
    `  – <em>Orientamento e Scuola in Chiaro:</em> schede degli istituti, statistiche studio/lavoro e scelta dei percorsi.<br>` +
    `  – <em>E-Portfolio e Docente Tutor/Orientatore:</em> tracciamento delle competenze ed esperienze dello studente.<br>` +
    `  – <em>ComUnica:</em> area di scambio digitale tra scuola e famiglia (dati anagrafici, deleghe, autorizzazioni, certificazioni).<br><br>` +
    `🔗 <strong>Portali ufficiali:</strong><br>` +
    `• <a href="https://unica.istruzione.gov.it/portale/it/orientamento/iscrizioni" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Iscrizioni on line — Piattaforma Unica (MIM)</a><br>` +
    `• <a href="https://unica.istruzione.gov.it/portale/it/orientarsi" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Orientarsi e Scuola in Chiaro — Piattaforma Unica</a>`
  );
}

const _prevProcessQueryUnica18 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply18 = resolvePiattaformaUnicaIscrizioni(rawQuery);
    if (reply18 && typeof reply18 === "string") {
      rispondiBot(reply18);
      return;
    }
  }

  if (_prevProcessQueryUnica18) {
    return await _prevProcessQueryUnica18(query);
  }
};
// ============================================================================
// [SEZ-19-PRENOTAZIONE-LABORATORI] PRENOTAZIONE LABORATORI, SALA B03 E AULE
// (Separata da [SEZ-12] responsabili laboratorio per evitare conflitti)
// ============================================================================
function arturoNormPrenotaLab19(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveSalaConferenzeB03(q) {
  const isSalaConferenzeQuery =
    /\b(?:sala\s+conferenz\w*|b03|b\s*03)\b/.test(q);

  if (!isSalaConferenzeQuery) return null;

  // Se chiede solo il responsabile/gestore o come prenotare la B03, risponde con la scheda completa B03
  return (
    `🏛️ <strong>Prenotazione Sala Conferenze B03 — Sede Liceo</strong><br><br>` +
    `• <strong>Canale obbligatorio:</strong> prenotazione esclusivamente tramite <strong>Microsoft Outlook</strong> (apposita risorsa su Microsoft 365). A differenza degli altri laboratori, <strong>non</strong> si usa l'app <em>Prenota Laboratori</em> ed è l'unica risorsa soggetta ad <strong>approvazione preventiva</strong>.<br><br>` +
    `• <strong>Approvazione e contatti:</strong> le richieste sono sottoposte all'approvazione di <strong>Giuseppe Mirabella</strong> (incaricato della gestione prenotazioni della Sala Conferenze). Per comunicazioni, esigenze organizzative o predisposizione della sala puoi contattarlo tramite <strong>Outlook</strong>, <strong>Microsoft Teams</strong>, telefonicamente tramite la <strong>sede del Liceo</strong> o di persona.<br><br>` +
    `• <strong>Anticipo e durata:</strong> si raccomanda di prenotare con almeno <strong>24/48 ore di anticipo</strong>. Per la didattica ordinaria, limita la prenotazione alle sole giornate effettivamente necessarie, evitando ove possibile prenotazioni continuative per lunghi periodi.<br><br>` +
    `• <strong>Esigenze tecniche e organizzative nella richiesta:</strong> indica nel corpo della richiesta eventuali necessità (es. notebook, apertura preventiva di siti/app/presentazioni/video con relativo <strong>link</strong> copiato e incollato per predisporli sul PC della sala, postazioni informatiche aggiuntive, attrezzature specifiche). Se non serve nulla, scrivi: <strong>"Nessuna esigenza specifica"</strong>.<br><br>` +
    `• <strong>Priorità e sovrapposizioni:</strong> conferenze, incontri con enti esterni, orientamento, seminari, eventi, riunioni istituzionali e iniziative rilevanti hanno <strong>priorità</strong> sull'uso didattico ordinario. In caso di sovrapposizioni o variazioni, <strong>non</strong> gestire autonomamente il cambio ma rivolgiti al <strong>Responsabile di Plesso</strong>.`
  );
}

function resolvePrenotazioneLaboratori(rawQuery) {
  const q = arturoNormPrenotaLab19(rawQuery);
  if (!q) return null;

  // 1. Priorità alla scheda dedicata per Sala Conferenze B03 (Sede Liceo)
  const replySalaB03 = resolveSalaConferenzeB03(q);
  if (replySalaB03) return replySalaB03;

  // 2. Se l'utente chiede esplicitamente chi è il responsabile (esclusa la Sala Conferenze B03), lascia passare a [SEZ-12]
  if (/\b(?:responsabil\w*|referent\w*|chi\s+e\s+il\s+responsabile)\b/.test(q) && !/\b(?:prenot\w*|annullar\w*)\b/.test(q)) {
    return null;
  }

  // 3. Se scrive solo "prenotazione" / "prenotazioni" / "prenota" senza oggetto, disambigua
  if (/^(?:come\s+fare\s+(?:una\s+|la\s+)?|info\s+|informazioni\s+)?prenot(?:a|azion[ei])$/.test(q)) {
    return { disambiguatePrenotazione: true };
  }

  const hasBookingVerb =
    /\b(?:prenot\w*|richied\w*\s+(?:lab\w*|aul\w*|bibliotec\w*|cupol\w*)|richiesta\s+(?:lab\w*|aul\w*|bibliotec\w*|cupol\w*)|annull\w*\s+prenotazion\w*|disdic\w*\s+prenotazion\w*|visualizz\w*\s+prenotazion\w*|uso\s+(?:dei\s+laboratori|del\s+laboratorio|della\s+biblioteca|dell\s+aula)|utilizz\w*\s+(?:laboratori\w*|aul\w*|bibliotec\w*|cupol\w*))\b/.test(
      q
    );

  const hasBookingSpace =
    /\b(?:laboratori\w*|lab|prenota\s+laboratori|prenota_laboratori|bibliotec\w*|aula\s+green|aula\s+conferenze|cupola\s+geodetica|serra\s+delle\s+idee|palestr\w*)\b/.test(
      q
    );

  const isTeamsOrOutlookLabGuide =
    /\b(?:prenota[_\s]+laboratori|app\s+prenota|prenotazione\s+(?:da\s+|su\s+|tramite\s+)?(?:teams|outlook|office)|tutorial\s+prenotazion\w*)\b/.test(
      q
    );

  if (!isTeamsOrOutlookLabGuide && !(hasBookingVerb && hasBookingSpace) && !/\bprenota[_\s]+laboratori\b/.test(q)) {
    return null;
  }

  return (
    `📅 <strong>Prenotazione Digitale — Laboratori, Biblioteca e Aule (I.I.S. "A. Checchi")</strong><br><br>` +
    `La prenotazione da parte dei docenti avviene <strong>esclusivamente in modalità digitale</strong> su piattaforma <strong>Microsoft 365</strong> ed è valida per:<br>` +
    `• <strong>Spazi inclusi:</strong> laboratori di tutte le sedi, <strong>Biblioteca</strong> e <strong>Aula Green</strong> (Sede Centrale), <strong>Aula Conferenze</strong> e <strong>Cupola Geodetica "Serra delle Idee"</strong> (Sede Liceo).<br><br>` +
    `• <strong>1) Tramite Microsoft Teams su PC (App <em>Prenota_Laboratori</em> — prima attivazione obbligatoria da PC):</strong><br>` +
    `  1. Apri lo <strong>Store</strong> in Microsoft Teams.<br>` +
    `  2. Cerca <strong>Prenota_Laboratori</strong>.<br>` +
    `  3. Seleziona <strong>Aggiungi</strong>, <strong>Installa</strong> o <strong>Apri</strong>.<br>` +
    `  4. Clicca su <strong>Accetta</strong> o <strong>Consenti</strong> per i consensi richiesti.<br>` +
    `  5. Attendi l'<strong>autorizzazione dell'amministratore</strong>.<br>` +
    `  6. Dopo l'approvazione, l'app è pronta all'uso.<br><br>` +
    `• <strong>2) Tramite Outlook (Web su <a href="https://www.office.com/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">office.com</a> o app smartphone):</strong><br>` +
    `  – Crea un nuovo evento/convocazione sul calendario invitando il laboratorio interessato, inserendo titolo, orario, categoria e motivazione, poi clicca su <strong>Invia</strong>: dopo pochi secondi riceverai una mail di conferma.<br>` +
    `  – Per <strong>annullare</strong> una prenotazione: apri la convocazione, clicca su <strong>Annulla</strong> e poi su <strong>Invia</strong>.<br><br>` +
    `• <strong>Laboratori di informatica (lunghi periodi):</strong><br>` +
    `  – I docenti di informatica possono richiedere all'Assistente Tecnico la prenotazione dei laboratori di informatica anche per <strong>lunghi periodi</strong>.<br><br>` +
    `🎥 <strong>Video Tutorial e Guide Operative:</strong><br>` +
    `• <a href="https://fiis00300c-my.sharepoint.com/personal/lucavorraro_istitutochecchi_edu_it/_layouts/15/stream.aspx?id=%2Fpersonal%2Flucavorraro%5Fistitutochecchi%5Fedu%5Fit%2FDocuments%2FVideoTutorial%20Prenotazione%20Laboratori%2Emp4&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E8dddecd3%2Da943%2D4fc1%2D883a%2De85e41b2dab3" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Video Tutorial — Prenotazione Laboratori da Outlook</a><br>` +
    `• <a href="https://fiis00300c-my.sharepoint.com/:v:/r/personal/lucavorraro_istitutochecchi_edu_it/Documents/VideoTutorial%20Visualizza%20Prenotazioni%20Laboratori.mov?csf=1&web=1&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=qbPAcH" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Video Tutorial — Visualizza Prenotazioni Laboratori</a><br><br>` +
    `💬 <strong>Assistenza Tecnica:</strong> ` +
    `<a href="https://teams.microsoft.com/l/chat/0/0?users=lucavorraro@istitutochecchi.edu.it" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Contatta l'Assistente Tecnico Luca Vorraro su Microsoft Teams</a>`
  );
}

const _prevProcessQueryPrenotaLab19 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply19 = resolvePrenotazioneLaboratori(rawQuery);
    if (reply19 && typeof reply19 === "string") {
      rispondiBot(reply19);
      return;
    }
  }

  if (_prevProcessQueryPrenotaLab19) {
    return await _prevProcessQueryPrenotaLab19(query);
  }
};
// ============================================================================
// [SEZ-20-OPEN-DAY] PRENOTAZIONE OPEN DAY 2026/27 — I.I.S. "A. CHECCHI"
// (Separata da [SEZ-18] iscrizioni Unica MIM e [SEZ-19] prenotazione laboratori)
// ============================================================================
function arturoNormOpenDay20(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveOpenDay20(rawQuery) {
  const q = arturoNormOpenDay20(rawQuery);
  if (!q) return null;

  const isOpenDayQuery =
    /\b(?:open\s*day|openday|giornat\w*\s+apert\w*|visita\s+(?:la\s+|alla\s+)?scuola|visitare\s+(?:la\s+|l\s+)?istituto|orientamento\s+in\s+entrata)\b/.test(
      q
    );

  if (!isOpenDayQuery) return null;

  return (
    `🏫 <strong>Open Day 2026/27 — Prenotazione Visite (I.I.S. "A. Checchi")</strong><br><br>` +
    `Per partecipare agli incontri di orientamento e visitare le sedi e i laboratori dell'Istituto è possibile prenotarsi compilando il modulo ufficiale online:<br><br>` +
    `• <strong>Modulo di prenotazione:</strong> <em>IIS CHECCHI - Open day 2026/27</em><br>` +
    `• <strong>Destinatari:</strong> studenti delle scuole secondarie di primo grado e famiglie interessate a conoscere i percorsi Liceali, Tecnici e Professionali.<br>` +
    `• <strong>Nota utile:</strong> per l'iscrizione ufficiale alle classi prime (tramite piattaforma ministeriale <strong>Unica MIM</strong>, codice meccanografico <strong>FIIS00300C</strong>) puoi chiedermi <em>"iscrizioni online"</em>; per vedere l'elenco completo dei percorsi puoi chiedermi <em>"indirizzi di studio"</em>.<br><br>` +
    `🔗 <strong>Compila il modulo online:</strong> ` +
    `<a href="https://forms.cloud.microsoft/pages/responsepage.aspx?id=3-SZcscZ5EyOihqidSeYLpAy0GbT4GZFsGjz_P2Zpd9UOVY3VTZPMlJGRVpUS0kwSUE5VzZKT1hHMC4u&route=shorturl" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">IIS CHECCHI - Open day 2026/27 (Microsoft Forms)</a>`
  );
}

const _prevProcessQueryOpenDay20 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply20 = resolveOpenDay20(rawQuery);
    if (reply20) {
      rispondiBot(reply20);
      return;
    }
  }

  if (_prevProcessQueryOpenDay20) {
    return await _prevProcessQueryOpenDay20(query);
  }
};
// ============================================================================
// [SEZ-21-ALBO-PRETORIO] ALBO PRETORIO ONLINE — I.I.S. "A. CHECCHI"
// ============================================================================
function arturoNormAlbo21(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveAlboPretorio21(rawQuery) {
  const q = arturoNormAlbo21(rawQuery);
  if (!q) return null;

  const isAlboQuery =
    /\b(?:albo\s+on\s*line|albo\s+pretorio|albo\s+scolastico|albo\s+istituto|atti\s+albo|pubblicazione\s+atti|albo\s+atti|consultare\s+l\s+albo|dove\s+trovo\s+l\s+albo)\b/.test(
      q
    ) ||
    /^albo$/.test(q);

  if (!isAlboQuery) return null;

  return (
    `📌 <strong>Albo Pretorio Online — I.I.S. "A. Checchi"</strong><br><br>` +
    `L'<strong>Albo Pretorio Online</strong> è lo spazio ufficiale di pubblicità legale dell'Istituto (codice ente <strong>SG19005</strong>) in cui vengono pubblicati gli atti amministrativi aventi effetto di pubblicità legale (determine, avvisi, bandi, graduatorie, decreti e provvedimenti).<br><br>` +
    `• <strong>Cosa puoi consultare:</strong> atti in corso di pubblicazione, numero di registro, oggetto, date di inizio/fine affissione e relativi allegati scaricabili.<br><br>` +
    `🔗 <strong>Accedi al portale ufficiale:</strong> ` +
    `<a href="https://www.portaleargo.it/albopretorio/online/#/SG19005/atti" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Albo Pretorio Online — I.I.S. "A. Checchi"</a>`
  );
}

const _prevProcessQueryAlbo21 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply21 = resolveAlboPretorio21(rawQuery);
    if (reply21) {
      rispondiBot(reply21);
      return;
    }
  }

  if (_prevProcessQueryAlbo21) {
    return await _prevProcessQueryAlbo21(query);
  }
};
// ============================================================================
// [SEZ-22-AMMINISTRAZIONE-TRASPARENTE] AMMINISTRAZIONE TRASPARENTE (D.LGS. 33/2013)
// ============================================================================
function arturoNormTrasparenza22(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveAmministrazioneTrasparente22(rawQuery) {
  const q = arturoNormTrasparenza22(rawQuery);
  if (!q) return null;

  const isTrasparenzaQuery =
    /\b(?:amministrazione\s+trasparente|trasparenza\s+pa|trasparenza\s+amministrativa|portale\s+trasparenza|d\s*lgs\s*33|33\s*2013|bandi\s+di\s+gara\s+e\s+contratti|provvedimenti\s+dirigenziali|dati\s+sui\s+pagamenti|prevenzione\s+della\s+corruzione|titolari\s+di\s+incarichi\s+dirigenziali|affidamenti\s+di\s+somma\s+urgenza)\b/.test(
      q
    ) ||
    /^(?:la\s+)?trasparenza$/.test(q);

  if (!isTrasparenzaQuery) return null;

  return (
    `🏛️ <strong>Amministrazione Trasparente — I.I.S. "A. Checchi"</strong><br><br>` +
    `La sezione <strong>Amministrazione Trasparente</strong> garantisce l'accessibilità totale ai dati e ai documenti relativi all'organizzazione e all'attività dell'Istituto (D.Lgs. 33/2013 — codice ente <strong>SG19005</strong>).<br><br>` +
    `• <strong>Principali sezioni ordinate per tipologia sul portale:</strong><br>` +
    `  – <em>Disposizioni generali:</em> Piano triennale per la prevenzione della corruzione e della trasparenza, riferimenti normativi e atti generali.<br>` +
    `  – <em>Organizzazione:</em> Titolari di incarichi dirigenziali, articolazione degli uffici, telefono e posta elettronica.<br>` +
    `  – <em>Consulenti e collaboratori / Personale:</em> incarichi conferiti, contrattazione integrativa e dati sul personale.<br>` +
    `  – <em>Provvedimenti:</em> Provvedimenti dirigenziali e atti amministrativi.<br>` +
    `  – <em>Bandi di gara e contratti:</em> procedure di affidamento, CIG, contratti pubblici PNRR/PNC e affidamenti di somma urgenza.<br>` +
    `  – <em>Bilanci e Pagamenti dell'amministrazione:</em> bilancio preventivo e consuntivo, dati sui pagamenti e registro mandati.<br>` +
    `  – <em>Controlli e rilievi sull'amministrazione / Altri contenuti:</em> accesso civico e prevenzione della corruzione.<br><br>` +
    `🔗 <strong>Accedi al portale ufficiale:</strong> ` +
    `<a href="https://trasparenza-pa.net/?codcli=SG19005" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Amministrazione Trasparente — I.I.S. "A. Checchi"</a>`
  );
}

const _prevProcessQueryTrasp22 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply22 = resolveAmministrazioneTrasparente22(rawQuery);
    if (reply22) {
      rispondiBot(reply22);
      return;
    }
  }

  if (_prevProcessQueryTrasp22) {
    return await _prevProcessQueryTrasp22(query);
  }
};
// ============================================================================
// [SEZ-23-MAPPE-E-RICERCA-INDIRIZZI] MAPPE SEDI E RICERCA INDIRIZZI GENERICI
// (Zero API Key — Mappa incorporata + link diretto Google Maps, zero conflitti)
// ============================================================================
function arturoNormMappe23(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function arturoExtractCustomAddress23(rawQuery) {
  const original = String(rawQuery || "").trim();
  if (!original) return null;

  // 1. Frasi esplicite di ricerca indirizzo/luogo:
  // "trovami questo indirizzo via Roma 4, Napoli", "cerca indirizzo ...", "mappa di ...", "dove si trova ..."
  const explicitMatch = original.match(
    /^(?:arturo\s*,?\s*)?(?:trovami|trova|cercami|cerca|mostrami|mostra|apri|visualizza|localizza|dove\s+si\s+trova|come\s+arrivo\s+a|come\s+arrivare\s+a|indicazioni\s+(?:per|stradali\s+per)|mappa\s+(?:di|del|della|dei|delle|per)?)\s*(?:questo\s+indirizzo|l['’]indirizzo|indirizzo|la\s+via|la\s+piazza|il\s+luogo)?\s*[:\-]?\s*(.+)$/i
  );

  if (explicitMatch && explicitMatch[1]) {
    const candidate = explicitMatch[1].trim().replace(/[?!.]+$/, "").trim();
    const normCand = arturoNormMappe23(candidate);

    // Escludi richieste interne alla scuola (gestite dalle altre sezioni)
    const isSchoolTopic =
      /\b(?:checchi|scuola|istituto|liceo|moda|calzaturiero|gramsci|padre\s+checchi|vittorio\s+veneto|v\s*veneto|studio|studi|sedi|sede|plesso|plessi|laboratori\w*|segreteria|presidenza|argo|office|unica|albo|trasparenza|open\s*day|onboarding|presa\s+di\s+servizio)\b/.test(
        normCand
      );

    if (!isSchoolTopic && candidate.length >= 4) {
      return candidate;
    }
  }

  // 2. Indirizzo scritto direttamente con toponimo italiano (es. "Via Roma, 4 Napoli" o "Piazza Duomo Milano")
  const streetDirectMatch = original.match(
    /^((?:via|viale|v\.le|piazza|p\.zza|piazzale|corso|c\.so|largo|vicolo|strada|contrada|lungarno|lungomare)\s+[a-zA-ZÀ-ÿ0-9\s.,'’\-]{3,})$/i
  );
  if (streetDirectMatch && streetDirectMatch[1]) {
    const candidate = streetDirectMatch[1].trim().replace(/[?!.]+$/, "").trim();
    const normCand = arturoNormMappe23(candidate);
    if (!/\b(?:gramsci\s*7|padre\s+checchi|vittorio\s+veneto|v\s*veneto)\b/.test(normCand)) {
      return candidate;
    }
  }

  return null;
}

function arturoBuildEmbeddedMapHtml23(addressLabel) {
  const encoded = encodeURIComponent(addressLabel);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encoded}`;
  const googleDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encoded}`;
  const googleEmbedUrl = `https://maps.google.com/maps?q=${encoded}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    `📍 <strong>Mappa trovata per:</strong> <em>${addressLabel.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</em><br><br>` +
    `<div style="width:100%;max-width:520px;border-radius:10px;overflow:hidden;border:1px solid #cbd5e1;margin-bottom:10px;">` +
    `<iframe src="${googleEmbedUrl}" width="100%" height="260" style="border:0;display:block;" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>` +
    `</div>` +
    `🔗 <a href="${googleMapsUrl}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri in Google Maps</a>` +
    ` &nbsp;|&nbsp; ` +
    `🧭 <a href="${googleDirectionsUrl}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Calcola indicazioni stradali</a>`
  );
}

function resolveMappeEIndirizzi23(rawQuery) {
  const q = arturoNormMappe23(rawQuery);
  if (!q) return null;

  // Mai intercettare "indirizzi di studio" o "indirizzi" da solo
  if (/\bindirizz\w*\s+di\s+studio\b/.test(q) || /^(?:gli\s+|quali\s+sono\s+gli\s+)?indirizzi$/.test(q)) {
    return null;
  }

  // 1. Ricerca indirizzo esterno inserito dall'utente (es. "trovami questo indirizzo via Roma, 4 Napoli")
  const customAddress = arturoExtractCustomAddress23(rawQuery);
  if (customAddress) {
    return arturoBuildEmbeddedMapHtml23(customAddress);
  }

  // 2. Mappe delle sedi dell'I.I.S. "A. Checchi"
  const isSchoolMapQuery =
    /\b(?:mappa|mappe|google\s+maps|indicazion\w*\s+stradal\w*|come\s+arrivare|raggiungere\s+(?:la\s+|le\s+|l\s+)?sed\w*|dove\s+si\s+trova\w*|posizione\s+sed\w*|navigatore)\b/.test(
      q
    ) &&
    /\b(?:checchi|scuola|istituto|sed\w*|liceo|moda|calzaturiero|gramsci|veneto|fucecchio)\b/.test(q);

  if (isSchoolMapQuery) {
    return (
      `🗺️ <strong>Mappe e Indicazioni Stradali — Sedi I.I.S. "A. Checchi" (Fucecchio)</strong><br><br>` +
      `• <strong>Sede Centrale (Viale Gramsci, 7):</strong> ` +
      `<a href="https://www.google.com/maps/search/?api=1&query=Viale+Gramsci+7+Fucecchio+FI" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri su Google Maps</a><br>` +
      `• <strong>Sede Liceo (Via Padre Checchi):</strong> ` +
      `<a href="https://www.google.com/maps/search/?api=1&query=Via+Padre+Checchi+Fucecchio+FI" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri su Google Maps</a><br>` +
      `• <strong>Sede Moda / Calzaturiero (Piazza V. Veneto):</strong> ` +
      `<a href="https://www.google.com/maps/search/?api=1&query=Piazza+Vittorio+Veneto+Fucecchio+FI" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri su Google Maps</a>`
    );
  }

  return null;
}

const _prevProcessQueryMappe23 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply23 = resolveMappeEIndirizzi23(rawQuery);
    if (reply23) {
      rispondiBot(reply23);
      return;
    }
  }

  if (_prevProcessQueryMappe23) {
    return await _prevProcessQueryMappe23(query);
  }
};
// ============================================================================
// [SEZ-24-WIKIPEDIA-TERMINI] DEFINIZIONI E RICERCA TERMINI SU WIKIPEDIA IT
// (Zero API Key — CORS nativo, attiva solo dopo i moduli scolastici, zero conflitti)
// ============================================================================
function arturoNormWiki24(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function arturoExtractWikiTerm24(rawQuery) {
  const original = String(rawQuery || "").trim();
  if (!original) return null;

  const norm = arturoNormWiki24(original);
  if (!norm) return null;

  // Parole/temi scolastici o riservati che NON devono mai finire su Wikipedia
  const isReservedSchoolTopic =
    /\b(?:checchi|istituto|scuola|liceo|moda|calzaturiero|gramsci|padre\s+checchi|vittorio\s+veneto|v\s*veneto|argo|didup|scuolanext|office\s*365|teams|outlook|segreteria|presidenza|dirigente|dsga|ata|plesso|plessi|laboratori\w*|prenot\w*|open\s*day|openday|albo|trasparenza|unica|iscrizion\w*|onboarding|presa\s+di\s+servizio|credenziali|password|fucecchio|responsabil\w*|referent\w*|sostegno|cupola\s+geodetica|serra\s+delle\s+idee|aula\s+green|sala\s+conferenze|b03|b\s*03)\b/.test(
      norm
    );
  if (isReservedSchoolTopic) return null;

  // Saluti o frasi colloquiali da non cercare su Wikipedia
  if (/^(?:ciao|buongiorno|buonasera|salve|hey|ehi|grazie|ok|va\s+bene|perfetto|aiutami|aiuto|chi\s+sei|come\s+stai)$/.test(norm)) {
    return null;
  }

  // Pattern espliciti di definizione / significato / ricerca enciclopedica
  const explicitMatch = original.match(
    /^(?:arturo\s*,?\s*)?(?:cos['’]?\s*[eè]|che\s+cos['’]?\s*[eè]|cosa\s+significa|che\s+significa|significato\s+(?:di|del|della|dello|dei|degli|delle)|definizione\s+(?:di|del|della|dello|dei|degli|delle)|definisci|spiegami|spiega|chi\s+[eè]|chi\s+era|chi\s+sono|chi\s+erano|cerca\s+su\s+wikipedia|wikipedia|termine|parola)\s*[:\-]?\s*(.+)$/i
  );

  if (explicitMatch && explicitMatch[1]) {
    const cleaned = explicitMatch[1]
      .replace(/^(?:il|lo|la|i|gli|le|un|uno|una|un['’]|l['’])\s+/i, "")
      .replace(/[?!.]+$/, "")
      .trim();

    if (cleaned.length >= 2 && cleaned.split(/\s+/).length <= 6) {
      return cleaned;
    }
  }

  return null;
}

async function fetchWikipediaSummaryIT24(term) {
  const cleanTerm = String(term || "").trim();
  if (!cleanTerm) return null;

  try {
    // 1. Cerca la pagina più pertinente su Wikipedia Italia
    const searchUrl =
      `https://it.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleanTerm)}` +
      `&srlimit=3&utf8=1&format=json&origin=*`;

    const searchRes = await fetch(searchUrl);
    if (!searchRes.ok) return null;
    const searchData = await searchRes.json();

    const hits = searchData?.query?.search || [];
    if (!hits.length) return null;

    // Preferisce il titolo che corrisponde meglio evitando pagine "(disambigua)" se c'è un risultato migliore
    const bestHit =
      hits.find(h => !/\(disambigua\)/i.test(h.title)) || hits[0];

    const pageTitle = bestHit.title;

    // 2. Recupera il riassunto pulito tramite REST API di Wikipedia IT
    const summaryUrl = `https://it.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(pageTitle)}`;
    const summaryRes = await fetch(summaryUrl);
    if (!summaryRes.ok) return null;
    const summaryData = await summaryRes.json();

    if (!summaryData || !summaryData.extract) return null;

    const titleSafe = String(summaryData.title || pageTitle)
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // Limita a circa 450 caratteri mantenendo frasi intere per non appesantire la chat
    let extractText = String(summaryData.extract).trim();
    if (extractText.length > 480) {
      const cut = extractText.slice(0, 480);
      const lastDot = cut.lastIndexOf(".");
      extractText = lastDot > 200 ? cut.slice(0, lastDot + 1) : cut + "...";
    }
    extractText = extractText.replace(/</g, "&lt;").replace(/>/g, "&gt;");

    const wikiUrl =
      summaryData?.content_urls?.desktop?.page ||
      `https://it.wikipedia.org/wiki/${encodeURIComponent(pageTitle.replace(/\s+/g, "_"))}`;

    return (
      `📚 <strong>${titleSafe}</strong> <em>(fonte: Wikipedia)</em><br><br>` +
      `${extractText}<br><br>` +
      `🔗 <a href="${wikiUrl}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Approfondisci su Wikipedia</a>`
    );
  } catch (err) {
    console.warn("Arturo Wikipedia IT lookup error:", err);
    return null;
  }
}

const _prevProcessQueryWiki24 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  // 1. Prima lascia sempre precedenza a tutte le sezioni scolastiche già configurate
  //    ma se la richiesta è chiaramente una domanda enciclopedica ("cos'è...", "significato di...", "chi era...")
  //    proviamo prima la catena esistente e, se non trova nulla o se il termine non è locale, usiamo Wikipedia.
  const wikiTerm = arturoExtractWikiTerm24(rawQuery);

  if (wikiTerm && typeof rispondiBot === "function") {
    const wikiReply = await fetchWikipediaSummaryIT24(wikiTerm);
    if (wikiReply) {
      rispondiBot(wikiReply);
      return;
    }
  }

  if (_prevProcessQueryWiki24) {
    return await _prevProcessQueryWiki24(query);
  }
};
// ============================================================================
// [SEZ-25-ASTRONOMIA] DATI ASTRONOMICI, SISTEMA SOLARE E DISTANZE COSMICHE
// (Zero API Key obbligatoria + fallback Wikipedia IT + supporto opzionale Solar System API)
// ============================================================================
const ARTURO_SOLAR_SYSTEM_TOKEN_25 = ""; // Opzionale: inserisci qui il token gratuito di api.le-systeme-solaire.net

function arturoNormAstro25(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const ARTURO_ASTRO_BODIES_25 = {
  luna: {
    nome: "Luna (Satellite naturale della Terra)",
    apiId: "lune",
    distanza: "384.400 km in media dalla Terra (perigeo ~363.300 km, apogeo ~405.500 km; circa 1,28 secondi-luce)",
    diametro: "3.474,8 km (circa 1/4 di quello terrestre)",
    periodo: "27,32 giorni (rivoluzione siderale) — 29,53 giorni (ciclo completo delle fasi lunari)",
    gravita: "1,62 m/s² (circa 1/6 di quella terrestre)",
    curiosita: "Rivolge sempre la stessa faccia verso la Terra per effetto della rotazione sincrona."
  },
  sole: {
    nome: "Sole (Stella del Sistema Solare)",
    apiId: "soleil",
    distanza: "149.597.870 km in media dalla Terra (1 Unità Astronomica = 1 UA; la luce impiega circa 8 minuti e 20 secondi)",
    diametro: "1.392.700 km (circa 109 volte il diametro della Terra)",
    periodo: "Circa 25 giorni all'equatore (rotazione) — 225-250 milioni di anni attorno al centro della Via Lattea",
    gravita: "274 m/s² (circa 28 volte quella terrestre)",
    curiosita: "Rappresenta da solo circa il 99,86% dell'intera massa del Sistema Solare."
  },
  mercurio: {
    nome: "Mercurio (1° pianeta dal Sole)",
    apiId: "mercure",
    distanza: "57,9 milioni di km dal Sole (0,39 UA) — da 77 a 222 milioni di km dalla Terra",
    diametro: "4.879 km",
    periodo: "88 giorni terrestri (rivoluzione) — 58,6 giorni terrestri (rotazione)",
    gravita: "3,7 m/s²",
    curiosita: "È il pianeta più piccolo del Sistema Solare e ha un'escursione termica estrema (da -180 °C a +430 °C)."
  },
  venere: {
    nome: "Venere (2° pianeta dal Sole)",
    apiId: "venus",
    distanza: "108,2 milioni di km dal Sole (0,72 UA) — distanza minima dalla Terra circa 38 milioni di km",
    diametro: "12.104 km",
    periodo: "224,7 giorni terrestri (rivoluzione) — 243 giorni terrestri (rotazione retrograda)",
    gravita: "8,87 m/s²",
    curiosita: "È il pianeta più caldo del Sistema Solare (~465 °C) a causa del densissimo effetto serra di CO₂."
  },
  terra: {
    nome: "Terra (3° pianeta dal Sole)",
    apiId: "terre",
    distanza: "149,6 milioni di km dal Sole (1 UA) — 384.400 km dalla Luna",
    diametro: "12.742 km (circonferenza equatoriale ~40.075 km)",
    periodo: "365,256 giorni (rivoluzione) — 23h 56m 4s (rotazione siderale)",
    gravita: "9,81 m/s²",
    curiosita: "Unico corpo celeste finora noto a ospitare vita e acqua liquida stabile in superficie."
  },
  marte: {
    nome: "Marte (4° pianeta dal Sole)",
    apiId: "mars",
    distanza: "227,9 milioni di km dal Sole (1,52 UA) — da 54,6 a 401 milioni di km dalla Terra",
    diametro: "6.779 km",
    periodo: "687 giorni terrestri (rivoluzione) — 24h 37m (rotazione, molto simile al giorno terrestre)",
    gravita: "3,71 m/s²",
    curiosita: "Ospita il Monte Olimpo, il vulcano più alto del Sistema Solare (oltre 21 km di altezza), e due lune: Phobos e Deimos."
  },
  giove: {
    nome: "Giove (5° pianeta dal Sole)",
    apiId: "jupiter",
    distanza: "778,5 milioni di km dal Sole (5,20 UA) — da 588 a 968 milioni di km dalla Terra",
    diametro: "139.820 km (circa 11 volte la Terra)",
    periodo: "11,86 anni terrestri (rivoluzione) — 9h 55m (rotazione più rapida di tutti i pianeti)",
    gravita: "24,79 m/s²",
    curiosita: "È il pianeta più grande del Sistema Solare; la Grande Macchia Rossa è una tempesta anticiclonica più grande della Terra."
  },
  saturno: {
    nome: "Saturno (6° pianeta dal Sole)",
    apiId: "saturne",
    distanza: "1,43 miliardi di km dal Sole (9,58 UA) — da 1,2 a 1,67 miliardi di km dalla Terra",
    diametro: "116.460 km (esclusi gli anelli)",
    periodo: "29,45 anni terrestri (rivoluzione) — 10h 33m (rotazione)",
    gravita: "10,44 m/s²",
    curiosita: "Ha una densità media inferiore a quella dell'acqua (0,687 g/cm³) e il sistema di anelli più esteso e luminoso."
  },
  urano: {
    nome: "Urano (7° pianeta dal Sole)",
    apiId: "uranus",
    distanza: "2,87 miliardi di km dal Sole (19,2 UA)",
    diametro: "50.724 km",
    periodo: "84 anni terrestri (rivoluzione) — 17h 14m (rotazione retrograda)",
    gravita: "8,69 m/s²",
    curiosita: "Ruota quasi 'sdraiato' sulla propria orbita con un'inclinazione assiale di circa 98°."
  },
  nettuno: {
    nome: "Nettuno (8° pianeta dal Sole)",
    apiId: "neptune",
    distanza: "4,50 miliardi di km dal Sole (30,1 UA)",
    diametro: "49.244 km",
    periodo: "164,8 anni terrestri (rivoluzione) — 16h 06m (rotazione)",
    gravita: "11,15 m/s²",
    curiosita: "È il pianeta più esterno del Sistema Solare e registra i venti più veloci (oltre 2.000 km/h)."
  },
  plutone: {
    nome: "Plutone (Pianeta nano — Fascia di Kuiper)",
    apiId: "pluton",
    distanza: "5,91 miliardi di km in media dal Sole (39,5 UA)",
    diametro: "2.377 km",
    periodo: "248 anni terrestri (rivoluzione) — 6,39 giorni terrestri (rotazione)",
    gravita: "0,62 m/s²",
    curiosita: "Dal 2006 l'Unione Astronomica Internazionale lo classifica come pianeta nano."
  }
};

function arturoFormatAstroCard25(body, highlightDistOnly) {
  let html = `🪐 <strong>${body.nome}</strong><br><br>`;
  if (highlightDistOnly) {
    html += `• <strong>Distanza:</strong> ${body.distanza}<br>`;
    html += `• <strong>Diametro:</strong> ${body.diametro}<br>`;
    html += `• <strong>Periodo orbitale / rotazione:</strong> ${body.periodo}<br>`;
    html += `• <strong>Gravità superficiale:</strong> ${body.gravita}<br>`;
  } else {
    html += `• <strong>Distanza:</strong> ${body.distanza}<br>`;
    html += `• <strong>Diametro:</strong> ${body.diametro}<br>`;
    html += `• <strong>Periodo orbitale / rotazione:</strong> ${body.periodo}<br>`;
    html += `• <strong>Gravità superficiale:</strong> ${body.gravita}<br>`;
  }
  html += `• <strong>Nota scientifica:</strong> ${body.curiosita}`;
  return html;
}

async function resolveAstronomia25(rawQuery) {
  const q = arturoNormAstro25(rawQuery);
  if (!q) return null;

  // Evita conflitti con temi scolastici
  if (/\b(?:checchi|istituto|scuola|liceo|plesso|sede|gramsci|veneto|argo|office|unica|albo|trasparenza|open\s*day|laboratori\w*|prenot\w*)\b/.test(q)) {
    return null;
  }

  const asksDistance = /\b(?:quanto\s+dista\w*|distanza\s+(?:tra|dalla|dal|del|della|media)?|quanto\s+e\s+lontan\w*|quanti\s+km|quanti\s+chilometri)\b/.test(q);
  const hasAstroContext =
    asksDistance ||
    /\b(?:pianet\w*|sistema\s+solare|astronomi\w*|galassia|via\s+lattea|anno\s+luce|anni\s+luce|velocita\s+della\s+luce|unita\s+astronomica|ecliss\w*|fasi\s+lunari|orbita|gravita|diametro|raggio|satellit\w*|stella|stelle|buco\s+nero|asteroide|cometa)\b/.test(
      q
    );

  // 1. Domande specifiche sulle distanze tra coppie note
  if (asksDistance) {
    if (/\bterra\b/.test(q) && /\bluna\b/.test(q)) {
      return arturoFormatAstroCard25(ARTURO_ASTRO_BODIES_25.luna, true);
    }
    if (/\bterra\b/.test(q) && /\bsole\b/.test(q)) {
      return arturoFormatAstroCard25(ARTURO_ASTRO_BODIES_25.sole, true);
    }
    if (/\bterra\b/.test(q) && /\bmarte\b/.test(q)) {
      return arturoFormatAstroCard25(ARTURO_ASTRO_BODIES_25.marte, true);
    }
  }

  // 2. Costanti astronomiche principali (anno luce, velocità della luce, pianeti del sistema solare)
  if (/\b(?:anno\s+luce|anni\s+luce)\b/.test(q)) {
    return (
      `✨ <strong>Anno Luce (Unità di distanza astronomica)</strong><br><br>` +
      `• <strong>Cos'è:</strong> è la <strong>distanza</strong> percorsa dalla luce nel vuoto in un anno giuliano (365,25 giorni).<br>` +
      `• <strong>Valore esatto:</strong> <strong>9.460.730.472.580,8 km</strong> (circa <strong>9.461 miliardi di km</strong>, pari a 63.241 Unità Astronomiche).<br>` +
      `• <strong>Esempio:</strong> la stella più vicina al Sole, <em>Proxima Centauri</em>, dista circa <strong>4,24 anni luce</strong>.`
    );
  }

  if (/\bvelocita\s+della\s+luce\b/.test(q)) {
    return (
      `⚡ <strong>Velocità della Luce nel Vuoto ($c$)</strong><br><br>` +
      `• <strong>Valore esatto:</strong> <strong>299.792.458 metri al secondo</strong> (circa <strong>300.000 km/s</strong>, ovvero oltre 1,079 miliardi di km/h).<br>` +
      `• <strong>Tempi di percorrenza:</strong> Terra → Luna in <strong>1,28 secondi</strong>; Sole → Terra in <strong>8 minuti e 20 secondi</strong>.`
    );
  }

  if (/\b(?:pianeti\s+del\s+sistema\s+solare|quanti\s+pianeti|elenco\s+pianeti|ordine\s+dei\s+pianeti)\b/.test(q)) {
    return (
      `🌌 <strong>I 8 Pianeti del Sistema Solare (in ordine dal Sole)</strong><br><br>` +
      `1. <strong>Mercurio</strong> (0,39 UA — roccioso)<br>` +
      `2. <strong>Venere</strong> (0,72 UA — roccioso)<br>` +
      `3. <strong>Terra</strong> (1,00 UA — roccioso)<br>` +
      `4. <strong>Marte</strong> (1,52 UA — roccioso)<br>` +
      `5. <strong>Giove</strong> (5,20 UA — gigante gassoso)<br>` +
      `6. <strong>Saturno</strong> (9,58 UA — gigante gassoso)<br>` +
      `7. <strong>Urano</strong> (19,2 UA — gigante ghiacciato)<br>` +
      `8. <strong>Nettuno</strong> (30,1 UA — gigante ghiacciato)<br><br>` +
      `<em>(Plutone è classificato dal 2006 come pianeta nano insieme a Cerere, Eris, Haumea e Makemake.)</em>`
    );
  }

  // 3. Scheda corpo celeste specifico (se c'è contesto astronomico o richiesta di distanza/dati)
  if (hasAstroContext) {
    const bodyKeys = Object.keys(ARTURO_ASTRO_BODIES_25);
    // Se compare "terra" insieme a un altro pianeta (es. "quanto dista giove dalla terra"), privilegia l'altro pianeta
    const nonEarthMatch = bodyKeys.find(k => k !== "terra" && new RegExp(`\\b${k}\\b`).test(q));
    const matchedKey = nonEarthMatch || bodyKeys.find(k => new RegExp(`\\b${k}\\b`).test(q));

    if (matchedKey) {
      const body = ARTURO_ASTRO_BODIES_25[matchedKey];

      // Se l'utente ha configurato un token gratuito di Solar System OpenData, arricchisce i dati live
      if (ARTURO_SOLAR_SYSTEM_TOKEN_25 && body.apiId) {
        try {
          const res = await fetch(`https://api.le-systeme-solaire.net/rest/bodies/${body.apiId}`, {
            headers: { Authorization: `Bearer ${ARTURO_SOLAR_SYSTEM_TOKEN_25}` }
          });
          if (res.ok) {
            const live = await res.json();
            if (live && live.semimajorAxis) {
              body.distanza = `${Number(live.semimajorAxis).toLocaleString("it-IT")} km (semiasse maggiore orbitale)`;
            }
          }
        } catch (_) {}
      }

      return arturoFormatAstroCard25(body, asksDistance);
    }

    // 4. Fallback su Wikipedia IT per altri oggetti astronomici (es. "quanto dista Andromeda", "cos'è una supernova")
    if (typeof fetchWikipediaSummaryIT24 === "function") {
      const cleanedAstroTopic = rawQuery
        .replace(/^(?:quanto\s+dista(?:no)?|distanza\s+(?:di|da|dalla|dal)|cos['’]?\s*[eè]|che\s+cos['’]?\s*[eè]|parlami\s+di|info\s+su)\s+/i, "")
        .replace(/\b(?:dalla\s+terra|dal\s+sole)\b/gi, "")
        .replace(/[?!.]+$/, "")
        .trim();

      if (cleanedAstroTopic.length >= 3) {
        const wikiAstro = await fetchWikipediaSummaryIT24(cleanedAstroTopic);
        if (wikiAstro) return wikiAstro;
      }
    }
  }

  return null;
}

const _prevProcessQueryAstro25 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply25 = await resolveAstronomia25(rawQuery);
    if (reply25) {
      rispondiBot(reply25);
      return;
    }
  }

  if (_prevProcessQueryAstro25) {
    return await _prevProcessQueryAstro25(query);
  }
};
// ============================================================================
// [SEZ-26-CURIOSITA-E-API-DIDATTICHE] ACCADDE OGGI, GEOGRAFIA E CURIOSITÀ
// (Zero API Key — CORS nativo, zero conflitti con le sezioni dell'Istituto)
// ============================================================================
function arturoNormCuriosita26(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// 1. ACCADDE OGGI NELLA STORIA (Wikipedia IT OnThisDay API)
async function fetchAccaddeOggi26() {
  try {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");

    const url = `https://it.wikipedia.org/api/rest_v1/feed/onthisday/events/${mm}/${dd}`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();

    const events = Array.isArray(data?.events) ? data.events : [];
    if (!events.length) return null;

    // Prende 4 eventi storici significativi distribuiti nel tempo
    const step = Math.max(1, Math.floor(events.length / 4));
    const selected = [];
    for (let i = 0; i < events.length && selected.length < 4; i += step) {
      selected.push(events[i]);
    }

    const dateLabel = now.toLocaleDateString("it-IT", { day: "numeric", month: "long" });
    let html = `📜 <strong>Accadde oggi nella storia (${dateLabel})</strong> <em>(fonte: Wikipedia)</em><br><br>`;
    selected.forEach(ev => {
      const year = ev.year || "";
      const text = String(ev.text || "").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      html += `• <strong>${year}:</strong> ${text}<br>`;
    });
    return html;
  } catch (err) {
    console.warn("Arturo Accadde Oggi error:", err);
    return null;
  }
}

// 2. GEOGRAFIA E STATI DEL MONDO (REST Countries API — ricerca anche in italiano)
async function fetchCountryInfo26(countryName) {
  const cleanName = String(countryName || "").trim();
  if (!cleanName || cleanName.length < 3) return null;

  try {
    const url = `https://restcountries.com/v3.1/translation/${encodeURIComponent(cleanName)}`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const list = await res.json();
    if (!Array.isArray(list) || !list.length) return null;

    const c = list[0];
    const nomeIt = c?.translations?.ita?.common || c?.name?.common || cleanName;
    const capitale = Array.isArray(c.capital) ? c.capital.join(", ") : "N/D";
    const regione = c.subregion || c.region || "N/D";
    const popolazione = c.population ? Number(c.population).toLocaleString("it-IT") : "N/D";
    const superficie = c.area ? `${Number(c.area).toLocaleString("it-IT")} km²` : "N/D";
    const lingue = c.languages ? Object.values(c.languages).join(", ") : "N/D";
    const valute = c.currencies
      ? Object.values(c.currencies)
          .map(v => `${v.name}${v.symbol ? " (" + v.symbol + ")" : ""}`)
          .join(", ")
      : "N/D";
    const flagEmoji = c.flag || "🌍";

    return (
      `${flagEmoji} <strong>Scheda Geografica — ${nomeIt}</strong><br><br>` +
      `• <strong>Capitale:</strong> ${capitale}<br>` +
      `• <strong>Area geografica:</strong> ${regione}<br>` +
      `• <strong>Popolazione:</strong> ${popolazione} abitanti<br>` +
      `• <strong>Superficie:</strong> ${superficie}<br>` +
      `• <strong>Lingue ufficiali:</strong> ${lingue}<br>` +
      `• <strong>Valuta:</strong> ${valute}`
    );
  } catch (err) {
    console.warn("Arturo REST Countries error:", err);
    return null;
  }
}

// 3. CURIOSITÀ / VOCE CASUALE DALL'ENCICLOPEDIA (Wikipedia IT Random Summary)
async function fetchCuriositaCasuale26() {
  try {
    const url = `https://it.wikipedia.org/api/rest_v1/page/random/summary`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || !data.extract) return null;

    const title = String(data.title || "Curiosità").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    let extract = String(data.extract).trim();
    if (extract.length > 420) {
      const cut = extract.slice(0, 420);
      const dot = cut.lastIndexOf(".");
      extract = dot > 180 ? cut.slice(0, dot + 1) : cut + "...";
    }
    extract = extract.replace(/</g, "&lt;").replace(/>/g, "&gt;");

    const pageUrl =
      data?.content_urls?.desktop?.page ||
      `https://it.wikipedia.org/wiki/${encodeURIComponent(String(data.title || "").replace(/\s+/g, "_"))}`;

    return (
      `💡 <strong>Lo sapevi che? — ${title}</strong> <em>(fonte: Wikipedia)</em><br><br>` +
      `${extract}<br><br>` +
      `🔗 <a href="${pageUrl}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Leggi la voce completa</a>`
    );
  } catch (err) {
    console.warn("Arturo Curiosità error:", err);
    return null;
  }
}

async function resolveCuriositaEDidattica26(rawQuery) {
  const q = arturoNormCuriosita26(rawQuery);
  if (!q) return null;

  // Escludi sempre argomenti scolastici dell'Istituto
  if (
    /\b(?:checchi|istituto|scuola|liceo|moda|calzaturiero|gramsci|padre\s+checchi|vittorio\s+veneto|v\s*veneto|argo|office|unica|albo|trasparenza|open\s*day|laboratori\w*|prenot\w*|segreteria|presidenza|onboarding|presa\s+di\s+servizio|credenziali|password)\b/.test(
      q
    )
  ) {
    return null;
  }

  // A. Accadde oggi nella storia
  if (/\b(?:accadde\s+oggi|eventi\s+di\s+oggi|cosa\s+e\s+successo\s+oggi|oggi\s+nella\s+storia|ricorrenze\s+di\s+oggi)\b/.test(q)) {
    return await fetchAccaddeOggi26();
  }

  // B. Curiosità / Lo sapevi che
  if (/\b(?:dimmi\s+una\s+curiosita|una\s+curiosita|curiosita|lo\s+sapevi\s+che|argomento\s+casuale|sorprendimi)\b/.test(q)) {
    return await fetchCuriositaCasuale26();
  }

  // C. Geografia / Stati del mondo (es. "capitale del Giappone", "quanti abitanti ha la Spagna", "scheda geografica Brasile")
  const geoMatch = rawQuery.match(
    /^(?:arturo\s*,?\s*)?(?:qual\s+[eè]\s+la\s+capitale\s+(?:di|del|della|dello|dei|degli|delle)|capitale\s+(?:di|del|della|dello|dei|degli|delle)|quanti\s+abitanti\s+ha\s+(?:il|lo|la|l['’])?|popolazione\s+(?:di|del|della|dello)|valuta\s+(?:di|del|della|dello)|lingua\s+(?:di|del|della|dello)|scheda\s+(?:paese|stato|geografica)\s+(?:di|del|della|dello)?|info\s+paese)\s+(.+)$/i
  );
  if (geoMatch && geoMatch[1]) {
    const countryCandidate = geoMatch[1].replace(/[?!.]+$/, "").trim();
    const countryReply = await fetchCountryInfo26(countryCandidate);
    if (countryReply) return countryReply;
  }

  return null;
}

const _prevProcessQueryCuriosita26 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply26 = await resolveCuriositaEDidattica26(rawQuery);
    if (reply26) {
      rispondiBot(reply26);
      return;
    }
  }

  if (_prevProcessQueryCuriosita26) {
    return await _prevProcessQueryCuriosita26(query);
  }
};
// ============================================================================
// [SEZ-27-AFORISMI] AFORISMI, CITAZIONI E FRASI DEL GIORNO IN ITALIANO
// (Gestisce "un altro / un'altra / ancora" dopo un aforisma senza conflitti con le barzellette)
// ============================================================================
const ARTURO_AFORISMI_27 = [
  {
    testo: "La cultura è ciò che resta quando si è dimenticato tutto ciò che si è imparato.",
    autore: "Edouard Herriot"
  },
  {
    testo: "L'educazione non è il riempimento di un secchio, ma l'accensione di un fuoco.",
    autore: "William Butler Yeats"
  },
  {
    testo: "Non è mai troppo tardi per essere ciò che avresti voluto essere.",
    autore: "George Eliot"
  },
  {
    testo: "Il dubbio è l'inizio della saggezza.",
    autore: "Aristotele"
  },
  {
    testo: "La curiosità ha la sua ragione d'essere.",
    autore: "Albert Einstein"
  },
  {
    testo: "Chi ha un perché per vivere può sopportare quasi ogni come.",
    autore: "Friedrich Nietzsche"
  },
  {
    testo: "La semplicità è l'ultima sofisticazione.",
    autore: "Leonardo da Vinci"
  },
  {
    testo: "Non smettere mai di imparare, perché la vita non smette mai di insegnare.",
    autore: "Anonimo"
  },
  {
    testo: "Il successo è la somma di piccoli sforzi ripetuti giorno dopo giorno.",
    autore: "Robert Collier"
  },
  {
    testo: "Sapere di non sapere è una buona cosa.",
    autore: "Socrate"
  },
  {
    testo: "La fantasia è più importante del sapere, perché il sapere è limitato.",
    autore: "Albert Einstein"
  },
  {
    testo: "Ogni difficoltà nasconde un'opportunità.",
    autore: "Albert Einstein"
  },
  {
    testo: "Il modo migliore per predire il futuro è crearlo.",
    autore: "Peter Drucker"
  },
  {
    testo: "Leggere è viaggiare senza muoversi.",
    autore: "Anonimo"
  },
  {
    testo: "La pazienza è amara, ma il suo frutto è dolce.",
    autore: "Jean-Jacques Rousseau"
  },
  {
    testo: "Nessun vento è favorevole per il marinaio che non sa a quale porto vuole approdare.",
    autore: "Lucio Anneo Seneca"
  },
  {
    testo: "Fai ciò che puoi, con quello che hai, dove sei.",
    autore: "Theodore Roosevelt"
  },
  {
    testo: "La mente non è un vaso da riempire, ma una legna da far ardere.",
    autore: "Plutarco"
  }
];

let _arturoUltimoIndiceAforisma27 = -1;
let _arturoUltimoTurnoEraAforisma27 = false;

function arturoNormAforismi27(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function arturoPickAforisma27(filterText) {
  const cleanFilter = arturoNormAforismi27(filterText);
  let pool = ARTURO_AFORISMI_27.map((item, idx) => ({ ...item, idx }));

  if (cleanFilter) {
    const matches = pool.filter(
      item =>
        arturoNormAforismi27(item.autore).includes(cleanFilter) ||
        arturoNormAforismi27(item.testo).includes(cleanFilter)
    );
    if (matches.length) {
      pool = matches;
    }
  }

  let candidatePool = pool.filter(item => item.idx !== _arturoUltimoIndiceAforisma27);
  if (!candidatePool.length) candidatePool = pool;

  const chosen = candidatePool[Math.floor(Math.random() * candidatePool.length)];
  _arturoUltimoIndiceAforisma27 = chosen.idx;
  _arturoUltimoTurnoEraAforisma27 = true;

  const testoSafe = String(chosen.testo).replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const autoreSafe = String(chosen.autore).replace(/</g, "&lt;").replace(/>/g, "&gt;");

  return (
    `💬 <strong>Aforisma</strong><br><br>` +
    `<em>“${testoSafe}”</em><br>` +
    `— <strong>${autoreSafe}</strong>`
  );
}

async function resolveAforismi27(rawQuery) {
  const q = arturoNormAforismi27(rawQuery);
  if (!q) return null;

  // Evita conflitti con argomenti scolastici dell'Istituto
  if (
    /\b(?:checchi|istituto|scuola|liceo|moda|calzaturiero|gramsci|padre\s+checchi|vittorio\s+veneto|v\s*veneto|argo|office|unica|albo|trasparenza|open\s*day|laboratori\w*|prenot\w*|segreteria|presidenza|onboarding|presa\s+di\s+servizio|credenziali|password)\b/.test(
      q
    )
  ) {
    _arturoUltimoTurnoEraAforisma27 = false;
    return null;
  }

  // Se l'utente chiede esplicitamente una barzelletta/colmo/indovinello, resetta il flag aforisma
  if (/\b(?:barzellett\w*|colmo|indovinell\w*|battut\w*)\b/.test(q)) {
    _arturoUltimoTurnoEraAforisma27 = false;
    return null;
  }

  // Continuazione ("un altro", "un'altra", "un'altro", "ancora") solo se l'ultimo turno era un aforisma
  const isContinuation =
    _arturoUltimoTurnoEraAforisma27 &&
    /^(?:un\s+altr[oa]|un\s+altr|ancora|dimmene\s+un\s+altr[oa]|dammi\s+un\s+altr[oa])$/.test(q);

  const isAforismaQuery =
    isContinuation ||
    /\b(?:aforism\w*|citazion\w*|massim\w*|proverbi\w*|frase\s+del\s+giorno|una\s+frase|dimmi\s+una\s+frase|motivami|ispirami)\b/.test(
      q
    );

  if (!isAforismaQuery) {
    _arturoUltimoTurnoEraAforisma27 = false;
    return null;
  }

  // Se chiede un aforisma/citazione su un tema o autore specifico
  const topicMatch = rawQuery.match(
    /(?:aforism\w*|citazion\w*|frase|massim\w*|proverbi\w*)\s+(?:di|su|sul|sulla|sullo|sui|sugli|sulle|riguardo\s+a|intorno\s+a)\s+(.+)$/i
  );

  if (topicMatch && topicMatch[1]) {
    const topic = topicMatch[1]
      .replace(/^(?:il|lo|la|i|gli|le|un|uno|una)\s+/i, "")
      .replace(/[?!.]+$/, "")
      .trim();

    const localMatch = ARTURO_AFORISMI_27.find(
      item =>
        arturoNormAforismi27(item.autore).includes(arturoNormAforismi27(topic)) ||
        arturoNormAforismi27(item.testo).includes(arturoNormAforismi27(topic))
    );
    if (localMatch) {
      return arturoPickAforisma27(topic);
    }

    if (typeof fetchWikipediaSummaryIT24 === "function" && topic.length >= 2) {
      const wikiAuthorOrTopic = await fetchWikipediaSummaryIT24(topic);
      if (wikiAuthorOrTopic) {
        _arturoUltimoTurnoEraAforisma27 = false;
        return wikiAuthorOrTopic;
      }
    }
  }

  return arturoPickAforisma27("");
}

const _prevProcessQueryAforismi27 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply27 = await resolveAforismi27(rawQuery);
    if (reply27) {
      rispondiBot(reply27);
      return;
    }
  }

  if (_prevProcessQueryAforismi27) {
    return await _prevProcessQueryAforismi27(query);
  }
};
// ============================================================================
// [SEZ-28-DIDATTICA-CHIMICA-LINGUE] TAVOLA PERIODICA E TRADUTTORE RAPIDO
// (Zero API Key — Chimica + Traduttore bidirezionale IT <-> Lingue straniere)
// ============================================================================
function arturoNormDidattica28(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const ARTURO_ELEMENTI_CHIMICI_28 = [
  { z: 1, s: "H", nome: "Idrogeno", massa: "1,008", cat: "Non metallo" },
  { z: 2, s: "He", nome: "Elio", massa: "4,0026", cat: "Gas nobile" },
  { z: 3, s: "Li", nome: "Litio", massa: "6,94", cat: "Metallo alcalino" },
  { z: 6, s: "C", nome: "Carbonio", massa: "12,011", cat: "Non metallo" },
  { z: 7, s: "N", nome: "Azoto", massa: "14,007", cat: "Non metallo" },
  { z: 8, s: "O", nome: "Ossigeno", massa: "15,999", cat: "Non metallo" },
  { z: 9, s: "F", nome: "Fluoro", massa: "18,998", cat: "Alogeno" },
  { z: 10, s: "Ne", nome: "Neon", massa: "20,180", cat: "Gas nobile" },
  { z: 11, s: "Na", nome: "Sodio", massa: "22,990", cat: "Metallo alcalino" },
  { z: 12, s: "Mg", nome: "Magnesio", massa: "24,305", cat: "Metallo alcalino-terroso" },
  { z: 13, s: "Al", nome: "Alluminio", massa: "26,982", cat: "Metallo di post-transizione" },
  { z: 14, s: "Si", nome: "Silicio", massa: "28,085", cat: "Semimetallo" },
  { z: 15, s: "P", nome: "Fosforo", massa: "30,974", cat: "Non metallo" },
  { z: 16, s: "S", nome: "Zolfo", massa: "32,06", cat: "Non metallo" },
  { z: 17, s: "Cl", nome: "Cloro", massa: "35,45", cat: "Alogeno" },
  { z: 19, s: "K", nome: "Potassio", massa: "39,098", cat: "Metallo alcalino" },
  { z: 20, s: "Ca", nome: "Calcio", massa: "40,078", cat: "Metallo alcalino-terroso" },
  { z: 26, s: "Fe", nome: "Ferro", massa: "55,845", cat: "Metallo di transizione" },
  { z: 29, s: "Cu", nome: "Rame", massa: "63,546", cat: "Metallo di transizione" },
  { z: 30, s: "Zn", nome: "Zinco", massa: "65,38", cat: "Metallo di transizione" },
  { z: 47, s: "Ag", nome: "Argento", massa: "107,87", cat: "Metallo di transizione" },
  { z: 50, s: "Sn", nome: "Stagno", massa: "118,71", cat: "Metallo di post-transizione" },
  { z: 53, s: "I", nome: "Iodio", massa: "126,90", cat: "Alogeno" },
  { z: 79, s: "Au", nome: "Oro", massa: "196,97", cat: "Metallo di transizione" },
  { z: 80, s: "Hg", nome: "Mercurio", massa: "200,59", cat: "Metallo di transizione" },
  { z: 82, s: "Pb", nome: "Piombo", massa: "207,2", cat: "Metallo di post-transizione" },
  { z: 92, s: "U", nome: "Uranio", massa: "238,03", cat: "Attinoide" }
];

function resolveChimica28(q) {
  const hasChemContext =
    /\b(?:numero\s+atomico|simbolo\s+chimico|massa\s+atomica|peso\s+atomico|tavola\s+periodica|elemento\s+chimico|chimica)\b/.test(
      q
    );
  if (!hasChemContext) return null;

  const found = ARTURO_ELEMENTI_CHIMICI_28.find(el => {
    const elNameNorm = arturoNormDidattica28(el.nome);
    const elSymNorm = el.s.toLowerCase();
    return (
      new RegExp(`\\b${elNameNorm}\\b`).test(q) ||
      new RegExp(`\\b(?:simbolo|elemento)\\s+${elSymNorm}\\b`).test(q)
    );
  });

  if (!found) return null;

  return (
    `⚗️ <strong>Tavola Periodica — ${found.nome} (${found.s})</strong><br><br>` +
    `• <strong>Simbolo chimico:</strong> ${found.s}<br>` +
    `• <strong>Numero atomico (Z):</strong> ${found.z}<br>` +
    `• <strong>Massa atomica standard:</strong> ${found.massa} u<br>` +
    `• <strong>Categoria:</strong> ${found.cat}`
  );
}

async function resolveTraduttore28(rawQuery) {
  const langMap = {
    italiano: { code: "it", label: "Italiano" },
    inglese: { code: "en", label: "Inglese" },
    francese: { code: "fr", label: "Francese" },
    spagnolo: { code: "es", label: "Spagnolo" },
    tedesco: { code: "de", label: "Tedesco" },
    portoghese: { code: "pt", label: "Portoghese" }
  };

  const quickPhrases = {
    "it->en": {
      "cosa stai facendo": "What are you doing?",
      "che stai facendo": "What are you doing?",
      "buon lavoro a tutti": "Good job everyone!",
      "buona fortuna a tutti": "Good luck to everyone!"
    },
    "en->it": {
      "good job and good luck to everybody": "Buon lavoro e buona fortuna a tutti!",
      "good job everyone": "Ottimo lavoro a tutti!",
      "good luck everyone": "Buona fortuna a tutti!"
    }
  };

  const langRegexGroup = "italiano|inglese|francese|spagnolo|tedesco|portoghese";
  let targetLangKey = null;
  let textToTranslate = null;

  const patternA = rawQuery.match(
    new RegExp(`^(?:arturo\\s*,?\\s*)?traduci\\s+in\\s+(${langRegexGroup})\\s*[:\\-]?\\s*(.+)$`, "i")
  );
  const patternB = rawQuery.match(
    new RegExp(`^(?:arturo\\s*,?\\s*)?(?:come\\s+si\\s+dice|traduzione\\s+di)\\s+(.+?)\\s+in\\s+(${langRegexGroup})[?!.]*$`, "i")
  );

  if (patternA) {
    targetLangKey = patternA[1].toLowerCase();
    textToTranslate = patternA[2].replace(/[?!.]+$/, "").trim();
  } else if (patternB) {
    textToTranslate = patternB[1].replace(/[?!.]+$/, "").trim();
    targetLangKey = patternB[2].toLowerCase();
  }

  if (!targetLangKey || !textToTranslate || !langMap[targetLangKey]) return null;

  const lang = langMap[targetLangKey];
  const sourceLangCode = targetLangKey === "italiano" ? "en" : "it";
  const sourceLabel = targetLangKey === "italiano" ? "Inglese" : "Italiano";
  const normPhrase = arturoNormDidattica28(textToTranslate);
  const pairKey = `${sourceLangCode}->${lang.code}`;

  if (quickPhrases[pairKey] && quickPhrases[pairKey][normPhrase]) {
    const srcSafe = textToTranslate.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const dstSafe = quickPhrases[pairKey][normPhrase].replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return (
      `🌐 <strong>Traduzione ${sourceLabel} → ${lang.label}</strong><br><br>` +
      `• <strong>Testo originale:</strong> ${srcSafe}<br>` +
      `• <strong>Traduzione (${lang.label}):</strong> <strong>${dstSafe}</strong>`
    );
  }

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(textToTranslate)}&langpair=${sourceLangCode}|${lang.code}`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const translated = data?.responseData?.translatedText;
    if (!translated) return null;

    const srcSafe = textToTranslate.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const dstSafe = String(translated).replace(/</g, "&lt;").replace(/>/g, "&gt;");

    return (
      `🌐 <strong>Traduzione ${sourceLabel} → ${lang.label}</strong><br><br>` +
      `• <strong>Testo originale:</strong> ${srcSafe}<br>` +
      `• <strong>Traduzione (${lang.label}):</strong> <strong>${dstSafe}</strong>`
    );
  } catch (err) {
    console.warn("Arturo Traduttore API error:", err);
    return null;
  }
}

async function resolveDidattica28(rawQuery) {
  const q = arturoNormDidattica28(rawQuery);
  if (!q) return null;

  // Protezione anti-conflitto con argomenti scolastici interni
  if (
    /\b(?:checchi|istituto|scuola|liceo|moda|calzaturiero|gramsci|padre\s+checchi|vittorio\s+veneto|v\s*veneto|argo|office|unica|albo|trasparenza|open\s*day|laboratori\w*|prenot\w*|segreteria|presidenza|onboarding|presa\s+di\s+servizio|credenziali|password)\b/.test(
      q
    )
  ) {
    return null;
  }

  const chemReply = resolveChimica28(q);
  if (chemReply) return chemReply;

  const transReply = await resolveTraduttore28(rawQuery);
  if (transReply) return transReply;

  return null;
}

const _prevProcessQueryDidattica28 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply28 = await resolveDidattica28(rawQuery);
    if (reply28) {
      rispondiBot(reply28);
      return;
    }
  }

  if (_prevProcessQueryDidattica28) {
    return await _prevProcessQueryDidattica28(query);
  }
};
// ============================================================================
// [SEZ-29-ORARIO-UFFICI-SEGRETERIA] ORARIO UFFICI E SEGRETERIA — I.I.S. "A. CHECCHI"
// (Sede Viale Gramsci, 7 — Didattica, Personale e Amministrativo)
// ============================================================================
function arturoNormOrarioUffici29(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveOrarioUfficiSegreteria29(rawQuery) {
  const q = arturoNormOrarioUffici29(rawQuery);
  if (!q) return null;

  // Evita conflitti con fuso orario, alba/tramonto o orario scolastico delle lezioni
  if (/\b(?:fuso\s+orario|alba|tramonto|orario\s+(?:scolastic\w*|lezion\w*|class\w*|docent\w*))\b/.test(q)) {
    return null;
  }

  const isOfficeHoursQuery =
    /\b(?:orari\w*\s+(?:di\s+|della\s+|degli\s+|dei\s+)?(?:segreteria|uffici\w*|amministrazion\w*|didattica|personale)|apertura\s+(?:segreteria|uffici\w*)|quando\s+(?:apre|e\s+aperta|risponde)\s+(?:la\s+segreteria|gli\s+uffici))\b/.test(
      q
    );

  if (!isOfficeHoursQuery) return null;

  return (
    `🕒 <strong>Orario di Apertura al Pubblico — Uffici di Segreteria (Viale Gramsci, 7)</strong><br><br>` +
    `Ricevimento al pubblico per <strong>Alunni, Famiglie e Personale Scolastico</strong>:<br><br>` +
    `• <strong>Uff. DIDATTICA (Alunni):</strong><br>` +
    `  – Lunedì: dalle 14.00 alle 16.00<br>` +
    `  – Mercoledì – Giovedì: dalle 10.30 alle 13.00<br><br>` +
    `• <strong>Uff. PERSONALE:</strong><br>` +
    `  – Lunedì: dalle 14.00 alle 16.00<br>` +
    `  – Mercoledì – Giovedì: dalle 10.30 alle 13.00<br><br>` +
    `• <strong>Uff. AMMINISTRATIVO:</strong><br>` +
    `  – Lunedì: dalle 14.00 alle 16.00<br>` +
    `  – Mercoledì – Giovedì: dalle 10.30 alle 13.00`
  );
}

const _prevProcessQueryOrarioUffici29 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply29 = resolveOrarioUfficiSegreteria29(rawQuery);
    if (reply29) {
      rispondiBot(reply29);
      return;
    }
  }

  if (_prevProcessQueryOrarioUffici29) {
    return await _prevProcessQueryOrarioUffici29(query);
  }
};
// ============================================================================
// [SEZ-30-APPUNTAMENTO-COLLABORATORI-DS] APPUNTAMENTO CON I COLLABORATORI DEL DS
// (Separata da [SEZ-12] responsabili/organigramma e [SEZ-29] orario uffici)
// ============================================================================
function arturoNormAppuntamentoDS30(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveAppuntamentoCollaboratoriDS30(rawQuery) {
  const q = arturoNormAppuntamentoDS30(rawQuery);
  if (!q) return null;

  const isAppointmentDSQuery =
    /\b(?:appuntament\w*\s+(?:con\s+)?(?:i\s+)?collaborator\w*(?:\s+del\s+(?:dirigente|ds|preside))?|richied\w*\s+(?:un\s+)?appuntament\w*\s+collaborator\w*|collaborator\w*\s+del\s+(?:dirigente|ds|preside)|ricevimento\s+collaborator\w*(?:\s+(?:del\s+)?(?:dirigente|ds|preside))?|prenotazion\w*\s+ricevimento\s+collaborator\w*)\b/.test(
      q
    );

  if (!isAppointmentDSQuery) return null;

  return (
    `📅 <strong>Richiesta di Prenotazione Ricevimento — Collaboratori del Dirigente Scolastico</strong><br><br>` +
    `Attraverso il servizio online dell'<strong>IIS “A. Checchi”</strong> puoi richiedere un appuntamento con uno dei <strong>Collaboratori del Dirigente Scolastico</strong>, che prenderà in carico la richiesta e la valuterà in base alla disponibilità indicata.<br><br>` +
    `• <strong>Dati richiesti nel modulo:</strong> <strong>Nome e Cognome</strong> richiedente (obbligatori), <strong>Recapito telefonico</strong> e <strong>Indirizzo e-mail</strong> attivo e corretto (obbligatorio).<br><br>` +
    `• <strong>Avvertenze prima dell'invio:</strong> verifica con attenzione tutti i dati inseriti. Le informazioni fornite vengono utilizzate esclusivamente per la gestione della richiesta di appuntamento.<br><br>` +
    `• <strong>Esito e tempi di risposta:</strong> l'esito viene comunicato <strong>esclusivamente tramite posta elettronica</strong> all'indirizzo indicato nel modulo. Se entro <strong>48 ore</strong> dall'invio non ricevi alcuna comunicazione, controlla anche la cartella <strong>Posta indesiderata (Spam)</strong>.<br><br>` +
    `🔗 <strong>Compila la richiesta online:</strong> ` +
    `<a href="https://www.istitutochecchi.edu.it/richiedi-un-appuntamento-con-i-collaboratori-del-dirigente-scolastico/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Richiedi un appuntamento con i collaboratori del Dirigente Scolastico</a>`
  );
}

const _prevProcessQueryAppuntamentoDS30 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply30 = resolveAppuntamentoCollaboratoriDS30(rawQuery);
    if (reply30) {
      rispondiBot(reply30);
      return;
    }
  }

  if (_prevProcessQueryAppuntamentoDS30) {
    return await _prevProcessQueryAppuntamentoDS30(query);
  }
};
// ============================================================================
// [SEZ-31-CLASSI-CONCORSO] ARCHIVIO COMPLETO CLASSI DI CONCORSO DOCENTI
// (Tabella A, Tabella B ITP, Lingue, Sostegno + Accorpamenti D.M. 255/2023)
// ============================================================================
function arturoNormCDC31(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Registro completo classi di concorso vigenti (D.P.R. 19/2016 aggiornato al D.M. 255/2023)
const ARTURO_CDC_COMPLETO_31 = [
  // --- TABELLA A (Scuola Secondaria I e II grado) ---
  { c: "A-01", d: "Arte e immagine nella scuola secondaria di I grado e Disegno e storia dell'arte nella scuola secondaria di II grado (accorpa ex A-01 e ex A-17)", checchi: "Presente nei percorsi liceali/tecnici ove previsto disegno", note: "Accorpamento D.M. 255/2023 tra ex A-01 (I grado) e ex A-17 (II grado)." },
  { c: "A-02", d: "Design dei metalli, dell'oreficeria, delle pietre dure e delle gemme", checchi: "Non attiva nell'Istituto", note: "Licei artistici e istituti professionali del settore orafo." },
  { c: "A-03", d: "Design della ceramica", checchi: "Non attiva nell'Istituto", note: "Licei artistici." },
  { c: "A-04", d: "Design del libro", checchi: "Non attiva nell'Istituto", note: "Licei artistici." },
  { c: "A-05", d: "Design del tessuto e della moda", checchi: "Area Moda (Licei artistici / indirizzo Moda)", note: "Progettazione artistica per la moda." },
  { c: "A-06", d: "Design del vetro", checchi: "Non attiva nell'Istituto", note: "Licei artistici." },
  { c: "A-07", d: "Discipline audiovisive", checchi: "Non attiva nell'Istituto", note: "Licei artistici." },
  { c: "A-08", d: "Discipline geometriche, architettura, design d'arredamento e scenotecnica", checchi: "Non attiva nell'Istituto", note: "Licei artistici." },
  { c: "A-09", d: "Discipline grafiche, pittoriche e scenografiche", checchi: "Non attiva nell'Istituto", note: "Licei artistici." },
  { c: "A-10", d: "Discipline grafico-pubblicitarie", checchi: "Non attiva nell'Istituto", note: "Istituti professionali grafica e comunicazione." },
  { c: "A-11", d: "Discipline letterarie e latino", checchi: "Attiva: Liceo Scientifico, Liceo Linguistico", note: "Italiano e Latino nei licei." },
  { c: "A-12", d: "Discipline letterarie negli istituti di istruzione secondaria di I e II grado (accorpa ex A-12 e ex A-22)", checchi: "Attiva: Tutti gli indirizzi dell'Istituto", note: "Accorpamento D.M. 255/2023 tra ex A-12 (II grado) e ex A-22 (I grado). Italiano e Storia." },
  { c: "A-13", d: "Discipline letterarie, latino e greco", checchi: "Non attiva (Liceo Classico)", note: "Italiano, Latino e Greco nel Liceo Classico." },
  { c: "A-14", d: "Discipline plastiche, scultoree e scenoplastiche", checchi: "Non attiva nell'Istituto", note: "Licei artistici." },
  { c: "A-15", d: "Discipline sanitarie", checchi: "Non attiva nell'Istituto", note: "Igiene, anatomia, fisiologia e patologia (Servizi socio-sanitari / Biotecnologie sanitarie)." },
  { c: "A-16", d: "Disegno artistico e modellazione odontotecnica", checchi: "Non attiva nell'Istituto", note: "Indirizzo Odontotecnico." },
  { c: "A-18", d: "Filosofia e Scienze umane", checchi: "Non attiva (Liceo Scienze Umane)", note: "Filosofia, Psicologia, Pedagogia, Sociologia e Antropologia." },
  { c: "A-19", d: "Filosofia e Storia", checchi: "Attiva: Liceo Scientifico, Scienze Applicate, Linguistico, Sportivo", note: "Filosofia e Storia nei licei." },
  { c: "A-20", d: "Fisica", checchi: "Attiva: Liceo Scientifico, Scienze Applicate, Linguistico, Sportivo", note: "Insegnamento della Fisica." },
  { c: "A-21", d: "Geografia", checchi: "Attiva: AFM/RIM, Moda e Calzaturiero, Bienni", note: "Geografia generale ed economica." },
  { c: "A-23", d: "Lingua italiana per discenti di lingua straniera (alloglotti)", checchi: "Attivabile su progetti alfabetizzazione L2 / CPIA", note: "Insegnamento dell'italiano L2." },
  { c: "A-24", d: "Lingue e culture straniere negli istituti di istruzione secondaria di I e II grado (accorpa ex A-24 e ex A-25)", checchi: "Attiva: Tutti gli indirizzi (Inglese, Francese, Spagnolo, Tedesco)", note: "Accorpamento D.M. 255/2023. Codici lingua: AA24 Francese, AB24 Inglese, AC24 Spagnolo, AD24 Tedesco, AE24 Russo, AL24 Cinese." },
  { c: "A-26", d: "Matematica", checchi: "Attiva: Liceo Scientifico, Scienze Applicate, Linguistico, Sportivo", note: "Matematica nei licei." },
  { c: "A-27", d: "Matematica e Fisica", checchi: "Attiva: Liceo Scientifico, Scienze Applicate, Linguistico, Sportivo", note: "Classe congiunta per Matematica e Fisica." },
  { c: "A-28", d: "Matematica e scienze (scuola secondaria di I grado)", checchi: "Scuola secondaria di I grado", note: "Matematica e scienze alle scuole medie." },
  { c: "A-29", d: "Musica negli istituti di istruzione secondaria di I e II grado (accorpa ex A-29 e ex A-30)", checchi: "Scuola I grado / Liceo Musicale", note: "Accorpamento D.M. 255/2023 tra ex A-29 e ex A-30." },
  { c: "A-31", d: "Scienze degli alimenti", checchi: "Non attiva nell'Istituto", note: "Istituti alberghieri (Enogastronomia e ospitalità alberghiera)." },
  { c: "A-32", d: "Scienze della geologia e della mineralogia", checchi: "Non attiva nell'Istituto", note: "Istituti tecnici settore tecnologico." },
  { c: "A-33", d: "Scienze e tecnologie aeronautiche", checchi: "Non attiva nell'Istituto", note: "Trasporti e logistica (conduzione del mezzo aereo)." },
  { c: "A-34", d: "Scienze e tecnologie chimiche", checchi: "Attiva: Bienni Tecnico/Professionale, Moda/Calzaturiero, Manutenzione", note: "Chimica generale, organica e applicata." },
  { c: "A-35", d: "Scienze e tecnologie della calzatura e della moda", checchi: "Attiva: Industria e Artigianato per il Made in Italy (Moda e Calzaturiero)", note: "Tecnologie dei materiali, calzatura e pelletteria." },
  { c: "A-36", d: "Scienze e tecnologie della logistica", checchi: "Non attiva nell'Istituto", note: "Trasporti e logistica." },
  { c: "A-37", d: "Scienze e tecnologie delle costruzioni, tecnologie e tecniche di rappresentazione grafica", checchi: "Attiva nel biennio per Tecnologie e tecniche di rappresentazione grafica", note: "Disegno tecnico, CAD e costruzioni." },
  { c: "A-38", d: "Scienze e tecnologie delle costruzioni aeronautiche", checchi: "Non attiva nell'Istituto", note: "Costruzioni aeronautiche." },
  { c: "A-39", d: "Scienze e tecnologie delle costruzioni navali", checchi: "Non attiva nell'Istituto", note: "Costruzioni navali." },
  { c: "A-40", d: "Scienze e tecnologie elettriche ed elettroniche", checchi: "Attiva: Manutenzione e Assistenza Tecnica", note: "Elettrotecnica, elettronica e impianti elettrici." },
  { c: "A-41", d: "Scienze e tecnologie informatiche", checchi: "Attiva: Liceo Scientifico Scienze Applicate, AFM / RIM", note: "Informatica, programmazione, reti e sistemi informativi." },
  { c: "A-42", d: "Scienze e tecnologie meccaniche", checchi: "Attiva: Manutenzione e Assistenza Tecnica", note: "Meccanica, macchine e tecnologie meccaniche." },
  { c: "A-43", d: "Scienze e tecnologie nautiche", checchi: "Non attiva nell'Istituto", note: "Conduzione del mezzo navale." },
  { c: "A-44", d: "Scienze e tecnologie tessili, dell'abbigliamento e della moda", checchi: "Attiva: Industria e Artigianato per il Made in Italy (Moda e Calzaturiero)", note: "Progettazione tessile, confezione, abbigliamento e moda." },
  { c: "A-45", d: "Scienze economico-aziendali", checchi: "Attiva: AFM e Relazioni Internazionali per il Marketing (RIM)", note: "Economia aziendale." },
  { c: "A-46", d: "Scienze giuridico-economiche", checchi: "Attiva: AFM/RIM, Bienni Tecnico/Professionale, Liceo Sportivo", note: "Diritto ed Economia politica." },
  { c: "A-47", d: "Scienze matematiche applicate", checchi: "Attiva: AFM/RIM, Moda e Calzaturiero, Manutenzione", note: "Matematica e matematica finanziaria nei tecnici e professionali." },
  { c: "A-48", d: "Scienze motorie e sportive negli istituti di istruzione secondaria di I e II grado (accorpa ex A-48 e ex A-49)", checchi: "Attiva: Tutti gli indirizzi e Liceo Scientifico Sportivo", note: "Accorpamento D.M. 255/2023 tra ex A-48 (II grado) e ex A-49 (I grado)." },
  { c: "A-50", d: "Scienze naturali, chimiche e biologiche", checchi: "Attiva: Tutti i Licei e Bienni", note: "Biologia, Chimica e Scienze della Terra." },
  { c: "A-51", d: "Scienze, tecnologie e tecniche agrarie", checchi: "Non attiva nell'Istituto", note: "Istituti agrari." },
  { c: "A-52", d: "Scienze, tecnologie e tecniche di produzioni animali", checchi: "Non attiva nell'Istituto", note: "Istituti agrari." },
  { c: "A-53", d: "Storia della musica", checchi: "Non attiva (Liceo Musicale)", note: "Liceo Musicale." },
  { c: "A-54", d: "Storia dell'arte", checchi: "Attiva: Licei e indirizzo Moda / Calzaturiero", note: "Storia dell'arte." },
  { c: "A-55", d: "Strumento musicale negli istituti di istruzione secondaria di II grado", checchi: "Non attiva (Liceo Musicale)", note: "Liceo Musicale." },
  { c: "A-56", d: "Strumento musicale nella scuola secondaria di I grado", checchi: "Scuola I grado a indirizzo musicale", note: "Scuole medie ad indirizzo musicale." },
  { c: "A-57", d: "Tecnica della danza classica", checchi: "Non attiva (Liceo Coreutico)", note: "Liceo Coreutico." },
  { c: "A-58", d: "Tecnica della danza contemporanea", checchi: "Non attiva (Liceo Coreutico)", note: "Liceo Coreutico." },
  { c: "A-59", d: "Tecniche di accompagnamento alla danza", checchi: "Non attiva (Liceo Coreutico)", note: "Liceo Coreutico." },
  { c: "A-60", d: "Tecnologia nella scuola secondaria di I grado", checchi: "Scuola secondaria di I grado", note: "Tecnologia alle scuole medie." },
  { c: "A-61", d: "Tecnologie e tecniche delle comunicazioni multimediali", checchi: "Non attiva nell'Istituto", note: "Grafica e comunicazione / Audiovisivo." },
  { c: "A-62", d: "Tecnologie e tecniche per la grafica", checchi: "Non attiva nell'Istituto", note: "Grafica e comunicazione." },
  { c: "A-63", d: "Tecnologie musicali", checchi: "Non attiva (Liceo Musicale)", note: "Liceo Musicale." },
  { c: "A-64", d: "Teoria, analisi e composizione", checchi: "Non attiva (Liceo Musicale)", note: "Liceo Musicale." },
  { c: "A-65", d: "Teoria e tecnica della comunicazione", checchi: "Non attiva nell'Istituto", note: "Comunicazione." },
  { c: "A-66", d: "Trattamento testi, dati ed applicazioni. Informatica (ad esaurimento — confluita in A-41)", checchi: "Confluita in A-41", note: "Classe ad esaurimento dal D.P.R. 19/2016." },

  // --- TABELLA B (Insegnanti Tecnico-Pratici — ITP) ---
  { c: "B-01", d: "Attività pratiche speciali (ITP)", checchi: "Istituti per sordi/ciechi", note: "ITP per scuole speciali." },
  { c: "B-02", d: "Conversazione in lingua straniera (ITP)", checchi: "Attiva: Liceo Linguistico", note: "Docente madrelingua di conversazione (es. BB02 Inglese, BA02 Francese, BC02 Spagnolo, BD02 Tedesco)." },
  { c: "B-03", d: "Laboratori di fisica (ITP)", checchi: "Attiva nei laboratori di Fisica", note: "ITP di Fisica." },
  { c: "B-04", d: "Laboratori di liuteria (ITP)", checchi: "Non attiva nell'Istituto", note: "Liuteria." },
  { c: "B-05", d: "Laboratorio di logistica (ITP)", checchi: "Non attiva nell'Istituto", note: "Trasporti e logistica." },
  { c: "B-06", d: "Laboratorio di odontotecnica (ITP)", checchi: "Non attiva nell'Istituto", note: "Odontotecnico." },
  { c: "B-07", d: "Laboratorio di ottica (ITP)", checchi: "Non attiva nell'Istituto", note: "Ottico." },
  { c: "B-08", d: "Laboratori di produzioni industriali ed artigianali della ceramica (ITP)", checchi: "Non attiva nell'Istituto", note: "Ceramica." },
  { c: "B-09", d: "Laboratori di scienze e tecnologie aeronautiche (ITP)", checchi: "Non attiva nell'Istituto", note: "Aeronautico." },
  { c: "B-10", d: "Laboratori di scienze e tecnologie delle costruzioni aeronautiche (ITP)", checchi: "Non attiva nell'Istituto", note: "Costruzioni aeronautiche." },
  { c: "B-11", d: "Laboratori di scienze e tecnologie agrarie (ITP)", checchi: "Non attiva nell'Istituto", note: "Agrario." },
  { c: "B-12", d: "Laboratori di scienze e tecnologie chimiche e microbiologiche (ITP)", checchi: "Attiva nei laboratori di Chimica (bienni / indirizzi tecnici)", note: "ITP di Chimica." },
  { c: "B-13", d: "Laboratori di scienze e tecnologie della calzatura e della moda (ITP)", checchi: "Attiva: Industria e Artigianato per il Made in Italy (Moda e Calzaturiero)", note: "ITP laboratori calzaturieri e pelletteria." },
  { c: "B-14", d: "Laboratori di scienze e tecnologie delle costruzioni (ITP)", checchi: "Non attiva nell'Istituto", note: "CAT (Geometri)." },
  { c: "B-15", d: "Laboratori di scienze e tecnologie elettriche ed elettroniche (ITP)", checchi: "Attiva: Manutenzione e Assistenza Tecnica", note: "ITP laboratori elettrici ed elettronici." },
  { c: "B-16", d: "Laboratori di scienze e tecnologie informatiche (ITP)", checchi: "Attiva: Liceo Scienze Applicate, AFM / RIM", note: "ITP laboratori di informatica." },
  { c: "B-17", d: "Laboratori di scienze e tecnologie meccaniche (ITP)", checchi: "Attiva: Manutenzione e Assistenza Tecnica", note: "ITP laboratori meccanici, macchine utensili e manutenzione." },
  { c: "B-18", d: "Laboratori di scienze e tecnologie tessili, dell'abbigliamento e della moda (ITP)", checchi: "Attiva: Industria e Artigianato per il Made in Italy (Moda e Calzaturiero)", note: "ITP laboratori confezione, sartoria e modellistica." },
  { c: "B-19", d: "Laboratori di servizi di ricettività alberghiera (ITP)", checchi: "Non attiva nell'Istituto", note: "Alberghiero." },
  { c: "B-20", d: "Laboratori di servizi enogastronomici, settore cucina (ITP — accorpa anche ex B-21 settore sala e vendita)", checchi: "Non attiva nell'Istituto", note: "Accorpamento D.M. 255/2023 tra ex B-20 (cucina) e ex B-21 (sala e vendita)." },
  { c: "B-22", d: "Laboratori di tecnologie e tecniche delle comunicazioni multimediali (ITP)", checchi: "Non attiva nell'Istituto", note: "Grafica e comunicazione." },
  { c: "B-23", d: "Laboratori per i servizi socio-sanitari (ITP)", checchi: "Non attiva nell'Istituto", note: "Servizi socio-sanitari." },
  { c: "B-24", d: "Laboratori di scienze e tecnologie nautiche (ITP)", checchi: "Non attiva nell'Istituto", note: "Nautico." },
  { c: "B-25", d: "Laboratori di scienze e tecnologie delle costruzioni navali (ITP)", checchi: "Non attiva nell'Istituto", note: "Costruzioni navali." },
  { c: "B-26", d: "Laboratorio di tecnologie del legno (ITP)", checchi: "Non attiva nell'Istituto", note: "Legno e arredo." },
  { c: "B-27", d: "Laboratorio di tecnologie del marmo (ITP)", checchi: "Non attiva nell'Istituto", note: "Marmo." },
  { c: "B-28", d: "Laboratorio di tecnologie orafe (ITP)", checchi: "Non attiva nell'Istituto", note: "Oreficeria." },
  { c: "B-29", d: "Gabinetto fisioterapico (ITP)", checchi: "Istituti per ciechi", note: "Scuole speciali." },
  { c: "B-30", d: "Addetto all'ufficio tecnico (ITP — ad esaurimento)", checchi: "Ad esaurimento", note: "Ufficio tecnico istituti tecnici/professionali." },
  { c: "B-31", d: "Esercitazioni pratiche per centralinisti telefonici (ITP)", checchi: "Istituti per ciechi", note: "Scuole speciali." },
  { c: "B-32", d: "Esercitazioni di pratica professionale (ITP)", checchi: "Istituti speciali", note: "Scuole speciali." },

  // --- POSTI DI SOSTEGNO ---
  { c: "ADSS", d: "Sostegno nella scuola secondaria di secondo grado", checchi: "Attiva: Tutti gli indirizzi dell'Istituto", note: "Posti di sostegno per alunni con disabilità (L. 104/92) nella scuola superiore." },
  { c: "ADMM", d: "Sostegno nella scuola secondaria di primo grado", checchi: "Scuola secondaria di I grado", note: "Sostegno alle scuole medie." },
  { c: "ADEE", d: "Sostegno nella scuola primaria", checchi: "Scuola primaria", note: "Sostegno alle scuole elementari." },
  { c: "ADAA", d: "Sostegno nella scuola dell'infanzia", checchi: "Scuola dell'infanzia", note: "Sostegno alla scuola dell'infanzia." }
];

// Mappa vecchi codici accorpati dal D.M. 255/2023 verso il codice vigente
const ARTURO_CDC_ACCORPAMENTI_31 = {
  "A-17": { nuovo: "A-01", info: "La ex A-17 (Disegno e storia dell'arte II grado) è stata accorpata nella nuova A-01 dal D.M. 255/2023." },
  "A-22": { nuovo: "A-12", info: "La ex A-22 (Italiano, storia e geografia I grado) è stata accorpata nella nuova A-12 dal D.M. 255/2023." },
  "A-25": { nuovo: "A-24", info: "La ex A-25 (Lingua inglese e seconda lingua comunitaria I grado) è stata accorpata nella nuova A-24 dal D.M. 255/2023." },
  "A-30": { nuovo: "A-29", info: "La ex A-30 (Musica I grado) è stata accorpata nella nuova A-29 dal D.M. 255/2023." },
  "A-49": { nuovo: "A-48", info: "La ex A-49 (Scienze motorie I grado) è stata accorpata nella nuova A-48 dal D.M. 255/2023." },
  "B-21": { nuovo: "B-20", info: "La ex B-21 (Laboratori di servizi enogastronomici, settore sala e vendita) è stata accorpata nella nuova B-20 dal D.M. 255/2023." }
};

const ARTURO_LINGUE_SUBCODICI_31 = {
  AA: "Francese",
  AB: "Inglese",
  AC: "Spagnolo",
  AD: "Tedesco",
  AE: "Russo",
  AF: "Arabo",
  AG: "Cinese",
  AH: "Giapponese",
  AI: "Portoghese",
  AL: "Cinese / Altre lingue"
};

function arturoParseCDCToken31(raw) {
  const upper = String(raw || "").toUpperCase().replace(/\s+/g, "");
  // Subcodici lingua tipo AB24, AA25, BB02
  const langMatch = upper.match(/\b(A[A-L]|B[A-D])\-?(24|25|02)\b/);
  if (langMatch) {
    const prefix = langMatch[1];
    const num = langMatch[2];
    const langKey = "A" + prefix[1];
    const lingua = ARTURO_LINGUE_SUBCODICI_31[langKey] || "Lingua straniera";
    const baseCode = num === "02" ? "B-02" : num === "25" ? "A-25" : "A-24";
    return { rawCode: `${prefix}${num}`, baseCode, lingua };
  }

  const stdMatch = upper.match(/\b([AB])\-?(\d{2})\b/);
  if (stdMatch) {
    return { rawCode: `${stdMatch[1]}-${stdMatch[2]}`, baseCode: `${stdMatch[1]}-${stdMatch[2]}`, lingua: null };
  }

  const sostMatch = upper.match(/\b(ADSS|ADMM|ADEE|ADAA)\b/);
  if (sostMatch) {
    return { rawCode: sostMatch[1], baseCode: sostMatch[1], lingua: null };
  }

  return null;
}

function arturoFormatCDCItem31(item, extraBanner) {
  let html = `🎓 <strong>Classe di Concorso ${item.c}</strong><br><br>`;
  if (extraBanner) {
    html += `ℹ️ <em>${extraBanner}</em><br><br>`;
  }
  html += `• <strong>Denominazione ufficiale:</strong> ${item.d}<br>`;
  html += `• <strong>Stato nell'I.I.S. "A. Checchi":</strong> ${item.checchi}<br>`;
  html += `• <strong>Note operative:</strong> ${item.note}<br><br>`;
  html += `🔗 <a href="https://www.mim.gov.it/titoli-di-accesso" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Verifica titoli di accesso ufficiali MIM</a>`;
  return html;
}

function resolveClassiDiConcorso31(rawQuery) {
  const q = arturoNormCDC31(rawQuery);
  if (!q) return null;

  const parsedToken = arturoParseCDCToken31(rawQuery);
  const hasCDCContext =
    /\b(?:class[ei]\s+di\s+concorso|cdc|abilitazion\w*|titol\w*\s+di\s+accesso|graduatori\w*|gps|gpe|mad|interpell\w*|cattedr\w*|itp|accorpament\w*\s+class\w*|dm\s*255)\b/.test(
      q
    ) || Boolean(parsedToken);

  if (!hasCDCContext) return null;

  // 1. Ricerca per codice specifico (es. A-41, A41, AB24, A-22, B-17, ADSS)
  if (parsedToken) {
    let lookupCode = parsedToken.baseCode;
    let extraNote = "";

    if (parsedToken.lingua) {
      extraNote = `Subcodice <strong>${parsedToken.rawCode}</strong> relativo alla lingua <strong>${parsedToken.lingua}</strong>.`;
    }

    if (ARTURO_CDC_ACCORPAMENTI_31[lookupCode]) {
      const acc = ARTURO_CDC_ACCORPAMENTI_31[lookupCode];
      extraNote = (extraNote ? extraNote + " " : "") + acc.info;
      lookupCode = acc.nuovo;
    }

    const found = ARTURO_CDC_COMPLETO_31.find(x => x.c === lookupCode);
    if (found) {
      return arturoFormatCDCItem31(found, extraNote);
    }
  }

  // 2. Ricerca per materia / parola chiave (es. "classe di concorso informatica", "classe di concorso economia aziendale", "classe di concorso diritto")
  const subjectTerm = q
    .replace(/\b(?:qual|quali|e|sono|la|le|il|i|gli|un|una|di|del|della|dello|dei|degli|delle|per|insegnare|classe|classi|concorso|cdc|docenti|docente|materia|materie|cattedra|abilitazione|titoli|accesso)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (subjectTerm.length >= 3) {
    const matches = ARTURO_CDC_COMPLETO_31.filter(item => {
      const hay = arturoNormCDC31(`${item.c} ${item.d} ${item.note} ${item.checchi}`);
      return hay.includes(subjectTerm);
    });

    if (matches.length === 1) {
      return arturoFormatCDCItem31(matches[0], "");
    }

    if (matches.length > 1) {
      let html = `🎓 <strong>Classi di Concorso trovate per "${subjectTerm}"</strong><br><br>`;
      matches.slice(0, 10).forEach(m => {
        html += `• <strong>${m.c}</strong> — ${m.d}<br>  <em>(${m.checchi})</em><br>`;
      });
      if (matches.length > 10) {
        html += `<br><em>Mostrati i primi 10 risultati su ${matches.length}. Specifica il codice esatto (es. A-41) per la scheda completa.</em>`;
      }
      return html;
    }
  }

  // 3. Guida rapida se chiede genericamente "classi di concorso"
  if (/\b(?:class[ei]\s+di\s+concorso|cdc)\b/.test(q)) {
    return (
      `🎓 <strong>Archivio Completo Classi di Concorso (D.P.R. 19/2016 e D.M. 255/2023)</strong><br><br>` +
      `Posso rispondere su <strong>tutte</strong> le classi di concorso (Tabella A, Tabella B ITP, Lingue Straniere, Sostegno e vecchi codici accorpati). Prova a chiedere:<br>` +
      `• Un codice: <em>"A-41"</em>, <em>"AB24"</em>, <em>"B-17"</em>, <em>"ADSS"</em>, oppure un vecchio codice come <em>"A-22"</em> o <em>"A-49"</em><br>` +
      `• Una materia: <em>"classe di concorso informatica"</em>, <em>"classe di concorso economia aziendale"</em>, <em>"classe di concorso moda"</em><br><br>` +
      `🔗 <a href="https://www.mim.gov.it/titoli-di-accesso" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Portale Ufficiale MIM — Titoli di accesso</a>`
    );
  }

  return null;
}

const _prevProcessQueryCDC31 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply31 = resolveClassiDiConcorso31(rawQuery);
    if (reply31) {
      rispondiBot(reply31);
      return;
    }
  }

  if (_prevProcessQueryCDC31) {
    return await _prevProcessQueryCDC31(query);
  }
};
// ============================================================================
// [SEZ-32-SUPPORTO-SEGRETERIA-DSGA] STRUMENTI OPERATIVI PER SEGRETERIA, DSGA E COLLABORATORI DS
// (Calcolo ore spezzoni, scorporo IVA / Split Payment, giorni lavorativi con API festività IT, prontuario)
// ============================================================================
function arturoNormUffici32(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s\/\-\.,%]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// 1. Calcolo spezzone orario e percentuale cattedra (es. "spezzone 12 ore su 18", "cattedra 15 ore")
function arturoCalcolaSpezzone32(q) {
  const match = q.match(
    /\b(?:spezzone|cattedra|ore\s+supplenza|calcol\w*\s+ore|percentuale\s+ore)\s*(?:di\s+)?(\d+(?:[.,]\d+)?)\s*(?:ore|h)?(?:\s*(?:su|\/)\s*(\d+(?:[.,]\d+)?))?\b/
  );
  if (!match) return null;

  const ore = parseFloat(match[1].replace(",", "."));
  const cattedra = match[2] ? parseFloat(match[2].replace(",", ".")) : 18;
  if (!ore || !cattedra || ore <= 0 || ore > 40) return null;

  const perc = ((ore / cattedra) * 100).toFixed(2).replace(".", ",");
  const trentaseiesimi = ((ore / cattedra) * 36).toFixed(2).replace(".", ",");

  return (
    `📊 <strong>Calcolo Spezzone Orario / Cattedra (Uff. Personale)</strong><br><br>` +
    `• <strong>Ore assegnate:</strong> ${ore} ore su ${cattedra} ore settimanali<br>` +
    `• <strong>Percentuale di servizio / retribuzione:</strong> <strong>${perc}%</strong><br>` +
    `• <strong>Equivalente in 36esimi (riferimento ATA/amm.vo):</strong> ${trentaseiesimi}/36<br>` +
    `• <strong>Nota contrattuale (CCNL Istruzione e Ricerca):</strong> le ferie maturano in proporzione al servizio prestato; per spezzoni fino a 6 ore settimanali verificare la disponibilità al completamento o l'attribuzione interna.`
  );
}

// 2. Calcolo scorporo IVA / Split Payment PA per Ufficio Amministrativo e DSGA
// Esempi: "scorpora iva 22% da 1220", "split payment 2440 euro", "calcola iva su 1000"
function arturoCalcolaIVA32(q) {
  const isSplitOrScorporo = /\b(?:scorpor\w*\s+iva|split\s+payment|scissione\s+dei\s+pagamenti|iva\s+inclusa)\b/.test(q);
  const isAggiungiIva = /\b(?:calcol\w*\s+iva|aggiungi\s+iva|piu\s+iva)\b/.test(q);
  if (!isSplitOrScorporo && !isAggiungiIva) return null;

  const rateMatch = q.match(/\b(4|5|10|22)\s*%/);
  const aliquota = rateMatch ? parseInt(rateMatch[1], 10) : 22;

  // Estrae l'importo escludendo la percentuale dell'aliquota
  const cleanedForAmount = q.replace(/\b(?:4|5|10|22)\s*%/g, " ");
  const amountMatch = cleanedForAmount.match(/(\d+(?:[.,]\d{1,2})?)/);
  if (!amountMatch) return null;

  const importo = parseFloat(amountMatch[1].replace(",", "."));
  if (!importo || importo <= 0) return null;

  const fmt = n => n.toLocaleString("it-IT", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  if (isSplitOrScorporo) {
    const imponibile = importo / (1 + aliquota / 100);
    const iva = importo - imponibile;
    return (
      `🧾 <strong>Scorporo IVA / Split Payment PA (Uff. Amministrativo e DSGA)</strong><br><br>` +
      `• <strong>Totale fattura (IVA ${aliquota}% inclusa):</strong> € ${fmt(importo)}<br>` +
      `• <strong>Quota Imponibile (da liquidare al fornitore):</strong> <strong>€ ${fmt(imponibile)}</strong><br>` +
      `• <strong>Quota IVA ${aliquota}% (Split Payment da versare all'Erario):</strong> <strong>€ ${fmt(iva)}</strong>`
    );
  } else {
    const iva = importo * (aliquota / 100);
    const totale = importo + iva;
    return (
      `🧾 <strong>Calcolo IVA ${aliquota}% su Imponibile (Uff. Amministrativo e DSGA)</strong><br><br>` +
      `• <strong>Imponibile netto:</strong> € ${fmt(importo)}<br>` +
      `• <strong>Quota IVA (${aliquota}%):</strong> <strong>€ ${fmt(iva)}</strong><br>` +
      `• <strong>Totale complessivo fattura:</strong> <strong>€ ${fmt(totale)}</strong>`
    );
  }
}

// 3. Giorni lavorativi tra due date con esclusione festività nazionali italiane (Nager.Date API)
async function arturoCalcolaGiorniLavorativi32(rawQuery) {
  const q = arturoNormUffici32(rawQuery);
  if (!/\b(?:giorni\s+lavorativi|calcol\w*\s+giorni|durata\s+supplenza|giorni\s+servizio)\b/.test(q)) {
    return null;
  }

  const dates = rawQuery.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})\b/g);
  if (!dates || dates.length < 2) {
    return (
      `📅 <strong>Calcolo Giorni Lavorativi e Durata Supplenze</strong><br><br>` +
      `Per calcolare i giorni effettivi (escludendo domeniche e festività nazionali italiane) scrivi due date nel formato <strong>GG/MM/AAAA</strong>, ad esempio:<br>` +
      `<em>"giorni lavorativi dal 07/01/2027 al 31/03/2027"</em>`
    );
  }

  const parseITDate = str => {
    const [d, m, y] = str.split(/[\/\-]/).map(Number);
    return new Date(y, m - 1, d, 12, 0, 0);
  };

  const d1 = parseITDate(dates[0]);
  const d2 = parseITDate(dates[1]);
  if (isNaN(d1.getTime()) || isNaN(d2.getTime()) || d2 < d1) return null;

  const years = Array.from(new Set([d1.getFullYear(), d2.getFullYear()]));
  const holidaySet = new Set();

  for (const yr of years) {
    try {
      const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${yr}/IT`);
      if (res.ok) {
        const list = await res.json();
        list.forEach(h => holidaySet.add(h.date));
      }
    } catch (_) {}
  }

  let totalDays = 0;
  let workingDaysMonSat = 0;
  let workingDaysMonFri = 0;

  const cursor = new Date(d1);
  while (cursor <= d2) {
    totalDays++;
    const dow = cursor.getDay(); // 0 = Dom, 6 = Sab
    const iso = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`;
    const isHoliday = holidaySet.has(iso);

    if (dow !== 0 && !isHoliday) {
      workingDaysMonSat++;
      if (dow !== 6) workingDaysMonFri++;
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return (
    `📅 <strong>Calcolo Giorni di Servizio e Lavorativi (${dates[0]} → ${dates[1]})</strong><br><br>` +
    `• <strong>Giorni solari complessivi (ai fini giuridici/economici supplenza):</strong> <strong>${totalDays} giorni</strong><br>` +
    `• <strong>Giorni lavorativi su 6 giorni (Lun–Sab, escluse domeniche e festività nazionali):</strong> <strong>${workingDaysMonSat} giorni</strong><br>` +
    `• <strong>Giorni lavorativi su 5 giorni (Lun–Ven, settimana corta):</strong> <strong>${workingDaysMonFri} giorni</strong>`
  );
}

// 4. Prontuario rapido per Segreteria, DSGA e Collaboratori del DS
function arturoProntuarioUffici32(q) {
  if (/\b(?:tipolog\w*\s+supplenz\w*|supplenz\w*\s+31\s+agosto|supplenz\w*\s+30\s+giugno|supplenz\w*\s+brevi)\b/.test(q)) {
    return (
      `📋 <strong>Tipologie di Supplenze Docenti e ATA (Promemoria Segreteria / Collaboratori DS)</strong><br><br>` +
      `• <strong>Supplenze annuali (fino al 31 agosto):</strong> copertura di cattedre/posti vacanti e disponibili entro il 31 dicembre (organico di diritto), conferite da GaE / GPS tramite procedura informatizzata USP.<br>` +
      `• <strong>Supplenze fino al termine delle attività didattiche (fino al 30 giugno):</strong> copertura di cattedre/posti non vacanti ma disponibili di fatto entro il 31 dicembre (organico di fatto, spezzoni > 6 ore non abbinati, posti in deroga sostegno).<br>` +
      `• <strong>Supplenze brevi e saltuarie:</strong> conferite dal Dirigente Scolastico tramite graduatorie d'istituto (o interpello nazionale/locale in caso di esaurimento) per sostituzione di personale assente.`
    );
  }

  if (/\b(?:cig|tracciabilita\s+flussi|codice\s+identificativo\s+gara|anac|mepa|affidamento\s+diretto)\b/.test(q)) {
    return (
      `🏛️ <strong>Promemoria Acquisti, CIG e Tracciabilità (Uff. Amministrativo e DSGA)</strong><br><br>` +
      `• <strong>Codice Identificativo Gara (CIG):</strong> obbligatorio per le procedure di affidamento di lavori, servizi e forniture ai sensi del D.Lgs. 36/2023 (Codice dei Contratti Pubblici) e della L. 136/2010 sulla tracciabilità dei flussi finanziari.<br>` +
      `• <strong>Digitalizzazione ciclo di vita dei contratti:</strong> acquisizione CIG tramite piattaforme certificate (MePA / PCP ANAC) e pubblicazione nella sezione <em>Amministrazione Trasparente → Bandi di gara e contratti</em>.`
    );
  }

  if (/\b(?:accesso\s+agli\s+atti|accesso\s+documentale|accesso\s+civico|foia|241\s*90)\b/.test(q)) {
    return (
      `⚖️ <strong>Differenza tra Accesso Documentale (L. 241/90) e Accesso Civico (D.Lgs. 33/2013)</strong><br><br>` +
      `• <strong>Accesso Documentale (L. 241/1990):</strong> richiede un interesse diretto, concreto e attuale collegato a una situazione giuridicamente tutelata (es. visione elaborati, atti concorsuali, fascicoli).<br>` +
      `• <strong>Accesso Civico Semplice (art. 5, c. 1, D.Lgs. 33/2013):</strong> chiunque può richiedere documenti/dati di cui sia stata omessa la pubblicazione obbligatoria in <em>Amministrazione Trasparente</em>.<br>` +
      `• <strong>Accesso Civico Generalizzato / FOIA (art. 5, c. 2, D.Lgs. 33/2013):</strong> chiunque può accedere a dati e documenti ulteriori detenuti dalla PA, nel rispetto dei limiti relativi alla tutela di interessi pubblici e privati (privacy).`
    );
  }

  return null;
}

async function resolveSupportoUfficiDSGA32(rawQuery) {
  const q = arturoNormUffici32(rawQuery);
  if (!q) return null;

  const spezzoneReply = arturoCalcolaSpezzone32(q);
  if (spezzoneReply) return spezzoneReply;

  const ivaReply = arturoCalcolaIVA32(q);
  if (ivaReply) return ivaReply;

  const giorniReply = await arturoCalcolaGiorniLavorativi32(rawQuery);
  if (giorniReply) return giorniReply;

  const prontuarioReply = arturoProntuarioUffici32(q);
  if (prontuarioReply) return prontuarioReply;

  return null;
}

const _prevProcessQueryUffici32 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply32 = await resolveSupportoUfficiDSGA32(rawQuery);
    if (reply32) {
      rispondiBot(reply32);
      return;
    }
  }

  if (_prevProcessQueryUffici32) {
    return await _prevProcessQueryUffici32(query);
  }
};
// ============================================================================
// [SEZ-33-CODICI-CATASTALI-E-CF] VERIFICA CODICE FISCALE E CODICI CATASTALI
// (Supporto SIDI / Passweb / Segreteria Alunni e Personale — Sintassi verificata)
// ============================================================================
function arturoNormCF33(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const ARTURO_CODICI_CATASTALI_33 = {
  "fucecchio": { comune: "Fucecchio (FI)", codice: "D815" },
  "empoli": { comune: "Empoli (FI)", codice: "D403" },
  "castelfranco di sotto": { comune: "Castelfranco di Sotto (PI)", codice: "C113" },
  "santa croce sull arno": { comune: "Santa Croce sull'Arno (PI)", codice: "I177" },
  "san miniato": { comune: "San Miniato (PI)", codice: "I046" },
  "montopoli in val d arno": { comune: "Montopoli in Val d'Arno (PI)", codice: "F686" },
  "cerreto guidi": { comune: "Cerreto Guidi (FI)", codice: "C529" },
  "vinci": { comune: "Vinci (FI)", codice: "M059" },
  "capraia e limite": { comune: "Capraia e Limite (FI)", codice: "B684" },
  "montelupo fiorentino": { comune: "Montelupo Fiorentino (FI)", codice: "F551" },
  "castelfiorentino": { comune: "Castelfiorentino (FI)", codice: "C101" },
  "certaldo": { comune: "Certaldo (FI)", codice: "C540" },
  "firenze": { comune: "Firenze (FI)", codice: "D612" },
  "pisa": { comune: "Pisa (PI)", codice: "G702" },
  "pistoia": { comune: "Pistoia (PT)", codice: "G713" },
  "lucca": { comune: "Lucca (LU)", codice: "E715" },
  "prato": { comune: "Prato (PO)", codice: "G999" },
  "livorno": { comune: "Livorno (LI)", codice: "E625" },
  "siena": { comune: "Siena (SI)", codice: "I726" },
  "arezzo": { comune: "Arezzo (AR)", codice: "A390" },
  "grosseto": { comune: "Grosseto (GR)", codice: "E202" },
  "massa": { comune: "Massa (MS)", codice: "F023" },
  "roma": { comune: "Roma (RM)", codice: "H501" },
  "milano": { comune: "Milano (MI)", codice: "F205" },
  "napoli": { comune: "Napoli (NA)", codice: "F839" },
  "torino": { comune: "Torino (TO)", codice: "L219" },
  "bologna": { comune: "Bologna (BO)", codice: "A944" },
  "palermo": { comune: "Palermo (PA)", codice: "G273" }
};

function arturoVerificaCodiceFiscale33(cfRaw) {
  const cf = String(cfRaw || "").toUpperCase().replace(/\s+/g, "");
  if (!/^[A-Z]{6}[0-9LMNPQRSTUV]{2}[ABCDEHLMPRST][0-9LMNPQRSTUV]{2}[A-Z][0-9LMNPQRSTUV]{3}[A-Z]$/.test(cf)) {
    return { valido: false, motivo: "Lunghezza o struttura dei 16 caratteri non conforme allo standard." };
  }

  const oddMap = {
    "0": 1, "1": 0, "2": 5, "3": 7, "4": 9, "5": 13, "6": 15, "7": 17, "8": 19, "9": 21,
    "A": 1, "B": 0, "C": 5, "D": 7, "E": 9, "F": 13, "G": 15, "H": 17, "I": 19, "J": 21,
    "K": 2, "L": 4, "M": 18, "N": 20, "O": 11, "P": 3, "Q": 6, "R": 8, "S": 12, "T": 14,
    "U": 16, "V": 10, "W": 22, "X": 25, "Y": 24, "Z": 23
  };
  const evenMap = {
    "0": 0, "1": 1, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7, "8": 8, "9": 9,
    "A": 0, "B": 1, "C": 2, "D": 3, "E": 4, "F": 5, "G": 6, "H": 7, "I": 8, "J": 9,
    "K": 10, "L": 11, "M": 12, "N": 13, "O": 14, "P": 15, "Q": 16, "R": 17, "S": 18, "T": 19,
    "U": 20, "V": 21, "W": 22, "X": 23, "Y": 24, "Z": 25
  };

  let sum = 0;
  for (let i = 0; i < 15; i++) {
    const ch = cf[i];
    sum += (i % 2 === 0) ? oddMap[ch] : evenMap[ch];
  }
  const expectedCheck = String.fromCharCode(65 + (sum % 26));
  const actualCheck = cf[15];

  if (expectedCheck !== actualCheck) {
    return {
      valido: false,
      motivo: `Carattere di controllo errato: trovato <strong>${actualCheck}</strong>, atteso <strong>${expectedCheck}</strong>.`
    };
  }

  const months = { "A": "01", "B": "02", "C": "03", "D": "04", "E": "05", "H": "06", "L": "07", "M": "08", "P": "09", "R": "10", "S": "11", "T": "12" };
  const omocodiaDigits = { "L": "0", "M": "1", "N": "2", "P": "3", "Q": "4", "R": "5", "S": "6", "T": "7", "U": "8", "V": "9" };
  const decodeNum = two => two.split("").map(c => omocodiaDigits[c] || c).join("");

  const yy = decodeNum(cf.slice(6, 8));
  const mm = months[cf[8]] || "??";
  const ddRaw = parseInt(decodeNum(cf.slice(9, 11)), 10);
  const sesso = ddRaw > 40 ? "Femminile (F)" : "Maschile (M)";
  const giorno = String(ddRaw > 40 ? ddRaw - 40 : ddRaw).padStart(2, "0");
  const catasto = cf.slice(11, 15);

  const foundComune = Object.values(ARTURO_CODICI_CATASTALI_33).find(x => x.codice === catasto);

  return {
    valido: true,
    cf,
    sesso,
    dataNascita: `${giorno}/${mm}/19${yy} (oppure 20${yy})`,
    catasto: foundComune ? `${catasto} — ${foundComune.comune}` : `${catasto} (${catasto.startsWith("Z") ? "Stato Estero" : "Comune italiano"})`
  };
}

function resolveCatastoECF33(rawQuery) {
  try {
    const q = arturoNormCF33(rawQuery);
    if (!q) return null;

    // 1. Verifica Codice Fiscale esplicita
    if (/\b(?:verifica|controlla|valida|codice\s+fiscale|cf)\b/.test(q)) {
      const cfCandidate = String(rawQuery || "").toUpperCase().match(/\b[A-Z0-9]{16}\b/);
      if (cfCandidate) {
        const res = arturoVerificaCodiceFiscale33(cfCandidate[0]);
        if (res.valido) {
          return (
            `🪪 <strong>Verifica Formale Codice Fiscale — VALIDO</strong><br><br>` +
            `• <strong>Codice Fiscale:</strong> <code>${res.cf}</code><br>` +
            `• <strong>Sesso:</strong> ${res.sesso}<br>` +
            `• <strong>Giorno/Mese di nascita:</strong> ${res.dataNascita}<br>` +
            `• <strong>Codice Catastale luogo di nascita:</strong> ${res.catasto}`
          );
        } else {
          return (
            `⚠️ <strong>Verifica Formale Codice Fiscale — NON VALIDO</strong><br><br>` +
            `• <strong>Codice inserito:</strong> <code>${cfCandidate[0]}</code><br>` +
            `• <strong>Esito controllo:</strong> ${res.motivo}`
          );
        }
      }
    }

    // 2. Ricerca Codice Catastale / Belfiore di un Comune
    const catMatch = q.match(/\b(?:codice\s+catastale|codice\s+belfiore|catastale\s+di|belfiore\s+di)\s+(?:di\s+|del\s+)?(.+)$/);
    if (catMatch && catMatch[1]) {
      const cityKey = catMatch[1].trim();
      const found = ARTURO_CODICI_CATASTALI_33[cityKey];
      if (found) {
        return (
          `🏛️ <strong>Codice Catastale (Belfiore) — ${found.comune}</strong><br><br>` +
          `• <strong>Codice Catastale:</strong> <strong><code>${found.codice}</code></strong> <em>(utile per SIDI, Passweb, contratti e anagrafiche)</em>`
        );
      }
      const safeCity = cityKey.replace(/</g, "&lt;").replace(/>/g, "&gt;");
      return (
        `🏛️ <strong>Ricerca Codice Catastale per "${safeCity}"</strong><br><br>` +
        `Questo comune non è nell'elenco rapido locale. Puoi consultare l'archivio completo dell'Agenzia delle Entrate / ANPR:<br>` +
        `🔗 <a href="https://www1.agenziaentrate.gov.it/servizi/codici/ricerca/VisualizzaTabella.php?ArcName=COM-ITA" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Tabella Codici Catastali Comuni — Agenzia delle Entrate</a>`
      );
    }

    return null;
  } catch (err) {
    console.warn("Arturo SEZ-33 error:", err);
    return null;
  }
}

const _prevProcessQueryCF33 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply33 = resolveCatastoECF33(rawQuery);
    if (reply33) {
      rispondiBot(reply33);
      return;
    }
  }

  if (_prevProcessQueryCF33) {
    return await _prevProcessQueryCF33(query);
  }
};
// ============================================================================
// [SEZ-34-UFFICIO-PERSONALE] PUNTEGGIO SERVIZIO, FERIE E PRONTUARIO ASSENZE
// (Versione Anti-Conflitto: separa studenti/esami/calendario scolastico dal personale)
// ============================================================================
function arturoNormPersonale34(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s\/\-.,%]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Filtro di sicurezza: blocca SEZ-34 se la domanda riguarda studenti, esami scolastici o altre sezioni
function arturoIsOutOfScopePersonale34(q) {
  return /\b(?:alunn\w*|student\w*|ragazz\w*|genitor\w*|famigli\w*|class[ei]\b|argo|didup|uscita\s+anticipat\w*|entrata\s+posticipat\w*|giustificazion\w*|assenze\s+(?:alunn\w*|student\w*|scolastic\w*)|esame\s+di\s+stato|esami\s+di\s+stato|maturita|esami\s+integrativ\w*|esami\s+di\s+idoneita|esami\s+di\s+riparazione|debito\s+formativo|calendario\s+scolastico|vacanze\s+(?:di\s+)?(?:natale|pasqua|estive)|credenziali|password|office|teams|presa\s+di\s+servizio|orario\s+(?:uffici|segreteria|lezioni)|appuntament\w*)\b/.test(
    q
  );
}

// 1. Calcolo punteggio servizio supplenze (Docenti o ATA)
function arturoCalcolaPunteggioServizio34(q) {
  const hasScoreWord = /\b(?:punteggi\w*|valutazion\w*\s+servizi\w*)\b/.test(q);
  if (!hasScoreWord) return null;

  // Se l'utente scrive solo "punteggio" o "calcola punteggio" senza giorni/mesi, chiede chiarimento
  const daysMatch = q.match(/\b(\d{1,3})\s*(?:giorni|gg)\b/);
  const monthsMatch = q.match(/\b(\d{1,2})\s*(?:mesi|mese)\b/);

  if (!daysMatch && !monthsMatch) {
    if (/^(?:calcol\w*\s+)?punteggi\w*(?:\s+(?:servizi\w*|docent\w*|ata|gps))?$/.test(q)) {
      return (
        `🧮 <strong>Calcolo Punteggio Servizio Supplenze</strong><br><br>` +
        `Specifica se si tratta di personale <strong>Docente</strong> o <strong>ATA</strong> e indica il numero di <strong>giorni</strong> o <strong>mesi</strong>, ad esempio:<br>` +
        `• <em>"calcola punteggio docenti 135 giorni"</em><br>` +
        `• <em>"punteggio ata 4 mesi"</em>`
      );
    }
    return null;
  }

  const isATA = /\b(?:ata|collaborator\w*\s+scolastic\w*|assistent\w*\s+amministrativ\w*|assistent\w*\s+tecnic\w*)\b/.test(q);
  const isAltroProfiloATA = isATA && /\b(?:altro\s+profilo|diverso\s+profilo|non\s+specifico)\b/.test(q);

  let mesiEquivalenti = 0;
  let dettaglioGiorni = "";

  if (daysMatch) {
    const giorni = parseInt(daysMatch[1], 10);
    if (!giorni || giorni <= 0 || giorni > 366) return null;
    const mesiInteri = Math.floor(giorni / 30);
    const restoGiorni = giorni % 30;
    const frazioneMese = restoGiorni > 15 ? 1 : 0;
    mesiEquivalenti = mesiInteri + frazioneMese;
    dettaglioGiorni = `${giorni} giorni (${mesiInteri} mesi pieni + ${restoGiorni} gg residui → ${frazioneMese ? "+1 mese (>15 gg)" : "nessun mese aggiuntivo ≤15 gg"})`;
  } else {
    const mesi = parseInt(monthsMatch[1], 10);
    if (!mesi || mesi <= 0 || mesi > 12) return null;
    mesiEquivalenti = mesi;
    dettaglioGiorni = `${mesi} mesi`;
  }

  if (isATA) {
    const puntiPerMese = isAltroProfiloATA ? 0.10 : 0.50;
    const maxAnnuale = isAltroProfiloATA ? 1.20 : 6.00;
    const mesiCapped = Math.min(mesiEquivalenti, 12);
    const totalePunti = Math.min(mesiCapped * puntiPerMese, maxAnnuale);
    const fmtPunti = totalePunti.toFixed(2).replace(".", ",");
    const fmtMax = maxAnnuale.toFixed(2).replace(".", ",");

    return (
      `🧮 <strong>Calcolo Indicativo Punteggio Servizio ATA (${isAltroProfiloATA ? "Altro profilo" : "Profilo specifico"})</strong><br><br>` +
      `• <strong>Periodo considerato:</strong> ${dettaglioGiorni}<br>` +
      `• <strong>Mesi valutabili (tetto max 12 mesi/a.s.):</strong> ${mesiCapped} mesi<br>` +
      `• <strong>Punteggio indicativo:</strong> <strong>${fmtPunti} punti</strong> <em>(massimo annuale di riferimento: ${fmtMax} punti)</em><br>` +
      `• <strong>Nota operativa:</strong> verifica sempre il bando/ordinanza ministeriale vigente ed eventuali riduzioni.`
    );
  } else {
    const puntiPerMese = 2;
    const maxAnnuale = 12;
    const mesiCapped = Math.min(mesiEquivalenti, 6);
    const totalePunti = Math.min(mesiCapped * puntiPerMese, maxAnnuale);

    return (
      `🧮 <strong>Calcolo Indicativo Punteggio Servizio Docenti (GPS / Graduatorie d'Istituto)</strong><br><br>` +
      `• <strong>Periodo considerato:</strong> ${dettaglioGiorni}<br>` +
      `• <strong>Mesi valutabili (tetto max 6 mesi / 166 gg = 12 punti/a.s.):</strong> ${mesiCapped} mesi<br>` +
      `• <strong>Punteggio indicativo:</strong> <strong>${totalePunti} punti</strong> <em>(massimo annuale di riferimento: ${maxAnnuale} punti)</em><br>` +
      `• <strong>Nota operativa:</strong> per il punteggio pieno annuale (12 punti) occorrono almeno 166 giorni nell'anno scolastico; verifica sempre l'ordinanza GPS vigente.`
    );
  }
}

// 2. Calcolo proporzionale delle ferie (su 360 giorni convenzionali)
function arturoCalcolaFerie34(q) {
  if (!/\b(?:ferie|maturazion\w*\s+ferie|calcol\w*\s+ferie)\b/.test(q)) {
    return null;
  }

  const daysMatch = q.match(/\b(\d{1,3})\s*(?:giorni|gg)\b/);
  if (!daysMatch) {
    if (/^(?:calcol\w*\s+)?ferie(?:\s+(?:supplent\w*|personale|docent\w*|ata))?$/.test(q)) {
      return (
        `🏖️ <strong>Calcolo Proporzionale Ferie (Ufficio Personale)</strong><br><br>` +
        `Indica i <strong>giorni di servizio</strong> del contratto (ed eventualmente se supera i 3 anni di anzianità), ad esempio:<br>` +
        `• <em>"calcola ferie 120 giorni"</em><br>` +
        `• <em>"ferie 180 giorni oltre 3 anni"</em>`
      );
    }
    return null;
  }

  const giorniServizio = parseInt(daysMatch[1], 10);
  if (!giorniServizio || giorniServizio <= 0 || giorniServizio > 366) return null;

  const oltreTreAnni = /\b(?:oltre\s+3\s+anni|piu\s+di\s+3\s+anni|superiore\s+a\s+3\s+anni|anzianita\s+3\s+anni)\b/.test(q);
  const giorniBaseAnnuo = oltreTreAnni ? 32 : 30;
  const ferieMaturation = (giorniServizio / 360) * giorniBaseAnnuo;
  const arrotondate = Math.round(ferieMaturation * 2) / 2;

  const fmtCalc = ferieMaturation.toFixed(2).replace(".", ",");
  const fmtRound = String(arrotondate).replace(".", ",");

  return (
    `🏖️ <strong>Calcolo Proporzionale Ferie Maturate (Ufficio Personale)</strong><br><br>` +
    `• <strong>Giorni di servizio considerati:</strong> ${giorniServizio} giorni (su base annua convenzionale di 360 gg)<br>` +
    `• <strong>Fascia di anzianità applicata:</strong> ${oltreTreAnni ? "Oltre 3 anni di servizio (32 gg/anno)" : "Fino a 3 anni di servizio (30 gg/anno)"}<br>` +
    `• <strong>Maturazione teorica esatta:</strong> <strong>${fmtCalc} giorni</strong> (valore indicativo arrotondato: <strong>${fmtRound} gg</strong>)<br>` +
    `• <strong>Nota operativa:</strong> verifica eventuali periodi non utili alla maturazione, l'articolazione oraria (5 o 6 giorni) e le regole di fruizione/liquidazione CCNL.`
  );
}

// 3. Prontuario rapido assenze, permessi, malattia e Legge 104 (con disambiguazione)
function arturoProntuarioAssenze34(q) {
  // Disambiguazione se l'utente scrive solo "permessi" o "assenze personale"
  if (/^(?:permess\w*|assenze\s+personale|assenze\s+docent\w*|assenze\s+ata)$/.test(q)) {
    return (
      `📋 <strong>Prontuario Assenze e Permessi — Ufficio Personale</strong><br><br>` +
      `Specifica quale tipologia ti interessa:<br>` +
      `• <strong>Permessi retribuiti</strong> (motivi personali/familiari, lutto, matrimonio, concorsi/esami)<br>` +
      `• <strong>Permessi brevi</strong> (recupero entro 2 mesi e tetto annuo)<br>` +
      `• <strong>Malattia e visite fiscali</strong> (fasce di reperibilità e certificato INPS)<br>` +
      `• <strong>Legge 104 / Congedo parentale</strong>`
    );
  }

  if (/\b(?:permess\w*\s+retribuit\w*|motivi\s+personali|motivi\s+familiari|permess\w*\s+(?:per\s+)?lutto|permess\w*\s+(?:per\s+)?matrimonio|permess\w*\s+(?:per\s+)?concors\w*|permess\w*\s+(?:per\s+)?esam\w*)\b/.test(q)) {
    return (
      `📌 <strong>Permessi Retribuiti e Motivi Personali (CCNL Istruzione e Ricerca)</strong><br><br>` +
      `• <strong>Motivi personali o familiari:</strong> fruibili su domanda dell'interessato, con documentazione o autocertificazione nei casi previsti dal CCNL vigente.<br>` +
      `• <strong>Lutto:</strong> 3 giorni retribuiti per evento (coniuge/parte dell'unione civile, parenti entro il 2° grado o affini di 1° grado).<br>` +
      `• <strong>Matrimonio:</strong> 15 giorni consecutivi retribuiti.<br>` +
      `• <strong>Esami e concorsi:</strong> 8 giorni complessivi per anno scolastico (inclusi i giorni di viaggio se documentati).`
    );
  }

  if (/\b(?:permess\w*\s+bre\w*|recupero\s+permess\w*)\b/.test(q)) {
    return (
      `⏱️ <strong>Permessi Brevi (Ufficio Personale)</strong><br><br>` +
      `• <strong>Durata massima giornaliera:</strong> fino alla metà dell'orario giornaliero di servizio/insegnamento (nel rispetto dei limiti CCNL).<br>` +
      `• <strong>Tetto annuo:</strong> non può superare l'orario settimanale di lezione/servizio (18 ore docenti, 36 ore ATA).<br>` +
      `• <strong>Recupero:</strong> le ore fruite vanno recuperate entro i <strong>2 mesi successivi</strong>; in caso di mancato recupero per fatto del dipendente si applica la trattenuta economica.`
    );
  }

  if (/\b(?:malatti\w*|visita\s+fiscal\w*|visite\s+fiscal\w*|fasce\s+(?:di\s+)?reperibilita|certificato\s+medic\w*|certificato\s+inps)\b/.test(q)) {
    return (
      `🩺 <strong>Malattia, Certificato Medico e Visite Fiscali (Promemoria Ufficio Personale)</strong><br><br>` +
      `• <strong>Comunicazione tempestiva:</strong> avvisare l'Istituto prima dell'inizio dell'orario di servizio per consentire le sostituzioni.<br>` +
      `• <strong>Certificato telematico:</strong> il medico invia il certificato all'INPS (verificare numero di protocollo e prognosi).<br>` +
      `• <strong>Fasce di reperibilità:</strong> fasce orarie previste per il pubblico impiego (ordinariamente <strong>10:00–12:00</strong> e <strong>17:00–19:00</strong>, salvo esclusioni/esenzioni normate).`
    );
  }

  if (/\b(?:legge\s*104|104\s*92|permess\w*\s+104|congedo\s+parental\w*)\b/.test(q)) {
    return (
      `♿ <strong>Legge 104/1992 e Congedo Parentale (Ufficio Personale)</strong><br><br>` +
      `• <strong>Permessi L. 104/1992 (art. 33, comma 3):</strong> fino a <strong>3 giorni di permesso mensile</strong> retribuito (frazionabili anche a ore secondo disciplina applicativa), previa presentazione del verbale di disabilità grave e della relativa documentazione.<br>` +
      `• <strong>Congedo parentale:</strong> fruibile a mesi, giorni o ore nei limiti di età e durata complessiva previsti dalla normativa vigente e dal CCNL.`
    );
  }

  return null;
}

function resolveUfficioPersonale34(rawQuery) {
  try {
    const q = arturoNormPersonale34(rawQuery);
    if (!q) return null;

    if (arturoIsOutOfScopePersonale34(q)) return null;

    const puntReply = arturoCalcolaPunteggioServizio34(q);
    if (puntReply) return puntReply;

    const ferieReply = arturoCalcolaFerie34(q);
    if (ferieReply) return ferieReply;

    const assenzeReply = arturoProntuarioAssenze34(q);
    if (assenzeReply) return assenzeReply;

    return null;
  } catch (err) {
    console.warn("Arturo SEZ-34 error:", err);
    return null;
  }
}

const _prevProcessQueryPersonale34 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply34 = resolveUfficioPersonale34(rawQuery);
    if (reply34) {
      rispondiBot(reply34);
      return;
    }
  }

  if (_prevProcessQueryPersonale34) {
    return await _prevProcessQueryPersonale34(query);
  }
};
// ============================================================================
// [SEZ-35-CALCOLO-GRADUATORIE-ATA] CALCOLO PUNTEGGIO TERZA FASCIA ATA (D.M. 89/2024)
// (Titolo di accesso + Titoli culturali + Servizio statale/paritaria + Disclaimer)
// ============================================================================
function arturoNormATA35(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s\/\-.,%]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const ARTURO_DISCLAIMER_ATA_35 =
  `<br><br><em>(Nota: il presente calcolo ha valore puramente indicativo e di supporto operativo. Potrebbero sussistere variazioni normative, clausole di salvaguardia, specifiche valutazioni dei titoli o aggiornamenti ministeriali; pertanto non ci si assume alcuna responsabilità sull'esito e si raccomanda sempre di effettuare una verifica puntuale sulla normativa vigente e sugli atti ufficiali.)</em>`;

// Converte il voto del titolo di accesso in punteggio su base 10
function arturoConvertiVotoAccessoATA35(q) {
  // Esempi: "voto 85/100", "diploma 85", "voto 48/60", "media 7.5", "giudizio ottimo"
  const fracMatch = q.match(/\b(?:voto|diploma|titolo|media)?\s*(\d{1,3}(?:[.,]\d{1,2})?)\s*\/\s*(100|60|10)\b/);
  if (fracMatch) {
    const num = parseFloat(fracMatch[1].replace(",", "."));
    const den = parseInt(fracMatch[2], 10);
    if (num > 0 && num <= den) {
      const punti = (num / den) * 10;
      return {
        punti,
        descrizione: `Voto ${String(num).replace(".", ",")}/${den} rapportato in decimi`
      };
    }
  }

  const plainVoteMatch = q.match(/\b(?:voto|diploma)\s+(?:di\s+)?(\d{2,3})\b/);
  if (plainVoteMatch) {
    const val = parseInt(plainVoteMatch[1], 10);
    if (val >= 60 && val <= 100) {
      return { punti: val / 10, descrizione: `Voto ${val}/100 rapportato in decimi` };
    }
    if (val >= 36 && val <= 59) {
      return { punti: (val / 60) * 10, descrizione: `Voto ${val}/60 rapportato in decimi` };
    }
  }

  const mediaMatch = q.match(/\bmedia\s+(?:del\s+|di\s+)?(\d{1,2}(?:[.,]\d{1,2})?)\b/);
  if (mediaMatch) {
    const val = parseFloat(mediaMatch[1].replace(",", "."));
    if (val >= 6 && val <= 10) {
      return { punti: val, descrizione: `Media scolastica ${String(val).replace(".", ",")}/10` };
    }
  }

  if (/\b(?:giudizio\s+ottimo|con\s+ottimo)\b/.test(q)) {
    return { punti: 9.0, descrizione: "Giudizio complessivo: Ottimo" };
  }
  if (/\b(?:giudizio\s+distinto|con\s+distinto)\b/.test(q)) {
    return { punti: 8.0, descrizione: "Giudizio complessivo: Distinto" };
  }
  if (/\b(?:giudizio\s+buono|con\s+buono)\b/.test(q)) {
    return { punti: 7.0, descrizione: "Giudizio complessivo: Buono" };
  }
  if (/\b(?:giudizio\s+sufficiente|con\s+sufficiente|senza\s+voto)\b/.test(q)) {
    return { punti: 6.0, descrizione: "Giudizio Sufficiente / titolo senza voto" };
  }

  return null;
}

function resolveGraduatorieATA35(rawQuery) {
  try {
    const q = arturoNormATA35(rawQuery);
    if (!q) return null;

    // Protezione: non intercettare argomenti studenti, esami o altre sezioni
    if (/\b(?:alunn\w*|student\w*|maturita|esame\s+di\s+stato|argo|didup|credenziali|password|office|orario)\b/.test(q)) {
      return null;
    }

    const hasATAContext =
      /\b(?:terza\s+fascia\s+ata|3\s*fascia\s+ata|graduatori\w*\s+ata|punteggi\w*\s+(?:terza\s+fascia\s+)?ata|titol\w*\s+ata|dm\s*89)\b/.test(
        q
      );

    // Richiesta guida / parametri per il calcolo terza fascia ATA
    if (
      hasATAContext &&
      !/\d/.test(q) &&
      !/\b(?:ottimo|distinto|buono|sufficiente|laurea|certificazion\w*|dattilografia|qualifica)\b/.test(q)
    ) {
      return (
        `📊 <strong>Calcolo Punteggio Graduatorie Terza Fascia ATA (D.M. 89/2024)</strong><br><br>` +
        `Posso calcolare il punteggio complessivo (<strong>Titolo di accesso + Titoli culturali + Servizio</strong>). Scrivi i dati che vuoi sommare, ad esempio:<br>` +
        `• <em>"calcola terza fascia ata profilo AA voto 85/100 laurea certificazione informatica 12 mesi"</em><br>` +
        `• <em>"punteggio terza fascia ata CS voto 75/100 qualifica osa 180 giorni"</em><br>` +
        `• <em>"punteggio ata AT voto 48/60 6 mesi paritaria"</em>` +
        ARTURO_DISCLAIMER_ATA_35
      );
    }

    if (!hasATAContext) return null;

    // Identificazione profilo ATA (default: AA)
    let profiloCode = "AA";
    let profiloLabel = "Assistente Amministrativo (AA)";
    if (/\b(?:collaborator\w*\s+scolastic\w*|\bcs\b|bidell\w*)\b/.test(q)) {
      profiloCode = "CS";
      profiloLabel = "Collaboratore Scolastico (CS)";
    } else if (/\b(?:operator\w*\s+scolastic\w*|\bos\b)\b/.test(q)) {
      profiloCode = "OS";
      profiloLabel = "Operatore Scolastico (OS)";
    } else if (/\b(?:assistent\w*\s+tecnic\w*|\bat\b)\b/.test(q)) {
      profiloCode = "AT";
      profiloLabel = "Assistente Tecnico (AT)";
    }

    let totale = 0;
    const righe = [];

    // 1. Titolo di accesso
    const accesso = arturoConvertiVotoAccessoATA35(q);
    if (accesso) {
      totale += accesso.punti;
      righe.push(
        `• <strong>Titolo di accesso (${accesso.descrizione}):</strong> +${accesso.punti.toFixed(2).replace(".", ",")} pt`
      );
    }

    // 2. Titoli culturali
    let puntiCulturali = 0;
    const dettagliCulturali = [];

    if (/\blaurea\b/.test(q) && (profiloCode === "AA" || profiloCode === "AT")) {
      puntiCulturali += 2.0;
      dettagliCulturali.push("Laurea (+2,00 pt)");
    }
    if (/\b(?:qualifica\s+professionale|eqf\s*5)\b/.test(q) && profiloCode === "AA") {
      puntiCulturali += 1.5;
      dettagliCulturali.push("Attestato qualifica professionale amm.va (+1,50 pt)");
    }
    if (/\b(?:qualifica|osa|asacom|opi|socio\s*assistenzial\w*|socio\s*sanitari\w*)\b/.test(q) && (profiloCode === "CS" || profiloCode === "OS")) {
      puntiCulturali += 1.0;
      dettagliCulturali.push("Qualifica regionale socio-assistenziale/educativa (+1,00 pt)");
    }
    if (/\bdattilografia\b/.test(q) && profiloCode === "AA") {
      puntiCulturali += 1.0;
      dettagliCulturali.push("Attestato di dattilografia (+1,00 pt)");
    }
    if (/\bidoneita\s+concorso\b/.test(q)) {
      const ptIdon = profiloCode === "AA" ? 1.0 : profiloCode === "AT" ? 2.0 : 0;
      if (ptIdon > 0) {
        puntiCulturali += ptIdon;
        dettagliCulturali.push(`Idoneità concorso pubblico (+${ptIdon.toFixed(2).replace(".", ",")} pt)`);
      }
    }
    if (/\b(?:certificazion\w*\s+informatic\w*|ecdl|icdl|eipass|pekit|ciad)\b/.test(q)) {
      puntiCulturali += 0.25;
      dettagliCulturali.push("Certificazione informatica/digitale (+0,25 pt)");
    }

    if (puntiCulturali > 0) {
      totale += puntiCulturali;
      righe.push(
        `• <strong>Titoli culturali:</strong> +${puntiCulturali.toFixed(2).replace(".", ",")} pt <em>(${dettagliCulturali.join("; ")})</em>`
      );
    }

    // 3. Servizio (giorni o mesi)
    const daysMatch = q.match(/\b(\d{1,4})\s*(?:giorni|gg)\b/);
    const monthsMatch = q.match(/\b(\d{1,3})\s*(?:mesi|mese)\b/);
    let mesiValutabili = 0;
    let descTempo = "";

    if (daysMatch) {
      const gg = parseInt(daysMatch[1], 10);
      if (gg > 0) {
        const mesiPieni = Math.floor(gg / 30);
        const resto = gg % 30;
        mesiValutabili = mesiPieni + (resto > 15 ? 1 : 0);
        descTempo = `${gg} giorni → ${mesiValutabili} mesi valutabili`;
      }
    } else if (monthsMatch) {
      const mm = parseInt(monthsMatch[1], 10);
      if (mm > 0) {
        mesiValutabili = mm;
        descTempo = `${mm} mesi`;
      }
    }

    if (mesiValutabili > 0) {
      const isAltroProfilo = /\b(?:altro\s+profilo|diverso\s+profilo|docente)\b/.test(q);
      const isParitaria = /\b(?:paritari\w*|non\s+statal\w*|privat\w*)\b/.test(q);

      let coeff = 0.50;
      if (isAltroProfilo) {
        coeff = (profiloCode === "CS" || profiloCode === "OS") ? 0.15 : 0.10;
      }
      if (isParitaria) {
        coeff = coeff / 2;
      }

      const puntiServizio = mesiValutabili * coeff;
      totale += puntiServizio;
      righe.push(
        `• <strong>Servizio (${descTempo} · ${isAltroProfilo ? "altro profilo/docente" : "stesso profilo"} · ${isParitaria ? "scuola paritaria" : "scuola statale"}):</strong> +${puntiServizio.toFixed(2).replace(".", ",")} pt`
      );
    }

    if (!righe.length) {
      return (
        `📊 <strong>Calcolo Punteggio Graduatorie Terza Fascia ATA (D.M. 89/2024)</strong><br><br>` +
        `Non ho rilevato valori numerici o titoli specifici nella richiesta. Indica ad esempio il <strong>profilo</strong> (AA, AT, CS, OS), il <strong>voto del diploma</strong> (es. <em>voto 82/100</em>), eventuali <strong>titoli culturali</strong> (<em>laurea, dattilografia, qualifica, certificazione informatica</em>) e i <strong>mesi o giorni di servizio</strong>.` +
        ARTURO_DISCLAIMER_ATA_35
      );
    }

    return (
      `🧮 <strong>Stima Punteggio Terza Fascia ATA — ${profiloLabel}</strong><br><br>` +
      righe.join("<br>") +
      `<br><br>• <strong>Totale stimato complessivo:</strong> <strong>${totale.toFixed(2).replace(".", ",")} punti</strong>` +
      ARTURO_DISCLAIMER_ATA_35
    );
  } catch (err) {
    console.warn("Arturo SEZ-35 error:", err);
    return null;
  }
}

const _prevProcessQueryATA35 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply35 = resolveGraduatorieATA35(rawQuery);
    if (reply35) {
      rispondiBot(reply35);
      return;
    }
  }

  if (_prevProcessQueryATA35) {
    return await _prevProcessQueryATA35(query);
  }
};
// ============================================================================
// [SEZ-36-SUPPORTO-DOCENTI] STRUMENTI OPERATIVI PER DOCENTI E COORDINATORI
// (Media voti + target sufficienza, limite assenze 75% D.P.R. 122/2009,
//  prontuario PDP/PEI/PCTO/scrutini e griglie di valutazione)
// ============================================================================
function arturoNormDocenti36(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9\s\/\-.,%]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Filtro anti-conflitto: non intercetta domande di segreteria, ATA, DSGA o prenotazioni
function arturoIsOutOfScopeDocenti36(q) {
  return /\b(?:terza\s+fascia|ata|dsga|iva|split\s+payment|catastale|codice\s+fiscale|spezzone|cattedra|punteggi\w*\s+servizi\w*|ferie|permess\w*\s+bre\w*|visita\s+fiscal\w*|credenziali|password|office|teams|prenot\w*|appuntament\w*|orario\s+(?:uffici|segreteria))\b/.test(
    q
  );
}

// 1. Calcolo media voti e voto necessario per raggiungere il 6
// Esempi: "calcola media voti 5, 6.5, 7, 5.5", "media voti 4.5 5 6"
function arturoCalcolaMediaVoti36(q) {
  if (!/\b(?:media\s+voti|calcol\w*\s+media|media\s+dei\s+voti|media\s+scolastica)\b/.test(q)) {
    return null;
  }

  const rawNums = q.match(/\b\d{1,2}(?:[.,]\d{1,2})?\b/g);
  if (!rawNums || rawNums.length < 2) {
    return (
      `🧮 <strong>Calcolatore Media Voti (Supporto Docenti)</strong><br><br>` +
      `Inserisci almeno due voti separati da spazio o virgola, ad esempio:<br>` +
      `• <em>"calcola media voti 5, 6.5, 7, 5.5"</em>`
    );
  }

  const voti = rawNums
    .map(n => parseFloat(n.replace(",", ".")))
    .filter(v => !isNaN(v) && v >= 1 && v <= 10);

  if (voti.length < 2) return null;

  const somma = voti.reduce((acc, v) => acc + v, 0);
  const media = somma / voti.length;
  const mediaFmt = media.toFixed(2).replace(".", ",");
  const votiFmt = voti.map(v => String(v).replace(".", ",")).join(" · ");

  // Calcolo voto necessario nella prossima prova per arrivare a media 6,00
  const votoTarget6 = 6 * (voti.length + 1) - somma;
  let notaTarget = "";
  if (media >= 6) {
    notaTarget = `• <strong>Stato sufficienza:</strong> la media è già sufficiente (<strong>${mediaFmt}</strong>).`;
  } else if (votoTarget6 <= 10) {
    notaTarget = `• <strong>Obiettivo sufficienza (6,00):</strong> per portare la media al 6 con un'ulteriore verifica serve almeno <strong>${votoTarget6.toFixed(2).replace(".", ",")}</strong>.`;
  } else {
    notaTarget = `• <strong>Obiettivo sufficienza (6,00):</strong> con una sola verifica aggiuntiva (max 10) non si raggiunge ancora il 6,00 (occorrerebbero più prove o recupero).`;
  }

  return (
    `🧮 <strong>Calcolo Media Voti (Supporto Docenti)</strong><br><br>` +
    `• <strong>Voti inseriti (${voti.length}):</strong> ${votiFmt}<br>` +
    `• <strong>Media aritmetica esatta:</strong> <strong>${mediaFmt}</strong><br>` +
    notaTarget
  );
}

// 2. Calcolo limite assenze 25% / frequenza minima 75% (D.P.R. 122/2009)
// Esempi: "limite assenze 1056 ore", "calcola assenze massime 990 ore", "monte ore 891"
function arturoCalcolaLimiteAssenze36(q) {
  if (!/\b(?:limite\s+assenze|assenze\s+massime|monte\s+ore|validita\s+anno\s+scolastico|75\s*%|25\s*%)\b/.test(q)) {
    return null;
  }

  const hoursMatch = q.match(/\b(\d{3,4})\s*(?:ore|h)?\b/);
  if (!hoursMatch) {
    return (
      `📊 <strong>Calcolo Limite Assenze e Validità Anno Scolastico (D.P.R. 122/2009)</strong><br><br>` +
      `Specifica il monte ore annuale dell'indirizzo (es. <em>"limite assenze 1056 ore"</em> per Tecnici/Professionali, <em>"limite assenze 891 ore"</em> per biennio Liceo, <em>"limite assenze 990 ore"</em> per triennio Liceo).`
    );
  }

  const monteOre = parseInt(hoursMatch[1], 10);
  if (!monteOre || monteOre < 200 || monteOre > 2000) return null;

  const minPresenza = Math.ceil(monteOre * 0.75);
  const maxAssenze = Math.floor(monteOre * 0.25);

  return (
    `📊 <strong>Calcolo Frequenza Minima e Limite Assenze (D.P.R. 122/2009, art. 14)</strong><br><br>` +
    `• <strong>Monte ore annuale personalizzato:</strong> ${monteOre} ore<br>` +
    `• <strong>Frequenza minima obbligatoria (75%):</strong> <strong>${minPresenza} ore</strong><br>` +
    `• <strong>Limite massimo di assenze consentito (25%):</strong> <strong>${maxAssenze} ore</strong><br>` +
    `• <strong>Nota per il Consiglio di Classe:</strong> restano salve le deroghe motivate e documentate deliberate dal Collegio dei Docenti (es. gravi motivi di salute, terapie, donazioni sangue, attività sportive agonistiche riconosciute), purché permangano gli elementi per procedere alla valutazione.`
  );
}

// 3. Prontuario didattico: PDP/DSA, PEI/104, PCTO e Griglie di valutazione
function arturoProntuarioDocenti36(q) {
  // PDP / DSA / BES
  if (/\b(?:pdp|piano\s+didattico\s+personalizzato|dsa|bes|strumenti\s+compensativi|misure\s+dispensative|170\s*2010)\b/.test(q)) {
    return (
      `📘 <strong>PDP, DSA (L. 170/2010) e BES (Promemoria Consiglio di Classe)</strong><br><br>` +
      `• <strong>Tempi di redazione:</strong> il Piano Didattico Personalizzato (PDP) viene predisposto dal Consiglio di Classe (in raccordo con la famiglia e lo studente) di norma entro il <strong>primo trimestre</strong> (indicativamente entro novembre), o tempestivamente alla consegna della certificazione.<br>` +
      `• <strong>Contenuti essenziali:</strong> individuazione per ciascuna disciplina degli <strong>strumenti compensativi</strong> (es. mappe concettuali, calcolatrice, sintesi vocale, formulari) e delle <strong>misure dispensative</strong> (es. dispensa dalla lettura ad alta voce, tempi aggiuntivi o riduzione quantitativa delle prove a parità di obiettivi).<br>` +
      `• <strong>Valutazione:</strong> coerente con gli interventi pedagogico-didattici previsti nel PDP, verificando il raggiungimento degli obiettivi essenziali della disciplina.`
    );
  }

  // PEI / GLO / Programmazione differenziata vs equipollente
  if (/\b(?:pei|piano\s+educativo\s+individualizzato|glo|programmazione\s+differenziata|programmazione\s+equipollente|dlgs\s*66)\b/.test(q)) {
    return (
      `📗 <strong>PEI, GLO e Tipologie di Programmazione (D.Lgs. 66/2017 e D.I. 182/2020)</strong><br><br>` +
      `• <strong>GLO (Gruppo di Lavoro Operativo):</strong> composto dal Consiglio di Classe, dai genitori, dallo studente (nella scuola secondaria di II grado) e dalle figure professionali/sanitarie di riferimento; elabora e verifica il <strong>PEI</strong> (provvisorio entro giugno, definitivo entro ottobre, verifiche intermedie e finale).<br>` +
      `• <strong>Programmazione per obiettivi minimi / equipollente:</strong> consente il conseguimento del <strong>diploma di istruzione secondaria di II grado</strong> con valore legale (prove equipollenti all'Esame di Stato).<br>` +
      `• <strong>Programmazione differenziata:</strong> prevede obiettivi non riconducibili ai programmi ministeriali; al termine del percorso scolastico rilascia l'<strong>attestato di credito formativo</strong> (con possibilità di rientro nel percorso ordinario previa verifica del CdC).`
    );
  }

  // PCTO (ex Alternanza Scuola-Lavoro)
  if (/\b(?:pcto|alternanza\s+scuola\s+lavoro|ore\s+pcto|monte\s+ore\s+pcto)\b/.test(q)) {
    return (
      `💼 <strong>PCTO — Percorsi per le Competenze Trasversali e l'Orientamento (Monte Ore Triennio)</strong><br><br>` +
      `• <strong>Licei (Scientifico, Scienze Applicate, Linguistico, Sportivo):</strong> almeno <strong>90 ore</strong> nel triennio.<br>` +
      `• <strong>Istituti Tecnici (AFM / RIM):</strong> almeno <strong>150 ore</strong> nel triennio.<br>` +
      `• <strong>Istituti Professionali (Moda e Calzaturiero, Manutenzione e Assistenza Tecnica):</strong> almeno <strong>210 ore</strong> nel triennio.<br>` +
      `• <strong>Nota Esame di Stato:</strong> lo svolgimento del PCTO costituisce requisito di ammissione all'Esame di Stato (salvo diverse disposizioni ministeriali annuali) ed è oggetto di esposizione nel colloquio d'esame.`
    );
  }

  // Griglia / Rubrica di valutazione
  if (/\b(?:griglia\s+(?:di\s+)?valutazione|rubrica\s+(?:di\s+)?valutazione|griglia\s+orale|griglia\s+scritto)\b/.test(q)) {
    return (
      `📝 <strong>Modello Rapido di Griglia di Valutazione (4 Livelli — Supporto Docenti)</strong><br><br>` +
      `• <strong>Livello Base non raggiunto (Voto 3–5):</strong> conoscenze frammentarie o lacunose; difficoltà nell'applicare regole/procedure anche guidato; esposizione incerta con lessico generico.<br>` +
      `• <strong>Livello Base / Sufficiente (Voto 6):</strong> conoscenze essenziali degli argomenti fondamentali; applicazione corretta in compiti semplici; esposizione comprensibile e sostanzialmente coerente.<br>` +
      `• <strong>Livello Intermedio / Buono (Voto 7–8):</strong> conoscenze complete e ordinate; buona capacità di analisi e collegamento; esposizione chiara con uso appropriato del lessico disciplinare.<br>` +
      `• <strong>Livello Avanzato / Ottimo (Voto 9–10):</strong> conoscenze approfondite e critiche; rielaborazione autonoma e originale anche in contesti nuovi; esposizione fluida, rigorosa e pienamente padronanza del linguaggio specifico.`
    );
  }

  return null;
}

function resolveSupportoDocenti36(rawQuery) {
  try {
    const q = arturoNormDocenti36(rawQuery);
    if (!q) return null;

    if (arturoIsOutOfScopeDocenti36(q)) return null;

    const mediaReply = arturoCalcolaMediaVoti36(q);
    if (mediaReply) return mediaReply;

    const assenzeReply = arturoCalcolaLimiteAssenze36(q);
    if (assenzeReply) return assenzeReply;

    const prontuarioReply = arturoProntuarioDocenti36(q);
    if (prontuarioReply) return prontuarioReply;

    return null;
  } catch (err) {
    console.warn("Arturo SEZ-36 error:", err);
    return null;
  }
}

const _prevProcessQueryDocenti36 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply36 = resolveSupportoDocenti36(rawQuery);
    if (reply36) {
      rispondiBot(reply36);
      return;
    }
  }

  if (_prevProcessQueryDocenti36) {
    return await _prevProcessQueryDocenti36(query);
  }
};
// ============================================================================
// [SEZ-37-MODULI-E-FAQ-PRIORITARIE] MODULI FORMS, FAQ RAPIDE & FIX PRIORITARI
// ⚠️ INCOLLARE IN FONDO A script.js (COME ULTIMO BLOCCO DEL FILE)
// Contiene già tutto:
// 1. Recupero ore / permessi brevi (risolve il conflitto con recupero password)
// 2. Nulla osta (procedura uscita/entrata)
// 3. Richiesta disponibilità per trasferimento da altro Istituto (Form + D.L. 127/2025)
// 4. Richiesta cambio sezione / indirizzo scolastico (Form)
// 5. Mancata ricezione comunicazioni / e-mail
// ============================================================================
function arturoNormFAQ37(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’\/\-]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Controllo intelligente per separare senza conflitti gli intenti prioritari
function arturoMatchIntentModuliStudenti37(q) {
  // 0. Recupero ore / permessi brevi (evita falso positivo con recupero password)
  if (
    !/\b(?:password|credenzial\w*|account|argo|office|teams)\b/.test(q) &&
    /\b(?:recuper\w*\s+(?:or[ae]|permess\w*)|permess\w*\s+brev\w*\s+recuper\w*)\b/.test(q)
  ) {
    return "recupero-ore-permessi-brevi";
  }

  // Esclude richieste tecniche o di mobilità personale (cambio password, mobilità docenti/ATA, prenotazione aula)
  const isTechOrStaff = /\b(?:password|credenziali|account|office|teams|docent\w*|ata\b|personale|mobilita|ruolo|laboratori\w*|b03)\b/.test(
    q
  );
  if (isTechOrStaff) return null;

  // 1. Nulla Osta (se menzionato esplicitamente "nulla osta")
  if (/\bnulla\s+osta\b/.test(q)) {
    return "procedura-nulla-osta";
  }

  // 2. Trasferimento da altro Istituto / disponibilità posti in entrata
  const hasExternalOrigin = /\b(?:altr\w*\s+(?:scuol\w*|istitut\w*|liceo|tecnico|professionale)|da\s+fuori|provenienza)\b/.test(
    q
  );
  const hasIncomingVerb = /\b(?:trasfer\w*|trasf\w*|venire|passare|passaggio|arrivare|inseriment\w*|iscriv\w*|iscrizion\w*|entrar\w*|disponibilita)\b/.test(
    q
  );
  const isDirectTransferAsk =
    /\b(?:trasfer\w*\s+(?:al\s+checchi|in\s+questo\s+istituto|in\s+corso\s+d\s+anno|scolastic\w*)|disponibilita\s+(?:posti|per\s+trasfer\w*)|posti\s+disponibili\s+per\s+trasfer\w*)\b/.test(
      q
    );

  if ((hasExternalOrigin && hasIncomingVerb) || isDirectTransferAsk) {
    return "modulo-trasferimento-altro-istituto";
  }

  // 3. Cambio sezione / classe / indirizzo interno all'Istituto
  const hasChangeAction = /\b(?:cambi\w*|spost\w*|passar\w*|passaggio|riorient\w*|modific\w*)\b/.test(q);
  const hasSchoolTarget = /\b(?:sezion\w*|indirizz\w*|class[ei]\b|cors\w*|percors\w*|liceo|tecnico|professionale|moda|calzaturiero|scientifico|linguistico|sportivo|afm|manutenzione)\b/.test(
    q
  );

  if (hasChangeAction && hasSchoolTarget && !hasExternalOrigin) {
    return "modulo-cambio-sezione-indirizzo";
  }

  return null;
}

// ============================================================================
// ARCHIVIO MODULI & FAQ RAPIDE — Per aggiungere nuove voci, copia un { ... }
// ============================================================================
const ARTURO_FAQ_RAPIDE_37 = [
  {
    id: "orari-segreteria-e-sedi",
    titolo: "Orari Uffici di Segreteria e Sedi dell'Istituto",
    frasiChiave: [
      "orari e sedi",
      "orario e sedi",
      "sedi e orari",
      "sedi e orario",
      "orario uffici",
      "orari uffici",
      "orario segreteria",
      "orari segreteria"
    ],
    paroleChiave: [
      "orari",
      "orario",
      "sedi",
      "sede",
      "segreteria",
      "uffici",
      "ufficio"
    ],
    risposta:
      `🏫 <strong>Orari Uffici di Segreteria e Sedi — I.I.S. "Arturo Checchi"</strong><br><br>` +
      `🕒 <strong>ORARIO DI APERTURA AL PUBBLICO DEGLI UFFICI DI SEGRETERIA (Viale Gramsci, 7):</strong><br>` +
      `Gli uffici sono aperti al pubblico (<em>Alunni, Famiglie e Personale Scolastico</em>) nei seguenti orari:<br>` +
      `• <strong>Uff. DIDATTICA (Alunni):</strong> Lunedì <strong>14.00 – 16.00</strong> | Mercoledì e Giovedì <strong>10.30 – 13.00</strong><br>` +
      `• <strong>Uff. PERSONALE:</strong> Lunedì <strong>14.00 – 16.00</strong> | Mercoledì e Giovedì <strong>10.30 – 13.00</strong><br>` +
      `• <strong>Uff. AMMINISTRATIVO:</strong> Lunedì <strong>14.00 – 16.00</strong> | Mercoledì e Giovedì <strong>10.30 – 13.00</strong><br><br>` +
      `📍 <strong>SEDI E PLESSI DELL'ISTITUTO (clicca sull'indirizzo per aprire Google Maps):</strong><br>` +
      `• <strong>Sede Centrale (Uffici di Segreteria, Presidenza, Tecnico AFM e Professionale Manutenzione):</strong><br>` +
      `  🗺️ <a href="https://www.google.com/maps/search/?api=1&query=Viale+Antonio+Gramsci+7+50054+Fucecchio+FI" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Viale Antonio Gramsci, 7 — 50054 Fucecchio (FI)</a><br>` +
      `• <strong>Plesso Liceo (Scientifico, Scienze Applicate, Linguistico, Sportivo):</strong><br>` +
      `  🗺️ <a href="https://www.google.com/maps/search/?api=1&query=Via+Padre+V.+Checchi+50054+Fucecchio+FI" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Via Padre V. Checchi — 50054 Fucecchio (FI)</a><br>` +
      `• <strong>Plesso Moda e Calzaturiero (Sistema Moda e Produzioni Industriali/Artigianali):</strong><br>` +
      `  🗺️ <a href="https://www.google.com/maps/search/?api=1&query=Piazza+Vittorio+Veneto+21+50054+Fucecchio+FI" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Piazza Vittorio Veneto, 21 — 50054 Fucecchio (FI)</a>`
  },
  {
    id: "recupero-ore-permessi-brevi",
    titolo: "Recupero ore e permessi brevi (Personale Docente e ATA)",
    frasiChiave: [
      "recupero ore",
      "recuperare ore",
      "recupero permessi",
      "recupero permesso breve",
      "entro quando recuperare le ore",
      "come si recuperano le ore"
    ],
    paroleChiave: [
      "recupero",
      "recuperare",
      "ore",
      "permessi",
      "permesso",
      "breve",
      "brevi"
    ],
    risposta:
      `⏱️ <strong>Recupero Ore e Permessi Brevi (Personale Docente e ATA)</strong><br><br>` +
      `Ai sensi del CCNL Comparto Istruzione e Ricerca (art. 16), le ore non lavorate a seguito di <strong>permessi brevi</strong> (concessi per esigenze personali, fino alla metà dell'orario giornaliero e nel limite annuo previsto per il profilo) devono essere recuperate secondo queste regole:<br><br>` +
      `• <strong>Termine di recupero:</strong> entro i <strong>due mesi lavorativi successivi</strong> a quello della fruizione del permesso, secondo le modalità e le esigenze organizzative individuate dal Dirigente Scolastico.<br>` +
      `• <strong>Personale Docente:</strong> il recupero avviene prioritariamente con riferimento alle <strong>supplenze</strong> o allo svolgimento di <strong>interventi didattici integrativi</strong>, con precedenza nella classe dove avrebbe dovuto prestare servizio il docente.<br>` +
      `• <strong>Personale ATA:</strong> il recupero avviene con prestazioni lavorative rientranti nelle ordinarie attività del profilo, concordate con il DSGA / Ufficio Personale.<br>` +
      `• <strong>Mancato recupero:</strong> qualora il recupero non sia possibile per fatto imputabile al dipendente, l'Amministrazione provvede a trattenere una somma pari alla retribuzione spettante per le ore non recuperate.<br><br>` +
      `<em>(Nota: se invece cercavi il <strong>recupero credenziali/password</strong> di Argo o Office 365, scrivi "recupero password".)</em>`
  },
  {
    id: "procedura-nulla-osta",
    titolo: "Richiesta Nulla Osta per trasferimento (Procedura in uscita e in entrata)",
    frasiChiave: [
      "richiesta nulla osta",
      "chiedere il nulla osta",
      "rilascio nulla osta",
      "come funziona il nulla osta",
      "modulo nulla osta",
      "nulla osta per trasferimento"
    ],
    paroleChiave: [
      "nulla",
      "osta",
      "trasferimento",
      "rilascio",
      "uscita",
      "entrata"
    ],
    risposta:
      `📄 <strong>Nulla Osta al Trasferimento — Come funziona</strong><br><br>` +
      `La procedura cambia a seconda che lo studente <strong>esca dall'I.I.S. "A. Checchi"</strong> oppure <strong>arrivi da un altro Istituto</strong>:<br><br>` +
      `<strong>1. Studente del "Checchi" che vuole trasferirsi in un'altra scuola (Nulla Osta in uscita):</strong><br>` +
      `• Verifica prima presso la nuova scuola la <strong>disponibilità di posti</strong> nell'indirizzo e nella classe desiderata.<br>` +
      `• Presenta richiesta scritta e motivata al Dirigente Scolastico (firmata da entrambi i genitori/tutori con copia dei documenti d'identità, o dallo studente se maggiorenne) presso l'<strong>Ufficio Didattica</strong>.<br>` +
      `• Ottenuto il <strong>Nulla Osta</strong>, consegnalo alla nuova scuola, che richiederà formalmente al "Checchi" il fascicolo personale dello studente.<br><br>` +
      `<strong>2. Studente di un'altra scuola che vuole trasferirsi al "Checchi" (Ingresso da altro Istituto):</strong><br>` +
      `• <em>Prima</em> di chiedere il nulla osta alla scuola di provenienza, compila il modulo online per verificare la disponibilità posti:<br>` +
      `🔗 <a href="https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUNTVZSENEQ0lWVE5IRkVDT1VTNkJKUzM1Vy4u" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri il modulo — Richiesta Disponibilità per Trasferimento da altro Istituto</a><br>` +
      `• Solo dopo la conferma di disponibilità ricevuta via e-mail dalla segreteria del "Checchi", richiedi il <strong>Nulla Osta</strong> alla scuola di provenienza e consegnalo all'Ufficio Didattica per perfezionare l'iscrizione.`
  },
  {
    id: "modulo-trasferimento-altro-istituto",
    titolo: "Richiesta disponibilità per trasferimento da altro Istituto (Microsoft Forms)",
    frasiChiave: [
      "richiesta disponibilita per trasferimento da altro istituto",
      "disponibilita per trasferimento",
      "trasferimento da altro istituto",
      "trasferimento da altra scuola",
      "trasferimento al checchi",
      "trasferirmi al checchi",
      "venire da un altra scuola",
      "venire da un altro istituto",
      "passaggio da altro istituto",
      "passaggio da altra scuola",
      "modulo trasferimento"
    ],
    paroleChiave: [
      "trasferimento",
      "trasferirmi",
      "disponibilita",
      "istituto",
      "scuola",
      "provenienza",
      "posti",
      "modulo"
    ],
    risposta:
      `🏫 <strong>Richiesta Disponibilità per Trasferimento da altro Istituto</strong><br><br>` +
      `Per richiedere la verifica preliminare dei posti disponibili in ingresso da un altro Istituto scolastico, i genitori devono compilare esclusivamente il modulo digitale ufficiale (la compilazione non costituisce iscrizione né garanzia di accoglimento fino alla conferma via e-mail):<br><br>` +
      `🔗 <a href="https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUNTVZSENEQ0lWVE5IRkVDT1VTNkJKUzM1Vy4u" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri il modulo digitale — Richiesta Disponibilità per Trasferimento da altro Istituto</a><br><br>` +
      `• <strong>Esito della richiesta e invio istruzioni via e-mail:</strong> una volta inviata la domanda, l'Istituto provvederà a esaminarla e a inviare la risposta direttamente all'<strong>indirizzo e-mail del genitore/tutore</strong> indicato nel modulo digitale, con l'esito e tutte le istruzioni per completare il trasferimento.<br><br>` +
      `• <strong>Modalità ed Esami Integrativi (D.L. 9 settembre 2025, n. 127 — L. 30 ottobre 2025, n. 164):</strong><br>` +
      `  – <strong>Classi del Biennio (1° e 2° anno):</strong> è possibile richiedere l'iscrizione alla corrispondente classe di altro indirizzo, articolazione o opzione <strong>senza dover sostenere alcun esame integrativo</strong>; i docenti della classe di destinazione predisporranno interventi didattici di riallineamento per favorire il successo formativo.<br>` +
      `  – <strong>Classi del Triennio (dal 3° anno):</strong> il passaggio ad altro indirizzo, articolazione o opzione può essere richiesto, concesso e accettato <strong>solo dopo lo scrutinio finale</strong> ed è subordinato al superamento di un <strong>esame integrativo</strong>, da svolgersi in un'unica sessione prima dell'inizio delle lezioni dell'anno successivo (presumibilmente nella <strong>prima settimana di settembre</strong>). Nella e-mail di accettazione verranno indicate tutte le informazioni sugli eventuali esami integrativi da sostenere.`
  },
  {
    id: "modulo-cambio-sezione-indirizzo",
    titolo: "Richiesta cambio sezione / indirizzo scolastico (Microsoft Forms)",
    frasiChiave: [
      "richiesta cambio sezione indirizzo scolastico",
      "richiesta cambio sezione",
      "richiesta cambio indirizzo",
      "cambio sezione",
      "cambiare sezione",
      "cambio indirizzo",
      "cambiare indirizzo",
      "cambio classe",
      "cambiare classe",
      "passaggio ad altro indirizzo",
      "modulo cambio sezione",
      "modulo cambio indirizzo",
      "riorientamento"
    ],
    paroleChiave: [
      "cambio",
      "cambiare",
      "passaggio",
      "sezione",
      "indirizzo",
      "classe",
      "richiesta",
      "modulo"
    ],
    risposta:
      `🔄 <strong>Richiesta Cambio Sezione / Indirizzo Scolastico</strong><br><br>` +
      `Per richiedere il cambio di sezione o il passaggio ad altro indirizzo di studio all'interno dell'I.I.S. "A. Checchi", compila l'apposito modulo ufficiale online:<br><br>` +
      `🔗 <a href="https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUOFQ4RTVSOU9YNVlOUE9USVRLQU5PVTNLMS4u" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri il modulo — Richiesta Cambio Sezione / Indirizzo Scolastico</a><br><br>` +
      `• <strong>Nota operativa:</strong> le istanze vengono valutate dal Dirigente Scolastico compatibilmente con la capienza delle classi, la normativa sulla sicurezza e i criteri stabiliti dagli Organi Collegiali.`
  },
  {
    id: "mancata-ricezione-email",
    titolo: "Mancata ricezione comunicazioni / e-mail dall'Istituto",
    frasiChiave: [
      "mancata mail",
      "mancata email",
      "mancata ricezione",
      "non mi e arrivata una comunicazione",
      "non mi e arrivata la mail",
      "non mi e arrivata l email",
      "non ricevo le mail",
      "non ricevo comunicazioni",
      "email corretta ma non arriva",
      "indirizzo email corretto ma non"
    ],
    paroleChiave: [
      "mancata",
      "mancato",
      "ricezione",
      "ricevuta",
      "ricevuto",
      "email",
      "mail",
      "comunicazione",
      "comunicazioni",
      "arrivata",
      "arrivato",
      "ricevo",
      "spam",
      "posta"
    ],
    risposta:
      `📬 <strong>Mancata Ricezione di Comunicazioni / E-mail dall'Istituto</strong><br><br>` +
      `Se hai inserito un indirizzo e-mail corretto ma non hai ricevuto la comunicazione o l'esito di una richiesta, verifica questi passaggi:<br><br>` +
      `• <strong>1. Controlla la cartella Spam / Posta indesiderata:</strong> molti provider (Gmail, Libero, Virgilio, Hotmail, ecc.) filtrano automaticamente i messaggi automatici della scuola; verifica anche la scheda <em>Promozioni</em> o <em>Aggiornamenti</em>.<br>` +
      `• <strong>2. Attendi i tempi tecnici di lavorazione:</strong> le richieste inviate tramite moduli online vengono esaminate dalla segreteria didattica e l'esito viene inviato all'indirizzo e-mail indicato nella domanda.<br>` +
      `• <strong>3. Verifica eventuali refusi o casella piena:</strong> assicurati che la casella non abbia esaurito lo spazio di archiviazione e che non ci siano spazi o errori di digitazione.<br>` +
      `• <strong>4. Contatta l'Ufficio Didattica (Alunni/Famiglie):</strong> per verifiche sull'anagrafica genitori/alunni puoi rivolgerti all'<strong>Uff. DIDATTICA</strong>.`
  }
];

function resolveFAQRapide37(rawQuery) {
  try {
    const q = arturoNormFAQ37(rawQuery);
    if (!q || q.length < 4) return null;

    // 1. Controllo prioritario su intenti naturali separati
    const intentId = arturoMatchIntentModuliStudenti37(q);
    if (intentId) {
      const intentItem = ARTURO_FAQ_RAPIDE_37.find(x => x.id === intentId);
      if (intentItem) return intentItem.risposta;
    }

    // 2. Controllo standard su frasiChiave e paroleChiave
    const queryTokens = new Set(q.split(" ").filter(w => w.length >= 2));
    let bestMatch = null;
    let bestScore = 0;

    for (const item of ARTURO_FAQ_RAPIDE_37) {
      let score = 0;

      if (Array.isArray(item.frasiChiave)) {
        for (const phrase of item.frasiChiave) {
          const normPhrase = arturoNormFAQ37(phrase);
          if (normPhrase && q.includes(normPhrase)) {
            score += 8;
          }
        }
      }

      let keywordHits = 0;
      if (Array.isArray(item.paroleChiave)) {
        for (const kw of item.paroleChiave) {
          const normKw = arturoNormFAQ37(kw);
          if (normKw && queryTokens.has(normKw)) {
            keywordHits++;
          }
        }
      }

      if (keywordHits >= 2) {
        score += keywordHits * 2;
      }

      if (score > bestScore) {
        bestScore = score;
        bestMatch = item;
      }
    }

    if (bestMatch && bestScore >= 4) {
      return bestMatch.risposta;
    }

    return null;
  } catch (err) {
    console.warn("Arturo SEZ-37 error:", err);
    return null;
  }
}

const _prevProcessQueryFAQ37 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply37 = resolveFAQRapide37(rawQuery);
    if (reply37) {
      rispondiBot(reply37);
      return;
    }
  }

  if (_prevProcessQueryFAQ37) {
    return await _prevProcessQueryFAQ37(query);
  }
};
// ============================================================================
// [SEZ-38-SCUOLA-FUTURA] ASSISTENZA PIATTAFORMA MIM "SCUOLA FUTURA" (PNRR)
// ⚠️ SOSTITUIRE INTERAMENTE IL VECCHIO BLOCCO [SEZ-38] IN script.js
// Architettura blindata:
// - Riconosce "scuola futura", "piattaforma futura", "portale futura" e 10 casistiche reali
// - Interviene SOLO se c'è ancoraggio certo a Scuola Futura/PNRR
// - Se ha dubbi o la domanda è fuori contesto, restituisce null (silenzio totale)
// ============================================================================
function arturoNormSF38(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’\/\-]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Motore semantico dedicato per capire le domande reali su Scuola Futura
function arturoMatchIntentSF38(q) {
  // 1. Disiscrizione / rinuncia / annullare iscrizione a un corso
  if (
    /\b(?:disiscriv\w*|annull\w*|cancell\w*|rinunci\w*|ritir\w*|togli\w*|elimin\w*|sbagli\w*)\b/.test(q) &&
    /\b(?:cors\w*|percors\w*|iscrizion\w*|candidatur\w*)\b/.test(q)
  ) {
    return "sf-disiscrizione-rinuncia";
  }

  // 2. Scaricare attestato / certificato (caso positivo: dove trovarlo)
  if (
    /\b(?:attestat\w*|certificat\w*|diplom\w*)\b/.test(q) &&
    !/\b(?:non\s+(?:lo\s+)?(?:trovo|vedo|riesco|compare|esce|arriva|c\s+e)|manca|problema|problemi|blocc\w*|non\s+completat\w*)\b/.test(q)
  ) {
    return "sf-scaricare-attestato";
  }

  // 3. Problemi attestato mancante / percorso non completato / frequenze / email @scuola.istruzione.it
  if (
    /\b(?:non\s+(?:lo\s+)?(?:trovo|vedo|riesco|compare|esce|arriva|funziona|fa)|manca|problema|problemi|blocc\w*|non\s+completat\w*|frequenza|percentuale|assenz\w*|notific\w*|mail|email)\b/.test(q) &&
    /\b(?:attestat\w*|certificat\w*|percors\w*|cors\w*|complet\w*|frequenza|mail|email|notific\w*|profil\w*)\b/.test(q)
  ) {
    return "sf-problemi-attestato-completamento";
  }

  // 4. Iscrizione e ricerca tramite ID percorso / codice corso
  if (
    /\b(?:id\s+(?:percorso|corso)|codice\s+(?:percorso|corso)|iscriv\w*|iscrizion\w*|candid\w*|cercar\w*|trovar\w*|inserir\w*|metter\w*|posti\s+esaurit\w*|tutti\s+i\s+percorsi)\b/.test(q)
  ) {
    return "sf-iscrizione-id-percorso";
  }

  // 5. Accesso / SPID / CIE / scelta profilo Utente Corsista
  if (
    /\b(?:acced\w*|accesso|login|entrar\w*|spid|cie\b|eidas|credenzial\w*|profil\w*|corsista)\b/.test(q)
  ) {
    return "sf-accesso-login-profilo";
  }

  // 6. Calendario lezioni, link videoconferenza (Meet/Zoom/Teams) e materiali del corso
  if (
    /\b(?:calendari\w*|lezione|lezioni|incontr\w*|date|quando\s+(?:inizia|sono|si\s+svolge)|link\s+(?:lezione|corso|meet|zoom|videoconferenza)|material\w*|slide|dispens\w*|registr\w*)\b/.test(q)
  ) {
    return "sf-calendario-link-materiali";
  }

  // 7. Valore legale, punteggio graduatorie e consegna attestato in segreteria
  if (
    /\b(?:punteggi\w*|graduatori\w*|valido|validita|vale|riconosciut\w*|fascicol\w*|segreteri\w*|consegnar\w*|inviar\w*|aggiornamento)\b/.test(q)
  ) {
    return "sf-validita-punteggio-segreteria";
  }

  // 8. Destinatari: docenti, neoassunti anno di prova, ATA, supplenti
  if (
    /\b(?:chi\s+puo|destinatar\w*|docent\w*|ata\b|amministrativ\w*|tecnic\w*|collaborator\w*|neoassunt\w*|anno\s+di\s+prova|ruolo|supplent\w*|tempo\s+determinato)\b/.test(q)
  ) {
    return "sf-destinatari-docenti-ata-neoassunti";
  }

  // 9. Costi, gratuità, MOOC, online vs presenza, livelli DigCompEdu
  if (
    /\b(?:cost\w*|gratuit\w*|gratis|pagament\w*|pagare|online|presenza|sincron\w*|asincron\w*|mooc|digcompedu|livell\w*)\b/.test(q)
  ) {
    return "sf-costi-modalita-svolgimento";
  }

  return null;
}

const ARTURO_FAQ_SCUOLA_FUTURA_38 = [
  {
    id: "sf-accesso-login-profilo",
    frasiChiave: [
      "come si accede a scuola futura",
      "come entrare su scuola futura",
      "non riesco ad entrare su scuola futura",
      "serve spid per scuola futura",
      "scelta profilo scuola futura",
      "utente corsista scuola futura",
      "accesso piattaforma futura"
    ],
    risposta:
      `🔐 <strong>Come accedere a Scuola Futura (Area Riservata)</strong><br><br>` +
      `1. Apri il portale ufficiale: 🔗 <a href="https://scuolafutura.pubblica.istruzione.it/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">scuolafutura.pubblica.istruzione.it</a><br>` +
      `2. Clicca su <strong>Accedi</strong> (in alto a destra) ed entra con identità digitale: <strong>SPID</strong>, <strong>CIE</strong> (Carta d'Identità Elettronica) o <strong>eIDAS</strong> (non esiste una password separata del sito).<br>` +
      `3. <strong>Scelta del profilo:</strong> se ti vengono proposti più profili (es. Docente, Tutor, Esperto), seleziona <strong>Utente Corsista</strong> per cercare i corsi, iscriverti e scaricare gli attestati.`
  },
  {
    id: "sf-iscrizione-id-percorso",
    frasiChiave: [
      "come mi iscrivo a un corso su scuola futura",
      "dove metto il codice del corso scuola futura",
      "dove inserisco id percorso",
      "cercare corso con id percorso",
      "come trovare un corso su scuola futura",
      "candidati al percorso scuola futura"
    ],
    risposta:
      `🔎 <strong>Come cercare un corso e iscriversi su Scuola Futura (ID Percorso)</strong><br><br>` +
      `1. Entra nell'Area Riservata di <a href="https://scuolafutura.pubblica.istruzione.it/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Scuola Futura</a> con <strong>SPID</strong> o <strong>CIE</strong> (profilo <em>Utente Corsista</em>).<br>` +
      `2. Clicca su <strong>"Tutti i percorsi"</strong> nel menu in alto.<br>` +
      `3. Nel campo di ricerca inserisci l'<strong>ID percorso</strong> (il codice numerico indicato nella circolare o locandina) oppure cerca per parola chiave o livello DigCompEdu.<br>` +
      `4. Apri la scheda del corso, verifica che sia in stato <strong>"Percorso aperto"</strong> e clicca su <strong>"Candidati"</strong>.<br><br>` +
      `<em>Nota:</em> una volta completata la candidatura, il corso compare nella tua area <strong>"I miei percorsi"</strong>.`
  },
  {
    id: "sf-disiscrizione-rinuncia",
    frasiChiave: [
      "mi sono iscritto per sbaglio su scuola futura",
      "come cancellare iscrizione scuola futura",
      "come annullare candidatura scuola futura",
      "disiscriversi da un corso scuola futura",
      "rinuncia corso scuola futura"
    ],
    risposta:
      `↩️ <strong>Annullare l'iscrizione / Rinuncia a un corso su Scuola Futura</strong><br><br>` +
      `• <strong>Se le iscrizioni sono ancora aperte (prima dell'avvio):</strong> entra in <strong>"I miei percorsi"</strong>, apri la scheda del corso e verifica se è attivo il pulsante per <strong>annullare la candidatura / rinunciare</strong>.<br>` +
      `• <strong>Se le iscrizioni sono già chiuse o il corso è avviato:</strong> il pulsante di rinuncia autonoma potrebbe non essere più visibile; in tal caso contatta la <strong>Scuola Polo / Ente organizzatore</strong> (i riferimenti sono indicati nella scheda del percorso) oppure chiedi supporto tramite l'area <strong>Assistenza</strong> di Scuola Futura.`
  },
  {
    id: "sf-scaricare-attestato",
    frasiChiave: [
      "dove trovo attestato scuola futura",
      "come scarico attestato scuola futura",
      "ho finito il corso su scuola futura dove prendo attestato",
      "scaricare certificato scuola futura",
      "attestato corso pnrr",
      "attestato piattaforma futura"
    ],
    risposta:
      `🎓 <strong>Come scaricare l'attestato su Scuola Futura</strong><br><br>` +
      `1. Accedi a <a href="https://scuolafutura.pubblica.istruzione.it/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Scuola Futura</a> con <strong>SPID</strong> o <strong>CIE</strong>.<br>` +
      `2. Apri la sezione <strong>"I miei percorsi"</strong>.<br>` +
      `3. Controlla che accanto al corso compaia lo stato <strong>"Percorso completato"</strong>.<br>` +
      `4. Clicca su <strong>"Scarica l'attestato"</strong> (a destra nella riga del percorso o dentro la scheda del corso) per salvare il file <strong>PDF</strong>.`
  },
  {
    id: "sf-problemi-attestato-completamento",
    frasiChiave: [
      "ho fatto il corso ma non trovo attestato scuola futura",
      "non mi fa scaricare attestato scuola futura",
      "percorso non completato scuola futura",
      "non arrivano mail da scuola futura",
      "non vedo attestato scuola futura"
    ],
    risposta:
      `🛠️ <strong>Attestato non ancora disponibile o percorso non completato</strong><br><br>` +
      `Se hai seguito il corso ma non vedi ancora l'attestato in <strong>"I miei percorsi"</strong>, controlla questi 4 aspetti:<br>` +
      `1. <strong>Frequenza e test finali:</strong> verifica di aver raggiunto la <strong>percentuale minima di ore</strong> richiesta e di aver compilato eventuali <strong>questionari di gradimento</strong> o test finali dentro la piattaforma.<br>` +
      `2. <strong>Chiusura registro da parte dell'ente:</strong> l'attestato viene generato solo dopo che la scuola polo o l'ente formatore ha chiuso formalmente il corso e validato le presenze.<br>` +
      `3. <strong>E-mail delle notifiche:</strong> gli avvisi automatici arrivano sulla casella ministeriale <strong>@scuola.istruzione.it</strong> (o sull'indirizzo registrato nel profilo).<br>` +
      `4. <strong>Ticket di supporto:</strong> se il corso risulta concluso da tempo ma bloccato, usa la funzione <strong>Assistenza</strong> dentro Scuola Futura indicando l'<strong>ID percorso</strong>.`
  },
  {
    id: "sf-calendario-link-materiali",
    frasiChiave: [
      "dove trovo il link della lezione su scuola futura",
      "calendario incontri scuola futura",
      "quando iniziano le lezioni del corso scuola futura",
      "dove sono le slide su scuola futura"
    ],
    risposta:
      `📅 <strong>Calendario lezioni, Link Videoconferenza e Materiali su Scuola Futura</strong><br><br>` +
      `• Accedi a <a href="https://scuolafutura.pubblica.istruzione.it/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Scuola Futura</a> ed entra in <strong>"I miei percorsi"</strong>.<br>` +
      `• Clicca sul titolo del corso a cui sei iscritto per aprire l'<strong>ambiente del percorso</strong>: all'interno trovi il <strong>calendario degli incontri</strong>, l'eventuale link per il collegamento online (Meet/Zoom/Teams) e la sezione <strong>Materiali / Risorse</strong> caricata dai formatori.`
  },
  {
    id: "sf-validita-punteggio-segreteria",
    frasiChiave: [
      "i corsi scuola futura danno punteggio",
      "attestato scuola futura vale per graduatorie",
      "devo consegnare attestato scuola futura in segreteria",
      "validita attestati scuola futura"
    ],
    risposta:
      `📋 <strong>Validità degli attestati Scuola Futura e consegna in Segreteria</strong><br><br>` +
      `• <strong>Riconoscimento ufficiale:</strong> gli attestati rilasciati da <strong>Scuola Futura</strong> sono certificati direttamente dal <strong>Ministero dell'Istruzione e del Merito</strong> nell'ambito della formazione PNRR.<br>` +
      `• <strong>Fascicolo personale:</strong> una volta scaricato il PDF, conservalo e trasmettilo all'<strong>Ufficio Personale</strong> secondo le modalità indicate nelle circolari interne dell'Istituto per l'inserimento nel fascicolo.<br>` +
      `• <strong>Valutazione ai fini delle graduatorie:</strong> l'eventuale valutazione nelle procedure di mobilità o aggiornamento graduatorie dipende sempre dalle tabelle titoli previste dallo specifico bando o ordinanza ministeriale vigente.`
  },
  {
    id: "sf-destinatari-docenti-ata-neoassunti",
    frasiChiave: [
      "scuola futura vale anche per ata",
      "laboratori neoassunti scuola futura",
      "anno di prova scuola futura",
      "supplenti possono usare scuola futura"
    ],
    risposta:
      `👥 <strong>Chi può iscriversi ai corsi su Scuola Futura</strong><br><br>` +
      `Possono accedere e iscriversi tutti i lavoratori della scuola in servizio (sia di <strong>ruolo</strong> sia con <strong>contratto a tempo determinato / supplenti</strong>):<br>` +
      `• <strong>Docenti</strong> di ogni ordine e grado, inclusi i docenti in <strong>anno di formazione e prova</strong> (per i laboratori formativi dedicati alla transizione digitale).<br>` +
      `• <strong>Personale ATA</strong> (DSGA, Assistenti Amministrativi, Assistenti Tecnici, Collaboratori Scolastici) nei corsi dedicati alla digitalizzazione amministrativa e tecnica.<br>` +
      `• <strong>Dirigenti Scolastici</strong> e figure di sistema.<br><br>` +
      `<em>Consiglio:</em> prima di candidarti, controlla sempre la voce <strong>"Destinatari"</strong> nella scheda del singolo corso.`
  },
  {
    id: "sf-costi-modalita-svolgimento",
    frasiChiave: [
      "i corsi su scuola futura sono gratis",
      "quanto costano i corsi scuola futura",
      "corsi mooc scuola futura",
      "livelli digcompedu scuola futura"
    ],
    risposta:
      `💡 <strong>Costi, Modalità e Livelli dei corsi su Scuola Futura</strong><br><br>` +
      `• <strong>100% Gratuiti:</strong> tutti i corsi su Scuola Futura sono finanziati dal <strong>PNRR</strong> e non prevedono alcun costo per docenti e personale ATA.<br>` +
      `• <strong>Modalità:</strong> puoi scegliere tra corsi <strong>in presenza</strong>, <strong>online in diretta (sincroni)</strong> oppure <strong>MOOC / asincroni</strong> da seguire nei tuoi orari.<br>` +
      `• <strong>Livelli DigCompEdu:</strong> i percorsi sono organizzati per livello di competenza digitale (da base <em>A1/A2</em> ad avanzato <em>C1/C2</em>) e per area tematica (AI a scuola, STEM, didattica digitale, amministrazione digitale).`
  },
  {
    id: "sf-panoramica-generale",
    frasiChiave: [
      "cos e scuola futura",
      "che cos e scuola futura",
      "cosa e scuola futura",
      "come funziona scuola futura",
      "come funziona piattaforma futura",
      "a cosa serve scuola futura",
      "a cosa serve piattaforma futura",
      "piattaforma scuola futura",
      "piattaforma futura",
      "portale futura",
      "link scuola futura",
      "sito scuola futura",
      "scuola futura"
    ],
    risposta:
      `🚀 <strong>Piattaforma MIM "Scuola Futura" (Formazione PNRR)</strong><br><br>` +
      `<strong>Scuola Futura</strong> è il portale ufficiale del Ministero dell'Istruzione e del Merito dedicato alla formazione gratuita di <strong>Docenti, Personale ATA e Dirigenti Scolastici</strong>.<br><br>` +
      `🔗 <strong>Portale ufficiale:</strong> <a href="https://scuolafutura.pubblica.istruzione.it/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">https://scuolafutura.pubblica.istruzione.it/</a><br><br>` +
      `<strong>Operazioni principali:</strong><br>` +
      `• <strong>Accesso:</strong> con <strong>SPID</strong> o <strong>CIE</strong> (profilo <em>Utente Corsista</em>).<br>` +
      `• <strong>Iscrizione:</strong> sezione <em>"Tutti i percorsi"</em> (ricerca per <strong>ID percorso</strong> o parola chiave).<br>` +
      `• <strong>Attestati PDF:</strong> sezione <em>"I miei percorsi"</em> al termine del corso.`
  }
];

function resolveScuolaFutura38(rawQuery) {
  try {
    const q = arturoNormSF38(rawQuery);
    if (!q || q.length < 4) return null;

    // 1. ANCORAGGIO OBBLIGATORIO A SCUOLA FUTURA / PIATTAFORMA FUTURA / PNRR
    const hasExplicitSFName =
      /\b(?:scuola|piattaforma|portale)\s*futura\b|\bscuolafutura\b/.test(q) ||
      (/\bfutura\b/.test(q) &&
        /\b(?:mim|pnrr|cors\w*|percors\w*|attestat\w*|spid|cie|acced\w*|entrar\w*|iscriv\w*|iscrizion\w*|formazion\w*|sito|link|funzion\w*)\b/.test(q));

    const hasSpecificSFTerm =
      /\bid\s+(?:percorso|corso)\b/.test(q) ||
      /\bdigcompedu\b/.test(q) ||
      /\bdm\s*6[56]\b/.test(q) ||
      (/\bpnrr\b/.test(q) && /\b(?:cors\w*|percors\w*|attestat\w*|formazion\w*)\b/.test(q));

    if (!hasExplicitSFName && !hasSpecificSFTerm) {
      return null;
    }

    // 2. GUARDIA ANTI-CONFLITTO CON ALTRE SEZIONI DELL'ISTITUTO
    const isOtherDomain = /\b(?:argo|teams|office|nulla\s+osta|recuper\w*\s+or[ae]|terza\s+fascia|codice\s+fiscale)\b/.test(q);
    if (isOtherDomain && !hasExplicitSFName) {
      return null;
    }

    // 3. Ricerca intento specifico tramite regole semantiche
    const matchedId = arturoMatchIntentSF38(q);
    if (matchedId) {
      const found = ARTURO_FAQ_SCUOLA_FUTURA_38.find(item => item.id === matchedId);
      if (found) return found.risposta;
    }

    // 4. Ricerca per frase esatta
    for (const item of ARTURO_FAQ_SCUOLA_FUTURA_38) {
      if (Array.isArray(item.frasiChiave)) {
        for (const phrase of item.frasiChiave) {
          const normP = arturoNormSF38(phrase);
          if (normP && q.includes(normP)) {
            return item.risposta;
          }
        }
      }
    }

    // 5. Fallback prudente per richieste brevi esplicite
    const words = q.split(" ").filter(Boolean);
    if (hasExplicitSFName && words.length <= 4) {
      const overview = ARTURO_FAQ_SCUOLA_FUTURA_38.find(item => item.id === "sf-panoramica-generale");
      if (overview) return overview.risposta;
    }

    return null;
  } catch (err) {
    console.warn("Arturo SEZ-38 Scuola Futura error:", err);
    return null;
  }
}

const _prevProcessQuerySF38 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply38 = resolveScuolaFutura38(rawQuery);
    if (reply38) {
      rispondiBot(reply38);
      return;
    }
  }

  if (_prevProcessQuerySF38) {
    return await _prevProcessQuerySF38(query);
  }
};
// ============================================================================
// [SEZ-39-SCUOLE-GREEN] ACCORDO NAZIONALE RETE SCUOLE "GREEN"
// ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-38])
// Basato esclusivamente sul Protocollo Rete Nazionale Scuole "Green" (05/12/2019)
// e sul PDF istituzionale dell'IIS "A. Checchi".
// ============================================================================
function arturoNormSG39(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’\/\-]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const PDF_SCUOLE_GREEN_URL =
  "https://www.istitutochecchi.edu.it/download/818/scuole-green/3299/accordo-nazionale-della-rete-scuole-green.pdf";

function arturoLinkPdfSG39(label) {
  const text = label || "Scarica l'Accordo Nazionale Rete Scuole \"Green\" (PDF)";
  return `<a href="${PDF_SCUOLE_GREEN_URL}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">${text}</a>`;
}

function arturoMatchIntentSG39(q) {
  // 1. Logo della rete, uso su sito e carta intestata
  if (/\b(?:logo|stemma|marchio|carta\s+intestata|pubblicar\w*\s+sul\s+sito)\b/.test(q)) {
    return "sg-logo-utilizzo";
  }

  // 2. Obiettivi, Agenda 2030, plastica, riciclo, formazione e attività didattiche
  if (
    /\b(?:obiettiv\w*|agenda\s+2030|sviluppo\s+sostenibil\w*|ecosistem\w*|plastic\w*|raccolta\s+differenziat\w*|ricicl\w*|cambiament\w*\s+climatic\w*|attivita|didattic\w*|formazion\w*\s+docent\w*|conferenz\w*|mostr\w*|ict|itc)\b/.test(q)
  ) {
    return "sg-obiettivi-e-attivita";
  }

  // 3. Organi della rete: capofila, Consiglio di rete, Assemblea generale, Conferenza DDSS
  if (
    /\b(?:capofila|consiglio\s+di\s+rete|assemblea\s+general\w*|conferenz\w*\s+dei\s+dirigent\w*|organ\w*|referent\w*\s+provincial\w*|maggioranz\w*|due\s+terz\w*|21\s+rappresentant\w*|socrate|orazio|fontana)\b/.test(q)
  ) {
    return "sg-organizzazione-e-organi";
  }

  // 4. Adesione, recesso, durata, rinnovo triennale e sostituzione rappresentanti
  if (
    /\b(?:adesion\w*|aderir\w*|recess\w*|uscir\w*|lasciar\w*|durat\w*|validit\w*|scadenz\w*|rinnov\w*|triennal\w*|sostituzion\w*|avvicendament\w*|deliber\w*)\b/.test(q)
  ) {
    return "sg-adesione-recesso-durata";
  }

  // 5. Risorse professionali/finanziarie, sito web della rete e trasparenza / accesso agli atti
  if (
    /\b(?:risors\w*|finanziar\w*|profession\w*|sito\s+web|trasparenz\w*|accesso\s+agli\s+atti|241\s*1990|352|ptof|275\s*99)\b/.test(q)
  ) {
    return "sg-risorse-trasparenza-normativa";
  }

  // 6. Download diretto del PDF / accordo
  if (/\b(?:pdf|scaric\w*|document\w*|testo\s+dell\s+accord\w*|protocollo|data\s+dell\s+accord\w*|5\s+dicembre\s+2019)\b/.test(q)) {
    return "sg-documento-pdf";
  }

  return null;
}

const ARTURO_FAQ_SCUOLE_GREEN_39 = [
  {
    id: "sg-panoramica",
    frasiChiave: [
      "rete scuole green",
      "scuole green",
      "accordo scuole green",
      "protocollo scuole green",
      "cosa e la rete scuole green",
      "cos e scuole green"
    ],
    risposta:
      `🌿 <strong>Rete Nazionale Scuole "Green"</strong><br><br>` +
      `È il collegamento in rete tra Istituzioni Scolastiche costituito tramite Protocollo di Intesa (sottoscritto il <strong>5 dicembre 2019</strong> ai sensi dell'art. 7 del <strong>DPR 275/99</strong>) per promuovere lo sviluppo sostenibile, il rispetto dell'ecosistema e i <strong>17 obiettivi dell'Agenda 2030</strong>.<br><br>` +
      `📄 <strong>Documento ufficiale:</strong> ${arturoLinkPdfSG39("Accordo Nazionale Rete Scuole \"Green\" (PDF)")}`
  },
  {
    id: "sg-documento-pdf",
    frasiChiave: [
      "scarica accordo scuole green",
      "pdf scuole green",
      "protocollo di intesa scuole green",
      "quando e stato firmato accordo scuole green"
    ],
    risposta:
      `📄 <strong>Accordo Nazionale Rete Scuole "Green" (PDF)</strong><br><br>` +
      `Il protocollo di intesa è stato stipulato a <strong>Roma il 5 dicembre 2019</strong> tra le Istituzioni Scolastiche aderenti.<br><br>` +
      `🔗 ${arturoLinkPdfSG39("Apri o scarica il PDF ufficiale dell'Accordo")}`
  },
  {
    id: "sg-obiettivi-e-attivita",
    frasiChiave: [
      "obiettivi scuole green",
      "agenda 2030 scuole green",
      "attivita scuole green",
      "plastica e riciclo scuole green",
      "formazione docenti scuole green"
    ],
    risposta:
      `♻️ <strong>Obiettivi e Attività della Rete Scuole "Green" (Art. 2)</strong><br><br>` +
      `L'intesa promuove uno sviluppo sostenibile coerente con i <strong>17 obiettivi dell'Agenda 2030</strong> e con il <strong>PTOF</strong> delle scuole aderenti:<br>` +
      `• <strong>Pratiche quotidiane con gli studenti:</strong> sensibilizzazione concreta su limitazione della plastica, raccolta differenziata, riciclo e contrasto ai cambiamenti climatici.<br>` +
      `• <strong>Didattica e divulgazione:</strong> condivisione di pratiche didattiche innovative, incontri con esperti ecologici e climatologici, mostre, conferenze e collaborazioni con enti/associazioni.<br>` +
      `• <strong>Formazione e materiali:</strong> formazione docenti, scambio metodologico (anche con l'uso delle ICT) e produzione/condivisione di materiali didattici per la rete.<br><br>` +
      `📄 ${arturoLinkPdfSG39("Consulta il testo completo (PDF)")}`
  },
  {
    id: "sg-logo-utilizzo",
    frasiChiave: [
      "logo scuole green",
      "usare il logo scuole green",
      "carta intestata scuole green",
      "logo sul sito scuole green"
    ],
    risposta:
      `🏷️ <strong>Utilizzo del Logo della Rete Scuole "Green" (Art. 1)</strong><br><br>` +
      `Le scuole che stipulano il protocollo sono autorizzate a utilizzare il <strong>logo della Rete Nazionale Scuole "Green"</strong> per finalità coerenti con la rete stessa, includendo la pubblicazione sul <strong>sito istituzionale</strong> e l'impiego nella <strong>carta intestata</strong>.<br><br>` +
      `📄 ${arturoLinkPdfSG39("Verifica l'Art. 1 nel PDF dell'Accordo")}`
  },
  {
    id: "sg-organizzazione-e-organi",
    frasiChiave: [
      "scuole capofila scuole green",
      "consiglio di rete scuole green",
      "assemblea generale scuole green",
      "conferenza dirigenti scolastici scuole green",
      "organi rete scuole green"
    ],
    risposta:
      `🏛️ <strong>Organizzazione e Organi della Rete (Art. 3)</strong><br><br>` +
      `• <strong>Scuole capofila promotrici:</strong> Liceo Ginnasio Statale "Orazio" (Roma), Liceo Classico Statale "Socrate" (Roma) e Istituto Comprensivo "L. Fontana" (Roma).<br>` +
      `• <strong>Conferenza dei Dirigenti Scolastici:</strong> convocata periodicamente con cadenza annuale (opera anche come conferenza di servizi ai sensi dell'art. 14 L. 241/1990 e DPR 275/1999).<br>` +
      `• <strong>Consiglio di rete:</strong> presieduto dai DDSS delle scuole capofila con <strong>21 Dirigenti Scolastici</strong> (uno per regione) designati nella Conferenza; elabora proposte su risorse, indirizzi e nuove adesioni.<br>` +
      `• <strong>Assemblea generale:</strong> composta dai referenti provinciali più 2 DS per provincia (almeno uno di istituto comprensivo), convocata annualmente (o in via straordinaria) per approvare il <em>Piano annuale delle attività</em>.<br><br>` +
      `<em>Quorum:</em> sedute valide con almeno i <strong>due terzi</strong> dei membri e decisioni a <strong>maggioranza assoluta</strong>.<br><br>` +
      `📄 ${arturoLinkPdfSG39("Consulta l'Art. 3 nel PDF dell'Accordo")}`
  },
  {
    id: "sg-adesione-recesso-durata",
    frasiChiave: [
      "come aderire a scuole green",
      "recesso scuole green",
      "durata accordo scuole green",
      "rinnovo scuole green",
      "sostituzione rappresentanti scuole green"
    ],
    risposta:
      `📆 <strong>Adesione, Recesso, Durata e Rinnovo (Art. 3 e Art. 5)</strong><br><br>` +
      `• <strong>Adesione e recesso:</strong> possibili tramite <strong>richiesta scritta</strong> inoltrata alle scuole capofila (previa delibera dei competenti organi collegiali per l'adesione).<br>` +
      `• <strong>Durata e rinnovo:</strong> l'accordo ha validità dalla sottoscrizione fino a eventuale richiesta di recesso, con <strong>rinnovo tacito a cadenza triennale</strong>.<br>` +
      `• <strong>Durata organi:</strong> <em>Conferenza dei dirigenti scolastici</em> e <em>Assemblea generale</em> per tutta la durata della rete; <em>Consiglio di rete</em> a <strong>cadenza triennale</strong> (con possibilità per scuole/enti di sostituire i propri rappresentanti dandone comunicazione alla scuola capofila).<br><br>` +
      `📄 ${arturoLinkPdfSG39("Scarica l'Accordo completo (PDF)")}`
  },
  {
    id: "sg-risorse-trasparenza-normativa",
    frasiChiave: [
      "risorse finanziarie scuole green",
      "trasparenza scuole green",
      "accesso agli atti scuole green",
      "sito web rete scuole green"
    ],
    risposta:
      `⚖️ <strong>Risorse, Sito Web, Trasparenza e Accesso agli Atti (Art. 4 e Art. 6)</strong><br><br>` +
      `• <strong>Risorse:</strong> ogni scuola mette a disposizione personale e professionalità secondo disponibilità e conformità al proprio <strong>PTOF</strong>; enti pubblici e privati possono erogare risorse finanziarie per iniziative comuni (eventi, convegni).<br>` +
      `• <strong>Strumenti e sito web:</strong> è prevista la creazione di un <strong>sito web</strong> per conservare e condividere documentazione e materiali prodotti.<br>` +
      `• <strong>Trasparenza e accesso:</strong> le scuole capofila assumono obblighi di trasparenza e pubblicità su azioni e risorse; resta fermo il diritto di accesso agli atti ai sensi della <strong>L. 241/1990</strong> (e ss.mm.ii., L. 15/2005) e del <strong>DPR 352/1992</strong>.<br><br>` +
      `📄 ${arturoLinkPdfSG39("Apri il PDF ufficiale dell'Accordo")}`
  }
];

function resolveScuoleGreen39(rawQuery) {
  try {
    const q = arturoNormSG39(rawQuery);
    if (!q || q.length < 4) return null;

    // 1. Ancoraggio obbligatorio alla Rete Scuole Green / Accordo Green / Agenda 2030 in rete scolastica
    const hasExplicitGreen =
      /\bscuol\w*\s+green\b/.test(q) ||
      /\brete\s+green\b/.test(q) ||
      /\baccord\w*\s+green\b/.test(q) ||
      /\bconsiglio\s+di\s+rete\b/.test(q) ||
      (/\bagenda\s+2030\b/.test(q) && /\b(?:scuol\w*|rete|green|ambient\w*|sostenibil\w*)\b/.test(q));

    if (!hasExplicitGreen) {
      return null;
    }

    // 2. Guardia anti-conflitto con altri sistemi dell'Istituto
    const isOtherDomain = /\b(?:argo|teams|office|scuola\s+futura|pnrr|nulla\s+osta|recuper\w*\s+or[ae]|terza\s+fascia|orari\w*\s+uffici\w*|segreteria)\b/.test(q);
    if (isOtherDomain && !/\bscuol\w*\s+green\b|\brete\s+green\b/.test(q)) {
      return null;
    }

    // 3. Ricerca intento specifico
    const matchedId = arturoMatchIntentSG39(q);
    if (matchedId) {
      const found = ARTURO_FAQ_SCUOLE_GREEN_39.find(item => item.id === matchedId);
      if (found) return found.risposta;
    }

    // 4. Ricerca per frase chiave
    for (const item of ARTURO_FAQ_SCUOLE_GREEN_39) {
      if (Array.isArray(item.frasiChiave)) {
        for (const phrase of item.frasiChiave) {
          const normP = arturoNormSG39(phrase);
          if (normP && q.includes(normP)) {
            return item.risposta;
          }
        }
      }
    }

    // 5. Fallback prudente solo per query brevi esplicite su Scuole Green
    const words = q.split(" ").filter(Boolean);
    if (hasExplicitGreen && words.length <= 4) {
      const overview = ARTURO_FAQ_SCUOLE_GREEN_39.find(item => item.id === "sg-panoramica");
      if (overview) return overview.risposta;
    }

    return null;
  } catch (err) {
    console.warn("Arturo SEZ-39 Scuole Green error:", err);
    return null;
  }
}

const _prevProcessQuerySG39 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply39 = resolveScuoleGreen39(rawQuery);
    if (reply39) {
      rispondiBot(reply39);
      return;
    }
  }

  if (_prevProcessQuerySG39) {
    return await _prevProcessQuerySG39(query);
  }
};
// ============================================================================
// [SEZ-40-BIBLIOTECA-DIGITALE-MLOL] BIBLIOTECA DIGITALE "MLOL SCUOLA"
// ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-39])
// Logica prudente: interviene SOLO su richieste relative a MLOL / Biblioteca Digitale /
// MediaLibrary / Prestito digitale e NON interferisce con password Office/Argo.
// ============================================================================
function arturoNormMLOL40(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’\/\-]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const MLOL_PORTALE_URL = "https://scuola.medialibrary.it/";
const MLOL_GUIDA_CREDENZIALI_PDF =
  "https://www.istitutochecchi.edu.it/download/812/mlol/5488/guida-per-ottenere-credenziali-mlol-scuola.pdf";
const MLOL_GUIDA_UTENTE_PDF =
  "https://www.istitutochecchi.edu.it/download/812/mlol/3277/mlol-scuola-guida-utente.pdf";

function arturoLinkMLOL40(url, label) {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">${label}</a>`;
}

function arturoMatchIntentMLOL40(q) {
  // 1. Ottenere, attivare o recuperare credenziali MLOL (Ente CHECCHI + @istitutochecchi.edu.it)
  if (
    /\b(?:credenzial\w*|password|pass|account|attiv\w*|otten\w*|richied\w*|recuper\w*|dimenticat\w*|ente|checchi|mail\s+istituzional\w*|primo\s+accesso|registr\w*)\b/.test(q)
  ) {
    return "mlol-credenziali";
  }

  // 2. Guide PDF da scaricare (guida utente e guida credenziali)
  if (
    /\b(?:guid\w*|manual\w*|pdf|istruzion\w*|scaric\w*|tutorial)\b/.test(q)
  ) {
    return "mlol-guide-pdf";
  }

  // 3. Come accedere / link al portale MLOL Scuola
  if (
    /\b(?:acced\w*|accesso|login|entrar\w*|link|sito|portale|piattaforma|indirizzo\s+web)\b/.test(q)
  ) {
    return "mlol-accesso-portale";
  }

  // 4. Risorse disponibili: ebook, audiolibri, edicola, quotidiani, prestito digitale
  if (
    /\b(?:ebook|e\s+book|libri|libro|audiolibr\w*|edicol\w*|quotidian\w*|rivist\w*|prestit\w*|catalog\w*|legger\w*|ascoltar\w*|open)\b/.test(q)
  ) {
    return "mlol-risorse-prestito";
  }

  // 5. Problemi di accesso / mail non riconosciuta / supporto
  if (
    /\b(?:problem\w*|non\s+(?:riesco|funziona|entra|arriva|trovo)|errore|blocc\w*|aiut\w*|assistenza)\b/.test(q)
  ) {
    return "mlol-problemi-supporto";
  }

  return null;
}

const ARTURO_FAQ_MLOL_40 = [
  {
    id: "mlol-credenziali",
    frasiChiave: [
      "credenziali mlol",
      "ottenere credenziali mlol",
      "password mlol",
      "recupero password mlol",
      "credenziali biblioteca digitale",
      "primo accesso mlol",
      "ente mlol checchi"
    ],
    risposta:
      `🔑 <strong>Come ottenere o recuperare le credenziali MLOL Scuola</strong><br><br>` +
      `Per attivare il tuo account o recuperare la password sulla biblioteca digitale <strong>MLOL Scuola</strong>:<br>` +
      `1. Vai sul portale: 🔗 ${arturoLinkMLOL40(MLOL_PORTALE_URL, "scuola.medialibrary.it")}<br>` +
      `2. Clicca su <strong>"Hai dimenticato le credenziali di accesso?"</strong><br>` +
      `3. Compila i campi richiesti inserendo esattamente:<br>` +
      `   • <strong>ENTE:</strong> <code>CHECCHI</code><br>` +
      `   • <strong>MAIL ISTITUZIONALE:</strong> <code>nome.cognome@istitutochecchi.edu.it</code><br>` +
      `4. Segui le istruzioni che riceverai nella tua casella istituzionale per impostare la password.<br><br>` +
      `📄 <strong>Guida illustrata:</strong> ${arturoLinkMLOL40(MLOL_GUIDA_CREDENZIALI_PDF, "Scarica la Guida per ottenere credenziali MLOL Scuola (PDF)")}`
  },
  {
    id: "mlol-guide-pdf",
    frasiChiave: [
      "guida mlol",
      "guide mlol",
      "manuale mlol",
      "pdf mlol",
      "guida biblioteca digitale",
      "istruzioni mlol"
    ],
    risposta:
      `📄 <strong>Guide ufficiali PDF — Biblioteca Digitale MLOL Scuola</strong><br><br>` +
      `Puoi scaricare direttamente le due guide pubblicate sul sito dell'Istituto:<br>` +
      `• 🔑 ${arturoLinkMLOL40(MLOL_GUIDA_CREDENZIALI_PDF, "Guida per ottenere credenziali MLOL Scuola (PDF)")}<br>` +
      `• 📖 ${arturoLinkMLOL40(MLOL_GUIDA_UTENTE_PDF, "MLOL Scuola – Guida utente completa (PDF)")}<br><br>` +
      `🔗 <strong>Portale di accesso:</strong> ${arturoLinkMLOL40(MLOL_PORTALE_URL, "scuola.medialibrary.it")}`
  },
  {
    id: "mlol-accesso-portale",
    frasiChiave: [
      "accedere a mlol",
      "accesso mlol",
      "link mlol",
      "sito mlol",
      "portale mlol",
      "entrare nella biblioteca digitale"
    ],
    risposta:
      `🌐 <strong>Accesso alla Biblioteca Digitale MLOL Scuola</strong><br><br>` +
      `1. Apri il portale ufficiale: 🔗 ${arturoLinkMLOL40(MLOL_PORTALE_URL, "https://scuola.medialibrary.it/")}<br>` +
      `2. Seleziona l'ente <strong>CHECCHI</strong> e inserisci le tue credenziali personali (associate alla mail <code>nome.cognome@istitutochecchi.edu.it</code>).<br>` +
      `3. Se non hai ancora attivato le credenziali, clicca su <strong>"Hai dimenticato le credenziali di accesso?"</strong> oppure consulta la guida:<br>` +
      `   📄 ${arturoLinkMLOL40(MLOL_GUIDA_CREDENZIALI_PDF, "Guida per ottenere credenziali MLOL Scuola (PDF)")}`
  },
  {
    id: "mlol-risorse-prestito",
    frasiChiave: [
      "cosa c e su mlol",
      "prestito ebook mlol",
      "audiolibri mlol",
      "edicola mlol",
      "quotidiani mlol",
      "come prendere in prestito un libro su mlol"
    ],
    risposta:
      `📚 <strong>Cosa offre la Biblioteca Digitale MLOL Scuola</strong><br><br>` +
      `Attraverso ${arturoLinkMLOL40(MLOL_PORTALE_URL, "MLOL Scuola")} puoi consultare gratuitamente da PC, tablet o smartphone:<br>` +
      `• <strong>E-book in prestito digitale:</strong> narrativa, saggistica e testi di studio.<br>` +
      `• <strong>Edicola digitale:</strong> quotidiani e periodici nazionali e internazionali sfogliabili online.<br>` +
      `• <strong>Audiolibri e risorse Open:</strong> audiolibri in streaming/download e migliaia di risorse educative ad accesso libero.<br><br>` +
      `📖 <strong>Per tutti i dettagli sul prestito e la lettura:</strong> ${arturoLinkMLOL40(MLOL_GUIDA_UTENTE_PDF, "Scarica MLOL Scuola – Guida utente (PDF)")}`
  },
  {
    id: "mlol-problemi-supporto",
    frasiChiave: [
      "non riesco ad accedere a mlol",
      "problemi mlol",
      "non mi arrivano le credenziali mlol",
      "errore accesso biblioteca digitale"
    ],
    risposta:
      `🛠️ <strong>Problemi di accesso a MLOL Scuola</strong><br><br>` +
      `Se non riesci ad entrare su ${arturoLinkMLOL40(MLOL_PORTALE_URL, "scuola.medialibrary.it")}, verifica questi punti:<br>` +
      `1. <strong>Ente selezionato:</strong> assicurati di aver indicato <strong>CHECCHI</strong>.<br>` +
      `2. <strong>Mail istituzionale:</strong> usa il tuo indirizzo <code>nome.cognome@istitutochecchi.edu.it</code> e controlla anche la cartella <em>Posta indesiderata / Spam</em> su Outlook dopo aver cliccato su <em>"Hai dimenticato le credenziali di accesso?"</em>.<br>` +
      `3. <strong>Guide passo-passo:</strong><br>` +
      `   • 📄 ${arturoLinkMLOL40(MLOL_GUIDA_CREDENZIALI_PDF, "Guida per ottenere credenziali MLOL Scuola (PDF)")}<br>` +
      `   • 📖 ${arturoLinkMLOL40(MLOL_GUIDA_UTENTE_PDF, "MLOL Scuola – Guida utente (PDF)")}`
  },
  {
    id: "mlol-panoramica",
    frasiChiave: [
      "biblioteca digitale",
      "mlol",
      "mlol scuola",
      "medialibrary",
      "cos e mlol",
      "cosa e la biblioteca digitale"
    ],
    risposta:
      `📚 <strong>Biblioteca Digitale dell'Istituto — MLOL Scuola (MediaLibraryOnLine)</strong><br><br>` +
      `<strong>MLOL Scuola</strong> è la biblioteca digitale gratuita dell'I.I.S. "A. Checchi" per accedere a e-book, audiolibri, quotidiani e risorse digitali.<br><br>` +
      `🔗 <strong>Portale ufficiale:</strong> ${arturoLinkMLOL40(MLOL_PORTALE_URL, "https://scuola.medialibrary.it/")}<br><br>` +
      `🔑 <strong>Come ottenere le credenziali (primo accesso / recupero):</strong><br>` +
      `Clicca su <em>"Hai dimenticato le credenziali di accesso?"</em> e inserisci <strong>ENTE:</strong> <code>CHECCHI</code> + <strong>MAIL ISTITUZIONALE:</strong> <code>nome.cognome@istitutochecchi.edu.it</code>.<br><br>` +
      `📄 <strong>Guide scaricabili (PDF):</strong><br>` +
      `• ${arturoLinkMLOL40(MLOL_GUIDA_CREDENZIALI_PDF, "Guida per ottenere credenziali MLOL Scuola (PDF)")}<br>` +
      `• ${arturoLinkMLOL40(MLOL_GUIDA_UTENTE_PDF, "MLOL Scuola – Guida utente (PDF)")}`
  }
];

function resolveBibliotecaDigitaleMLOL40(rawQuery) {
  try {
    const q = arturoNormMLOL40(rawQuery);
    if (!q || q.length < 4) return null;

    // 1. ANCORAGGIO OBBLIGATORIO A MLOL / BIBLIOTECA DIGITALE / MEDIALIBRARY:
    // Se la query parla solo di "credenziali", "password" o "mail istituzionale" SENZA nominare MLOL o la biblioteca,
    // restituisce null così non entra in conflitto con i moduli password Office/Argo!
    const hasExplicitMLOL =
      /\bmlol\b/.test(q) ||
      /\bmedialibrary\b/.test(q) ||
      /\bmedia\s+library\b/.test(q) ||
      /\bbibliotec\w*\s+digital\w*\b/.test(q) ||
      (/\bbibliotec\w*\b/.test(q) && /\b(?:online|scuola|ebook|prestit\w*|credenzial\w*|acced\w*|guid\w*)\b/.test(q)) ||
      /\b(?:ebook|e\s+book|audiolibr\w*|edicola\s+digital\w*)\b/.test(q);

    if (!hasExplicitMLOL) {
      return null;
    }

    // 2. Guardia anti-conflitto con altri portali
    const isOtherDomain = /\b(?:argo|teams|office|scuola\s+futura|scuol\w*\s+green|nulla\s+osta|recuper\w*\s+or[ae]|terza\s+fascia)\b/.test(q);
    if (isOtherDomain && !/\bmlol\b|\bmedialibrary\b|\bbibliotec\w*\s+digital\w*\b/.test(q)) {
      return null;
    }

    // 3. Ricerca intento specifico
    const matchedId = arturoMatchIntentMLOL40(q);
    if (matchedId) {
      const found = ARTURO_FAQ_MLOL_40.find(item => item.id === matchedId);
      if (found) return found.risposta;
    }

    // 4. Ricerca per frase chiave
    for (const item of ARTURO_FAQ_MLOL_40) {
      if (Array.isArray(item.frasiChiave)) {
        for (const phrase of item.frasiChiave) {
          const normP = arturoNormMLOL40(phrase);
          if (normP && q.includes(normP)) {
            return item.risposta;
          }
        }
      }
    }

    // 5. Fallback prudente solo per richieste brevi esplicite su MLOL / biblioteca digitale
    const words = q.split(" ").filter(Boolean);
    if (hasExplicitMLOL && words.length <= 4) {
      const overview = ARTURO_FAQ_MLOL_40.find(item => item.id === "mlol-panoramica");
      if (overview) return overview.risposta;
    }

    return null;
  } catch (err) {
    console.warn("Arturo SEZ-40 MLOL error:", err);
    return null;
  }
}

const _prevProcessQueryMLOL40 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply40 = resolveBibliotecaDigitaleMLOL40(rawQuery);
    if (reply40) {
      rispondiBot(reply40);
      return;
    }
  }

  if (_prevProcessQueryMLOL40) {
    return await _prevProcessQueryMLOL40(query);
  }
};
// ============================================================================
// [SEZ-41-ARGO-PFI] PROGETTO FORMATIVO INDIVIDUALE (ARGO PFI)
// ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-40])
// Interviene SOLO su richieste che menzionano esplicitamente PFI o
// Progetto/Piano Formativo Individuale, senza interferire con Argo/didUP generico.
// ============================================================================
function arturoNormPFI41(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’\/\-]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const ARGO_PFI_PORTALE_URL = "https://www.portaleargo.it/argopfi/";
const CHECCHI_PFI_SERVIZIO_URL = "https://www.istitutochecchi.edu.it/servizio/argo-pfi/";

function arturoLinkPFI41(url, label) {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">${label}</a>`;
}

function arturoMatchIntentPFI41(q) {
  // 1. Tutor, compilazione, revisioni, allegati (PDP/PEI/UdA) e rendicontazione
  if (
    /\b(?:tutor|compil\w*|revision\w*|aggiornar\w*|allegat\w*|pdp|pei|uda|bilancio|ore|personalizzazion\w*|pdf|odt)\b/.test(q)
  ) {
    return "pfi-compilazione-tutor";
  }

  // 2. Approvazione Consiglio di Classe, visione famiglie (didUP Famiglia) e conservazione Gecodoc
  if (
    /\b(?:approva\w*|cdc|consiglio\s+di\s+classe|famigl\w*|genitor\w*|alunn\w*|didup|vist\w*|conservazion\w*|gecodoc|31\s+gennaio|scrutin\w*)\b/.test(q)
  ) {
    return "pfi-approvazione-famiglie-gecodoc";
  }

  // 3. Accesso, abilitazioni, link e pagina servizio Checchi
  if (
    /\b(?:acced\w*|accesso|login|entrar\w*|link|sito|portale|abilitazion\w*|utenz\w*|credenzial\w*)\b/.test(q)
  ) {
    return "pfi-accesso-link";
  }

  return null;
}

const ARTURO_FAQ_ARGO_PFI_41 = [
  {
    id: "pfi-compilazione-tutor",
    frasiChiave: [
      "compilare argo pfi",
      "tutor pfi",
      "revisione pfi",
      "allegati pfi",
      "come funziona argo pfi"
    ],
    risposta:
      `📝 <strong>Compilazione, Tutor e Revisioni su Argo PFI</strong><br><br>` +
      `<strong>Argo PFI</strong> gestisce il <strong>Progetto Formativo Individuale</strong> dello studente (dati anagrafici, bilancio personale, personalizzazione degli apprendimenti, valutazioni e allegati come PDP, PEI o UdA).<br><br>` +
      `• <strong>Docenti Tutor:</strong> compilano, aggiornano e revisionano il PFI assegnato all'alunno (anche in vista degli scrutini), generando il documento in formato <strong>PDF/ODT</strong> e caricando gli allegati.<br>` +
      `• <strong>Docenti del Consiglio di Classe:</strong> consultano i PFI aggiornati e i relativi allegati pubblicati dal tutor.<br><br>` +
      `🔗 ${arturoLinkPFI41(ARGO_PFI_PORTALE_URL, "Portale Argo PFI")} | ${arturoLinkPFI41(CHECCHI_PFI_SERVIZIO_URL, "Scheda servizio sul sito Checchi")}`
  },
  {
    id: "pfi-approvazione-famiglie-gecodoc",
    frasiChiave: [
      "pfi famiglie",
      "pfi didup",
      "approvazione pfi",
      "pfi gecodoc",
      "scadenza pfi"
    ],
    risposta:
      `👨‍👩‍👧 <strong>Approvazione, Visione Famiglie e Conservazione (Gecodoc)</strong><br><br>` +
      `• <strong>Approvazione e visibilità:</strong> il Consiglio di Classe approva il PFI predisposto e definisce la visibilità del documento e dei singoli allegati.<br>` +
      `• <strong>Famiglie e studenti:</strong> possono consultare il PFI reso visibile e apporre il visto tramite <strong>didUP Famiglia</strong>.<br>` +
      `• <strong>Conservazione:</strong> i PFI approvati e vistati possono essere inviati in conservazione documentale su <strong>Gecodoc</strong>.<br><br>` +
      `🔗 ${arturoLinkPFI41(ARGO_PFI_PORTALE_URL, "Accedi ad Argo PFI")}`
  },
  {
    id: "pfi-accesso-link",
    frasiChiave: [
      "link argo pfi",
      "accedere ad argo pfi",
      "abilitazione argo pfi"
    ],
    risposta:
      `🔐 <strong>Accesso ad Argo PFI</strong><br><br>` +
      `Puoi raggiungere il portale applicativo e la scheda informativa dell'Istituto dai link qui sotto:<br>` +
      `• 🔗 ${arturoLinkPFI41(ARGO_PFI_PORTALE_URL, "Portale ufficiale Argo PFI")}<br>` +
      `• 📄 ${arturoLinkPFI41(CHECCHI_PFI_SERVIZIO_URL, "Servizio Argo PFI — Sito I.I.S. A. Checchi")}<br><br>` +
      `<em>Nota:</em> l'operatività sull'applicativo richiede le relative abilitazioni d'Istituto sul sistema Argo.`
  },
  {
    id: "pfi-panoramica",
    frasiChiave: [
      "argo pfi",
      "pfi",
      "progetto formativo individuale",
      "piano formativo individualizzato"
    ],
    risposta:
      `📘 <strong>Argo PFI — Progetto Formativo Individuale</strong><br><br>` +
      `<strong>Argo PFI</strong> è l'applicativo per la predisposizione, l'aggiornamento e la consultazione del <strong>Progetto Formativo Individuale</strong> dello studente, con condivisione verso il Consiglio di Classe, le famiglie (tramite <em>didUP Famiglia</em>) e la conservazione su <em>Gecodoc</em>.<br><br>` +
      `• 🔗 ${arturoLinkPFI41(ARGO_PFI_PORTALE_URL, "Portale Argo PFI")}<br>` +
      `• 📄 ${arturoLinkPFI41(CHECCHI_PFI_SERVIZIO_URL, "Scheda Servizio sul sito Checchi")}<br><br>` +
      `<em>Puoi chiedermi anche:</em> "compilare argo pfi", "pfi famiglie didup" o "pfi gecodoc".`
  }
];

function resolveArgoPFI41(rawQuery) {
  try {
    const q = arturoNormPFI41(rawQuery);
    if (!q || q.length < 3) return null;

    // 1. Ancoraggio obbligatorio a PFI / Progetto Formativo Individuale:
    // Se l'utente scrive solo "argo" o "registro argo", non entra in conflitto.
    const hasExplicitPFI =
      /\bpfi\b/.test(q) ||
      /\bprogett\w*\s+formativ\w*/.test(q) ||
      /\bpian\w*\s+formativ\w*/.test(q);

    if (!hasExplicitPFI) {
      return null;
    }
    // Se l'utente cerca esplicitamente un verbale o una prova di recupero, lascia passare i moduli
    if (/\b(?:verbal\w*|prov\w*\s+(?:scritt\w*|oral\w*)|correzion\w*\s+prov\w*)\b/.test(q)) {
      return null;
    }

    // 2. Ricerca intento specifico
    const matchedId = arturoMatchIntentPFI41(q);
    if (matchedId) {
      const found = ARTURO_FAQ_ARGO_PFI_41.find(item => item.id === matchedId);
      if (found) return found.risposta;
    }

    // 3. Ricerca per frase chiave
    for (const item of ARTURO_FAQ_ARGO_PFI_41) {
      if (Array.isArray(item.frasiChiave)) {
        for (const phrase of item.frasiChiave) {
          const normP = arturoNormPFI41(phrase);
          if (normP && q.includes(normP)) {
            return item.risposta;
          }
        }
      }
    }

    // 4. Fallback per query brevi esplicite su PFI ("argo pfi", "pfi")
    const words = q.split(" ").filter(Boolean);
    if (hasExplicitPFI && words.length <= 4) {
      const overview = ARTURO_FAQ_ARGO_PFI_41.find(item => item.id === "pfi-panoramica");
      if (overview) return overview.risposta;
    }

    return null;
  } catch (err) {
    console.warn("Arturo SEZ-41 Argo PFI error:", err);
    return null;
  }
}

const _prevProcessQueryPFI41 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply41 = resolveArgoPFI41(rawQuery);
    if (reply41) {
      rispondiBot(reply41);
      return;
    }
  }

  if (_prevProcessQueryPFI41) {
    return await _prevProcessQueryPFI41(query);
  }
};
// ============================================================================
// [SEZ-42-LIBRI-DI-TESTO] ADOZIONI LIBRI DI TESTO A.S. 2026-2027
// ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-41])
// Logica prudente: interviene SOLO su richieste relative ai libri di testo /
// adozioni per classe, evitando conflitti con MLOL/e-book, moduli o verbali.
// ============================================================================
function arturoNormLibri42(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’\/\-]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const LIBRI_LICEO_26_27_URL =
  "https://www.istitutochecchi.edu.it/download/810/libri-di-testo/6945/liceo-adozioniperclasse_2026-27.pdf";
const LIBRI_TECNICO_26_27_URL =
  "https://www.istitutochecchi.edu.it/download/810/libri-di-testo/6943/tecnico-adozioniperclasse-2026-27.pdf";
const LIBRI_IPIA_26_27_URL =
  "https://www.istitutochecchi.edu.it/download/810/libri-di-testo/6944/ipia-adozioniperclasse_2026-27.pdf";

function arturoLinkLibri42(url, label) {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">${label}</a>`;
}

function arturoMatchIntentLibri42(q) {
  // 1. Indirizzo specifico: Liceo
  if (/\b(?:lice\w*|scientific\w*|scienze\s+applicat\w*|linguistic\w*|sportiv\w*)\b/.test(q)) {
    return "libri-liceo-26-27";
  }

  // 2. Indirizzo specifico: Tecnico
  if (/\b(?:tecnic\w*|afm|amministrazion\w*\s+finanz\w*\s+marketing)\b/.test(q)) {
    return "libri-tecnico-26-27";
  }

  // 3. Indirizzo specifico: IPIA / Professionale
  if (/\b(?:ipia|professional\w*|manutenzion\w*|moda|calzaturier\w*|plesso\s+moda)\b/.test(q)) {
    return "libri-ipia-26-27";
  }

  // 4. Come consultare / cercare per classe o materia
  if (/\b(?:class\w*|sezion\w*|materi\w*|cercar\w*|trovar\w*|consult\w*|legger\w*|elench\w*|elenco)\b/.test(q)) {
    return "libri-consultazione-classi";
  }

  return null;
}

const ARTURO_FAQ_LIBRI_TESTO_42 = [
  {
    id: "libri-liceo-26-27",
    frasiChiave: [
      "libri di testo liceo",
      "adozioni libri liceo",
      "libri liceo 2026 2027",
      "adozioni per classe liceo"
    ],
    risposta:
      `📘 <strong>Libri di Testo — Liceo (A.S. 2026–2027)</strong><br><br>` +
      `Puoi aprire o scaricare l'elenco delle adozioni per classe del <strong>Liceo</strong> qui:<br>` +
      `• 📄 ${arturoLinkLibri42(LIBRI_LICEO_26_27_URL, "Adozioni per classe — Liceo (PDF 2026–2027)")}<br><br>` +
      `<em>Suggerimento:</em> una volta aperto il PDF, usa <code>Ctrl + F</code> (o la ricerca del browser/lettore PDF) per filtrare direttamente la tua <strong>classe</strong> o <strong>materia</strong>.`
  },
  {
    id: "libri-tecnico-26-27",
    frasiChiave: [
      "libri di testo tecnico",
      "adozioni libri tecnico",
      "libri tecnico 2026 2027",
      "adozioni per classe tecnico"
    ],
    risposta:
      `📗 <strong>Libri di Testo — Istituto Tecnico (A.S. 2026–2027)</strong><br><br>` +
      `Puoi aprire o scaricare l'elenco delle adozioni per classe dell'<strong>Istituto Tecnico</strong> qui:<br>` +
      `• 📄 ${arturoLinkLibri42(LIBRI_TECNICO_26_27_URL, "Adozioni per classe — Tecnico (PDF 2026–2027)")}<br><br>` +
      `<em>Suggerimento:</em> una volta aperto il PDF, usa <code>Ctrl + F</code> per cercare rapidamente la <strong>classe</strong> o la <strong>disciplina</strong> di interesse.`
  },
  {
    id: "libri-ipia-26-27",
    frasiChiave: [
      "libri di testo ipia",
      "libri di testo professionale",
      "adozioni libri ipia",
      "libri ipia 2026 2027",
      "adozioni per classe ipia"
    ],
    risposta:
      `📙 <strong>Libri di Testo — IPIA / Professionale (A.S. 2026–2027)</strong><br><br>` +
      `Puoi aprire o scaricare l'elenco delle adozioni per classe <strong>IPIA</strong> qui:<br>` +
      `• 📄 ${arturoLinkLibri42(LIBRI_IPIA_26_27_URL, "Adozioni per classe — IPIA (PDF 2026–2027)")}<br><br>` +
      `<em>Suggerimento:</em> una volta aperto il PDF, usa <code>Ctrl + F</code> per individuare subito la tua <strong>classe</strong> e le relative materie.`
  },
  {
    id: "libri-consultazione-classi",
    frasiChiave: [
      "come cercare i libri di testo",
      "come consultare le adozioni libri",
      "elenco libri per classe",
      "libri di testo per classe"
    ],
    risposta:
      `🔎 <strong>Come consultare i Libri di Testo per Classe (A.S. 2026–2027)</strong><br><br>` +
      `1. Scegli il PDF relativo al tuo percorso di studi:<br>` +
      `   • 📘 ${arturoLinkLibri42(LIBRI_LICEO_26_27_URL, "Liceo — Adozioni 2026–2027 (PDF)")}<br>` +
      `   • 📗 ${arturoLinkLibri42(LIBRI_TECNICO_26_27_URL, "Tecnico — Adozioni 2026–2027 (PDF)")}<br>` +
      `   • 📙 ${arturoLinkLibri42(LIBRI_IPIA_26_27_URL, "IPIA — Adozioni 2026–2027 (PDF)")}<br>` +
      `2. Apri il documento e premi <code>Ctrl + F</code> (oppure usa la lente di ricerca su smartphone) digitando la sigla della <strong>classe</strong> (es. <code>1A</code>, <code>3B</code>) o il nome della <strong>materia</strong>.`
  },
  {
    id: "libri-panoramica-26-27",
    frasiChiave: [
      "libri di testo",
      "libro di testo",
      "adozioni libri di testo",
      "adozioni per classe",
      "elenco libri di testo"
    ],
    risposta:
      `📚 <strong>Libri di Testo — Adozioni per Classe (A.S. 2026–2027)</strong><br><br>` +
      `Ecco i link diretti ai PDF ufficiali delle adozioni per l'anno scolastico <strong>2026–2027</strong> suddivisi per indirizzo:<br><br>` +
      `• 📘 ${arturoLinkLibri42(LIBRI_LICEO_26_27_URL, "Liceo — Adozioni per classe 2026–2027 (PDF)")}<br>` +
      `• 📗 ${arturoLinkLibri42(LIBRI_TECNICO_26_27_URL, "Tecnico — Adozioni per classe 2026–2027 (PDF)")}<br>` +
      `• 📙 ${arturoLinkLibri42(LIBRI_IPIA_26_27_URL, "IPIA — Adozioni per classe 2026–2027 (PDF)")}<br><br>` +
      `<em>Puoi chiedermi anche:</em> "libri di testo liceo", "libri di testo tecnico" o "libri di testo ipia".`
  }
];

function resolveLibriDiTesto42(rawQuery) {
  try {
    const q = arturoNormLibri42(rawQuery);
    if (!q || q.length < 4) return null;

    // 1. GUARDIA ANTI-CONFLITTO CON MLOL / EBOOK / AUDIOLIBRI / VERBALI:
    // Se l'utente cerca libri digitali/prestito su MLOL o un verbale/modulo, lascia passare le altre sezioni.
    const isDigitalOrModuleConflict =
      /\b(?:mlol|medialibrary|ebook|e\s+book|audiolibr\w*|edicol\w*|quotidian\w*|prestit\w*|verbal\w*|modul\w*)\b/.test(q);

    if (isDigitalOrModuleConflict) {
      return null;
    }

    // 2. ANCORAGGIO OBBLIGATORIO AI LIBRI DI TESTO / ADOZIONI:
    // Deve comparire "libri di testo" / "libro di testo" / "adozion" / "testi scolastici"
    // oppure la parola "libri" / "libro" abbinata a un indirizzo scolastico o "classe".
    const hasExplicitTextbooks =
      /\blibr\w*\s+di\s+test\w*\b/.test(q) ||
      /\btest\w*\s+scolastic\w*\b/.test(q) ||
      /\badozion\w*\b/.test(q) ||
      (/\b(?:libr\w*|test\w*)\b/.test(q) &&
        /\b(?:lice\w*|tecnic\w*|ipia|professional\w*|class\w*|2026|2027|scuol\w*|istitut\w*)\b/.test(q));

    if (!hasExplicitTextbooks) {
      return null;
    }

    // 3. Ricerca intento specifico (indirizzo o consultazione per classe)
    const matchedId = arturoMatchIntentLibri42(q);
    if (matchedId) {
      const found = ARTURO_FAQ_LIBRI_TESTO_42.find(item => item.id === matchedId);
      if (found) return found.risposta;
    }

    // 4. Ricerca per frase chiave
    for (const item of ARTURO_FAQ_LIBRI_TESTO_42) {
      if (Array.isArray(item.frasiChiave)) {
        for (const phrase of item.frasiChiave) {
          const normP = arturoNormLibri42(phrase);
          if (normP && q.includes(normP)) {
            return item.risposta;
          }
        }
      }
    }

    // 5. Fallback per richieste brevi esplicite sui libri di testo
    const words = q.split(" ").filter(Boolean);
    if (hasExplicitTextbooks && words.length <= 5) {
      const overview = ARTURO_FAQ_LIBRI_TESTO_42.find(item => item.id === "libri-panoramica-26-27");
      if (overview) return overview.risposta;
    }

    return null;
  } catch (err) {
    console.warn("Arturo SEZ-42 Libri di testo error:", err);
    return null;
  }
}

const _prevProcessQueryLibri42 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply42 = resolveLibriDiTesto42(rawQuery);
    if (reply42) {
      rispondiBot(reply42);
      return;
    }
  }

  if (_prevProcessQueryLibri42) {
    return await _prevProcessQueryLibri42(query);
  }
};
// ============================================================================
// [SEZ-43-ARGO-UNICA] APPLICAZIONE MOBILE "ARGO UNICA" PER IL PERSONALE
// ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-42])
// Riconoscimento per intento con punteggio, formulazioni variegate e
// disambiguazione prudente tra i diversi contesti Argo / Unica.
// ============================================================================
function arturoNormAU43(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’\/\-]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function arturoScoreIntentAU43(q) {
  const scores = {
    "au-panoramica": 0,
    "au-assenze-richieste": 0,
    "au-funzioni-servizio": 0,
    "au-accesso-installazione": 0
  };

  const hasArgoUnica = /\bargo\s+unica\b/.test(q);
  const hasUnica = /\bunica\b/.test(q);
  const hasArgo = /\bargo\b/.test(q);
  const hasAppOrPhone = /\b(?:app|applicazion\w*|telefon\w*|cell\w*|smartphone|mobile|android|ios|iphone)\b/.test(q);
  const hasStaffContext = /\b(?:personale|docent\w*|insegnant\w*|prof\w*|ata|segreter\w*|dsga|dirigent\w*|servizi\w*)\b/.test(q);

  // 1. Intento specifico: Accesso, entrata, installazione, credenziali, codice scuola, multi-scuola
  const hasAccessSignal =
    /\b(?:acced\w*|accesso|login|entr\w*|scaric\w*|install\w*|store|credenzial\w*|password|codice\s+scuol\w*|multi\s*scuol\w*|piu\s+scuol\w*|due\s+scuol\w*|account)\b/.test(q);

  if (hasAccessSignal) {
    scores["au-accesso-installazione"] += 7;
    if (hasArgoUnica || hasUnica || (hasArgo && hasAppOrPhone)) {
      scores["au-accesso-installazione"] += 5;
    }
  }

  // 2. Intento specifico: Assenze, ferie, permessi, stati richiesta (giallo/blu/verde), Gecodoc
  const hasLeaveSignal =
    /\b(?:assenz\w*|feri\w*|permess\w*|malatti\w*|festivit\w*|istanza\w*|richiest\w*|inoltr\w*|mandar\w*|inviar\w*|approva\w*|autorizz\w*|stato\w*|giall\w*|blu|verd\w*|gecodoc)\b/.test(q);

  if (hasLeaveSignal) {
    scores["au-assenze-richieste"] += 7;
    if (hasArgoUnica || hasUnica || (hasArgo && hasAppOrPhone)) {
      scores["au-assenze-richieste"] += 5;
    }
  }

  // 3. Intento specifico: Incarichi MOF, cartellino, presenze, cedolini, PagoOnline, bacheca/notifiche
  const hasServiceSignal =
    /\b(?:mof|incarich\w*|rendicont\w*|cartellin\w*|presenz\w*|cedolin\w*|noipa|emolument\w*|pagoonline|pagament\w*|bachec\w*|circolar\w*|notific\w*)\b/.test(q);

  if (hasServiceSignal) {
    scores["au-funzioni-servizio"] += 7;
    if (hasArgoUnica || hasUnica || (hasArgo && hasAppOrPhone)) {
      scores["au-funzioni-servizio"] += 5;
    }
  }

  // 4. Panoramica / funzionamento / utilità: solo se non c'è già un intento specifico più forte
  if (hasArgoUnica) scores["au-panoramica"] += 5;
  if (hasUnica && hasArgo) scores["au-panoramica"] += 4;
  if (
    /\b(?:come\s+funzion\w*|che\s+roba\s+e|cos\s+e|cosa\s+e|a\s+cosa\s+serv\w*|che\s+cos\s+e|spieg\w*|info\w*|dettagl\w*)\b/.test(q) &&
    (hasArgoUnica || hasUnica)
  ) {
    scores["au-panoramica"] += 3;
  }
  if (hasUnica && (hasAppOrPhone || hasStaffContext)) {
    scores["au-panoramica"] += 2;
  }

  let bestId = null;
  let bestScore = 0;

  for (const [id, score] of Object.entries(scores)) {
    if (score > bestScore) {
      bestScore = score;
      bestId = id;
    }
  }

  return bestScore >= 5 ? bestId : null;
}

const ARTURO_FAQ_ARGO_UNICA_43 = [
  {
    id: "au-accesso-installazione",
    risposta:
      `🔐 <strong>Accesso e configurazione di Argo Unica</strong><br><br>` +
      `• <strong>App ufficiale:</strong> disponibile gratuitamente su Google Play Store (Android) e Apple App Store (iOS) come <em>Argo Unica</em>.<br>` +
      `• <strong>Credenziali:</strong> si accede con le stesse credenziali già in uso per <strong>Argo Personale</strong> (nome utente, password e codice scuola).<br>` +
      `• <strong>Più scuole:</strong> se presti servizio su più istituti, puoi salvare e alternare più account nella stessa app.<br><br>` +
      `<em>Potrebbe interessarti anche:</em> "come funziona argo unica", "ferie e permessi su argo unica" o "cartellino e cedolini su argo unica".`
  },
  {
    id: "au-assenze-richieste",
    risposta:
      `📋 <strong>Assenze, Permessi e Richieste su Argo Unica</strong><br><br>` +
      `• <strong>Ferie e permessi:</strong> puoi controllare i giorni residui (ferie e festività soppresse) e inviare richieste giornaliere o orarie allegando eventuali documenti.<br>` +
      `• <strong>Stato delle pratiche (colori):</strong> <strong>Giallo</strong> = <em>Inoltrata</em>; <strong>Blu</strong> = <em>In lavorazione</em> (in carico alla segreteria); <strong>Verde</strong> = <em>Autorizzata</em> (confermata da DSGA/Dirigente).<br>` +
      `• <strong>Richieste generiche:</strong> con il comando <em>"+ Richiesta"</em> puoi inoltrare istanze direttamente verso <strong>Argo Gecodoc</strong>.<br><br>` +
      `<em>Potrebbe interessarti anche:</em> "come funziona argo unica", "accesso argo unica" o "incarichi mof su argo unica".`
  },
  {
    id: "au-funzioni-servizio",
    risposta:
      `📱 <strong>Incarichi MOF, Cartellino, Cedolini e Notifiche su Argo Unica</strong><br><br>` +
      `• <strong>Incarichi MOF:</strong> visualizzazione, accettazione/rifiuto e rendicontazione degli incarichi assegnati.<br>` +
      `• <strong>Cartellino e presenze:</strong> consultazione del riepilogo servizi/presenze e storico assenze.<br>` +
      `• <strong>Cedolini e pagamenti:</strong> accesso ai dati contabili (<em>Cedolino Scuola</em> / <em>NoiPA</em>) e controllo avvisi su <em>PagoOnline</em>.<br>` +
      `• <strong>Bacheca e notifiche:</strong> lettura avvisi/circolari e ricezione di notifiche push sull'esito delle richieste.<br><br>` +
      `<em>Potrebbe interessarti anche:</em> "come funziona argo unica" o "ferie e permessi su argo unica".`
  },
  {
    id: "au-panoramica",
    risposta:
      `📱 <strong>Come funziona Argo Unica</strong><br><br>` +
      `<strong>Argo Unica</strong> è l'applicazione mobile ufficiale di Argo Software pensata per il <strong>personale scolastico</strong> (Docenti e ATA), collegata all'ecosistema amministrativo e documentale (<em>Argo Personale</em>, <em>Gecodoc</em>, <em>MOF</em>, <em>Emolumenti</em>).<br><br>` +
      `<strong>A cosa serve e cosa puoi fare da smartphone:</strong><br>` +
      `• <strong>Gestire assenze e permessi:</strong> verificare i giorni residui, inoltrare richieste (anche orarie) e seguire l'avanzamento tramite colori (<em>Giallo</em> inoltrata, <em>Blu</em> in lavorazione, <em>Verde</em> autorizzata).<br>` +
      `• <strong>Inviare richieste generiche:</strong> inviare istanze tramite <em>"+ Richiesta"</em> verso <em>Gecodoc</em>.<br>` +
      `• <strong>Consultare incarichi, cartellino e cedolini:</strong> gestire <em>Incarichi MOF</em>, <em>Cartellino</em>, <em>Cedolini</em>, <em>PagoOnline</em>, bacheca e notifiche push.<br><br>` +
      `<em>Puoi chiedermi anche:</em> "come entro su argo unica", "ferie e permessi su argo unica" o "cedolino e cartellino su argo unica".`
  }
];

function resolveArgoUnica43(rawQuery) {
  try {
    const q = arturoNormAU43(rawQuery);
    if (!q || q.length < 4) return null;

    // 1. Disambiguazione da Argo PFI e verbali di recupero/revisione
    if (/\bpfi\b|\bprogett\w*\s+formativ\w*|\bpian\w*\s+formativ\w*|\bverbal\w*|\bprov\w*\s+(?:scritt\w*|oral\w*)/.test(q)) {
      return null;
    }

    // 2. Disambiguazione da registro didattico / studenti / famiglie / didUP alunni
    const isStudentDidUp =
      /\b(?:alunn\w*|student\w*|genitor\w*|famigl\w*|pagell\w*|vot\w*|compit\w*|registro\s+elettronic\w*|didup\s+famigl\w*)\b/.test(q) &&
      !/\bargo\s+unica\b/.test(q);
    if (isStudentDidUp) {
      return null;
    }

    // 3. Ancoraggio obbligatorio ad Argo Unica
    const hasExplicitUnicaContext =
      /\bargo\s+unica\b/.test(q) ||
      (/\bunica\b/.test(q) &&
        /\b(?:argo|app|applicazion\w*|telefon\w*|cell\w*|assenz\w*|feri\w*|permess\w*|mof|cartellin\w*|cedolin\w*|gecodoc|personale|docent\w*|ata\b)\b/.test(q));

    if (!hasExplicitUnicaContext) {
      return null;
    }

    // 4. Calcolo intento migliore
    const bestId = arturoScoreIntentAU43(q);
    if (bestId) {
      const found = ARTURO_FAQ_ARGO_UNICA_43.find(item => item.id === bestId);
      if (found) return found.risposta;
    }

    // 5. Fallback panoramica se presente esplicitamente "argo unica"
    if (/\bargo\s+unica\b/.test(q)) {
      const overview = ARTURO_FAQ_ARGO_UNICA_43.find(item => item.id === "au-panoramica");
      if (overview) return overview.risposta;
    }

    return null;
  } catch (err) {
    console.warn("Arturo SEZ-43 Argo Unica error:", err);
    return null;
  }
}

const _prevProcessQueryAU43 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply43 = resolveArgoUnica43(rawQuery);
    if (reply43) {
      rispondiBot(reply43);
      return;
    }
  }

  if (_prevProcessQueryAU43) {
    return await _prevProcessQueryAU43(query);
  }
};
// ============================================================================
// [SEZ-44-PORTALI-HOMEPAGE] HUB INTELLIGENTE DI PORTALI E HOMEPAGE
// ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-43])
// - Riconosce decine di portali scolastici, PA, previdenziali e di uso comune
// - Gestisce richieste generiche ("apri home page") con indice per categorie
// - Gestisce siti non in rubrica con dominio diretto o ricerca sicura
// - Rispetta le guide specifiche (es. "come funziona argo unica", "attestato...")
// ============================================================================
function arturoNormHP44(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’\/\-]/g, " ")
    .replace(/[^a-z0-9.\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function arturoEscapeHtml44(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const ARTURO_PORTALI_CATALOGO_44 = [
  // --- 1. SCUOLA & ISTITUTO "ARTURO CHECCHI" ---
  {
    categoria: "Scuola e I.I.S. Arturo Checchi",
    nome: "Homepage I.I.S. \"Arturo Checchi\"",
    descrizione: "Sito web ufficiale dell'Istituto (circolari, albo pretorio, modulistica)",
    url: "https://www.istitutochecchi.edu.it/",
    alias: ["checchi", "istituto checchi", "istitutochecchi", "scuola", "istituto", "home", "homepage del checchi", "sito del checchi", "sito della scuola"]
  },
  {
    categoria: "Scuola e I.I.S. Arturo Checchi",
    nome: "Portale Argo (didUP / Personale / Scuolanext)",
    descrizione: "Accesso ai servizi web Argo per docenti, personale ATA e famiglie",
    url: "https://www.portaleargo.it/",
    alias: ["argo", "portale argo", "didup", "argo personale", "registro argo", "registro elettronico"]
  },
  {
    categoria: "Scuola e I.I.S. Arturo Checchi",
    nome: "Scuola Futura (MIM - PNRR)",
    descrizione: "Piattaforma ministeriale per la formazione PNRR del personale scolastico",
    url: "https://scuolafutura.pubblica.istruzione.it/",
    alias: ["scuola futura", "piattaforma futura", "portale futura", "futura", "pnrr"]
  },
  {
    categoria: "Scuola e I.I.S. Arturo Checchi",
    nome: "MLOL Scuola (Biblioteca Digitale)",
    descrizione: "Prestito digitale di e-book, quotidiani e risorse multimediali",
    url: "https://istitutochecchi.medialibrary.it/",
    alias: ["mlol", "mlol scuola", "medialibrary", "biblioteca digitale"]
  },
  {
    categoria: "Scuola e I.I.S. Arturo Checchi",
    nome: "Microsoft 365 (Outlook / Office Web)",
    descrizione: "Accesso alla posta istituzionale @istitutochecchi.edu.it e app Office",
    url: "https://www.office.com/",
    alias: ["office", "office 365", "microsoft 365", "outlook", "posta istituzionale", "webmail"]
  },
  {
    categoria: "Scuola e I.I.S. Arturo Checchi",
    nome: "Microsoft Teams Web",
    descrizione: "Piattaforma per riunioni, collegi docenti e classi virtuali",
    url: "https://teams.microsoft.com/",
    alias: ["teams", "microsoft teams"]
  },

  // --- 2. AMMINISTRAZIONE SCOLASTICA, LAVORO & PREVIDENZA ---
  {
    categoria: "Amministrazione Scolastica, Lavoro e Previdenza",
    nome: "NoiPA — Portale Stipendi PA",
    descrizione: "Consultazione cedolini, Certificazione Unica (CU) e servizi stipendiali",
    url: "https://noipa.mef.gov.it/",
    alias: ["noipa", "noi pa", "cedolino", "cedolini", "stipendio", "portale stipendi"]
  },
  {
    categoria: "Amministrazione Scolastica, Lavoro e Previdenza",
    nome: "Istanze OnLine (POLIS - MIM)",
    descrizione: "Domande di mobilità, graduatorie, concorsi e procedure ministeriali",
    url: "https://www.istruzione.it/polis/Istanzeonline.htm",
    alias: ["istanze online", "istanze on line", "polis", "istanze"]
  },
  {
    categoria: "Amministrazione Scolastica, Lavoro e Previdenza",
    nome: "Ministero dell'Istruzione e del Merito (MIM)",
    descrizione: "Portale istituzionale del Ministero dell'Istruzione e del Merito",
    url: "https://www.mim.gov.it/",
    alias: ["mim", "miur", "ministero istruzione", "ministero dell istruzione"]
  },
  {
    categoria: "Amministrazione Scolastica, Lavoro e Previdenza",
    nome: "USR Toscana (Ufficio Scolastico Regionale)",
    descrizione: "Comunicazioni, bandi e atti dell'Ufficio Scolastico Regionale per la Toscana",
    url: "https://www.miur.gov.it/web/miur-usr-toscana",
    alias: ["usr toscana", "ufficio scolastico regionale", "ufficio scolastico toscana"]
  },
  {
    categoria: "Amministrazione Scolastica, Lavoro e Previdenza",
    nome: "INPS — Istituto Nazionale Previdenza Sociale",
    descrizione: "Fascicolo previdenziale, pensioni, TFR/TFS, prestiti e servizi al cittadino",
    url: "https://www.inps.it/",
    alias: ["inps", "inpdap", "previdenza", "pensione", "pensioni"]
  },
  {
    categoria: "Amministrazione Scolastica, Lavoro e Previdenza",
    nome: "inPA — Portale del Reclutamento",
    descrizione: "Bandi di concorso e avvisi pubblici nella Pubblica Amministrazione",
    url: "https://www.inpa.gov.it/",
    alias: ["inpa", "portale reclutamento", "concorsi pa"]
  },
  {
    categoria: "Amministrazione Scolastica, Lavoro e Previdenza",
    nome: "Fondo Scuola Espero",
    descrizione: "Fondo pensione complementare per i lavoratori della scuola",
    url: "https://www.fondoespero.it/",
    alias: ["fondo espero", "espero", "fondo scuola espero"]
  },

  // --- 3. SERVIZI PUBBLICI, FISCO & TERRITORIO ---
  {
    categoria: "Servizi Pubblici, Fisco e Territorio",
    nome: "Agenzia delle Entrate",
    descrizione: "Cassetto fiscale, dichiarazione precompilata 730 e servizi telematici",
    url: "https://www.agenziaentrate.gov.it/",
    alias: ["agenzia delle entrate", "agenzia entrate", "cassetto fiscale", "730"]
  },
  {
    categoria: "Servizi Pubblici, Fisco e Territorio",
    nome: "Fascicolo Sanitario Elettronico — Regione Toscana",
    descrizione: "Referti, ricette elettroniche, vaccinazioni e servizi sanitari online",
    url: "https://fascicolosanitario.regione.toscana.it/",
    alias: ["fascicolo sanitario", "fse", "fascicolo sanitario toscana", "referti"]
  },
  {
    categoria: "Servizi Pubblici, Fisco e Territorio",
    nome: "Regione Toscana",
    descrizione: "Portale istituzionale, bandi, diritto allo studio e servizi regionali",
    url: "https://www.regione.toscana.it/",
    alias: ["regione toscana", "toscana"]
  },
  {
    categoria: "Servizi Pubblici, Fisco e Territorio",
    nome: "Comune di Fucecchio",
    descrizione: "Servizi comunali, albo pretorio, anagrafe e avvisi del Comune di Fucecchio",
    url: "https://www.comune.fucecchio.fi.it/",
    alias: ["comune di fucecchio", "comune fucecchio", "fucecchio"]
  },
  {
    categoria: "Servizi Pubblici, Fisco e Territorio",
    nome: "ANPR — Anagrafe Nazionale",
    descrizione: "Scarico gratuito di certificati anagrafici e cambio residenza online",
    url: "https://www.anagrafenazionale.interno.it/",
    alias: ["anpr", "anagrafe nazionale", "certificati anagrafici"]
  },
  {
    categoria: "Servizi Pubblici, Fisco e Territorio",
    nome: "Poste Italiane",
    descrizione: "Servizi postali, PosteID SPID, BancoPosta e spedizioni",
    url: "https://www.poste.it/",
    alias: ["poste", "poste italiane", "posteid"]
  },

  // --- 4. STRUMENTI, TRASPORTI & CONSULTAZIONE ---
  {
    categoria: "Strumenti, Trasporti e Consultazione",
    nome: "Google",
    descrizione: "Motore di ricerca web",
    url: "https://www.google.it/",
    alias: ["google"]
  },
  {
    categoria: "Strumenti, Trasporti e Consultazione",
    nome: "Google Maps",
    descrizione: "Mappe, percorsi stradali e navigazione",
    url: "https://maps.google.it/",
    alias: ["maps", "google maps", "mappe"]
  },
  {
    categoria: "Strumenti, Trasporti e Consultazione",
    nome: "YouTube",
    descrizione: "Piattaforma video e contenuti didattici",
    url: "https://www.youtube.com/",
    alias: ["youtube", "you tube"]
  },
  {
    categoria: "Strumenti, Trasporti e Consultazione",
    nome: "Wikipedia (Italiano)",
    descrizione: "Enciclopedia libera online",
    url: "https://it.wikipedia.org/",
    alias: ["wikipedia", "wiki"]
  },
  {
    categoria: "Strumenti, Trasporti e Consultazione",
    nome: "Vocabolario Treccani",
    descrizione: "Enciclopedia e dizionario della lingua italiana",
    url: "https://www.treccani.it/",
    alias: ["treccani", "enciclopedia treccani"]
  },
  {
    categoria: "Strumenti, Trasporti e Consultazione",
    nome: "Consorzio LaMMA — Meteo Toscana",
    descrizione: "Previsioni meteorologiche ufficiali per la Toscana",
    url: "https://www.lamma.toscana.it/",
    alias: ["lamma", "meteo lamma", "meteo toscana"]
  },
  {
    categoria: "Strumenti, Trasporti e Consultazione",
    nome: "Autolinee Toscane",
    descrizione: "Orari autobus urbani ed extraurbani in Toscana",
    url: "https://www.at-bus.it/",
    alias: ["autolinee toscane", "at bus", "autobus", "pullman"]
  },
  {
    categoria: "Strumenti, Trasporti e Consultazione",
    nome: "Trenitalia",
    descrizione: "Orari treni regionali, biglietti e stato circolazione ferroviaria",
    url: "https://www.trenitalia.com/",
    alias: ["trenitalia", "treni", "orari treni"]
  }
];

function arturoRenderCatalogoPortali44() {
  const gruppi = {};
  for (const item of ARTURO_PORTALI_CATALOGO_44) {
    if (!gruppi[item.categoria]) gruppi[item.categoria] = [];
    gruppi[item.categoria].push(item);
  }

  let html =
    `🌐 <strong>Elenco Portali e Homepage Disponibili</strong><br>` +
    `Puoi chiedermi ad esempio <em>"apri homepage di NoiPA"</em>, <em>"vai sul sito dell'INPS"</em> o cliccare direttamente qui sotto:<br><br>`;

  for (const [cat, items] of Object.entries(gruppi)) {
    html += `<strong>📂 ${arturoEscapeHtml44(cat)}</strong><br>`;
    for (const p of items) {
      html += `• <a href="${p.url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">${arturoEscapeHtml44(p.nome)}</a><br>`;
    }
    html += `<br>`;
  }

  html += `<em>Suggerimento:</em> se cerchi un altro sito non in elenco, scrivi ad esempio <code>apri sito di nomeportale</code>.`;
  return html;
}

function arturoFindPortalMatch44(q) {
  let bestPortal = null;
  let bestScore = 0;

  for (const portal of ARTURO_PORTALI_CATALOGO_44) {
    let score = 0;

    for (const rawAlias of portal.alias) {
      const alias = arturoNormHP44(rawAlias);
      if (!alias) continue;

      if (q === alias) {
        score = Math.max(score, 100 + alias.length);
      } else {
        const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const regex = new RegExp(`(?:^|\\s)${escaped}(?:$|\\s)`);
        if (regex.test(q)) {
          score = Math.max(score, 50 + alias.length);
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestPortal = portal;
    }
  }

  return bestScore > 0 ? bestPortal : null;
}

function resolvePortaliHomepage44(rawQuery) {
  try {
    const q = arturoNormHP44(rawQuery);
    if (!q || q.length < 4) return null;

    // 1. GUARDIA ANTI-CONFLITTO CON GUIDE SPECIFICHE:
    // Se l'utente sta chiedendo spiegazioni/procedure/problemi (es. "come funziona argo unica",
    // "attestato scuola futura", "ferie argo unica", "libri di testo", "pfi"), NON intercetta.
    const isInformationalOrProcedure =
      /\b(?:come\s+funzion\w*|che\s+roba|cos\s+e|cosa\s+e|spieg\w*|attestat\w*|id\s+percorso|feri\w*|permess\w*|cartellin\w*|mof\b|pfi\b|libr\w*\s+di\s+test\w*|verbal\w*|argo\s+unica)\b/.test(q);
    if (isInformationalOrProcedure) {
      return null;
    }

    // 2. VERIFICA INTENTO NAVIGAZIONALE ("apri", "vai", "homepage", "sito", "pagina", "portale", "link")
    const hasNavVerb = /\b(?:apri|apr\w*|vai|portami|mostra|colleg\w*|accedi\s+a)\b/.test(q);
    const hasWebTarget = /\b(?:homepage|home\s*page|pagina\s+principale|sito|portale|link|indirizzo|url)\b/.test(q);

    if (!hasNavVerb && !hasWebTarget) {
      return null;
    }

    // 3. Caso richiesta generica ("apri home page", "apri sito", "quali siti puoi aprire", "elenco portali")
    const isGenericListRequest =
      /^(?:apri\s+)?(?:la\s+|una\s+|un\s+)?(?:homepage|home\s*page|pagina\s+principale|sito|portale|portali|siti)(?:\s+(?:web|principale|disponibili|utili))?$/.test(q) ||
      /\b(?:quali\s+(?:siti|portali|homepage)|elenco\s+(?:siti|portali|homepage)|lista\s+(?:siti|portali))\b/.test(q);

    if (isGenericListRequest) {
      return arturoRenderCatalogoPortali44();
    }

    // 4. Ricerca nel catalogo dei portali conosciuti
    const matchedPortal = arturoFindPortalMatch44(q);
    if (matchedPortal) {
      if (hasNavVerb && typeof window !== "undefined" && typeof window.open === "function") {
        try {
          window.open(matchedPortal.url, "_blank", "noopener,noreferrer");
        } catch (e) {
          // Se il browser blocca i popup, l'utente ha comunque il link cliccabile in chat
        }
      }

      return (
        `🌐 <strong>${arturoEscapeHtml44(matchedPortal.nome)}</strong><br>` +
        `<span style="color:#475569;font-size:0.9em;">${arturoEscapeHtml44(matchedPortal.descrizione)}</span><br><br>` +
        `🔗 <a href="${matchedPortal.url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri ${arturoEscapeHtml44(matchedPortal.nome)}</a><br><br>` +
        `<em>Nota:</em> se il browser blocca l'apertura automatica della nuova scheda, clicca sul link qui sopra. Puoi anche scrivere <code>apri home page</code> per vedere tutti i portali disponibili.`
      );
    }

    // 5. Fallback intelligente per siti non presenti in catalogo
    // Estrae l'oggetto richiesto dopo "apri / vai / homepage / sito / pagina / portale (di/del/dell'/della)"
    const cleanedTarget = q
      .replace(/^(?:apri|apr\w*|vai\s+(?:su|sul|sulla|a|al|alla)?|portami\s+(?:su|a|al|alla)?|mostra(?:\s+mi)?|link|indirizzo)\s+/, "")
      .replace(/^(?:la\s+|il\s+|lo\s+|l\s+|un\s+|una\s+)?(?:homepage|home\s*page|pagina\s+principale|pagina|sito\s+web|sito|portale)\s+(?:di\s+|del\s+|dello\s+|della\s+|dell\s+|dei\s+|degli\s+|delle\s+)?/, "")
      .trim();

    if (cleanedTarget && cleanedTarget.length >= 2) {
      // Se l'utente ha scritto esplicitamente un dominio web (es. "esempio.it" o "www.esempio.org")
      const domainMatch = cleanedTarget.match(/\b((?:[a-z0-9-]+\.)+(?:it|gov\.it|edu\.it|org|com|net|eu|edu))\b/);
      if (domainMatch) {
        const directUrl = `https://${domainMatch[1].replace(/^https?:\/\//, "")}`;
        if (hasNavVerb && typeof window !== "undefined" && typeof window.open === "function") {
          try {
            window.open(directUrl, "_blank", "noopener,noreferrer");
          } catch (e) {}
        }
        return (
          `🌐 <strong>Collegamento diretto: ${arturoEscapeHtml44(domainMatch[1])}</strong><br><br>` +
          `🔗 <a href="${directUrl}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri ${arturoEscapeHtml44(directUrl)}</a>`
        );
      }

      // Altrimenti propone una ricerca mirata su Google per il sito richiesto
      const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(cleanedTarget + " sito ufficiale")}`;
      return (
        `🔎 Non ho ancora l'indirizzo diretto salvato per <strong>"${arturoEscapeHtml44(cleanedTarget)}"</strong>.<br><br>` +
        `🔗 <a href="${searchUrl}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Cerca "${arturoEscapeHtml44(cleanedTarget)}" su Google</a><br><br>` +
        `<em>Oppure scrivi <code>apri home page</code> per consultare l'elenco dei portali già configurati.</em>`
      );
    }

    return null;
  } catch (err) {
    console.warn("Arturo SEZ-44 Portali/Homepage error:", err);
    return null;
  }
}

const _prevProcessQueryHP44 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply44 = resolvePortaliHomepage44(rawQuery);
    if (reply44) {
      rispondiBot(reply44);
      return;
    }
  }

  if (_prevProcessQueryHP44) {
    return await _prevProcessQueryHP44(query);
  }
};
// ============================================================================
// [SEZ-45-INTRANET-PLESSI] INTRANET ISTITUTO & FRONT OFFICE DEI 3 PLESSI
// ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-44])
// - Gestisce i 3 portali SharePoint: Sede Centrale, Liceo, Moda e Calzaturiero
// - Riconosce sia richieste generiche ("intranet", "front office") sia per singolo plesso
// - Specifica accesso riservato al personale con credenziali @istitutochecchi.edu.it
// ============================================================================
function arturoNormIN45(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’\/\-]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const ARTURO_INTRANET_PLESSI_45 = {
  centrale: {
    nome: "Front Office — Sede Centrale",
    descrizione: "Viale Gramsci (Amministrazione, Finanza e Marketing / Manutenzione e Assistenza Tecnica)",
    url: "https://fiis00300c.sharepoint.com/sites/SEDECENTRALEA.CHECCHI11/SitePages/Home.aspx"
  },
  liceo: {
    nome: "Front Office — Plesso Liceo",
    descrizione: "Liceo Scientifico, Scienze Applicate, Linguistico e Sportivo",
    url: "https://fiis00300c.sharepoint.com/sites/LiceoChecchiFucecchio"
  },
  moda: {
    nome: "Front Office — Plesso Moda e Calzaturiero",
    descrizione: "Indirizzi Moda e Calzaturiero",
    url: "https://fiis00300c.sharepoint.com/sites/FRONT_OFFICEMODA"
  }
};

function arturoLinkIN45(url, label) {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">${label}</a>`;
}

function arturoNoteCredenzialiIN45() {
  return (
    `<div style="margin-top:10px;padding:8px 10px;background:#f8fafc;border-left:3px solid #1e3a8a;border-radius:4px;font-size:0.9em;">` +
    `🔐 <strong>Accesso riservato al personale scolastico (Docenti e ATA):</strong> autenticati con le credenziali istituzionali Microsoft 365 (<code>nome.cognome@istitutochecchi.edu.it</code>).` +
    `</div>`
  );
}

function resolveIntranetIstituti45(rawQuery) {
  try {
    const q = arturoNormIN45(rawQuery);
    if (!q || q.length < 4) return null;

    // 1. Guardia anti-conflitto con richieste di reset/attivazione password Office o altri portali
    const isPasswordResetOnly =
      /\b(?:ripristin\w*|reset\w*|dimenticat\w*|attiva\w*)\s+(?:la\s+)?(?:password|credenzial\w*)\b/.test(q) &&
      !/\b(?:intranet|front\s*office|sharepoint)\b/.test(q);
    if (isPasswordResetOnly) {
      return null;
    }

    if (/\b(?:argo|teams|scuola\s+futura|piattaforma\s+futura|mlol|noipa|inps|libr\w*\s+di\s+test\w*|pfi)\b/.test(q)) {
      return null;
    }

    // 2. Verifica ancoraggio a Intranet / Front Office / SharePoint d'Istituto
    const hasIntranetAnchor =
      /\b(?:intranet|front\s*office|frontoffice|sharepoint)\b/.test(q);

    if (!hasIntranetAnchor) {
      return null;
    }

    // 3. Controllo se l'utente ha indicato un plesso specifico
    const isCentrale = /\b(?:sede\s+centrale|centrale|gramsci)\b/.test(q);
    const isLiceo = /\b(?:liceo|scientifico|linguistico|sportivo)\b/.test(q);
    const isModa = /\b(?:moda|calzaturiero)\b/.test(q);

    const countPlessi = (isCentrale ? 1 : 0) + (isLiceo ? 1 : 0) + (isModa ? 1 : 0);

    // Se è stato richiesto un solo plesso specifico, restituisce direttamente quel Front Office
    if (countPlessi === 1) {
      const target = isCentrale
        ? ARTURO_INTRANET_PLESSI_45.centrale
        : isLiceo
          ? ARTURO_INTRANET_PLESSI_45.liceo
          : ARTURO_INTRANET_PLESSI_45.moda;

      return (
        `🏢 <strong>Intranet d'Istituto — ${target.nome}</strong><br>` +
        `<span style="color:#475569;font-size:0.9em;">${target.descrizione}</span><br><br>` +
        `🔗 ${arturoLinkIN45(target.url, `Accedi a ${target.nome}`)}<br>` +
        arturoNoteCredenzialiIN45() +
        `<br><em>Puoi scrivere anche <code>intranet istituto</code> per visualizzare i collegamenti di tutti e 3 i plessi.</em>`
      );
    }

    // 4. Scheda completa con i 3 plessi (richiesta generale: "intranet", "pagine intranet", "front office", ecc.)
    return (
      `🏢 <strong>Pagine Intranet d'Istituto (Front Office Plessi)</strong><br><br>` +
      `L'<strong>Intranet scolastica</strong> è lo spazio digitale riservato al <strong>personale scolastico</strong> dell'I.I.S. "Arturo Checchi" per consultare informazioni aggiornate e inoltrare richieste operative al proprio plesso.<br><br>` +
      `<strong>Seleziona il Front Office del tuo plesso:</strong><br>` +
      `• 🏛️ ${arturoLinkIN45(ARTURO_INTRANET_PLESSI_45.centrale.url, ARTURO_INTRANET_PLESSI_45.centrale.nome)}<br>` +
      `• 🎓 ${arturoLinkIN45(ARTURO_INTRANET_PLESSI_45.liceo.url, ARTURO_INTRANET_PLESSI_45.liceo.nome)}<br>` +
      `• ✂️ ${arturoLinkIN45(ARTURO_INTRANET_PLESSI_45.moda.url, ARTURO_INTRANET_PLESSI_45.moda.nome)}<br>` +
      arturoNoteCredenzialiIN45()
    );
  } catch (err) {
    console.warn("Arturo SEZ-45 Intranet Plessi error:", err);
    return null;
  }
}

const _prevProcessQueryIN45 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply45 = resolveIntranetIstituti45(rawQuery);
    if (reply45) {
      rispondiBot(reply45);
      return;
    }
  }

  if (_prevProcessQueryIN45) {
    return await _prevProcessQueryIN45(query);
  }
};
// ============================================================================
// [SEZ-46-COLLABORATORI-DS] COLLABORATORI DEL DIRIGENTE / VICEPRESIDI & FORM
// ⚠️ SOSTITUIRE INTERAMENTE IL VECCHIO BLOCCO [SEZ-46] IN FONDO A script.js
// Architettura anti-collisione a doppia chiave:
// - Integra le schede ufficiali sul sito istituzionale + il form prenotazione
// - Nessuna parola generica ("prenota", "form", "link") attiva il modulo da sola
// - Protegge da falsi positivi di Wikipedia su ruoli scolastici interni
// ============================================================================
function arturoNormCD46(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’\/\-]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const CHECCHI_COLLABORATORI_46 = {
  donato: {
    nome: "Prof. Francesco Donato",
    ruolo: "Collaboratore del Dirigente Scolastico",
    url: "https://www.istitutochecchi.edu.it/persona/vice-preside/"
  },
  frediani: {
    nome: "Prof.ssa Nella Frediani",
    ruolo: "Collaboratrice del Dirigente Scolastico",
    url: "https://www.istitutochecchi.edu.it/persona/vice-preside-2/"
  },
  formUrl:
    "https://www.istitutochecchi.edu.it/richiedi-un-appuntamento-con-i-collaboratori-del-dirigente-scolastico/"
};

function arturoLinkCD46(url, label) {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">${label}</a>`;
}

function resolveCollaboratoriDirigente46(rawQuery) {
  try {
    const q = arturoNormCD46(rawQuery);
    if (!q || q.length < 4) return null;

    // 1. BARRIERA ANTI-COLLISIONE CON ALTRI AMBITI DI ARTURO
    const hasOtherDomainSignal =
      /\b(?:aul\w*|laborator\w*|pc\b|computer|carrell\w*|lim\b|argo|didup|pfi|teams|office|microsoft|password|credenzial\w*|futura|mlol|medialibrary|libr\w*\s+di\s+test\w*|intranet|front\s*office|noipa|inps|alunn\w*|genitor\w*|class\w*)\b/.test(q);

    if (hasOtherDomainSignal) {
      return null;
    }

    // 2. RICONOSCIMENTO NOMI SPECIFICI E RUOLI
    const mentionsDonato = /\b(?:francesco\s+donato|donato)\b/.test(q);
    const mentionsFrediani = /\b(?:nella\s+frediani|frediani)\b/.test(q);

    const hasExactCollaboratoriSubject =
      mentionsDonato ||
      mentionsFrediani ||
      /\b(?:vice\s*presid\w*|vicari\w*|collaborator\w*|collaborato\w*|staff\s+(?:di\s+)?presidenz\w*)\b/.test(q);

    const hasOnlyDirigenteOrPreside =
      !hasExactCollaboratoriSubject &&
      /\b(?:ds\b|dirigent\w*\s+scolastic\w*|dirigent\w*|presid\w*)\b/.test(q);

    if (!hasExactCollaboratoriSubject && !hasOnlyDirigenteOrPreside) {
      return null;
    }

    // 3. CLASSIFICAZIONE DELL'INTENTO (Prenotazione/Form vs Scheda/Identità)
    const hasBookingOrFormIntent =
      /\b(?:prenot\w*|appuntament\w*|riceviment\w*|colloqui\w*|incontrar\w*|parlar\w*|form\b|modul\w*|richied\w*|richiest\w*)\b/.test(q);

    const hasPageOrIdentityIntent =
      /\b(?:chi\s+e|chi\s+sono|chi\s+fa|nome|nomi|quali\s+sono|pagin\w*|sched\w*|profil\w*|contatt\w*|sito|link|indirizzo|url|apri|apr\w*|vice\s*presid\w*|vicari\w*|collaborator\w*|collaborato\w*|staff\s+(?:di\s+)?presidenz\w*)\b/.test(q) ||
      mentionsDonato ||
      mentionsFrediani;

    // CASO 1: Richiesta esplicita di prenotazione / appuntamento / form ricevimento
    if (hasExactCollaboratoriSubject && hasBookingOrFormIntent) {
      if (/\b(?:apri|apr\w*|vai)\b/.test(q) && typeof window !== "undefined" && typeof window.open === "function") {
        try {
          window.open(CHECCHI_COLLABORATORI_46.formUrl, "_blank", "noopener,noreferrer");
        } catch (e) {}
      }

      return (
        `📅 <strong>Richiesta di Prenotazione Ricevimento — Collaboratori del Dirigente Scolastico</strong><br><br>` +
        `Attraverso il servizio online dell'<strong>IIS “A. Checchi”</strong> puoi richiedere un appuntamento con uno dei <strong>Collaboratori del Dirigente Scolastico</strong>:<br>` +
        `• ${arturoLinkCD46(CHECCHI_COLLABORATORI_46.donato.url, CHECCHI_COLLABORATORI_46.donato.nome)}<br>` +
        `• ${arturoLinkCD46(CHECCHI_COLLABORATORI_46.frediani.url, CHECCHI_COLLABORATORI_46.frediani.nome)}<br><br>` +
        `• <strong>Dati richiesti nel modulo:</strong> <strong>Nome e Cognome</strong> richiedente (obbligatori), <strong>Recapito telefonico</strong> e <strong>Indirizzo e-mail</strong> attivo e corretto (obbligatori).<br>` +
        `• <strong>Avvertenze prima dell'invio:</strong> verifica con attenzione tutti i dati inseriti. Le informazioni fornite vengono utilizzate esclusivamente per la gestione della richiesta di appuntamento.<br>` +
        `• <strong>Esito e tempi di risposta:</strong> l'esito viene comunicato <strong>esclusivamente tramite posta elettronica</strong> all'indirizzo indicato nel modulo. Se entro <strong>48 ore</strong> dall'invio non ricevi alcuna comunicazione, controlla anche la cartella <em>Posta indesiderata (Spam)</em>.<br><br>` +
        `🔗 <strong>Compila la richiesta online:</strong> ${arturoLinkCD46(CHECCHI_COLLABORATORI_46.formUrl, "Richiedi un appuntamento con i collaboratori del Dirigente Scolastico")}`
      );
    }

    // CASO 2: Richiesta di prenotazione / form riferita genericamente a "Dirigente" o "Preside"
    if (hasOnlyDirigenteOrPreside && hasBookingOrFormIntent) {
      return (
        `📅 <strong>Prenotazione Ricevimento — Presidenza e Collaboratori del DS</strong><br><br>` +
        `Per fissare un appuntamento con i <strong>Collaboratori del Dirigente Scolastico (Vicepresidi)</strong> — ${arturoLinkCD46(CHECCHI_COLLABORATORI_46.donato.url, CHECCHI_COLLABORATORI_46.donato.nome)} e ${arturoLinkCD46(CHECCHI_COLLABORATORI_46.frediani.url, CHECCHI_COLLABORATORI_46.frediani.nome)} — è attivo il modulo online dedicato:<br>` +
        `🔗 ${arturoLinkCD46(CHECCHI_COLLABORATORI_46.formUrl, "Richiedi un appuntamento con i collaboratori del Dirigente Scolastico")}<br><br>` +
        `<em>Nota:</em> se invece necessiti di un colloquio diretto con il <strong>Dirigente Scolastico</strong>, rivolgiti all'Ufficio di Segreteria / Protocollo dell'Istituto.`
      );
    }

    // CASO 3A: Richiesta specifica su uno dei due Collaboratori (es. "pagina prof donato" o "scheda prof.ssa frediani")
    if ((mentionsDonato && !mentionsFrediani) || (mentionsFrediani && !mentionsDonato)) {
      const person = mentionsDonato ? CHECCHI_COLLABORATORI_46.donato : CHECCHI_COLLABORATORI_46.frediani;
      if (/\b(?:apri|apr\w*|vai)\b/.test(q) && typeof window !== "undefined" && typeof window.open === "function") {
        try {
          window.open(person.url, "_blank", "noopener,noreferrer");
        } catch (e) {}
      }

      return (
        `👤 <strong>${person.nome}</strong> — <em>${person.ruolo} (IIS “A. Checchi”)</em><br><br>` +
        `🔗 <strong>Scheda personale sul sito istituzionale:</strong> ${arturoLinkCD46(person.url, `Apri la pagina di ${person.nome}`)}<br>` +
        `📅 <strong>Prenotazione ricevimento:</strong> ${arturoLinkCD46(CHECCHI_COLLABORATORI_46.formUrl, "Richiedi un appuntamento online")}`
      );
    }

    // CASO 3B: Domanda generale e concisa su chi sono / pagine dei Vicepresidi / Collaboratori del Dirigente
    if (hasExactCollaboratoriSubject && hasPageOrIdentityIntent) {
      return (
        `👥 <strong>Collaboratori del Dirigente Scolastico (Vicepresidi) — IIS “A. Checchi”</strong><br><br>` +
        `I due Collaboratori del Dirigente Scolastico sono (clicca sul nome per aprire la rispettiva scheda sul sito dell'Istituto):<br>` +
        `• ${arturoLinkCD46(CHECCHI_COLLABORATORI_46.donato.url, CHECCHI_COLLABORATORI_46.donato.nome)}<br>` +
        `• ${arturoLinkCD46(CHECCHI_COLLABORATORI_46.frediani.url, CHECCHI_COLLABORATORI_46.frediani.nome)}<br><br>` +
        `📅 <strong>Devi fissare un appuntamento?</strong> ${arturoLinkCD46(CHECCHI_COLLABORATORI_46.formUrl, "Apri il form di prenotazione ricevimento")}`
      );
    }

    // CASO 4: Scudo Anti-Wikipedia per "chi è il preside / dirigente scolastico"
    if (hasOnlyDirigenteOrPreside && /\b(?:chi\s+e|chi\s+sono|nome)\b/.test(q)) {
      return (
        `🏫 <strong>Ufficio di Dirigenza — IIS “A. Checchi”</strong><br><br>` +
        `• <strong>Collaboratori del Dirigente Scolastico (Vicepresidi):</strong> ${arturoLinkCD46(CHECCHI_COLLABORATORI_46.donato.url, CHECCHI_COLLABORATORI_46.donato.nome)} e ${arturoLinkCD46(CHECCHI_COLLABORATORI_46.frediani.url, CHECCHI_COLLABORATORI_46.frediani.nome)}.<br>` +
        `• Per i riferimenti aggiornati del <strong>Dirigente Scolastico</strong> e dell'organigramma d'Istituto consulta la pagina ufficiale:<br>` +
        `🔗 ${arturoLinkCD46("https://www.istitutochecchi.edu.it/", "Sito ufficiale IIS “A. Checchi” (istitutochecchi.edu.it)")}`
      );
    }

    return null;
  } catch (err) {
    console.warn("Arturo SEZ-46 Collaboratori DS error:", err);
    return null;
  }
}

const _prevProcessQueryCD46 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply46 = resolveCollaboratoriDirigente46(rawQuery);
    if (reply46) {
      rispondiBot(reply46);
      return;
    }
  }

  if (_prevProcessQueryCD46) {
    return await _prevProcessQueryCD46(query);
  }
};
// ============================================================================
// [SEZ-47-PRIVACY] SCUDO TUTELA PRIVACY & DATI PERSONALI (GDPR)
// ⚠️ INCOLLARE IN FONDO A script.js (DOPO L'ULTIMA SEZIONE)
// ============================================================================
function arturoNormPR47(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’\/\-]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolvePrivacyDatiPersonali47(rawQuery) {
  try {
    const q = arturoNormPR47(rawQuery);
    if (!q || q.length < 5) return null;

    // 1. Esclude i recapiti ufficiali / istituzionali / plessi / uffici
    const isOfficialSchoolContact =
      /\b(?:segreteri\w*|protocollo|centralin\w*|uffici\w*|dsga|dirigenz\w*|presidenz\w*|vice\s*presid\w*|collaborator\w*\s+del\s+dirigent\w*|sede\s+centrale|liceo|moda|calzaturiero|plesso|plessi|pec\b|peo\b|codice\s+(?:fiscale|meccanografico)|iban|fatturazion\w*|istituto|scuola|checchi|urp\b)\b/.test(q);

    if (isOfficialSchoolContact) {
      return null;
    }

    // 2. Intercetta richieste di recapiti, telefoni, mail private o indirizzi di singoli
    const asksPersonalContactData =
      /\b(?:recapit\w*|numer\w*\s+(?:di\s+)?(?:telefon\w*|cell\w*|whatsapp)|cellulare|cell\b|telefon\w*|whatsapp|mail\s+privat\w*|email\s+privat\w*|indirizzo\s+(?:di\s+casa|privat\w*|residenz\w*)|dove\s+abita|abita\s+a|residen\w*|data\s+di\s+nascita|codice\s+fiscale\s+di)\b/.test(q);

    const asksNamedPersonContact =
      /\b(?:recapit\w*|contatt\w*|numer\w*|telefon\w*|cellulare|email|e\s*mail|mail|indirizzo)\s+(?:di|del|della|dell|dei|degli|delle)\s+[a-z]{2,}(?:\s+[a-z]{2,})?\b/.test(q);

    if (!asksPersonalContactData && !asksNamedPersonContact) {
      return null;
    }

    // 3. Esclude nomi di portali o servizi noti
    if (/\b(?:argo|office|microsoft|teams|futura|mlol|noipa|inps|spid|cie|registro|portale|sito|assistenza|supporto)\b/.test(q)) {
      return null;
    }

    return (
      `🔒 <strong>Tutela della Privacy e Protezione dei Dati Personali</strong><br><br>` +
      `Per motivi di <strong>riservatezza e tutela della privacy (Regolamento UE 2016/679 — GDPR)</strong>, non è possibile fornire recapiti telefonici, indirizzi privati o dati personali di singoli docenti, personale ATA, studenti o privati cittadini.<br><br>` +
      `• <strong>Comunicazioni istituzionali:</strong> per esigenze legate all'attività scolastica è possibile contattare l'<strong>Ufficio di Segreteria / Protocollo</strong> tramite i canali ufficiali pubblicati sul <a href="https://www.istitutochecchi.edu.it/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">sito dell'I.I.S. “Arturo Checchi”</a>.`
    );
  } catch (err) {
    console.warn("Arturo SEZ-47 Privacy error:", err);
    return null;
  }
}

const _prevProcessQueryPR47 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply47 = resolvePrivacyDatiPersonali47(rawQuery);
    if (reply47) {
      rispondiBot(reply47);
      return;
    }
  }

  if (_prevProcessQueryPR47) {
    return await _prevProcessQueryPR47(query);
  }
};
// ============================================================================
// [SEZ-48-M365-EDU] GUIDA MICROSOFT 365 EDUCATION (LICENZA A1) PER NEOFITI
// ⚠️ SOSTITUIRE IL BLOCCO [SEZ-48-M365-EDU] IN FONDO A script.js
// - Rispetta i flussi conversazionali multi-turno (es. "ho perso la password" -> "office 365")
// - Alla parola chiave "microsoft 365" / "microsoft365" / "office 365" mostra la Panoramica
//   evitando che finisca per errore nell'elenco generale dei 27 Moduli Digitali
// ============================================================================
function arturoNormM365_48(raw) {
  return String(raw || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’\/\-]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function arturoLinkM365_48(url, label) {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">${label}</a>`;
}

function isAwaitingCredentialChoice48() {
  try {
    if (typeof document === "undefined") return false;
    const msgs = document.querySelectorAll(".bot-message, .message.bot, [class*='bot']");
    if (!msgs || !msgs.length) return false;
    const lastText = arturoNormM365_48(msgs[msgs.length - 1].textContent || "");
    return (
      lastText.includes("per quale servizio devi recuperare credenziali o password") ||
      lastText.includes("scrivimi una delle due opzioni")
    );
  } catch (e) {
    return false;
  }
}

function resolveMicrosoft365Edu48(rawQuery) {
  try {
    const q = arturoNormM365_48(rawQuery);
    if (!q || q.length < 4) return null;

    // 0. BARRIERA 0: Rispetto dei flussi multi-turno attivi (es. scelta servizio dopo "ho perso la password")
    if (isAwaitingCredentialChoice48()) {
      return null;
    }

    // 1. BARRIERA 1: Attivazione account o reset/recupero password (lasciare ai flussi credenziali)
    const isCredentialResetOrActivation =
      /\b(?:attiva\w*\s+(?:account|credenzial\w*|utenz\w*)|nuov\w*\s+assunt\w*|neo\s*assunt\w*|password\s+(?:dimenticat\w*|pers\w*|scadut\w*|blocc\w*|reset\w*|ripristin\w*)|ripristin\w*\s+password|reset\w*\s+password|recuper\w*\s+password)\b/.test(q);

    if (isCredentialResetOrActivation) {
      return null;
    }

    // 2. BARRIERA 2: Altri sistemi, moduli istituzionali, plessi, intranet o privacy
    const hasOtherSystemOrModule =
      /\b(?:argo|didup|pfi|futura|mlol|medialibrary|noipa|inps|spid|cie|intranet|front\s*office|sede\s+centrale|liceo|moda|calzaturiero|vice\s*presid\w*|collaborator\w*\s+del\s+dirigent\w*|recapit\w*|cellulare|numero\s+di\s+telefon\w*|modulistic\w*|form\s+(?:assenze|ferie|permessi|riceviment\w*|appuntament\w*|collaborator\w*))\b/.test(q);

    if (hasOtherSystemOrModule) {
      return null;
    }

    // 3. BARRIERA 3: Comando esplicito di apertura link ("apri teams", "apri office 365")
    const isPureOpenCommand =
      /^(?:apri|apr\w*|vai\s+(?:su|a|alla)?|lancia)\s+(?:teams|microsoft\s+teams|office|office\s*365|microsoft\s*365|m365|outlook|onedrive|sharepoint|forms?)\s*$/.test(q);

    if (isPureOpenCommand) {
      return null;
    }

    // 4. RICONOSCIMENTO DEL DOMINIO M365 / TEAMS / STRUMENTI SUITE EDUCATIONAL
    const mentionsFormsDidattici =
      /\b(?:forms?|quiz|verific\w*|compit\w*|test\w*|sondaggi\w*|questionari\w*)\b/.test(q) &&
      /\b(?:form|quiz|verifica|compiti|compito|test|sondaggio|questionario|domand\w*|rispost\w*|puntegg\w*|crea\w*|fare|costruir\w*|prepar\w*|didattic\w*|docent\w*|class\w*|alunn\w*|student\w*|teams)\b/.test(q);

    const mentionsMfaOrAuth =
      /\b(?:mfa|autenticazion\w*\s+(?:a\s+due\s+fattori|due\s+fattori|2\s*fattori|multipla|microsoft)|authenticator|codice\s+(?:sms|temporaneo|otp|a\s+6\s+cifre)|verifica\s+(?:in\s+due\s+passaggi|identita|sicurezza)|ulteriori\s+informazion\w*|number\s+matching)\b/.test(q);

    const mentionsLabOrNotebookCustody =
      /\b(?:custod\w*\s+credenzial\w*|credenzial\w*\s+(?:sempre|scuola|laborator\w*|notebook|pc)|notebook\s+(?:d\s+aula|aula|scuola)|pc\s+(?:del\s+laborator\w*|dei\s+laborator\w*|di\s+laborator\w*|condivis\w*|scuola)|laboratori\w*\s+(?:informatic\w*|pc|computer|credenzial\w*|accesso)|salva\w*\s+password|disconness\w*|esci\s+dall\s+account)\b/.test(q);

    const mentionsAccountConflict =
      /\b(?:account\s+(?:personal\w*|privat\w*|scolastic\w*|istituzional\w*|aziendal\w*)|gmail|hotmail|outlook\s+com|indirizzo\s+sbagliat\w*|altro\s+account|entra\w*\s+con\s+(?:il\s+mio|quello)\s+personal\w*)\b/.test(q);

    const mentionsTeams =
      /\b(?:teams|microsoft\s+teams|riunion\w*|videolezion\w*|lezione\s+online|team\s+di\s+classe|canali?\s+(?:teams|classe)|condivid\w*\s+(?:lo\s+)?schermo|compit\w*\s+su\s+teams|attivita\s+su\s+teams)\b/.test(q);

    const mentionsOneDriveSharePoint =
      /\b(?:onedrive|one\s*drive|sharepoint|share\s*point|cloud\s+(?:scolastic\w*|microsoft|office)|cartell\w*\s+(?:condivis\w*|personale)|dove\s+salv\w*\s+(?:i\s+)?file)\b/.test(q);

    const mentionsOutlook =
      /\b(?:outlook|posta\s+(?:elettronica\s+)?(?:istituzional\w*|scolastic\w*|microsoft|office)|casella\s+(?:di\s+posta|mail|istituzional\w*))\b/.test(q);

    const mentionsOfficeApps =
      /\b(?:word|excel|powerpoint|power\s*point|onenote|one\s*note|app\s+(?:office|web|online)|pacchetto\s+office|licenza\s+a1|versione\s+(?:web|online|gratuita))\b/.test(q);

    // Parola chiave secca ("microsoft 365", "microsoft365", "office 365", "office365", "m365")
    // oppure domanda esplicativa sulla suite
    const isDirectM365Keyword =
      /^(?:microsoft\s*365|m365|office\s*365|microsoft\s*365\s+edu\w*|microsoft\s*365\s+educational|office\s*365\s+edu\w*)$/.test(q);

    const hasExplanatoryIntent =
      /\b(?:cos\s*e|cosa\s+e|che\s+cos\s*e|come\s+funzion\w*|a\s+cosa\s+serv\w*|cosa\s+comprend\w*|cosa\s+include|spiega\w*|guid\w*|info\b|informazion\w*|aiut\w*|neofit\w*|pacchetto|piattaforma|suite|educational)\b/.test(q);

    const mentionsM365General =
      isDirectM365Keyword ||
      (hasExplanatoryIntent &&
      /\b(?:microsoft(?:\s*365)?|m365|office(?:\s*365)?|pacchetto\s+microsoft|piattaforma\s+microsoft|suite\s+(?:microsoft|office)|educational|istitutochecchi\s+edu\s+it)\b/.test(q));
    const anySignal =
      mentionsFormsDidattici ||
      mentionsMfaOrAuth ||
      mentionsLabOrNotebookCustody ||
      mentionsAccountConflict ||
      mentionsTeams ||
      mentionsOneDriveSharePoint ||
      mentionsOutlook ||
      mentionsOfficeApps ||
      mentionsM365General;

    if (!anySignal) {
      return null;
    }

    // SCHEDA A: Custodia credenziali e uso su PC di laboratorio / notebook d'aula
    if (mentionsLabOrNotebookCustody) {
      return (
        `🔐 <strong>Custodia Credenziali &amp; Uso su PC di Laboratorio / Notebook d'Aula</strong><br><br>` +
        `Le credenziali istituzionali (<strong>@istitutochecchi.edu.it</strong>) sono <strong>strettamente personali e riservate</strong>: custodiscile con cura perché possono servirti in qualsiasi momento anche a scuola, quando utilizzi i <strong>PC dei laboratori</strong> o i <strong>notebook messi a disposizione per le aule</strong>.<br><br>` +
        `• <strong>Portali sempre con te:</strong> username, password e il metodo di verifica in due passaggi (es. smartphone con <em>Authenticator</em> o codice SMS), poiché sui computer condivisi o dei laboratori non trovi il tuo accesso già pronto.<br>` +
        `• <strong>Non salvare la password sui PC condivisi:</strong> quando il browser di un laboratorio o di un notebook d'aula chiede se salvare la password, scegli sempre di <strong>non salvarla</strong> e non spuntare <em>“Mantieni l'accesso”</em>.<br>` +
        `• <strong>Esci sempre a fine utilizzo:</strong> prima di lasciare il laboratorio o chiudere il notebook d'aula, effettua la <strong>disconnessione (Esci)</strong> da Teams, Outlook e dal browser per tutelare i tuoi dati e i file scolastici.`
      );
    }

    // SCHEDA B: Autenticazione a due fattori (MFA / Authenticator / SMS / metodi)
    if (mentionsMfaOrAuth) {
      return (
        `🛡️ <strong>Autenticazione a Due Fattori (MFA) — Microsoft 365 Education</strong><br><br>` +
        `Per proteggere l'account istituzionale (<strong>@istitutochecchi.edu.it</strong>) e i dati della scuola, Microsoft richiede spesso una <strong>verifica di sicurezza aggiuntiva</strong> oltre alla password (al primo accesso, da un nuovo dispositivo/rete o periodicamente).<br><br>` +
        `• <strong>Metodi più comuni richiesti da Microsoft:</strong><br>` +
        `  – <strong>App Microsoft Authenticator</strong> sullo smartphone: approvazione tramite notifica/<em>number matching</em> (inserendo sullo schermo del telefono il numero visualizzato sul PC) oppure codice temporaneo a 6 cifre (<em>OTP</em>) generato dall'app.<br>` +
        `  – <strong>SMS o chiamata vocale</strong> sul numero di cellulare associato al profilo.<br>` +
        `  – <strong>Metodo alternativo / chiave di sicurezza</strong> (ove configurati, come email secondaria o verifica del dispositivo).<br>` +
        `• <strong>Consigli utili per i neofiti:</strong> tieni sempre aggiornato il metodo di verifica (soprattutto se cambi smartphone) e porta con te il telefono quando lavori in laboratorio o con i notebook d'aula.<br>` +
        `• <em>Se non riesci più a superare la verifica (es. telefono cambiato o perso) o hai problemi con le credenziali, rivolgiti ai canali/moduli ufficiali di supporto dell'Istituto.</em>`
      );
    }

    // SCHEDA C: Creazione Form / Quiz didattici per docenti
    if (mentionsFormsDidattici) {
      return (
        `📝 <strong>Creare un Form / Quiz Didattico con Microsoft Forms (Guida Docente)</strong><br><br>` +
        `Per preparare verifiche, esercitazioni o compiti per la classe con <strong>Microsoft 365 Education</strong> è consigliato usare <strong>Microsoft Forms</strong>:<br><br>` +
        `• <strong>1. Scegli “Nuovo quiz” (non “Nuovo modulo”):</strong> la modalità <em>Quiz</em> consente di indicare le risposte corrette, assegnare punteggi alle domande e impostare feedback o correzione automatica.<br>` +
        `• <strong>2. Imposta domande e opzioni:</strong> puoi creare domande a scelta multipla, risposta aperta, valutazione o inserimento di immagini/contenuti didattici, definendo chiaramente il punteggio.<br>` +
        `• <strong>3. Limita l'accesso agli utenti della scuola:</strong> imposta <em>“Solo le persone della mia organizzazione possono rispondere”</em> così il sistema registra automaticamente <strong>Nome, Cognome e indirizzo @istitutochecchi.edu.it</strong> degli studenti.<br>` +
        `• <strong>4. Assegnalo direttamente in Teams:</strong> all'interno del <strong>Team di classe</strong> puoi collegare il quiz nella scheda <em>Attività</em> per distribuirlo e monitorare le consegne in modo ordinato.`
      );
    }

    // SCHEDA D: Conflitto tra account personale e account scolastico
    if (mentionsAccountConflict) {
      return (
        `👤 <strong>Account Microsoft Scolastico vs Account Personale</strong><br><br>` +
        `Un errore molto frequente tra i neofiti è provare ad accedere a Teams, Outlook o OneDrive usando un <strong>account Microsoft personale</strong> (es. <em>@outlook.it</em>, <em>@hotmail.com</em> o un indirizzo esterno) anziché quello dell'Istituto.<br><br>` +
        `• Usa sempre l'indirizzo istituzionale <strong>@istitutochecchi.edu.it</strong>.<br>` +
        `• Se sul browser o sullo smartphone è già aperto un altro account, esci da quell'account oppure usa una <strong>finestra in incognito / profilo browser dedicato</strong> per accedere con le credenziali della scuola.`
      );
    }

    // SCHEDA E: Teams — Team di classe, compiti e materiali didattici
    if (mentionsTeams && /\b(?:class\w*|compit\w*|attivit\w*|material\w*|alunn\w*|student\w*|canali?)\b/.test(q)) {
      return (
        `🎓 <strong>Microsoft Teams: Team di Classe, Compiti e Materiali</strong><br><br>` +
        `Nei <strong>Team di classe</strong> docenti e studenti collaborano quotidianamente in uno spazio dedicato:<br><br>` +
        `• <strong>Post e Canali:</strong> per comunicazioni generali della classe, avvisi e argomenti/canali organizzati.<br>` +
        `• <strong>Scheda File / Materiale del corso:</strong> per condividere dispense, documenti e risorse (i file inseriti in <em>Materiale del corso</em> sono in sola lettura per gli studenti, mentre quelli fuori possono essere modificati se consentito).<br>` +
        `• <strong>Scheda Attività (Compiti):</strong> per assegnare compiti o quiz (anche collegati a <em>Microsoft Forms</em>), fissare scadenze, raccogliere le consegne e restituire riscontri o valutazioni.`
      );
    }

    // SCHEDA F: Teams — Uso generale, riunioni e videolezioni
    if (mentionsTeams) {
      return (
        `💻 <strong>Microsoft Teams: Riunioni, Videolezioni e Uso Quotidiano</strong><br><br>` +
        `A scuola <strong>Microsoft Teams</strong> è lo strumento principale per riunioni, collegi, consigli di classe, attività didattiche e chat di lavoro:<br><br>` +
        `• <strong>Partecipare o avviare una riunione:</strong> puoi entrare dal <em>Calendario</em> di Teams, da un evento in programma o dal link della riunione, verificando microfono e videocamera prima di entrare.<br>` +
        `• <strong>Durante la riunione:</strong> puoi usare la <em>Chat</em> per messaggi o link, alzare la mano per prenotare l'intervento e usare <em>Condividi</em> per mostrare schermo, presentazioni o documenti.<br>` +
        `• <strong>Accesso:</strong> puoi usarlo sia tramite <strong>app desktop/mobile</strong> sia direttamente <strong>via browser</strong> con il tuo account <em>@istitutochecchi.edu.it</em>.`
      );
    }

    // SCHEDA G: OneDrive vs SharePoint vs Teams (file e condivisione)
    if (mentionsOneDriveSharePoint) {
      return (
        `☁️ <strong>OneDrive, SharePoint e Teams: Dove Salvare e Condividere i File</strong><br><br>` +
        `Per non perdere documenti o creare confusione tra copie diverse, è utile distinguere questi spazi:<br><br>` +
        `• <strong>OneDrive:</strong> è il tuo <strong>spazio cloud personale</strong> (come una chiavetta/cartella personale sempre disponibile online), utile per bozze e documenti di lavoro propri.<br>` +
        `• <strong>Teams e SharePoint:</strong> ospitano gli <strong>spazi condivisi</strong> di gruppi di lavoro, consigli, dipartimenti o aree istituzionali, dove più persone accedono agli stessi file aggiornati.<br>` +
        `• <strong>Condivisione tramite link:</strong> invece di inviare allegati pesanti via mail, puoi condividere il link del file impostando i permessi adeguati (solo visualizzazione o modifica).`
      );
    }

    // SCHEDA H: Outlook Web (posta elettronica istituzionale)
    if (mentionsOutlook) {
      return (
        `📧 <strong>Outlook — Posta Elettronica Istituzionale (@istitutochecchi.edu.it)</strong><br><br>` +
        `<strong>Outlook</strong> è il client di posta elettronica collegato al tuo account Microsoft 365 della scuola:<br><br>` +
        `• Serve per ricevere e inviare <strong>comunicazioni ufficiali e di servizio</strong> legate all'attività scolastica (evitando di usare indirizzi personali).<br>` +
        `• È accessibile comodamente <strong>via browser</strong> dal portale Microsoft 365 oppure tramite l'app <strong>Outlook</strong> su smartphone/tablet, sempre autenticandosi con le credenziali istituzionali.`
      );
    }

    // SCHEDA I: App Office sul Web (Word, Excel, PowerPoint, OneNote — Licenza A1)
    if (mentionsOfficeApps) {
      return (
        `📄 <strong>App Office sul Web (Licenza Microsoft 365 Education A1)</strong><br><br>` +
        `Con la licenza <strong>Microsoft 365 Education A1</strong> dell'Istituto puoi utilizzare le principali app Office direttamente <strong>tramite browser web</strong> (senza necessità di acquistare licenze Desktop a pagamento):<br><br>` +
        `• <strong>Word, Excel e PowerPoint (Web):</strong> per creare, leggere e modificare documenti, fogli di calcolo e presentazioni anche lavorando in collaborazione sullo stesso file.<br>` +
        `• <strong>OneNote:</strong> blocco appunti digitale utile per organizzare appunti, schede o materiali strutturati.<br>` +
        `• Se ti serve un file in locale su PC o in formato <strong>PDF</strong>, puoi sempre scaricarlo dal menu <em>File → Salva con nome / Scarica copia</em>.`
      );
    }

    // SCHEDA 1 (PANORAMICA GENERALE)
    if (mentionsM365General) {
      return (
        `🏫 <strong>Microsoft 365 Education (Licenza A1) — Panoramica per Neofiti</strong><br><br>` +
        `All'<strong>I.I.S. “Arturo Checchi”</strong> la piattaforma <strong>Microsoft 365 Education</strong> riunisce in un unico ambiente — accessibile con l'account istituzionale <strong>@istitutochecchi.edu.it</strong> — gli strumenti per la didattica, le riunioni e il lavoro quotidiano:<br><br>` +
        `• <strong>Microsoft Teams (cuore dell'attività scolastica):</strong> riunioni, collegi, consigli, team di classe, compiti, chat e condivisione materiali.<br>` +
        `• <strong>Altri strumenti della suite (versione web / A1):</strong> <strong>Outlook</strong> per la posta istituzionale, <strong>OneDrive</strong> per il cloud personale, <strong>SharePoint</strong> per spazi condivisi, <strong>Word, Excel, PowerPoint e OneNote</strong> online, e <strong>Microsoft Forms</strong> per verifiche/quiz e sondaggi.<br>` +
        `• <strong>Custodia e sicurezza:</strong> custodisci sempre con cura le credenziali (servono anche sui PC dei laboratori e sui notebook d'aula) e tieni pronto il metodo di <strong>autenticazione a due fattori (MFA)</strong>.<br><br>` +
        `💡 <strong>Vuoi approfondire un aspetto specifico? Puoi chiedermi ad esempio:</strong><br>` +
        `• <em>“Come funziona Teams per riunioni o team di classe?”</em><br>` +
        `• <em>“Come si crea un form/quiz per compiti?”</em><br>` +
        `• <em>“Come funziona l'autenticazione a due fattori / Authenticator?”</em><br>` +
        `• <em>“Come usare OneDrive o l'account sui notebook d'aula e laboratori?”</em><br><br>` +
        `🔗 <strong>Accesso web ufficiale:</strong> ${arturoLinkM365_48("https://www.office.com/", "Portale Microsoft 365 (office.com)")}`
      );
    }

    return null;
  } catch (err) {
    console.warn("Arturo SEZ-48 M365 Edu error:", err);
    return null;
  }
}

const _prevProcessQueryM365_48 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply48 = resolveMicrosoft365Edu48(rawQuery);
    if (reply48) {
      rispondiBot(reply48);
      return;
    }
  }

  if (_prevProcessQueryM365_48) {
    return await _prevProcessQueryM365_48(query);
  }
};
/* ==========================================================================
   [SEZ-49] CORREZIONE AUTOMATICA ERRORI DI BATTITURA (FUZZY / TYPO FIXER)
   ========================================================================== */

const ARTURO_TYPO_MAP_49 = {
  // Credenziali / Account / Password
  "pasword": "password",
  "passwrod": "password",
  "passord": "password",
  "pasw": "password",
  "psw": "password",
  "pwd": "password",
  "credenzali": "credenziali",
  "credenzilai": "credenziali",
  "credensiali": "credenziali",
  "credenzial": "credenziali",
  "acount": "account",
  "accout": "account",
  "accont": "account",
  "ripristno": "ripristino",
  "ripistino": "ripristino",
  "attivazone": "attivazione",
  "autenticatore": "authenticator",
  "autenticator": "authenticator",

  // Microsoft 365 / Software
  "teems": "teams",
  "tems": "teams",
  "temas": "teams",
  "outlok": "outlook",
  "outllok": "outlook",
  "outloook": "outlook",
  "ofice": "office",
  "offcie": "office",
  "offce": "office",
  "onedirve": "onedrive",
  "ondrive": "onedrive",
  "sharepont": "sharepoint",
  "shrepoint": "sharepoint",
  "exel": "excel",
  "excell": "excel",
  "powerpiont": "powerpoint",
  "powepoint": "powerpoint",

  // Scuola / Plessi / Uffici
  "orari": "orario",
  "oraro": "orario",
  "orairo": "orario",
  "segrteria": "segreteria",
  "segretria": "segreteria",
  "segretera": "segreteria",
  "appuntamneto": "appuntamento",
  "apuntamento": "appuntamento",
  "appuntameto": "appuntamento",
  "colaboratori": "collaboratori",
  "collaboratri": "collaboratori",
  "dirigete": "dirigente",
  "dirignete": "dirigente",
  "presde": "preside",
  "calzatureiro": "calzaturiero",
  "calzaturero": "calzaturiero",
  "lice": "liceo",
  "licoe": "liceo",
  "certifcato": "certificato",
  "certifiacto": "certificato",
  "iscrizone": "iscrizione",
  "iscrizioni": "iscrizione",
  "diplma": "diploma",
  "pagela": "pagella",
  "assnza": "assenza",
  "assenze": "assenza",
  "giustificazone": "giustificazione",
  "circolre": "circolare",
  "circolari": "circolare",
  "laboratroio": "laboratorio",
  "stampnte": "stampante",
  "proietore": "proiettore",
  "wfi": "wifi",
  "wifii": "wifi",

  // Funzioni extra Arturo
  "aforisama": "aforisma",
  "aforima": "aforisma",
  "aforsima": "aforisma",
  "citazone": "citazione",
  "barzeletta": "barzelletta",
  "barzelletta": "barzelletta",
  "indovinelo": "indovinello",
  "meto": "meteo",
  "mteo": "meteo",
  "dizionaroi": "dizionario",
  "sinonmi": "sinonimi"
};

const ARTURO_DICTIONARY_49 = [
  "password", "credenziali", "account", "ripristino", "attivazione", "authenticator",
  "teams", "outlook", "office", "onedrive", "sharepoint", "word", "excel", "powerpoint", "forms",
  "orario", "lezioni", "segreteria", "appuntamento", "collaboratori", "dirigente", "preside",
  "liceo", "moda", "calzaturiero", "sede", "centrale", "plesso", "succursale",
  "certificato", "iscrizione", "istruzione", "autorizzazione", "viaggio", "viaggi",
  "relazione", "proposta", "rimborso", "missione", "minorenni", "maggiorenni",
  "regolamento", "gita", "gite", "diploma", "pagella", "assenza", "giustificazione",
  "circolare", "comunicazione", "riunione", "collegio", "consiglio", "classe",
  "laboratorio", "stampante", "proiettore", "computer", "notebook", "rete", "wifi",
  "aforisma", "citazione", "barzelletta", "indovinello", "meteo", "dizionario", "sinonimi",
  "biblioteca", "palestra", "mensa", "trasporti", "autobus", "sciopero", "vacanze", "calendario"
];

function arturoLevenshtein49(a, b) {
  if (a === b) return 0;
  const alen = a.length;
  const blen = b.length;
  if (alen === 0) return blen;
  if (blen === 0) return alen;

  const dp = Array.from({ length: alen + 1 }, (_, i) => i);
  for (let j = 1; j <= blen; j++) {
    let prev = dp[0];
    dp[0] = j;
    for (let i = 1; i <= alen; i++) {
      const temp = dp[i];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i] = Math.min(
        dp[i] + 1,      // cancellazione
        dp[i - 1] + 1,  // inserimento
        prev + cost     // sostituzione
      );
      prev = temp;
    }
  }
  return dp[alen];
}

function arturoFixTypos49(rawQuery) {
  if (!rawQuery || typeof rawQuery !== "string") return rawQuery;

  // Non alterare URL o indirizzi email
  return rawQuery.replace(/[A-Za-zÀ-ÿ0-9@._:/-]+/g, (token) => {
    if (token.includes("@") || token.includes("://") || token.startsWith("www.")) {
      return token;
    }

    const lower = token.toLowerCase();
    // Ignora parole troppo corte (es. "il", "di", "su", "ok") o numeri
    if (lower.length < 4 || /^\d+$/.test(lower)) {
      return token;
    }

    // 1. Controllo dizionario rapido errori noti
    if (ARTURO_TYPO_MAP_49[lower]) {
      return ARTURO_TYPO_MAP_49[lower];
    }

    // 2. Se la parola è già esattamente nel dizionario, non toccarla
    if (ARTURO_DICTIONARY_49.includes(lower)) {
      return token;
    }

    // 3. Ricerca fuzzy con distanza di Levenshtein
    // Tollera max 1 errore su parole di 4-6 lettere, max 2 errori su parole >= 7 lettere
    const maxDist = lower.length >= 7 ? 2 : 1;
    let bestWord = null;
    let bestDist = maxDist + 1;

    for (const candidate of ARTURO_DICTIONARY_49) {
      if (Math.abs(candidate.length - lower.length) > maxDist) continue;
      // Richiede stessa iniziale per evitare falsi positivi su parole corte
      if (lower.length < 6 && candidate[0] !== lower[0]) continue;

      const dist = arturoLevenshtein49(lower, candidate);
      if (dist < bestDist) {
        bestDist = dist;
        bestWord = candidate;
      }
    }

    return bestWord || token;
  });
}

const _prevProcessQueryTypo49 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();
  const correctedQuery = arturoFixTypos49(rawQuery);

  if (correctedQuery !== rawQuery) {
    console.info(`[Arturo SEZ-49] Query corretta: "${rawQuery}" -> "${correctedQuery}"`);
  }

  if (_prevProcessQueryTypo49) {
    return await _prevProcessQueryTypo49(correctedQuery);
  }
};
/* ==========================================================================
   [SEZ-50] RADIO IN CHAT (EMITTENTI ITALIANE VERIFICATE + RADIO BROWSER)
   ========================================================================== */
async function arturoResolveRadio50(rawQuery) {
  try {
    const q = String(rawQuery || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (!q) return null;

    // Barriera anti-conflitto: non intercettare richieste scolastiche o di sistema
    if (/\b(?:circolar\w*|modul\w*|segreteri\w*|password|credenzial\w*|argo|didup|teams|office|m365|microsoft\s*365)\b/.test(q)) {
      return null;
    }

    const chiedeElencoRadio =
      /^(radio|le radio|lista radio|che radio ci sono|quali radio hai|radio disponibili)$/.test(q) ||
      q.includes("lista radio") ||
      q.includes("che radio");

    const catalogVerificato = [
      {
        nome: "Radio Deejay",
        alias: ["radio deejay", "deejay", "radio dj", "dj"],
        stream: "https://4c4b867c89244861ac216426883d1ad0.msvdn.net/radiodeejay/radiodeejay/master_ma.m3u8",
        web: "https://www.deejay.it/on-air/"
      },
      {
        nome: "Radio Italia Solo Musica Italiana",
        alias: ["radio italia", "italia solo musica italiana"],
        stream: "https://stream4.xdevel.com/audio0s976608-1379/stream/icecast.audio",
        web: "https://www.radioitalia.it/radio"
      },
      {
        nome: "Radio Ibiza",
        alias: ["radio ibiza", "ibiza"],
        stream: "https://stream9.xdevel.com/audio0s975889-504/stream/icecast.audio",
        web: "https://www.radioibiza.it/"
      },
      {
        nome: "Radio Kiss Kiss",
        alias: ["radio kiss kiss", "kiss kiss", "kisskiss"],
        stream: "https://kisskiss.fluidstream.eu/KissKiss.mp3",
        web: "https://kisskiss.it/radio/"
      },
      {
        nome: "RTL 102.5",
        alias: ["rtl 102 5", "rtl 102.5", "rtl"],
        stream: "https://streamingv2.shoutcast.com/rtl-1025",
        web: "https://play.rtl.it/live/1/radiovisione/"
      },
      {
        nome: "RDS 100% Grandi Successi",
        alias: ["rds", "radio rds", "radio dimensione suono"],
        stream: "https://icstream.rds.radio/rds",
        web: "https://www.rds.it/diretta"
      },
      {
        nome: "Radio 105",
        alias: ["radio 105", "105"],
        stream: "https://icecast.unitedradio.it/Radio105.mp3",
        web: "https://www.105.net/sezioni/733/diretta"
      },
      {
        nome: "Virgin Radio Italia",
        alias: ["virgin radio", "virgin"],
        stream: "https://icecast.unitedradio.it/Virgin.mp3",
        web: "https://www.virginradio.it/sezioni/1184/diretta"
      },
      {
        nome: "Radio Capital",
        alias: ["radio capital", "capital"],
        stream: "https://4c4b867c89244861ac216426883d1ad0.msvdn.net/radiocapital/radiocapital/master_ma.m3u8",
        web: "https://www.capital.it/on-air/"
      },
      {
        nome: "Radio 24",
        alias: ["radio 24", "radio24"],
        stream: "https://ilsole24ore-radio.akamaized.net/hls/live/2035301/radio24/playlist.m3u8",
        web: "https://www.radio24.ilsole24ore.com/diretta"
      },
      {
        nome: "Rai Radio 1",
        alias: ["rai radio 1", "radio 1", "radio uno", "rairadio1"],
        stream: "https://icestreaming.rai.it/1.mp3",
        web: "https://www.raiplaysound.it/radio1"
      },
      {
        nome: "Rai Radio 2",
        alias: ["rai radio 2", "radio 2", "radio due", "rairadio2"],
        stream: "https://icestreaming.rai.it/2.mp3",
        web: "https://www.raiplaysound.it/radio2"
      },
      {
        nome: "Rai Radio 3",
        alias: ["rai radio 3", "radio 3", "radio tre", "rairadio3"],
        stream: "https://icestreaming.rai.it/3.mp3",
        web: "https://www.raiplaysound.it/radio3"
      }
    ];

    const haComandoRadio =
      chiedeElencoRadio ||
      /\b(metti|ascolta|apri|avvia|fai partire|sintonizza)\s+(la\s+)?radio\b/.test(q) ||
      /\bradio\b/.test(q) ||
      q.includes("stazione radio") ||
      catalogVerificato.some((r) => r.alias.some((a) => q === a || q.includes(a)));

    if (!haComandoRadio) return null;

    if (chiedeElencoRadio) {
      const elencoHtml = catalogVerificato
        .map((r) => `• Scrivi <code>metti ${r.nome}</code>`)
        .join("<br>");

      return `
        📻 <strong>Radio principali disponibili in chat</strong><br><br>
        ${elencoHtml}<br><br>
        ℹ️ <em>Puoi anche cercare qualsiasi altra emittente scrivendo <code>metti radio [nome]</code>.</em>
      `;
    }

    const qPulita = q
      .replace(/\b(metti|ascolta|apri|avvia|fai partire|sintonizza|la|una|stazione|di|su|in|chat)\b/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    const matchCatalogo = catalogVerificato.find((r) =>
      r.alias.some((a) => qPulita === a || qPulita.includes(a))
    );

    if (matchCatalogo) {
      const isHls = matchCatalogo.stream.endsWith(".m3u8");
      const playerHtml = !isHls
        ? `<div style="margin:10px 0;"><audio controls preload="none" src="${matchCatalogo.stream}" style="width:100%;max-width:360px;">Il tuo browser non supporta l'audio HTML5.</audio></div>`
        : "";

      return `
        📻 <strong>${matchCatalogo.nome} (IT)</strong><br><br>
        ${playerHtml}
        • <a href="${matchCatalogo.web}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Ascolta dal Player Ufficiale (Consigliato)</a><br>
        • <a href="${matchCatalogo.stream}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri flusso stream diretto</a><br><br>
        ℹ️ <em>Alcuni browser bloccano lo streaming continuo dentro i widget chat: in quel caso usa il Player Ufficiale qui sopra.</em>
      `;
    }

    let nomeStazione = String(rawQuery || "")
      .replace(/\b(metti|ascolta|apri|avvia|fai partire|sintonizza|la|una|stazione|di|su|in|chat)\b/gi, " ")
      .replace(/\bradio\b/gi, " ")
      .replace(/[?!.,;]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!nomeStazione || nomeStazione.length < 2) {
      nomeStazione = "Kiss Kiss";
    }

    const endpoint = `https://de1.api.radio-browser.info/json/stations/search?name=${encodeURIComponent(nomeStazione)}&order=clickcount&reverse=true&hidebroken=true&lastcheckok=1&limit=15`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);

    try {
      const res = await fetch(endpoint, {
        headers: { "Accept": "application/json" },
        signal: controller.signal
      });

      if (res.ok) {
        const stazioni = await res.json();
        if (Array.isArray(stazioni) && stazioni.length > 0) {
          const queryLower = nomeStazione.toLowerCase();
          const valideHttps = stazioni.filter((s) => (s.url_resolved || "").startsWith("https://"));
          const pool = valideHttps.length > 0 ? valideHttps : stazioni;

          const scelta =
            pool.find((s) => s.countrycode === "IT" && (s.name || "").toLowerCase().includes(queryLower)) ||
            pool.find((s) => (s.name || "").toLowerCase().startsWith(queryLower)) ||
            pool[0];

          const nomePulito = (scelta.name || nomeStazione).trim();
          const paese = scelta.countrycode ? ` (${scelta.countrycode})` : "";
          const streamUrl = scelta.url_resolved || scelta.url || "";
          const homepage = scelta.homepage || "";

          const playerHtml = streamUrl.startsWith("https://") && !streamUrl.includes(".m3u8")
            ? `<div style="margin:10px 0;"><audio controls preload="none" src="${streamUrl}" style="width:100%;max-width:360px;">Il tuo browser non supporta l'audio HTML5.</audio></div>`
            : "";

          const linkSitoHtml = homepage
            ? `• <a href="${homepage}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri sito / player ufficiale</a><br>`
            : "";

          const linkStreamHtml = streamUrl
            ? `• <a href="${streamUrl}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri flusso audio diretto</a><br>`
            : "";

          return `
            📻 <strong>${nomePulito}${paese}</strong><br><br>
            ${playerHtml}
            ${linkSitoHtml}
            ${linkStreamHtml}
            <br>ℹ️ <em>Se il player integrato non parte per restrizioni del browser, clicca sul sito o sul flusso diretto.</em>
          `;
        }
      }
    } finally {
      clearTimeout(timer);
    }

    return `
      📻 <strong>Radio: ${nomeStazione}</strong><br><br>
      Non ho trovato uno stream attivo per <strong>${nomeStazione}</strong>.<br>
      Scrivi <code>lista radio</code> per vedere le emittenti principali già pronte oppure cerca su <a href="https://www.radio-browser.info/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Radio Browser</a>.
    `;
  } catch (err) {
    console.warn("Arturo SEZ-50 Radio error:", err);
    return null;
  }
}

const _prevProcessQueryRadio50 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply50 = await arturoResolveRadio50(rawQuery);
    if (reply50) {
      rispondiBot(reply50);
      return;
    }
  }

  if (_prevProcessQueryRadio50) {
    return await _prevProcessQueryRadio50(query);
  }
};
/* ==========================================================================
   [SEZ-51] PALINSESTI TV ITALIANE (TVMAZE IT + GUIDE UFFICIALI ITALIANE)
   ========================================================================== */
async function arturoResolveTv51(rawQuery) {
  try {
    const q = String(rawQuery || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (!q) return null;

    // Barriera anti-conflitto: evita interferenze con richieste scolastiche o di sistema
    if (/\b(?:circolar\w*|modul\w*|segreteri\w*|password|credenzial\w*|argo|didup|teams|office|m365|microsoft\s*365)\b/.test(q)) {
      return null;
    }

    const canaliItaliani = [
      { nome: "Rai 1", alias: ["rai 1", "rai1", "rai uno", "uno"], link: "https://www.raiplay.it/dirette/rai1" },
      { nome: "Rai 2", alias: ["rai 2", "rai2", "rai due", "due"], link: "https://www.raiplay.it/dirette/rai2" },
      { nome: "Rai 3", alias: ["rai 3", "rai3", "rai tre", "tre"], link: "https://www.raiplay.it/dirette/rai3" },
      { nome: "Canale 5", alias: ["canale 5", "canale5", "cinque"], link: "https://mediasetinfinity.mediaset.it/diretta/canale5_c5" },
      { nome: "Italia 1", alias: ["italia 1", "italia1"], link: "https://mediasetinfinity.mediaset.it/diretta/italia1_i1" },
      { nome: "Rete 4", alias: ["rete 4", "rete4", "quattro"], link: "https://mediasetinfinity.mediaset.it/diretta/rete4_r4" },
      { nome: "La7", alias: ["la7", "la 7"], link: "https://www.la7.it/dirette-tv" },
      { nome: "TV8", alias: ["tv8", "tv 8"], link: "https://tv8.it/streaming" },
      { nome: "Nove", alias: ["nove", "canale nove"], link: "https://nove.tv/diretta" }
    ];

    const canaleMatch = canaliItaliani.find((c) =>
      c.alias.some((a) => new RegExp(`\\b${a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(q))
    );

    const haTriggerTv =
      Boolean(canaleMatch) ||
      q.includes("palinsesto") ||
      q.includes("programma tv") ||
      q.includes("programmi tv") ||
      q.includes("cosa fanno in tv") ||
      q.includes("stasera in tv") ||
      q.includes("oggi in tv") ||
      /\btv\b/.test(q);

    if (!haTriggerTv) return null;

    const oggiIso = new Date().toISOString().slice(0, 10);
    const endpointIt = `https://api.tvmaze.com/schedule?country=IT&date=${encodeURIComponent(oggiIso)}`;

    let righeTvMazeIt = [];
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);

    try {
      const res = await fetch(endpointIt, { signal: controller.signal });
      if (res.ok) {
        const episodi = await res.json();
        if (Array.isArray(episodi) && episodi.length > 0) {
          const filtrati = canaleMatch
            ? episodi.filter((ep) => {
                const rete = String(ep.show?.network?.name || ep.show?.webChannel?.name || "").toLowerCase();
                return rete.includes(canaleMatch.nome.toLowerCase());
              })
            : episodi;

          const listaDaUsare = filtrati.length > 0 ? filtrati : episodi;
          righeTvMazeIt = listaDaUsare.slice(0, 5).map((ep) => {
            const ora = ep.airtime || "--:--";
            const titolo = ep.show?.name || "Programma";
            const rete = ep.show?.network?.name || ep.show?.webChannel?.name || "IT";
            return `• <strong>${ora}</strong> — ${titolo} (${rete})`;
          });
        }
      }
    } finally {
      clearTimeout(timer);
    }

    const intestazione = canaleMatch
      ? `📺 <strong>Palinsesto TV Italia — ${canaleMatch.nome}</strong>`
      : `📺 <strong>Palinsesto TV Italia (${oggiIso})</strong>`;

    const bloccoTvMaze = righeTvMazeIt.length > 0
      ? `<br><strong>Segnalazioni TVmaze (IT):</strong><br>${righeTvMazeIt.join("<br>")}<br>`
      : `<br>ℹ️ <em>Per i canali del digitale terrestre italiano (Rai, Mediaset, La7, TV8, Nove) consulta direttamente le guide TV italiane qui sotto:</em><br>`;

    const linkCanale = canaleMatch
      ? `• <a href="${canaleMatch.link}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Diretta / Streaming ufficiale ${canaleMatch.nome}</a><br>`
      : "";

    return `
      ${intestazione}<br>
      ${bloccoTvMaze}<br>
      ${linkCanale}
      • <a href="https://www.sorrisi.com/guidatv/canali-tv/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Guida TV Completa — TV Sorrisi e Canzoni</a><br>
      • <a href="https://www.superguidatv.it/oggi-in-tv/" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Oggi in TV — Super Guida TV</a>
    `;
  } catch (err) {
    console.warn("Arturo SEZ-51 TV error:", err);
    return null;
  }
}

const _prevProcessQueryTv51 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();

  if (rawQuery && typeof rispondiBot === "function") {
    const reply51 = await arturoResolveTv51(rawQuery);
    if (reply51) {
      rispondiBot(reply51);
      return;
    }
  }

  if (_prevProcessQueryTv51) {
    return await _prevProcessQueryTv51(query);
  }
};
/* ==========================================================================
   [SEZ-52] PULSANTI RAPIDI FEEDBACK (👍 / 👎) DOPO LA PRIMA DOMANDA IN CHAT
   ========================================================================== */
(function initArturoFeedback52() {
  const FEEDBACK_FORM_URL = "https://forms.cloud.microsoft/e/bacQu5e29G";
  const FALLBACK_EMAIL = "FIIS00300C@istruzione.it";

  let sbloccatoDopoDomanda = false;
  let conteggioInizialeMessaggi = null;

  function trovaUltimaDomandaUtente(botMsgEl) {
    try {
      let prev = botMsgEl.previousElementSibling;
      while (prev) {
        const cls = (prev.className || "").toLowerCase();
        const txt = (prev.textContent || "").trim();
        if (txt && (cls.includes("user") || cls.includes("utente") || cls.includes("right"))) {
          return txt.slice(0, 300);
        }
        prev = prev.previousElementSibling;
      }
    } catch (e) {
      // Ignora
    }
    return "Domanda non rilevata";
  }

  function creaUrlSegnalazione(domandaUtente, anteprimaRisposta) {
    if (FEEDBACK_FORM_URL && FEEDBACK_FORM_URL.startsWith("http")) {
      return FEEDBACK_FORM_URL;
    }
    const oggetto = encodeURIComponent("Feedback Assistente Virtuale Arturo - Segnalazione risposta");
    const corpo = encodeURIComponent(
      `Buongiorno,\n\nvorrei segnalare una risposta dell'assistente virtuale Arturo:\n\n` +
      `• Domanda inserita: "${domandaUtente}"\n` +
      `• Risposta ricevuta (estratto): "${anteprimaRisposta}"\n\n` +
      `• Note / Suggerimento:\n`
    );
    return `mailto:${FALLBACK_EMAIL}?subject=${oggetto}&body=${corpo}`;
  }

  function aggiungiBarraFeedback(msgEl) {
    if (!msgEl || !sbloccatoDopoDomanda) return;
    if (msgEl.dataset.arturoFbAttached === "1") return;
    if (msgEl.querySelector("[data-arturo-fb-bar='1']")) {
      msgEl.dataset.arturoFbAttached = "1";
      return;
    }

    const testo = (msgEl.textContent || "").trim();
    if (!testo || testo.length < 15) return;

    const cls = (msgEl.className || "").toLowerCase();
    if (cls.includes("user") || cls.includes("utente")) return;

    msgEl.dataset.arturoFbAttached = "1";

    const bar = document.createElement("div");
    bar.setAttribute("data-arturo-fb-bar", "1");
    bar.style.cssText =
      "margin-top:10px;padding-top:8px;border-top:1px solid rgba(30,58,138,0.14);" +
      "display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:12px;color:#475569;";

    const label = document.createElement("span");
    label.textContent = "Questa risposta è stata utile?";

    const btnUp = document.createElement("button");
    btnUp.type = "button";
    btnUp.innerHTML = "👍 Utile";
    btnUp.style.cssText =
      "cursor:pointer;border:1px solid #cbd5e1;background:#ffffff;color:#1e293b;" +
      "border-radius:999px;padding:3px 10px;font-size:12px;font-weight:600;transition:all .15s;";

    const btnDown = document.createElement("button");
    btnDown.type = "button";
    btnDown.innerHTML = "👎 Da migliorare";
    btnDown.style.cssText =
      "cursor:pointer;border:1px solid #cbd5e1;background:#ffffff;color:#1e293b;" +
      "border-radius:999px;padding:3px 10px;font-size:12px;font-weight:600;transition:all .15s;";

    const esitoBox = document.createElement("div");
    esitoBox.style.cssText = "width:100%;display:none;margin-top:4px;font-size:12px;line-height:1.45;";

    btnUp.addEventListener("click", () => {
      btnUp.style.background = "#dcfce7";
      btnUp.style.borderColor = "#16a34a";
      btnUp.style.color = "#166534";
      btnUp.disabled = true;
      btnDown.disabled = true;
      btnDown.style.opacity = "0.5";
      esitoBox.style.display = "block";
      esitoBox.innerHTML =
        `<span style="color:#166534;font-weight:600;">✅ Grazie per il tuo feedback!</span> ` +
        `(<a href="${FEEDBACK_FORM_URL}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;text-decoration:underline;">Lascia un suggerimento rapido</a>)`;
    });

    btnDown.addEventListener("click", () => {
      btnDown.style.background = "#fee2e2";
      btnDown.style.borderColor = "#dc2626";
      btnDown.style.color = "#991b1b";
      btnUp.disabled = true;
      btnDown.disabled = true;
      btnUp.style.opacity = "0.5";

      const domanda = trovaUltimaDomandaUtente(msgEl);
      const estratto = testo.replace(/\s+/g, " ").slice(0, 140);
      const linkSegnala = creaUrlSegnalazione(domanda, estratto);

      esitoBox.style.display = "block";
      esitoBox.innerHTML =
        `<div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:8px;padding:8px 10px;color:#7c2d12;">` +
        `Ci dispiace che la risposta non sia stata completa. Bastano 20 secondi per aiutarci a migliorare Arturo:<br>` +
        `👉 <a href="${linkSegnala}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Compila il modulo rapido di feedback</a>` +
        `</div>`;
    });

    bar.appendChild(label);
    bar.appendChild(btnUp);
    bar.appendChild(btnDown);
    bar.appendChild(esitoBox);
    msgEl.appendChild(bar);
  }

  function getCandidatiMessaggi() {
    if (typeof document === "undefined") return [];
    let candidati = Array.from(
      document.querySelectorAll(".bot-message, .message.bot, [class*='bot-message'], [class*='bot'], .message")
    );
    if (candidati.length === 0) {
      candidati = Array.from(document.querySelectorAll("div")).filter((el) => {
        const cls = (el.className || "").toLowerCase();
        const txt = (el.textContent || "").trim();
        return (
          txt.length > 25 &&
          !cls.includes("user") &&
          !cls.includes("utente") &&
          !el.querySelector("input, textarea, button[type='submit']") &&
          el.children.length <= 8
        );
      });
    }
    return candidati.filter((el) => {
      const cls = (el.className || "").toLowerCase();
      if (cls.includes("user") || cls.includes("utente")) return false;
      if (el.querySelectorAll(".message, .bot-message").length > 1) return false;
      return true;
    });
  }

  function scansionaMessaggi() {
    if (typeof document === "undefined") return;
    const candidati = getCandidatiMessaggi();

    if (conteggioInizialeMessaggi === null) {
      conteggioInizialeMessaggi = candidati.length;
    }

    // Se compaiono nuovi messaggi dopo l'apertura/benvenuto iniziale, abilita il feedback
    if (candidati.length > conteggioInizialeMessaggi) {
      sbloccatoDopoDomanda = true;
    }

    if (!sbloccatoDopoDomanda) return;

    candidati.forEach((el) => aggiungiBarraFeedback(el));
  }

  window.__arturoSbloccaFeedback52 = function() {
    sbloccatoDopoDomanda = true;
    setTimeout(scansionaMessaggi, 120);
    setTimeout(scansionaMessaggi, 500);
  };

  if (typeof window !== "undefined" && typeof document !== "undefined") {
    const startObserver = () => {
      scansionaMessaggi();
      const observer = new MutationObserver(() => {
        setTimeout(scansionaMessaggi, 60);
      });
      observer.observe(document.body, { childList: true, subtree: true });
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", startObserver);
    } else {
      startObserver();
    }
  }
})();

// Intercetta le domande inviate per abilitare il feedback dalla prima risposta reale + comando "feedback"
const _prevProcessQueryFeedback52 = typeof processUserQuery === "function" ? processUserQuery : null;

processUserQuery = async function(query) {
  const rawQuery = (query || "").trim();
  const q = rawQuery
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

  if (rawQuery && typeof window.__arturoSbloccaFeedback52 === "function") {
    window.__arturoSbloccaFeedback52();
  }

  if (
    q &&
    /^(feedback|lascia un feedback|invia feedback|suggerimento|segnala un problema|valuta arturo)$/.test(q) &&
    typeof rispondiBot === "function"
  ) {
    rispondiBot(
      `💬 <strong>Aiutaci a migliorare Arturo 💡</strong><br><br>` +
      `Puoi valutare ogni risposta cliccando su <strong>👍 Utile</strong> o <strong>👎 Da migliorare</strong> sotto i messaggi, oppure compilare subito il questionario rapido (20 secondi):<br><br>` +
      `👉 <a href="https://forms.cloud.microsoft/e/bacQu5e29G" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Apri il Modulo Feedback Arturo</a>`
    );
    return;
  }

  if (_prevProcessQueryFeedback52) {
    const res = await _prevProcessQueryFeedback52(query);
    if (rawQuery && typeof window.__arturoSbloccaFeedback52 === "function") {
      window.__arturoSbloccaFeedback52();
    }
    return res;
  }
};
/* ==========================================================================
   [SEZ-52] PULSANTI RAPIDI FEEDBACK (👍 / 👎) CON INVIO SILENZIOSO + FORMS
   ========================================================================== */
(function initArturoFeedback52() {
  try {
    if (typeof window === "undefined" || typeof document === "undefined") return;

    // 1. Nuovo endpoint Google Apps Script (Foglio Google) per salvataggio clic 👍 / 👎
    const APPS_SCRIPT_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbw9JunCOTnu3OryLujrTJhqTGkGnYFsWiOT7w_6svk9FfY1XQIdz5IaSpdPMd1XFptD/exec";
    // 2. Link al Microsoft Form per eventuali commenti testuali
    const FEEDBACK_FORM_URL = "https://forms.cloud.microsoft/e/bacQu5e29G";

    let sbloccato = false;
    let conteggioIniziale = null;
    let timerScansione = null;

    function inviaVotoSilenzioso(voto, domanda, risposta) {
      if (!APPS_SCRIPT_WEBHOOK_URL || !APPS_SCRIPT_WEBHOOK_URL.startsWith("http")) return;
      try {
        const params = new URLSearchParams({
          voto: voto || "",
          domanda: (domanda || "Non rilevata").slice(0, 300),
          risposta: (risposta || "").slice(0, 220),
          t: String(Date.now())
        });
        const fullUrl = APPS_SCRIPT_WEBHOOK_URL + "?" + params.toString();
        fetch(fullUrl, { method: "GET", mode: "no-cors", cache: "no-store" }).catch(function () {});
      } catch (e) {}
    }

    function trovaUltimaDomandaDaBarra(barEl) {
      try {
        const msgBox = barEl.closest(".bot-message, .message.bot, [class*='bot-message'], [class*='bot'], .message") || barEl.parentElement;
        let prev = msgBox ? msgBox.previousElementSibling : null;
        while (prev) {
          const cls = (prev.className || "").toLowerCase();
          const txt = (prev.textContent || "").trim();
          if (txt && (cls.includes("user") || cls.includes("utente") || cls.includes("right"))) {
            return txt.slice(0, 300);
          }
          prev = prev.previousElementSibling;
        }
      } catch (e) {}
      return "Domanda non rilevata";
    }

    function estraiEstrattoRispostaDaBarra(barEl) {
      try {
        const msgBox = barEl.closest(".bot-message, .message.bot, [class*='bot-message'], [class*='bot'], .message") || barEl.parentElement;
        if (!msgBox) return "";
        const clone = msgBox.cloneNode(true);
        const bars = clone.querySelectorAll("[data-arturo-fb-bar='1']");
        bars.forEach(function (b) { b.remove(); });
        return (clone.textContent || "").replace(/\s+/g, " ").trim().slice(0, 220);
      } catch (e) {
        return "";
      }
    }

    // Delegazione globale in fase di cattura: garantisce il clic anche con overlay o stopPropagation
    document.addEventListener("click", function (ev) {
      const target = ev.target;
      if (!target || typeof target.closest !== "function") return;

      const btnUp = target.closest("[data-arturo-fb-up='1']");
      const btnDown = target.closest("[data-arturo-fb-down='1']");
      if (!btnUp && !btnDown) return;

      ev.preventDefault();
      ev.stopPropagation();

      const barEl = (btnUp || btnDown).closest("[data-arturo-fb-bar='1']");
      if (!barEl || barEl.dataset.arturoFbVoted === "1") return;
      barEl.dataset.arturoFbVoted = "1";

      const upEl = barEl.querySelector("[data-arturo-fb-up='1']");
      const downEl = barEl.querySelector("[data-arturo-fb-down='1']");
      const esitoBox = barEl.querySelector("[data-arturo-fb-esito='1']");

      if (upEl) {
        upEl.disabled = true;
        upEl.style.pointerEvents = "none";
      }
      if (downEl) {
        downEl.disabled = true;
        downEl.style.pointerEvents = "none";
      }

      const domanda = trovaUltimaDomandaDaBarra(barEl);
      const estratto = estraiEstrattoRispostaDaBarra(barEl);

      if (btnUp) {
        if (upEl) {
          upEl.style.background = "#dcfce7";
          upEl.style.borderColor = "#16a34a";
          upEl.style.color = "#166534";
        }
        if (downEl) {
          downEl.style.opacity = "0.45";
        }
        inviaVotoSilenzioso("👍 Utile", domanda, estratto);
        if (esitoBox) {
          esitoBox.style.display = "block";
          esitoBox.innerHTML =
            '<span style="color:#166534;font-weight:600;">✅ Grazie, valutazione registrata!</span> ' +
            '(<a href="' + FEEDBACK_FORM_URL + '" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;text-decoration:underline;">Vuoi aggiungere un suggerimento?</a>)';
        }
      } else if (btnDown) {
        if (downEl) {
          downEl.style.background = "#fee2e2";
          downEl.style.borderColor = "#dc2626";
          downEl.style.color = "#991b1b";
        }
        if (upEl) {
          upEl.style.opacity = "0.45";
        }
        inviaVotoSilenzioso("👎 Da migliorare", domanda, estratto);
        if (esitoBox) {
          esitoBox.style.display = "block";
          esitoBox.innerHTML =
            '<div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:8px;padding:8px 10px;color:#7c2d12;">' +
            '✅ Segnalazione registrata! Se vuoi spiegarci cosa mancava (20 secondi):<br>' +
            '👉 <a href="' + FEEDBACK_FORM_URL + '" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Compila il modulo rapido di feedback</a>' +
            '</div>';
        }
      }
    }, true);

    function aggiungiBarraFeedback(msgEl) {
      if (!msgEl || !sbloccato) return;
      if (msgEl.dataset.arturoFbAttached === "1") return;
      if (msgEl.querySelector("[data-arturo-fb-bar='1']")) {
        msgEl.dataset.arturoFbAttached = "1";
        return;
      }

      const testo = (msgEl.textContent || "").trim();
      if (!testo || testo.length < 15) return;

      const cls = (msgEl.className || "").toLowerCase();
      if (cls.includes("user") || cls.includes("utente")) return;

      msgEl.dataset.arturoFbAttached = "1";

      const bar = document.createElement("div");
      bar.setAttribute("data-arturo-fb-bar", "1");
      bar.style.cssText =
        "flex-basis:100%;width:100%;box-sizing:border-box;position:relative;z-index:5;pointer-events:auto;" +
        "margin-top:10px;padding-top:8px;border-top:1px solid rgba(30,58,138,0.14);" +
        "display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:12px;color:#475569;";

      const label = document.createElement("span");
      label.textContent = "Questa risposta è stata utile?";
      label.style.cssText = "flex-basis:100%;font-size:12px;color:#475569;";

      const btnUp = document.createElement("button");
      btnUp.type = "button";
      btnUp.setAttribute("data-arturo-fb-up", "1");
      btnUp.innerHTML = "👍 Utile";
      btnUp.style.cssText =
        "cursor:pointer;pointer-events:auto;position:relative;z-index:6;" +
        "border:1px solid #cbd5e1;background:#ffffff;color:#1e293b;" +
        "border-radius:999px;padding:4px 12px;font-size:12px;font-weight:600;";

      const btnDown = document.createElement("button");
      btnDown.type = "button";
      btnDown.setAttribute("data-arturo-fb-down", "1");
      btnDown.innerHTML = "👎 Da migliorare";
      btnDown.style.cssText =
        "cursor:pointer;pointer-events:auto;position:relative;z-index:6;" +
        "border:1px solid #cbd5e1;background:#ffffff;color:#1e293b;" +
        "border-radius:999px;padding:4px 12px;font-size:12px;font-weight:600;";

      const esitoBox = document.createElement("div");
      esitoBox.setAttribute("data-arturo-fb-esito", "1");
      esitoBox.style.cssText = "flex-basis:100%;width:100%;display:none;margin-top:4px;font-size:12px;line-height:1.45;";

      bar.appendChild(label);
      bar.appendChild(btnUp);
      bar.appendChild(btnDown);
      bar.appendChild(esitoBox);
      msgEl.appendChild(bar);
    }

    function getCandidati() {
      let lista = Array.from(
        document.querySelectorAll(".bot-message, .message.bot, [class*='bot-message'], [class*='bot']")
      );
      if (lista.length === 0) {
        lista = Array.from(document.querySelectorAll(".message")).filter(function (el) {
          const cls = (el.className || "").toLowerCase();
          return !cls.includes("user") && !cls.includes("utente");
        });
      }
      return lista.filter(function (el) {
        if (el.closest("[data-arturo-fb-bar='1']")) return false;
        if (el.querySelectorAll(".message, .bot-message").length > 1) return false;
        return true;
      });
    }

    function scansiona() {
      try {
        const candidati = getCandidati();
        if (conteggioIniziale === null) {
          conteggioIniziale = candidati.length;
        }
        if (candidati.length > conteggioIniziale) {
          sbloccato = true;
        }
        if (!sbloccato) return;
        candidati.forEach(function (el) {
          aggiungiBarraFeedback(el);
        });
      } catch (e) {}
    }

    function programmaScansione() {
      if (timerScansione) clearTimeout(timerScansione);
      timerScansione = setTimeout(scansiona, 120);
    }

    document.addEventListener("click", function (ev) {
      const target = ev.target;
      if (!target) return;
      if (target.closest("button, [type='submit'], .quick-btn, .suggestion-btn")) {
        sbloccato = true;
        setTimeout(scansiona, 250);
        setTimeout(scansiona, 800);
      }
    }, true);

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" && !ev.shiftKey) {
        sbloccato = true;
        setTimeout(scansiona, 250);
        setTimeout(scansiona, 800);
      }
    }, true);

    function avvia() {
      scansiona();
      if (document.body && typeof MutationObserver !== "undefined") {
        const obs = new MutationObserver(function (mutations) {
          const soloNostro = mutations.every(function (m) {
            return Array.from(m.addedNodes || []).every(function (n) {
              return n && n.nodeType === 1 && ((n.hasAttribute && n.hasAttribute("data-arturo-fb-bar")) || (n.querySelector && n.querySelector("[data-arturo-fb-bar='1']")));
            });
          });
          if (!soloNostro) {
            programmaScansione();
          }
        });
        obs.observe(document.body, { childList: true, subtree: true });
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", avvia);
    } else {
      avvia();
    }
  } catch (err) {
    console.warn("Arturo SEZ-52 non bloccante:", err);
  }
})();
/* ==========================================================================
   [SEZ-53] PRIORITÀ FORM UFFICIALE USCITA ANTICIPATA + PRECISAZIONE SPORTIVI
   ========================================================================== */
(function initArturoUscitaAnticipata53() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  // Link diretto al Microsoft Form ufficiale per Uscita Anticipata Saltuaria
  const URL_FORM_UFFICIALE = "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUQ1M4WU8wRVdSRlJLOURTRUxLQTRYQ1c5Ni4u";
  // Opzionale: se hai anche l'URL diretto del PDF motivi sportivi, incollalo qui
  const URL_PDF_SPORTIVI = "";

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function sembraUscitaAnticipata(q) {
    if (!q) return false;
    const parole = q.split(" ");
    const haUscita = parole.some(function (p) {
      return p.indexOf("uscit") !== -1;
    });
    const haAnticipata = parole.some(function (p) {
      return p.indexOf("anticip") === 0 || p.indexOf("antic") === 0;
    });
    return haUscita && haAnticipata;
  }

  function trovaUrlNelDomEsistente(paroleChiave) {
    try {
      const links = Array.from(document.querySelectorAll("a[href]"));
      for (let i = 0; i < links.length; i++) {
        const a = links[i];
        const href = (a.getAttribute("href") || "").trim();
        if (!href || href === "#") continue;

        const box = a.closest(".bot-message, .message.bot, .message, div") || a.parentElement;
        const contesto = normalizzaTesto((box ? box.textContent : "") + " " + (a.textContent || ""));

        if (paroleChiave.every(function (kw) { return contesto.indexOf(normalizzaTesto(kw)) !== -1; })) {
          return href;
        }
      }
    } catch (e) {}
    return "";
  }

  document.addEventListener("click", function (ev) {
    const btn = ev.target && ev.target.closest ? ev.target.closest("[data-arturo-cmd]") : null;
    if (!btn) return;
    ev.preventDefault();
    ev.stopPropagation();

    const cmd = btn.getAttribute("data-arturo-cmd") || "";
    if (!cmd) return;

    const input = document.querySelector("input[type='text'], textarea, #userInput, .chat-input input, .chat-input textarea");
    const form = input ? input.closest("form") : document.querySelector("form");
    const sendBtn = document.querySelector("button[type='submit'], #sendBtn, .send-btn, [class*='send'] button");

    if (input) {
      input.value = cmd;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }

    if (form && typeof form.requestSubmit === "function") {
      form.requestSubmit();
    } else if (sendBtn) {
      sendBtn.click();
    } else if (typeof processUserQuery === "function") {
      processUserQuery(cmd);
    }
  }, true);

  const _prevProcessQueryUscita53 = typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);
    const soloSportivi = q.indexOf("sportiv") !== -1;

    if (!soloSportivi && sembraUscitaAnticipata(q) && typeof rispondiBot === "function") {
      const urlForm = URL_FORM_UFFICIALE || trovaUrlNelDomEsistente(["uscita anticipata", "saltuaria"]);
      const urlSport = URL_PDF_SPORTIVI || trovaUrlNelDomEsistente(["uscita anticipata", "sportiv"]);

      let html =
        `📋 <strong>Richiesta Uscita Anticipata — Procedura Ufficiale</strong><br><br>` +
        `1️⃣ <strong>Modulo Digitale Ufficiale (Uscita Anticipata Saltuaria):</strong><br>` +
        `⚠️ <em>Attenzione:</em> per le uscite anticipate ordinarie/saltuarie il vecchio modulo cartaceo/PDF <strong>non è più utilizzato</strong>; va compilato esclusivamente il <strong>Form digitale ufficiale</strong>.<br>`;

      if (urlForm) {
        html +=
          `<div style="margin:8px 0 14px 0;"><a href="${urlForm}" target="_blank" rel="noopener noreferrer" ` +
          `style="display:inline-block;background:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:600;">` +
          `🔗 Compila il Modulo Digitale</a></div>`;
      }

      html +=
        `<hr style="border:none;border-top:1px solid rgba(30,58,138,0.15);margin:10px 0;">` +
        `2️⃣ <strong>Caso specifico — Motivi Sportivi:</strong><br>` +
        `Se invece l'uscita anticipata è legata a motivi sportivi, è disponibile l'apposito modulo PDF:<br>`;

      if (urlSport) {
        html +=
          `<div style="margin-top:8px;"><a href="${urlSport}" target="_blank" rel="noopener noreferrer" ` +
          `style="display:inline-block;background:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:600;">` +
          `📄 Scarica / Apri (PDF) — Motivi Sportivi</a></div>`;
      } else {
        html +=
          `<div style="margin-top:8px;"><button type="button" data-arturo-cmd="uscita anticipata motivi sportivi" ` +
          `style="cursor:pointer;background:#334155;color:#ffffff;border:none;padding:7px 14px;border-radius:8px;font-weight:600;">` +
          `📄 Apri PDF Uscita Anticipata Motivi Sportivi</button></div>`;
      }

      rispondiBot(html);
      return;
    }

    if (_prevProcessQueryUscita53) {
      return await _prevProcessQueryUscita53(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-54] MODULO PDF RICHIESTA CONGEDO PARENTALE (UFFICIO PERSONALE)
   ========================================================================== */
(function initArturoCongedoParentale54() {
  if (typeof window === "undefined") return;

  const URL_PDF_CONGEDO_PARENTALE =
    "https://www.istitutochecchi.edu.it/download/770/moduli-per-assenze/3740/richiesta-congedo-parentale.pdf";

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  const _prevProcessQueryCongedo54 = typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    const matchCongedoParentale =
      q.indexOf("congedo parentale") !== -1 ||
      q.indexOf("congedo maternita") !== -1 ||
      q.indexOf("congedo paternita") !== -1;

    if (matchCongedoParentale && typeof rispondiBot === "function") {
      const html =
        `📄 <strong>Richiesta Congedo Parentale (Ufficio Personale)</strong><br><br>` +
        `• <strong>Congedo parentale:</strong> fruibile a mesi, giorni o ore nei limiti di età e durata complessiva previsti dalla normativa vigente e dal CCNL.<br><br>` +
        `👉 <a href="${URL_PDF_CONGEDO_PARENTALE}" target="_blank" rel="noopener noreferrer" ` +
        `style="display:inline-block;background:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:600;">` +
        `📥 Scarica / Apri Modulo Congedo Parentale (PDF)</a>`;

      rispondiBot(html);
      return;
    }

    if (_prevProcessQueryCongedo54) {
      return await _prevProcessQueryCongedo54(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-55] CREDENZIALI ARGO (DIDUP): PRECISAZIONE BASE + FORM ALUNNI & GENITORI
   ========================================================================== */
(function initArturoCredenzialiArgo55() {
  if (typeof window === "undefined") return;

  const URL_FORM_ARGO_ALUNNI =
    "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZURU4yN0hLWlRMMkk3OElHRVVLUktFNDk1Ni4u";
  const URL_FORM_ARGO_GENITORI =
    "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLp7rTwZSfwpHiX-_ph9lLhZUODRFQjI0WFlCWVdZSElEN0FaMURLUzlTWC4u";

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function haRiferimentoArgo(q) {
    return (
      q.indexOf("argo") !== -1 ||
      q.indexOf("didup") !== -1 ||
      q.indexOf("registro elettronico") !== -1
    );
  }

  function isRichiestaAssistenzaNonAutonomaArgo(q) {
    if (!haRiferimentoArgo(q)) return false;

    return (
      q.indexOf("non riesc") !== -1 ||
      q.indexOf("non funzion") !== -1 ||
      q.indexOf("non va") !== -1 ||
      q.indexOf("non arriv") !== -1 ||
      q.indexOf("non ho") !== -1 ||
      q.indexOf("non ricordo") !== -1 ||
      q.indexOf("email non aggiornata") !== -1 ||
      q.indexOf("mail non aggiornata") !== -1 ||
      q.indexOf("blocc") !== -1 ||
      q.indexOf("problema") !== -1 ||
      q.indexOf("aiuto") !== -1 ||
      q.indexOf("assistenza") !== -1 ||
      q.indexOf("modulo") !== -1 ||
      q.indexOf("form") !== -1 ||
      q.indexOf("alunn") !== -1 ||
      q.indexOf("studente") !== -1 ||
      q.indexOf("genitor") !== -1 ||
      q.indexOf("famigli") !== -1
    );
  }

  function aggiungiPrecisazioneInCoda() {
    setTimeout(function () {
      try {
        const bolle = Array.from(
          document.querySelectorAll(".bot-message, .message.bot, .chat-message.bot, [class*='bot']")
        );
        const ultimaBolla = bolle.length ? bolle[bolle.length - 1] : null;
        if (!ultimaBolla) return;
        if (ultimaBolla.querySelector("[data-argo-precisazione='1']")) return;

        const testoBolla = normalizzaTesto(ultimaBolla.textContent || "");
        if (!haRiferimentoArgo(testoBolla)) return;

        const nota = document.createElement("div");
        nota.setAttribute("data-argo-precisazione", "1");
        nota.style.cssText =
          "margin-top:10px;padding-top:8px;border-top:1px dashed rgba(30,58,138,0.22);font-size:0.92em;";

        nota.innerHTML =
          `💡 <em>Non riesci a recuperare le credenziali in autonomia?</em> ` +
          `Se la procedura autonoma non va a buon fine, è disponibile il supporto tramite modulo dedicato:<br>` +
          `• <strong>Alunni</strong> (richiede autenticazione con credenziali Microsoft 365 <code>@istitutochecchi.edu.it</code>): ` +
          `<a href="${URL_FORM_ARGO_ALUNNI}" target="_blank" rel="noopener noreferrer" style="font-weight:600;">Apri Form Alunni</a><br>` +
          `• <strong>Genitori</strong> (accesso diretto, senza autenticazione): ` +
          `<a href="${URL_FORM_ARGO_GENITORI}" target="_blank" rel="noopener noreferrer" style="font-weight:600;">Apri Form Genitori</a>`;

        ultimaBolla.appendChild(nota);
      } catch (e) {}
    }, 80);
  }

  const _prevProcessQueryArgo55 = typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (isRichiestaAssistenzaNonAutonomaArgo(q) && typeof rispondiBot === "function") {
      const html =
        `🔐 <strong>Assistenza Credenziali Argo (didUP) — Supporto Alunni e Genitori</strong><br><br>` +
        `Se hai già provato la procedura di recupero in autonomia (<em>"Password dimenticata?"</em>) e <strong>non riesci a risolvere</strong> (ad esempio per email non aggiornata o account bloccato), puoi inviare la richiesta tramite l'apposito modulo online:<br><br>` +
        `1️⃣ <strong>Alunni / Studenti:</strong><br>` +
        `⚠️ <em>Premessa obbligatoria:</em> per accedere e compilare il Form Alunni è necessario <strong>autenticarsi prima con le proprie credenziali Microsoft 365</strong> (<code>@istitutochecchi.edu.it</code>).<br>` +
        `<div style="margin:8px 0 14px 0;"><a href="${URL_FORM_ARGO_ALUNNI}" target="_blank" rel="noopener noreferrer" ` +
        `style="display:inline-block;background:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:600;">` +
        `🎓 Richiesta Ripristino Password Credenziali Argo Alunni</a></div>` +
        `2️⃣ <strong>Genitori / Famiglie:</strong><br>` +
        `ℹ️ <em>Accesso libero:</em> questo modulo <strong>non richiede autenticazione</strong> Microsoft 365.<br>` +
        `<div style="margin:8px 0 12px 0;"><a href="${URL_FORM_ARGO_GENITORI}" target="_blank" rel="noopener noreferrer" ` +
        `style="display:inline-block;background:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:600;">` +
        `👨‍👩‍👧 Richiesta Ripristino Password Credenziali Argo Genitori</a></div>` +
        `• <em>Nota:</em> il registro elettronico Argo usa credenziali distinte rispetto all'account Microsoft 365.`;

      rispondiBot(html);
      return;
    }

    if (_prevProcessQueryArgo55) {
      const res = await _prevProcessQueryArgo55(query);
      if (haRiferimentoArgo(q)) {
        aggiungiPrecisazioneInCoda();
      }
      return res;
    }
  };
})();
/* ==========================================================================
   [SEZ-56-FORM-USCITA-ORIENTAMENTO] RICHIESTA DI AUTORIZZAZIONE PER USCITA DIDATTICA ORIENTAMENTO
   ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-55])
   Valido in entrambi i sensi:
   - Richiesta Orientamento -> mostra il Form Orientamento + suggerisce "richiesta uscita didattica"
   - Richiesta Uscita Didattica generica -> mostra la risposta generica + suggerisce il Form Orientamento
   ========================================================================== */
(function initArturoFormUscitaOrientamento56() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const URL_FORM_USCITA_ORIENTAMENTO =
    "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUOEFINDRZT0gxWTZIUFJZNDFGNlQwRUFCQi4u";

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isFormUscitaOrientamento(q) {
    if (!q) return false;

    const haOrientamento = /\borientament\w*\b/.test(q);
    const haUscitaDidattica =
      /\buscit\w*\s+didattic\w*\b/.test(q) ||
      (/\buscit\w*\b/.test(q) && /\bdidattic\w*\b/.test(q));
    const haAutorizzazione = /\bautorizzazion\w*\b/.test(q);

    // 1. Menziona esplicitamente "orientamento" insieme a uscita/didattica/form/modulo/autorizzazione/visita
    if (
      haOrientamento &&
      /\b(?:uscit\w*|didattic\w*|visit\w*|form\b|modul\w*|richiest\w*|autorizzazion\w*|iscrizion\w*|prenot\w*)\b/.test(q)
    ) {
      return true;
    }

    // 2. "form uscita didattica", "modulo uscita didattica" o "autorizzazione uscita didattica"
    if (haUscitaDidattica && (haAutorizzazione || /\b(?:form\b|modul\w*)\b/.test(q))) {
      return true;
    }

    return false;
  }

  function isUscitaDidatticaGenerica(q) {
    if (!q) return false;
    if (isFormUscitaOrientamento(q)) return false;
    if (/\banticipat\w*\b/.test(q)) return false;

    return (
      /\buscit\w*\s+didattic\w*\b/.test(q) ||
      /\bviagg\w*\s+d\w*\s+istruzion\w*\b/.test(q) ||
      /\bvisit\w*\s+guidat\w*\b/.test(q) ||
      /\bmd\s*10\b/.test(q)
    );
  }

  function aggiungiSuggerimentoOrientamentoInCoda() {
    setTimeout(function () {
      try {
        const bolle = Array.from(
          document.querySelectorAll(".bot-message, .message.bot, .chat-message.bot, [class*='bot']")
        );
        const ultimaBolla = bolle.length ? bolle[bolle.length - 1] : null;
        if (!ultimaBolla) return;
        if (ultimaBolla.querySelector("[data-arturo-suggerimento-orientamento='1']")) return;

        const box = document.createElement("div");
        box.setAttribute("data-arturo-suggerimento-orientamento", "1");
        box.style.cssText =
          "margin-top:12px;padding-top:10px;border-top:1px dashed rgba(30,58,138,0.22);font-size:0.93em;color:#334155;";

        box.innerHTML =
          `💡 <strong>Ti serve invece il modulo per un'uscita didattica di orientamento?</strong><br>` +
          `<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;">` +
          `<a href="${URL_FORM_USCITA_ORIENTAMENTO}" target="_blank" rel="noopener noreferrer" ` +
          `style="display:inline-block;background:#1e3a8a;color:#ffffff;padding:7px 12px;border-radius:8px;text-decoration:none;font-weight:600;">` +
          `🔗 Apri Form Uscita Orientamento</a>` +
          `<button type="button" data-arturo-cmd-56="RICHIESTA DI AUTORIZZAZIONE PER USCITA DIDATTICA ORIENTAMENTO" ` +
          `style="cursor:pointer;background:#334155;color:#ffffff;border:none;padding:7px 12px;border-radius:8px;font-weight:600;">` +
          `ℹ️ Dettagli Voce Orientamento</button>` +
          `</div>`;

        ultimaBolla.appendChild(box);
      } catch (e) {}
    }, 100);
  }

  // Supporto clic su pulsanti con data-arturo-cmd-56
  document.addEventListener("click", function (ev) {
    const btn = ev.target && ev.target.closest ? ev.target.closest("[data-arturo-cmd-56]") : null;
    if (!btn) return;
    ev.preventDefault();
    ev.stopPropagation();

    const cmd = btn.getAttribute("data-arturo-cmd-56") || "";
    if (!cmd) return;

    const input = document.querySelector(
      "input[type='text'], textarea, #userInput, .chat-input input, .chat-input textarea"
    );
    const form = input ? input.closest("form") : document.querySelector("form");
    const sendBtn = document.querySelector(
      "button[type='submit'], #sendBtn, .send-btn, [class*='send'] button"
    );

    if (input) {
      input.value = cmd;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }

    if (form && typeof form.requestSubmit === "function") {
      form.requestSubmit();
    } else if (sendBtn) {
      sendBtn.click();
    } else if (typeof processUserQuery === "function") {
      processUserQuery(cmd);
    }
  }, true);

  const _prevProcessQueryOrientamento56 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (isFormUscitaOrientamento(q) && typeof rispondiBot === "function") {
      const html =
        `🧭 <strong>Richiesta di autorizzazione per uscita didattica orientamento</strong><br><br>` +
        `Per richiedere l'autorizzazione all'uscita didattica di orientamento, compila il modulo digitale ufficiale qui sotto:<br>` +
        `<div style="margin:10px 0 12px 0;"><a href="${URL_FORM_USCITA_ORIENTAMENTO}" target="_blank" rel="noopener noreferrer" ` +
        `style="display:inline-block;background:#1e3a8a;color:#ffffff;padding:8px 14px;border-radius:8px;text-decoration:none;font-weight:600;">` +
        `🔗 Apri il Form — Autorizzazione Uscita Didattica Orientamento</a></div>` +
        `• <em>Suggerimento:</em> verifica con attenzione i dati inseriti prima di inviare la richiesta.` +
        `<hr style="border:none;border-top:1px solid rgba(30,58,138,0.15);margin:12px 0 10px 0;">` +
        `<div style="font-size:0.93em;color:#334155;">` +
        `💡 <strong>Cercavi invece la richiesta generica di uscita didattica / viaggio di istruzione (es. modulo <em>Md_10</em>)?</strong><br>` +
        `<button type="button" data-arturo-cmd-56="richiesta uscita didattica" ` +
        `style="margin-top:6px;cursor:pointer;background:#334155;color:#ffffff;border:none;padding:7px 13px;border-radius:8px;font-weight:600;">` +
        `📄 Mostra Richiesta Uscita Didattica Generica</button>` +
        `</div>`;

      rispondiBot(html);
      return;
    }

    if (_prevProcessQueryOrientamento56) {
      const res = await _prevProcessQueryOrientamento56(query);
      if (isUscitaDidatticaGenerica(q)) {
        aggiungiSuggerimentoOrientamentoInCoda();
      }
      return res;
    }
  };
})();
/* ==========================================================================
   [SEZ-57-PAROLA-SINGOLA-WIKIPEDIA] GESTIONE INTELLIGENTE PAROLE SINGOLE
   ⚠️ SOSTITUIRE [SEZ-57] IN FONDO A script.js (DOPO [SEZ-56])
   Regola principale: MAI risposte a casaccio.
   1) Parole singole generiche/ambigue ("richiesta", "modulo", "form", ecc.)
      -> bloccate prima dei vecchi moduli -> Wikipedia (IT) -> fallback.
   2) Tutte le altre parole singole:
      - Passano prima alle sezioni scolastiche di Arturo.
      - Se Arturo risponde con una scheda -> aggiunge in coda link Wikipedia.
      - Se Arturo NON sa rispondere (fallback) -> cerca su Wikipedia (IT).
      - Se nemmeno Wikipedia trova la voce -> risposta predefinita.
   ========================================================================== */
(function initArturoParolaSingolaWikipedia57() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  // Solo le parole singole che nei vecchi moduli possono causare falsi positivi
  // (es. "richiesta" -> Form Auditorium / Aula Magna)
  const PAROLE_SINGOLE_AMBIGUE = new Set([
    "richiesta",
    "richieste",
    "modulo",
    "moduli",
    "form",
    "domanda",
    "domande",
    "autorizzazione",
    "autorizzazioni",
    "dichiarazione",
    "dichiarazioni",
    "comunicazione",
    "comunicazioni",
    "documento",
    "documenti",
    "certificato",
    "certificati",
    "modello",
    "modelli",
    "istanza",
    "istanze",
    "prenotazione",
    "prenotazioni",
    "scheda",
    "schede",
    "allegato",
    "allegati",
    "pdf",
    "link"
  ]);

  const RISPOSTA_PREDEFINITA_FALLBACK =
    `😔 Mi dispiace, purtroppo al momento non posso rispondere a questa richiesta.<br><br>` +
    `Prova a riformulare la domanda aggiungendo qualche parola chiave in più (ad esempio il nome del modulo, dell'ufficio o del servizio scolastico che stai cercando).`;

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sembraFallbackBot(testo) {
    const t = normalizzaTesto(testo);
    if (!t) return true;
    return (
      t.includes("non posso rispondere") ||
      t.includes("non ho trovato") ||
      t.includes("non ho capito") ||
      t.includes("non sono riuscito") ||
      t.includes("prova a riformulare")
    );
  }

  async function fetchWikiSummary(titolo) {
  const t = (titolo || "").toLowerCase().trim();
  if (
    t.length < 4 ||
    /^(?:ciao|cuao|cia|cioa|salve|buongiorno|buonasera|ehi|hey|hola|ok|va\s*bene|grazie|prego|si|no)$/.test(t)
  ) {
    return null;
  }

  const url =
    "https://it.wikipedia.org/api/rest_v1/page/summary/" +
    encodeURIComponent(titolo);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);

  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: controller.signal
    });
    if (!res.ok) return null;

    const data = await res.json();
    if (!data || !data.extract) return null;
    return data;
  } catch (err) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
 async function searchWikiTitle(parola) {
  const t = String(parola || "").toLowerCase().trim();
  if (
    t.length < 4 ||
    /^(?:ciao|cuao|cia|cioa|salve|buongiorno|buonasera|ehi|hey|hola|ok|va\s*bene|grazie|prego|si|no)$/.test(t)
  ) {
    return null;
  }

  const url =
    "https://it.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=3&srsearch=" +
    encodeURIComponent(parola);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;

    const data = await res.json();
    const results = data?.query?.search;
    if (!Array.isArray(results) || results.length === 0) return null;

    return results[0].title || null;
  } catch (err) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

  async function cercaDatiWikipediaIT(parolaOriginale) {
    const pulita = String(parolaOriginale || "")
      .trim()
      .replace(/[?!.,;:()[\]{}"'«»]/g, "");
    if (!pulita || pulita.length < 2) return null;

    let data = await fetchWikiSummary(pulita);

    if (!data || data.type === "disambiguation") {
      const titoloTrovato = await searchWikiTitle(pulita);
      if (titoloTrovato) {
        const dataRicerca = await fetchWikiSummary(titoloTrovato);
        if (dataRicerca && dataRicerca.extract) {
          data = dataRicerca;
        }
      }
    }

    if (!data || !data.extract) return null;

    return {
      title: data.title || pulita,
      extract: data.extract,
      pageUrl: data.content_urls?.desktop?.page || ""
    };
  }

  function formattaRispostaWikipedia(wiki) {
    const titolo = escapeHtml(wiki.title);
    const estratto = escapeHtml(wiki.extract);
    const linkHtml = wiki.pageUrl
      ? `<br><br>🔗 <a href="${wiki.pageUrl}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:bold;text-decoration:underline;">Approfondisci "${titolo}" su Wikipedia</a>`
      : "";

    return (
      `📖 <strong>${titolo}</strong> <em>(da Wikipedia)</em><br><br>` +
      `${estratto}` +
      linkHtml
    );
  }

  function getUltimaBollaBot() {
    const bolle = Array.from(
      document.querySelectorAll(".bot-message, .message.bot, .chat-message.bot, [class*='bot']")
    );
    return bolle.length ? bolle[bolle.length - 1] : null;
  }

  function appendiLinkWikiInCoda(wiki) {
    if (!wiki || !wiki.pageUrl) return;
    setTimeout(() => {
      try {
        const ultima = getUltimaBollaBot();
        if (!ultima) return;
        if (ultima.querySelector("[data-arturo-wiki-link='1']")) return;

        const box = document.createElement("div");
        box.setAttribute("data-arturo-wiki-link", "1");
        box.style.cssText =
          "margin-top:10px;padding-top:8px;border-top:1px dashed rgba(30,58,138,0.2);font-size:0.9em;color:#334155;";
        box.innerHTML =
          `📖 <em>Significato / approfondimento generale:</em> ` +
          `<a href="${wiki.pageUrl}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">${escapeHtml(wiki.title)} su Wikipedia</a>`;

        ultima.appendChild(box);
      } catch (e) {}
    }, 100);
  }

  const _prevProcessQuerySingola57 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);
    const parole = q ? q.split(" ").filter(Boolean) : [];

    // Caso 1: parola singola ambigua (es. "richiesta", "modulo", "form")
    // Blocca i vecchi moduli a monte e va dritta a Wikipedia -> fallback
    if (
      parole.length === 1 &&
      PAROLE_SINGOLE_AMBIGUE.has(parole[0]) &&
      typeof rispondiBot === "function"
    ) {
      const wiki = await cercaDatiWikipediaIT(rawQuery);
      if (wiki) {
        rispondiBot(formattaRispostaWikipedia(wiki));
      } else {
        rispondiBot(RISPOSTA_PREDEFINITA_FALLBACK);
      }
      return;
    }

    // Caso 2: qualsiasi altra parola singola
    // Passa prima alle sezioni scolastiche di Arturo; poi integra/sostituisce con Wikipedia
    if (parole.length === 1 && _prevProcessQuerySingola57 && typeof rispondiBot === "function") {
      const primaBolla = getUltimaBollaBot();
      await _prevProcessQuerySingola57(query);
      const dopoBolla = getUltimaBollaBot();

      const haNuovaRisposta = dopoBolla && dopoBolla !== primaBolla;
      const testoNuovo = haNuovaRisposta ? dopoBolla.textContent || "" : "";

      const wiki = await cercaDatiWikipediaIT(rawQuery);

      if (haNuovaRisposta && !sembraFallbackBot(testoNuovo)) {
        // Arturo aveva una scheda scolastica -> aggiunge in coda il link a Wikipedia
        if (wiki) {
          appendiLinkWikiInCoda(wiki);
        }
        return;
      }

      // Arturo non aveva una risposta (o ha restituito il fallback) -> mostra solo Wikipedia
      if (wiki) {
        rispondiBot(formattaRispostaWikipedia(wiki));
        return;
      }

      // Nemmeno Wikipedia ha trovato nulla -> lascia il fallback (o lo invia se mancava)
      if (!haNuovaRisposta) {
        rispondiBot(RISPOSTA_PREDEFINITA_FALLBACK);
      }
      return;
    }

    if (_prevProcessQuerySingola57) {
      return await _prevProcessQuerySingola57(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-58-STILE-MESSAGGI] FIX COLONNE + LEGGIBILITÀ RESPONSIVE (PC + SMARTPHONE)
   ⚠️ SOSTITUIRE [SEZ-58] IN FONDO A script.js (DOPO [SEZ-57])
   Forza il contenitore del messaggio bot in colonna verticale (evita le 3 colonne
   affiancate tra testo, barra feedback e nota Argo SEZ-55) e migliora la
   leggibilità su PC e smartphone.
   ========================================================================== */
(function initArturoStileMessaggi58() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const STYLE_ID = "arturo-stile-messaggi-58";

  function applicaStileGlobale() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      [data-arturo-bot-row="1"] {
        display: flex !important;
        flex-direction: column !important;
        align-items: flex-start !important;
        justify-content: flex-start !important;
        width: auto !important;
        max-width: min(92%, 820px) !important;
        box-sizing: border-box !important;
        font-size: 15.5px !important;
        line-height: 1.55 !important;
        overflow-wrap: break-word !important;
        word-wrap: break-word !important;
      }

      [data-arturo-bot-row="1"] > * {
        max-width: 100% !important;
        box-sizing: border-box !important;
      }

      [data-arturo-bot-row="1"] a {
        overflow-wrap: anywhere !important;
        word-break: break-word !important;
      }

      [data-arturo-fb-bar="1"],
      [data-argo-precisazione="1"],
      [data-arturo-wiki-link="1"],
      [data-arturo-suggerimento-orientamento="1"] {
        display: block !important;
        width: 100% !important;
        max-width: 100% !important;
        flex: none !important;
        margin-top: 10px !important;
        box-sizing: border-box !important;
      }

      [data-arturo-fb-bar="1"] {
        display: flex !important;
        flex-wrap: wrap !important;
        align-items: center !important;
        gap: 8px !important;
        padding-top: 8px !important;
      }

      [data-arturo-fb-bar="1"] button {
        font-size: 12.5px !important;
        padding: 5px 12px !important;
        min-height: 34px !important;
        touch-action: manipulation !important;
      }

      @media (max-width: 600px) {
        [data-arturo-bot-row="1"] {
          max-width: 98% !important;
          font-size: 14.5px !important;
          line-height: 1.5 !important;
        }

        [data-arturo-fb-bar="1"] button {
          font-size: 12px !important;
          padding: 6px 10px !important;
          min-height: 36px !important;
        }
      }
    `;

    (document.head || document.documentElement).appendChild(style);
  }

  function sistemaRigheBot() {
    try {
      const elementiInterni = document.querySelectorAll(
        "[data-arturo-fb-bar='1'], [data-argo-precisazione='1'], [data-arturo-wiki-link='1'], [data-arturo-suggerimento-orientamento='1']"
      );

      elementiInterni.forEach((el) => {
        const parent = el.parentElement;
        if (!parent) return;

        // Marca la bolla/contenitore diretto del messaggio del bot
        parent.setAttribute("data-arturo-bot-row", "1");

        // Se c'è un contenitore padre che dispone i figli in riga (es. display:flex),
        // e contiene la bolla + uno di questi elementi come fratelli, li mettiamo in colonna
        if (parent.parentElement && parent.parentElement.tagName !== "BODY") {
          const cs = window.getComputedStyle(parent);
          if (cs.display === "flex" && cs.flexDirection === "row") {
            parent.style.setProperty("flex-direction", "column", "important");
            parent.style.setProperty("align-items", "flex-start", "important");
          }
        }
      });
    } catch (e) {}
  }

  let timer = null;
  function avvia() {
    applicaStileGlobale();
    sistemaRigheBot();

    if (document.body && typeof MutationObserver !== "undefined") {
      const obs = new MutationObserver(() => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          applicaStileGlobale();
          sistemaRigheBot();
        }, 120);
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", avvia);
  } else {
    avvia();
  }
})();
/* ==========================================================================
   [SEZ-59-TEAMS-AVVIO] RISOLUZIONE PROBLEMI DI AVVIO / ACCESSO MICROSOFT TEAMS
   ⚠️ SOSTITUIRE [SEZ-59] IN FONDO A script.js (DOPO [SEZ-58])
   Guide semplici e complete per:
   - PC / Computer / Browser
   - Android (svuotamento cache + dati)
   - iPhone / iPad (rimozione app, cache interna, reinstallazione)
   Non interferisce con le altre domande su Teams o con le altre sezioni.
   ========================================================================== */
(function initArturoTeamsAvvio59() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isProblemaAvvioTeams(q) {
    if (!q || !/\bteams\b/.test(q)) return false;

    return /\b(?:avvi\w*|apr\w*|part\w*|caric\w*|funzion\w*|entr\w*|acced\w*|login|log\s*in|bloc\w*|piant\w*|crash\w*|schermat\w*\s*bianc\w*|schermat\w*\s*ner\w*|error\w*|problem\w*|cache|svuot\w*|reinstall\w*|ripristin\w*|non\s+va|non\s+si\s+apre|non\s+parte|non\s+carica|non\s+riesc\w*)\b/.test(
      q
    );
  }

  function rilevaDispositivoTeams(q) {
    const isAndroid = /\bandroid\b/.test(q);
    const isIOS = /\b(?:iphone|ipad|ios|ipados|apple)\b/.test(q);
    const isMobileGenerico = /\b(?:smartphone|cellulare|telefono|tablet|app\s+mobile)\b/.test(q);
    const isDesktop = /\b(?:pc|computer|windows|mac|macos|notebook|portatile|desktop|browser|chrome|edge|firefox|safari|web)\b/.test(
      q
    );

    if (isAndroid && !isIOS && !isDesktop) return "android";
    if (isIOS && !isAndroid && !isDesktop) return "ios";
    if (isMobileGenerico && !isDesktop) return "mobile";
    if (isDesktop && !isAndroid && !isIOS && !isMobileGenerico) return "desktop";
    return "entrambi";
  }

  function bloccoSoluzioniDesktop() {
    return (
      `💻 <strong>PC / Computer / Browser</strong><br>` +
      `• <strong>1. Prova subito da Browser:</strong> apri <a href="https://teams.microsoft.com" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">teams.microsoft.com</a> in finestra in incognito/privata con l'account <code>@istitutochecchi.edu.it</code>.<br>` +
      `• <strong>2. Chiudi del tutto Teams:</strong> esci anche dall'icona vicino all'orologio (o da <em>Gestione attività</em>) e riavvia.<br>` +
      `• <strong>3. Ripristina l'app (Windows 10/11):</strong> <em>Impostazioni → App → Microsoft Teams → Opzioni avanzate → Ripristina</em> (se non basta, <em>Reimposta</em>).<br>` +
      `• <strong>4. Svuota cache manuale (Windows):</strong> chiudi Teams, premi <code>Win + R</code> e incolla:<br>` +
      `&nbsp;&nbsp;– <em>Nuovo Teams:</em> <code>%LocalAppData%\\Packages\\MSTeams_8wekyb3d8bbwe\\LocalCache\\Microsoft\\MSTeams</code><br>` +
      `&nbsp;&nbsp;– <em>Teams classico:</em> <code>%appdata%\\Microsoft\\Teams</code><br>` +
      `&nbsp;&nbsp;Elimina i file temporanei dentro la cartella e riapri Teams.<br>` +
      `• <strong>5. Altri controlli rapidi:</strong> controlla data/ora automatica, disconnetti eventuali vecchi account scolastici/aziendali in conflitto (<em>Impostazioni → Account</em>), verifica VPN/antivirus/proxy e prova un browser alternativo (Chrome/Edge/Firefox).`
    );
  }

  function bloccoSoluzioniAndroid() {
    return (
      `🤖 <strong>Android (svuotamento cache e reset)</strong><br>` +
      `• <strong>1. Svuota la cache:</strong> <em>Impostazioni → App → Teams</em> (o <em>Gestisci app</em>) → <em>Spazio di archiviazione e cache</em> → <strong>Svuota cache</strong>. Elimina i file temporanei senza farti perdere l'accesso.<br>` +
      `• <strong>2. Se continua a bloccarsi:</strong> nella stessa schermata tocca <strong>Cancella spazio di archiviazione / Cancella dati</strong>, poi riapri Teams ed entra con <code>@istitutochecchi.edu.it</code>.<br>` +
      `• <strong>3. Controlli finali:</strong> forza la chiusura, passa da Wi-Fi a dati mobili (o viceversa), aggiorna Teams dal <em>Play Store</em> oppure disinstalla/reinstalla l'app. Se serve, usa <a href="https://teams.microsoft.com" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">teams.microsoft.com</a> da browser.`
    );
  }

  function bloccoSoluzioniIOS() {
    return (
      `🍎 <strong>iPhone / iPad (iOS / iPadOS)</strong><br>` +
      `• <strong>1. Rimuovi app (senza perdere i dati):</strong> <em>Impostazioni → Generali → Spazio iPhone/iPad → Teams</em> → tocca <strong>Rimuovi app</strong> (non "Elimina app"), poi tocca <strong>Reinstalla app</strong>.<br>` +
      `• <strong>2. Svuota cache interna</strong> (se l'app riesce ad aprirsi): tocca la tua <em>foto profilo / iniziali</em> → <em>Impostazioni → Dati e archiviazione → Cancella dati app / Svuota cache</em>.<br>` +
      `• <strong>3. Reset definitivo</strong> (se crasha subito): tieni premuta l'icona di Teams → <em>Rimuovi app → Elimina app</em>, <strong>riavvia l'iPhone/iPad</strong> e riscaricala dall'<em>App Store</em>. In alternativa usa <a href="https://teams.microsoft.com" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">teams.microsoft.com</a> da Safari/Chrome.`
    );
  }

  function pulsantiSelezioneDispositivo() {
    return (
      `<div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;">` +
      `<button type="button" data-arturo-cmd-59="non mi si avvia teams su pc" style="cursor:pointer;background:#1e3a8a;color:#ffffff;border:none;padding:6px 12px;border-radius:8px;font-weight:600;">💻 Solo PC / Browser</button>` +
      `<button type="button" data-arturo-cmd-59="non mi si avvia teams su android" style="cursor:pointer;background:#0f766e;color:#ffffff;border:none;padding:6px 12px;border-radius:8px;font-weight:600;">🤖 Solo Android</button>` +
      `<button type="button" data-arturo-cmd-59="non mi si avvia teams su iphone" style="cursor:pointer;background:#334155;color:#ffffff;border:none;padding:6px 12px;border-radius:8px;font-weight:600;">🍎 Solo iPhone / iPad</button>` +
      `</div>`
    );
  }

  // Gestione clic dedicata ai soli pulsanti di [SEZ-59]
  document.addEventListener(
    "click",
    function (ev) {
      const btn =
        ev.target && ev.target.closest ? ev.target.closest("[data-arturo-cmd-59]") : null;
      if (!btn) return;
      ev.preventDefault();
      ev.stopPropagation();

      const cmd = btn.getAttribute("data-arturo-cmd-59") || "";
      if (!cmd) return;

      const input = document.querySelector(
        "input[type='text'], textarea, #userInput, .chat-input input, .chat-input textarea"
      );
      const form = input ? input.closest("form") : document.querySelector("form");
      const sendBtn = document.querySelector(
        "button[type='submit'], #sendBtn, .send-btn, [class*='send'] button"
      );

      if (input) {
        input.value = cmd;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
      }

      if (form && typeof form.requestSubmit === "function") {
        form.requestSubmit();
      } else if (sendBtn) {
        sendBtn.click();
      } else if (typeof processUserQuery === "function") {
        processUserQuery(cmd);
      }
    },
    true
  );

  const _prevProcessQueryTeams59 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);
const isDomandaGenericaTeams =
    /\b(come funziona|cos[' ]?e|a cosa serve|guida)\b/.test(q) &&
    !/\b(non si avvia|non parte|non apre|bloccato|si blocca|crash|errore|schermo nero|cache|aggiorna)\b/.test(q);

  if (!isDomandaGenericaTeams && isProblemaAvvioTeams(q) && typeof rispondiBot === "function") {
    const device = rilevaDispositivoTeams(q);

    let html = `🛠️ <strong>Microsoft Teams non si avvia – Guide rapide</strong><br><br>`;
      if (device === "desktop") {
        html += bloccoSoluzioniDesktop() + pulsantiSelezioneDispositivo();
      } else if (device === "android") {
        html += bloccoSoluzioniAndroid() + pulsantiSelezioneDispositivo();
      } else if (device === "ios") {
        html += bloccoSoluzioniIOS() + pulsantiSelezioneDispositivo();
      } else if (device === "mobile") {
        html +=
          `Su quale tipo di dispositivo stai provando? Ecco le guide per <strong>Android</strong> e <strong>iPhone / iPad</strong>:<br><br>` +
          bloccoSoluzioniAndroid() +
          `<br><br>` +
          bloccoSoluzioniIOS() +
          pulsantiSelezioneDispositivo();
      } else {
        html +=
          `Per aiutarti subito, scegli il tuo dispositivo con i pulsanti in fondo oppure segui i passaggi qui sotto:<br><br>` +
          bloccoSoluzioniDesktop() +
          `<br><br>` +
          bloccoSoluzioniAndroid() +
          `<br><br>` +
          bloccoSoluzioniIOS() +
          pulsantiSelezioneDispositivo();
      }

      rispondiBot(html);
      return;
    }

    if (_prevProcessQueryTeams59) {
      return await _prevProcessQueryTeams59(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-60-RICERCA-CAP] RICERCA CAP SU TUTTI I COMUNI ITALIANI (API/JSON)
   ⚠️ SOSTITUIRE [SEZ-60] IN FONDO A script.js (DOPO [SEZ-59])
   Regola principale: MAI numeri inventati o risposte a casaccio.
   1) Carica il dataset completo di tutti i comuni italiani da JSON locale
      ("data/comuni_cap.json" se presente) oppure da repository pubblico GitHub.
   2) Funziona sia da Comune -> CAP (anche piccoli paesi) sia da CAP -> Comune.
   3) Mantiene Wikipedia/Poste Italiane solo come fallback di emergenza.
   ========================================================================== */
(function initArturoRicercaCAP60() {
  if (typeof window === "undefined") return;

  // Fonti JSON pubbliche con tutti i comuni italiani (nome + cap + provincia)
  const FONTI_COMUNI_JSON = [
    "data/comuni_cap.json",
    "https://raw.githubusercontent.com/matteocontrini/comuni-json/master/comuni.json"
  ];

  let comuniCache = null; // Array normalizzato: [{ nome, nomeNorm, provincia, sigla, caps: [] }]
  let caricamentoInCorso = null;

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isRichiestaCAP(q) {
    if (!q) return false;
    return (
      /\bcap\b/.test(q) ||
      /\bcodice\s+(?:di\s+)?avviamento\s+postale\b/.test(q) ||
      /\bcodice\s+postale\b/.test(q)
    );
  }

  function estraiCodiceCAP(q) {
    const match = q.match(/\b(\d{5})\b/);
    return match ? match[1] : null;
  }

  function estraiNomeLocalita(q) {
    const s = q
      .replace(
        /\b(?:qual\s+e|quali\s+sono|quale\s+e|dimmi|trova|cerca|dammi|vorrei\s+sapere|mi\s+sai\s+dire|che|il|lo|la|i|gli|le|del|dello|della|dei|degli|delle|di|da|a|in|per|comune|citta|paese|localita|provincia|italia|codice|avviamento|postale|cap)\b/g,
        " "
      )
      .replace(/\b\d{5}\b/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    return s.length >= 2 ? s : null;
  }

  function linkVerificaPoste(termine) {
    const url =
      "https://www.poste.it/cerca/index.html#/risultati-cerca-cap/" +
      encodeURIComponent(termine || "");
    return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">Verifica su Poste Italiane (Cerca CAP)</a>`;
  }

  function normalizzaRecordComune(raw) {
    if (!raw || typeof raw !== "object") return null;
    const nome = raw.nome || raw.comune || raw.name || "";
    if (!nome) return null;

    let caps = [];
    if (Array.isArray(raw.cap)) {
      caps = raw.cap.map((c) => String(c).trim()).filter(Boolean);
    } else if (raw.cap) {
      caps = [String(raw.cap).trim()];
    }

    const provincia =
      (raw.provincia && (raw.provincia.nome || raw.provincia)) || "";
    const sigla = raw.sigla || (raw.provincia && raw.provincia.sigla) || "";

    return {
      nome: String(nome),
      nomeNorm: normalizzaTesto(nome),
      provincia: String(provincia),
      sigla: String(sigla),
      caps
    };
  }

  async function caricaComuni() {
    if (comuniCache) return comuniCache;
    if (caricamentoInCorso) return caricamentoInCorso;

    caricamentoInCorso = (async () => {
      for (const url of FONTI_COMUNI_JSON) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 7000);
        try {
          const res = await fetch(url, { signal: controller.signal });
          if (!res.ok) continue;
          const data = await res.json();

          if (Array.isArray(data)) {
            const parsed = data.map(normalizzaRecordComune).filter(Boolean);
            if (parsed.length > 0) {
              comuniCache = parsed;
              return comuniCache;
            }
          }
        } catch (e) {
          // Prova la fonte successiva
        } finally {
          clearTimeout(timer);
        }
      }
      return null;
    })();

    const result = await caricamentoInCorso;
    caricamentoInCorso = null;
    return result;
  }

  function formattaListaCap(caps) {
    if (!caps || caps.length === 0) return "";
    if (caps.length === 1) return `<code>${escapeHtml(caps[0])}</code>`;
    return caps.map((c) => `<code>${escapeHtml(c)}</code>`).join(", ");
  }

  const _prevProcessQueryCAP60 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (isRichiestaCAP(q) && typeof rispondiBot === "function") {
      const codice = estraiCodiceCAP(q);
      const comuni = await caricaComuni();

      // CASO 1: Ricerca inversa CAP -> Comune (es. "cap 80040", "cap 50054")
      if (codice) {
        if (comuni) {
          const trovati = comuni.filter((c) => c.caps.includes(codice));
          if (trovati.length > 0) {
            const righe = trovati.slice(0, 15).map((c) => {
              const prov = c.sigla ? ` (${escapeHtml(c.sigla)})` : c.provincia ? ` (${escapeHtml(c.provincia)})` : "";
              return `• <strong>${escapeHtml(c.nome)}</strong>${prov}`;
            });
            rispondiBot(
              `📮 <strong>Risultati per il CAP ${escapeHtml(codice)}</strong><br><br>` +
                righe.join("<br>") +
                `<br><br><em style="font-size:0.9em;color:#475569;">Per verifica per singolo indirizzo o via: ${linkVerificaPoste(codice)}</em>`
            );
            return;
          }
        }

        rispondiBot(
          `📮 <strong>Ricerca CAP ${escapeHtml(codice)}</strong><br><br>` +
            `Al momento non ho trovato dati per il codice <strong>${escapeHtml(codice)}</strong>.<br>` +
            `• Puoi verificarlo direttamente qui: ${linkVerificaPoste(codice)}`
        );
        return;
      }

      // CASO 2: Ricerca diretta Comune/Paese -> CAP (es. "cap poggiomarino", "cap sarno", "cap napoli")
      const localita = estraiNomeLocalita(q);
      if (localita) {
        const locLabel = localita.replace(/\b\w/g, (c) => c.toUpperCase());

        if (comuni) {
          // Prima corrispondenza esatta
          let match = comuni.find((c) => c.nomeNorm === localita);

          // Se non trova esatta, prova corrispondenza che inizia con o contiene il nome
          if (!match) {
            match =
              comuni.find((c) => c.nomeNorm.startsWith(localita)) ||
              comuni.find((c) => c.nomeNorm.includes(localita));
          }

          if (match && match.caps.length > 0) {
            const prov = match.sigla
              ? ` (${escapeHtml(match.sigla)})`
              : match.provincia
              ? ` (${escapeHtml(match.provincia)})`
              : "";
            const isMulti = match.caps.length > 1;

            rispondiBot(
              `📮 <strong>CAP per ${escapeHtml(match.nome)}${prov}</strong><br><br>` +
                `• Codice/i di Avviamento Postale: ${formattaListaCap(match.caps)}` +
                (isMulti
                  ? `<br>• <em>Nota:</em> per i comuni con più CAP, il codice esatto dipende dalla <strong>via o dal quartiere</strong>.`
                  : ``) +
                `<br><br>🔗 ${linkVerificaPoste(match.nome)}`
            );
            return;
          }
        }

        rispondiBot(
          `📮 <strong>CAP per ${escapeHtml(locLabel)}</strong><br><br>` +
            `Al momento non ho trovato il CAP esatto per <strong>${escapeHtml(locLabel)}</strong>.<br><br>` +
            `• Per evitare di fornirti un codice sbagliato, puoi controllarlo qui: ${linkVerificaPoste(locLabel)}`
        );
        return;
      }

      // CASO 3: Solo "cap" senza città né codice
      rispondiBot(
        `📮 <strong>Ricerca CAP</strong><br><br>` +
          `Indica il nome di qualsiasi comune italiano oppure il codice a 5 cifre, ad esempio:<br>` +
          `• <em>"cap poggiomarino"</em><br>` +
          `• <em>"cap sarno"</em><br>` +
          `• <em>"cap nocera superiore"</em><br>` +
          `• <em>"cap 50054"</em>`
      );
      return;
    }

    if (_prevProcessQueryCAP60) {
      return await _prevProcessQueryCAP60(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-61-FORM-FOTOCOPIE] MODULO RICHIESTA FOTOCOPIE USO DIDATTICO
   ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-60])
   Riservato esclusivamente al personale scolastico (docenti) dell'Istituto.
   ========================================================================== */
(function initArturoFormFotocopie61() {
  if (typeof window === "undefined") return;

  const FORM_FOTOCOPIE_URL =
    "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=3-SZcscZ5EyOihqidSeYLg9vqf31MM9HsWOwwYY6x4tUMlY2MTU5QlUyMDMxNVJZOFRXM0RCTkw0MC4u";

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isRichiestaFotocopie(q) {
    if (!q) return false;

    return (
      /\bfotocopi\w*\b/.test(q) ||
      /\b(?:modulo|form|richiesta)\s+(?:di\s+|per\s+)?(?:stampa|stampe|copie)\s+didattic\w*\b/.test(q) ||
      /\b(?:stampe|stampa|copie)\s+didattic\w*\b/.test(q) ||
      /\bstampare\s+(?:per\s+la\s+classe|materiale\s+didattico|verifiche|dispense)\b/.test(q)
    );
  }

  const _prevProcessQueryFotocopie61 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (isRichiestaFotocopie(q) && typeof rispondiBot === "function") {
      const html =
        `📄 <strong>Richiesta Fotocopie per Uso Didattico</strong><br><br>` +
        `Il modulo è <strong>riservato esclusivamente al personale scolastico (docenti)</strong> dell'I.I.S. "Arturo Checchi" e richiede l'accesso con le proprie credenziali istituzionali Microsoft 365 (<code>@istitutochecchi.edu.it</code>).<br><br>` +
        `🌱 <strong>Una scelta green:</strong> la procedura è interamente digitale per ridurre lo spreco di <strong>carta e toner</strong> — dopotutto, non ha senso consumare altra carta solo per richiedere delle fotocopie!<br><br>` +
        `🔎 <em>Si ricorda che le richieste effettuate vengono monitorate per evitare eccessi e promuovere un uso responsabile delle risorse da parte di tutti.</em><br><br>` +
        `🔗 <a href="${FORM_FOTOCOPIE_URL}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">Apri il modulo Richiesta Fotocopie</a>`;

      rispondiBot(html);
      return;
    }

    if (_prevProcessQueryFotocopie61) {
      return await _prevProcessQueryFotocopie61(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-62-OUTLOOK-AVVIO] RISOLUZIONE PROBLEMI / RIPRISTINO / ACCESSO OUTLOOK
   ⚠️ SOSTITUIRE [SEZ-62] IN FONDO A script.js (DOPO [SEZ-61])
   Strutturata come [SEZ-59-TEAMS-AVVIO]:
   - Intercetta molte varianti (non funziona, non si apre, come ripristino,
     reimposta, cache, blocchi, errori, login, sync/invio/ricezione).
   - Non interferisce con "cos'è outlook" né con password/Teams/altre sezioni.
   ========================================================================== */
(function initArturoOutlookAvvio62() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isProblemaORipristinoOutlook(q) {
    if (!q) return false;

    // Esclude richieste puramente informative su cos'è Outlook
    if (/\b(?:cos\s*e|cosa\s+e|a\s+cosa\s+serve|che\s+cos\s*e|spiegami)\b/.test(q) && !/\b(?:ripristin\w*|reimpost\w*|problem\w*|non\s+va|non\s+funzion\w*|bloc\w*|error\w*)\b/.test(q)) {
      return false;
    }

    // Esclude conflitti diretti con altre app (es. "teams" o "word") se outlook non è il soggetto principale
    const menzionaOutlook =
      /\boutlook\b/.test(q) ||
      /\b(?:webmail|posta\s+(?:istituzionale|scolastica|dell\s+istituto|checchi)|mail\s+(?:istituzionale|scolastica|dell\s+istituto|checchi))\b/.test(q);

    if (!menzionaOutlook) return false;

    // Evita di rubare richieste solo su "reset password" (che hanno la loro sezione dedicata)
    const soloPassword =
      /\bpassword\b/.test(q) &&
      !/\b(?:avvi\w*|apr\w*|part\w*|caric\w*|funzion\w*|bloc\w*|crash\w*|cache|svuot\w*|reinstall\w*|disinstall\w*|ripristin\w*|reimpost\w*|aggiorn\w*|sincronizz\w*|invi\w*|ricev\w*)\b/.test(q);
    if (soloPassword) return false;

    // Trigger ampio: problemi, blocchi, avvio, accesso, ripristino, reset, cache, reinstallazione, invio/ricezione
    return /\b(?:non\s+va|non\s+funzion\w*|non\s+si\s+apr\w*|non\s+apr\w*|non\s+part\w*|non\s+caric\w*|non\s+entra|non\s+acced\w*|non\s+riesc\w*|non\s+sincronizz\w*|non\s+invi\w*|non\s+ricev\w*|non\s+arriv\w*|avvi\w*|apr\w*|part\w*|caric\w*|funzion\w*|ripristin\w*|reimpost\w*|resett\w*|reset|sblocc\w*|sistem\w*|risolv\w*|aggiust\w*|ripar\w*|bloc\w*|piant\w*|crash\w*|congel\w*|lento|lent\w*|schermat\w*\s*bianc\w*|schermat\w*\s*ner\w*|error\w*|problem\w*|cache|svuot\w*|cancell\w*\s+dati|reinstall\w*|disinstall\w*|aggiorn\w*|login|log\s*in|accesso|acced\w*|sincronizz\w*|invi\w*|ricev\w*|spam)\b/.test(
      q
    );
  }

  function rilevaDispositivoOutlook(q) {
    const isAndroid = /\bandroid\b/.test(q);
    const isIOS = /\b(?:iphone|ipad|ios|ipados|apple)\b/.test(q);
    const isMobileGenerico = /\b(?:smartphone|cellulare|telefono|tablet|app\s+mobile)\b/.test(q);
    const isDesktop = /\b(?:pc|computer|windows|mac|macos|notebook|portatile|desktop|browser|chrome|edge|firefox|safari|web)\b/.test(
      q
    );

    if (isAndroid && !isIOS && !isDesktop) return "android";
    if (isIOS && !isAndroid && !isDesktop) return "ios";
    if (isMobileGenerico && !isDesktop) return "mobile";
    if (isDesktop && !isAndroid && !isIOS && !isMobileGenerico) return "desktop";
    return "entrambi";
  }

  function bloccoSoluzioniDesktopOutlook() {
    return (
      `💻 <strong>PC / Computer / Browser</strong><br>` +
      `• <strong>1. Prova subito da Browser:</strong> apri <a href="https://outlook.office.com" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">outlook.office.com</a> in finestra in incognito/privata con l'account <code>@istitutochecchi.edu.it</code>.<br>` +
      `• <strong>2. Chiudi del tutto Outlook:</strong> esci dall'app (controlla anche in <em>Gestione attività</em>) e riavviala.<br>` +
      `• <strong>3. Ripristina o reimposta l'app (Windows 10/11):</strong> <em>Impostazioni → App → Outlook → Opzioni avanzate → Ripristina</em> (se non basta, <em>Reimposta</em>).<br>` +
      `• <strong>4. Altri controlli rapidi:</strong> verifica data/ora automatica, disconnetti eventuali account personali in conflitto (<em>Impostazioni → Account</em>), controlla VPN/antivirus e prova un browser alternativo (Chrome/Edge/Firefox).`
    );
  }

  function bloccoSoluzioniAndroidOutlook() {
    return (
      `🤖 <strong>Android (svuotamento cache e ripristino)</strong><br>` +
      `• <strong>1. Svuota la cache:</strong> <em>Impostazioni → App → Outlook</em> (o <em>Gestisci app</em>) → <em>Spazio di archiviazione e cache</em> → <strong>Svuota cache</strong>. Elimina i file temporanei senza farti perdere l'accesso.<br>` +
      `• <strong>2. Se continua a bloccarsi (reset dati):</strong> nella stessa schermata tocca <strong>Cancella spazio di archiviazione / Cancella dati</strong>, poi riapri Outlook ed entra con <code>@istitutochecchi.edu.it</code>.<br>` +
      `• <strong>3. Controlli finali:</strong> forza la chiusura, passa da Wi-Fi a dati mobili (o viceversa), aggiorna Outlook dal <em>Play Store</em> oppure disinstalla/reinstalla l'app. In alternativa usa <a href="https://outlook.office.com" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">outlook.office.com</a> da browser.`
    );
  }

  function bloccoSoluzioniIOSOutlook() {
    return (
      `🍎 <strong>iPhone / iPad (iOS / iPadOS)</strong><br>` +
      `• <strong>1. Rimuovi app (senza perdere i dati):</strong> <em>Impostazioni → Generali → Spazio iPhone/iPad → Outlook</em> → tocca <strong>Rimuovi app</strong> (non "Elimina app"), poi tocca <strong>Reinstalla app</strong>.<br>` +
      `• <strong>2. Reimposta account nell'app</strong> (se riesci ad aprirla): tocca la tua <em>foto profilo / iniziali</em> → <em>Impostazioni → seleziona l'account → Reimposta account</em>.<br>` +
      `• <strong>3. Reset definitivo</strong> (se crasha subito): tieni premuta l'icona di Outlook → <em>Rimuovi app → Elimina app</em>, <strong>riavvia l'iPhone/iPad</strong> e riscaricala dall'<em>App Store</em>. In alternativa usa <a href="https://outlook.office.com" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">outlook.office.com</a> da Safari/Chrome.`
    );
  }

  function pulsantiSelezioneDispositivoOutlook() {
    return (
      `<div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;">` +
      `<button type="button" data-arturo-cmd-62="non mi funziona outlook su pc" style="cursor:pointer;background:#1e3a8a;color:#ffffff;border:none;padding:6px 12px;border-radius:8px;font-weight:600;">💻 Solo PC / Browser</button>` +
      `<button type="button" data-arturo-cmd-62="non mi funziona outlook su android" style="cursor:pointer;background:#0f766e;color:#ffffff;border:none;padding:6px 12px;border-radius:8px;font-weight:600;">🤖 Solo Android</button>` +
      `<button type="button" data-arturo-cmd-62="non mi funziona outlook su iphone" style="cursor:pointer;background:#334155;color:#ffffff;border:none;padding:6px 12px;border-radius:8px;font-weight:600;">🍎 Solo iPhone / iPad</button>` +
      `</div>`
    );
  }

  // Gestione clic dedicata ai soli pulsanti di [SEZ-62]
  document.addEventListener(
    "click",
    function (ev) {
      const btn =
        ev.target && ev.target.closest ? ev.target.closest("[data-arturo-cmd-62]") : null;
      if (!btn) return;
      ev.preventDefault();
      ev.stopPropagation();

      const cmd = btn.getAttribute("data-arturo-cmd-62") || "";
      if (!cmd) return;

      const input = document.querySelector(
        "input[type='text'], textarea, #userInput, .chat-input input, .chat-input textarea"
      );
      const form = input ? input.closest("form") : document.querySelector("form");
      const sendBtn = document.querySelector(
        "button[type='submit'], #sendBtn, .send-btn, [class*='send'] button"
      );

      if (input) {
        input.value = cmd;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
      }

      if (form && typeof form.requestSubmit === "function") {
        form.requestSubmit();
      } else if (sendBtn) {
        sendBtn.click();
      } else if (typeof processUserQuery === "function") {
        processUserQuery(cmd);
      }
    },
    true
  );

  const _prevProcessQueryOutlook62 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (isProblemaORipristinoOutlook(q) && typeof rispondiBot === "function") {
      const device = rilevaDispositivoOutlook(q);

      let html = `🛠️ <strong>Outlook: ripristino, sblocco e problemi di avvio</strong><br><br>`;

      if (device === "desktop") {
        html += bloccoSoluzioniDesktopOutlook() + pulsantiSelezioneDispositivoOutlook();
      } else if (device === "android") {
        html += bloccoSoluzioniAndroidOutlook() + pulsantiSelezioneDispositivoOutlook();
      } else if (device === "ios") {
        html += bloccoSoluzioniIOSOutlook() + pulsantiSelezioneDispositivoOutlook();
      } else if (device === "mobile") {
        html +=
          `Su quale tipo di dispositivo stai provando? Ecco le guide per <strong>Android</strong> e <strong>iPhone / iPad</strong>:<br><br>` +
          bloccoSoluzioniAndroidOutlook() +
          `<br><br>` +
          bloccoSoluzioniIOSOutlook() +
          pulsantiSelezioneDispositivoOutlook();
      } else {
        html +=
          `Per aiutarti subito, scegli il tuo dispositivo con i pulsanti in fondo oppure segui i passaggi qui sotto:<br><br>` +
          bloccoSoluzioniDesktopOutlook() +
          `<br><br>` +
          bloccoSoluzioniAndroidOutlook() +
          `<br><br>` +
          bloccoSoluzioniIOSOutlook() +
          pulsantiSelezioneDispositivoOutlook();
      }

      rispondiBot(html);
      return;
    }

    if (_prevProcessQueryOutlook62) {
      return await _prevProcessQueryOutlook62(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-63-CODICE-FISCALE] CALCOLO CODICE FISCALE CON FILTRO CAUTELATIVO
   ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-62])
   - Se l'utente scrive solo "codice fiscale" (o "cf") senza intenti/dati:
     chiede chiarimento ("Non ho capito cosa intendi: vuoi per caso che ti
     calcoli il tuo codice fiscale?") + pulsanti rapidi dedicati.
   - Se l'utente chiede esplicitamente di calcolare/creare/generare il CF
     (ampia gamma di combinazioni): procede al calcolo reale usando il
     codice catastale verificato dal dataset/API dei comuni (mai inventato).
   - Non interferisce con altre richieste generiche sul codice fiscale.
   ========================================================================== */
(function initArturoCodiceFiscale63() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const FONTI_COMUNI_CF = [
    "data/comuni_cap.json",
    "https://raw.githubusercontent.com/matteocontrini/comuni-json/master/comuni.json"
  ];

  let comuniCfCache = null;
  let caricamentoCfInCorso = null;

  const MESI_CF = {
    1: "A",
    2: "B",
    3: "C",
    4: "D",
    5: "E",
    6: "H",
    7: "L",
    8: "M",
    9: "P",
    10: "R",
    11: "S",
    12: "T"
  };

  const PESI_DISPARI = {
    "0": 1, "1": 0, "2": 5, "3": 7, "4": 9, "5": 13, "6": 15, "7": 17, "8": 19, "9": 21,
    "A": 1, "B": 0, "C": 5, "D": 7, "E": 9, "F": 13, "G": 15, "H": 17, "I": 19, "J": 21,
    "K": 2, "L": 4, "M": 18, "N": 20, "O": 11, "P": 3, "Q": 6, "R": 8, "S": 12, "T": 14,
    "U": 16, "V": 10, "W": 22, "X": 25, "Y": 24, "Z": 23
  };

  const PESI_PARI = {
    "0": 0, "1": 1, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7, "8": 8, "9": 9,
    "A": 0, "B": 1, "C": 2, "D": 3, "E": 4, "F": 5, "G": 6, "H": 7, "I": 8, "J": 9,
    "K": 10, "L": 11, "M": 12, "N": 13, "O": 14, "P": 15, "Q": 16, "R": 17, "S": 18, "T": 19,
    "U": 20, "V": 21, "W": 22, "X": 23, "Y": 24, "Z": 25
  };

  const RESTO_CONTROLLO = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isSoloCodFiscAmbiguo(q) {
    return /^(?:codice\s+fiscale|cod\s+fiscale|cf)$/.test(q);
  }

  function estraiDataNascita(raw) {
    const m = (raw || "").match(/\b(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{4})\b/);
    if (!m) return null;
    const giorno = parseInt(m[1], 10);
    const mese = parseInt(m[2], 10);
    const anno = parseInt(m[3], 10);
    if (mese < 1 || mese > 12 || giorno < 1 || giorno > 31 || anno < 1900 || anno > 2100) {
      return null;
    }
    return { giorno, mese, anno };
  }

  function hasDatiAnagrafici(raw) {
    const qNorm = normalizzaTesto(raw);
    const haData = !!estraiDataNascita(raw);
    const haSesso = /\b(?:sesso\s*[:=]?\s*)?[mf]\b|\b(?:maschio|femmina|uomo|donna)\b/.test(qNorm);
    const haCognomeNome = /\b(?:cognome|nome|nato\s+a|nata\s+a|comune)\b/.test(qNorm);
    return haData && (haSesso || haCognomeNome);
  }

  function isRichiestaCalcoloCF(raw, q) {
    if (!q) return false;
    if (isSoloCodFiscAmbiguo(q)) return false;

    const menzionaCF = /\b(?:codice\s+fiscale|cod\s+fiscale|cf)\b/.test(q);
    if (!menzionaCF) return false;

    // Se l'utente sta già passando dati anagrafici insieme a "codice fiscale" / "cf"
    if (hasDatiAnagrafici(raw)) return true;

    // Ampia gamma di combinazioni per chiedere il calcolo / creazione / generazione del CF
    return /\b(?:calcol\w*|cre\w*|gener\w*|ricav\w*|costru\w*|compon\w*|ottien\w*|otten\w*|trov\w*|fai\s+il|fammi\s+il|fare\s+il|come\s+si\s+calcol\w*|come\s+calcol\w*|come\s+si\s+cre\w*|come\s+si\s+gener\w*|simul\w*|verifica\s+il|controlla\s+il|da\s+dati|con\s+nome|cognome|nato\s+a|nata\s+a|online)\b/.test(
      q
    );
  }

  function estraiSesso(raw, q) {
    if (/\b(?:femmina|donna|f)\b/.test(q) && !/\b(?:fucecchio|firenze|ferrara|foggia)\b/.test(q)) {
      if (/\bsesso\s*[:=]?\s*f\b|\b(?:femmina|donna)\b/.test(q)) return "F";
    }
    if (/\b(?:maschio|uomo)\b|\bsesso\s*[:=]?\s*m\b/.test(q)) {
      return "M";
    }
    const matchToken = (" " + (raw || "").toUpperCase() + " ").match(/\s([MF])\s/);
    if (matchToken) return matchToken[1];
    return null;
  }

  function estraiCognomeENome(raw) {
    let cognome = null;
    let nome = null;

    const mCog = raw.match(/cognome\s*[:=\-]?\s*([A-Za-zÀ-ÿ'’\s]{2,40}?)(?=,|\s+(?:nome|data|nato|nata|sesso|comune)\b|$)/i);
    if (mCog && mCog[1]) cognome = mCog[1].trim();

    const mNom = raw.match(/\bnome\s*[:=\-]?\s*([A-Za-zÀ-ÿ'’\s]{2,40}?)(?=,|\s+(?:cognome|data|nato|nata|sesso|comune)\b|$)/i);
    if (mNom && mNom[1]) nome = mNom[1].trim();

    if (cognome && nome) return { cognome, nome };

    // Tentativo posizionale dopo parole chiave come "calcola codice fiscale Rossi Mario 12/05/1990 M Fucecchio"
    const pulito = raw
      .replace(/\b(?:calcol\w*|cre\w*|gener\w*|ricav\w*|fammi|fai|fare|il|lo|la|mio|mia|tuo|tua|codice|fiscale|cod|cf|sesso|maschio|femmina|nato|nata|a|il|del|di|comune)\b/gi, " ")
      .replace(/\b\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{4}\b/g, " ")
      .replace(/\s+[MF]\s+/gi, " ")
      .replace(/[^A-Za-zÀ-ÿ\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    const parole = pulito.split(" ").filter((p) => p.length >= 2);
    if (parole.length >= 2 && (!cognome || !nome)) {
      // Se ci sono almeno 3 parole, spesso l'ultima è il comune (es. "Rossi Mario Fucecchio")
      if (!cognome) cognome = parole[0];
      if (!nome) nome = parole[1];
    }

    return { cognome, nome };
  }

  function estraiComuneNascita(raw, cognome, nome) {
    const mCom = raw.match(/(?:nato\s+a|nata\s+a|comune\s*(?:di\s*nascita)?)\s*[:=\-]?\s*([A-Za-zÀ-ÿ'’\s]{2,45}?)(?=,|\s+(?:il|data|sesso|cognome|nome)\b|\s+\d{1,2}[\/\-\.]|$)/i);
    if (mCom && mCom[1]) return mCom[1].trim();

    const pulito = raw
      .replace(/\b(?:calcol\w*|cre\w*|gener\w*|ricav\w*|fammi|fai|fare|il|lo|la|mio|mia|tuo|tua|codice|fiscale|cod|cf|sesso|maschio|femmina|cognome|nome|nato|nata|a|il|del|di|comune)\b/gi, " ")
      .replace(/\b\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{4}\b/g, " ")
      .replace(/\s+[MF]\s+/gi, " ")
      .replace(/[^A-Za-zÀ-ÿ\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    const parole = pulito.split(" ").filter((p) => p.length >= 2);
    const cogNorm = normalizzaTesto(cognome || "");
    const nomNorm = normalizzaTesto(nome || "");

    const candidate = parole.filter(
      (p) => normalizzaTesto(p) !== cogNorm && normalizzaTesto(p) !== nomNorm
    );
    if (candidate.length > 0) {
      return candidate.join(" ");
    }
    return null;
  }

  async function caricaComuniPerCF() {
    if (comuniCfCache) return comuniCfCache;
    if (caricamentoCfInCorso) return caricamentoCfInCorso;

    caricamentoCfInCorso = (async () => {
      for (const url of FONTI_COMUNI_CF) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 7000);
        try {
          const res = await fetch(url, { signal: controller.signal });
          if (!res.ok) continue;
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            comuniCfCache = data;
            return comuniCfCache;
          }
        } catch (e) {
          // Prova fonte successiva
        } finally {
          clearTimeout(timer);
        }
      }
      return null;
    })();

    const res = await caricamentoCfInCorso;
    caricamentoCfInCorso = null;
    return res;
  }

  async function trovaCodiceCatastale(nomeComune) {
    const target = normalizzaTesto(nomeComune);
    if (!target) return null;

    const lista = await caricaComuniPerCF();
    if (!Array.isArray(lista)) return null;

    const match =
      lista.find((item) => normalizzaTesto(item.nome || item.comune || "") === target) ||
      lista.find((item) => normalizzaTesto(item.nome || item.comune || "").startsWith(target)) ||
      lista.find((item) => normalizzaTesto(item.nome || item.comune || "").includes(target));

    if (!match) return null;
    const cat = match.codiceCatastale || match.belfiore || match.catastale || null;
    return cat ? String(cat).trim().toUpperCase() : null;
  }

  function lettereSolo(str) {
    return (str || "")
      .toUpperCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^A-Z]/g, "");
  }

  function separaConsonantiVocali(str) {
    const clean = lettereSolo(str);
    const cons = clean.replace(/[AEIOU]/g, "");
    const voc = clean.replace(/[^AEIOU]/g, "");
    return { cons, voc };
  }

  function codiceCognome(cognome) {
    const { cons, voc } = separaConsonantiVocali(cognome);
    return (cons + voc + "XXX").slice(0, 3);
  }

  function codiceNome(nome) {
    const { cons, voc } = separaConsonantiVocali(nome);
    if (cons.length >= 4) {
      return cons[0] + cons[2] + cons[3];
    }
    return (cons + voc + "XXX").slice(0, 3);
  }

  function calcolaCodiceFiscale({ cognome, nome, giorno, mese, anno, sesso, codiceCatastale }) {
    const parteCog = codiceCognome(cognome);
    const parteNom = codiceNome(nome);
    const parteAnno = String(anno).slice(-2).padStart(2, "0");
    const parteMese = MESI_CF[mese];
    const giornoVal = sesso === "F" ? giorno + 40 : giorno;
    const parteGiorno = String(giornoVal).padStart(2, "0");
    const parteComune = String(codiceCatastale).toUpperCase();

    const base15 = parteCog + parteNom + parteAnno + parteMese + parteGiorno + parteComune;
    let somma = 0;

    for (let i = 0; i < base15.length; i++) {
      const ch = base15[i];
      // Posizione 1-based: dispari (indice pari 0,2,4...) -> PESI_DISPARI; pari (indice dispari 1,3,5...) -> PESI_PARI
      if ((i + 1) % 2 === 1) {
        somma += PESI_DISPARI[ch] ?? 0;
      } else {
        somma += PESI_PARI[ch] ?? 0;
      }
    }

    const carattereControllo = RESTO_CONTROLLO[somma % 26];
    return base15 + carattereControllo;
  }

  function pulsantiChiarimento63() {
    return (
      `<div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;">` +
      `<button type="button" data-arturo-cmd-63="calcola codice fiscale" style="cursor:pointer;background:#1e3a8a;color:#ffffff;border:none;padding:6px 12px;border-radius:8px;font-weight:600;">🧮 Sì, calcola il codice fiscale</button>` +
      `<button type="button" data-arturo-cmd-63="info codice fiscale" style="cursor:pointer;background:#475569;color:#ffffff;border:none;padding:6px 12px;border-radius:8px;font-weight:600;">ℹ️ Altre info codice fiscale</button>` +
      `</div>`
    );
  }

  document.addEventListener(
    "click",
    function (ev) {
      const btn =
        ev.target && ev.target.closest ? ev.target.closest("[data-arturo-cmd-63]") : null;
      if (!btn) return;
      ev.preventDefault();
      ev.stopPropagation();

      const cmd = btn.getAttribute("data-arturo-cmd-63") || "";
      if (!cmd) return;

      const input = document.querySelector(
        "input[type='text'], textarea, #userInput, .chat-input input, .chat-input textarea"
      );
      const form = input ? input.closest("form") : document.querySelector("form");
      const sendBtn = document.querySelector(
        "button[type='submit'], #sendBtn, .send-btn, [class*='send'] button"
      );

      if (input) {
        input.value = cmd;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
      }

      if (form && typeof form.requestSubmit === "function") {
        form.requestSubmit();
      } else if (sendBtn) {
        sendBtn.click();
      } else if (typeof processUserQuery === "function") {
        processUserQuery(cmd);
      }
    },
    true
  );

  const _prevProcessQueryCF63 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (typeof rispondiBot === "function") {
      // 1) Utente scrive solo "codice fiscale" / "cf": chiedi chiarimento senza invadere altre info
      if (isSoloCodFiscAmbiguo(q)) {
        rispondiBot(
          `Non ho capito cosa intendi: vuoi per caso che ti calcoli il tuo codice fiscale?` +
            pulsantiChiarimento63()
        );
        return;
      }

      // 2) Utente chiede esplicitamente il calcolo del codice fiscale
      if (isRichiestaCalcoloCF(rawQuery, q)) {
        const data = estraiDataNascita(rawQuery);
        const sesso = estraiSesso(rawQuery, q);
        const { cognome, nome } = estraiCognomeENome(rawQuery);
        const comune = estraiComuneNascita(rawQuery, cognome, nome);

        const mancanti = [];
        if (!cognome) mancanti.push("<strong>Cognome</strong>");
        if (!nome) mancanti.push("<strong>Nome</strong>");
        if (!data) mancanti.push("<strong>Data di nascita</strong> (formato <code>gg/mm/aaaa</code>)");
        if (!sesso) mancanti.push("<strong>Sesso</strong> (<code>M</code> o <code>F</code>)");
        if (!comune) mancanti.push("<strong>Comune di nascita</strong>");

        if (mancanti.length > 0) {
          rispondiBot(
            `🧮 <strong>Calcolo Codice Fiscale</strong><br><br>` +
              `Per calcolarlo in modo corretto senza inventare alcun dato, indicami:<br>` +
              `• ${mancanti.join("<br>• ")}<br><br>` +
              `<em>Esempio:</em> <code>calcola codice fiscale Rossi Mario 15/03/1990 M Fucecchio</code>`
          );
          return;
        }

        const codCatastale = await trovaCodiceCatastale(comune);
        if (!codCatastale) {
          rispondiBot(
            `🧮 <strong>Calcolo Codice Fiscale</strong><br><br>` +
              `Non ho trovato il codice catastale ufficiale per il comune <strong>${escapeHtml(comune)}</strong>. Per non generare un codice errato, verifica il nome del comune oppure controlla sui canali ufficiali.`
          );
          return;
        }

        const cfCalcolato = calcolaCodiceFiscale({
          cognome,
          nome,
          giorno: data.giorno,
          mese: data.mese,
          anno: data.anno,
          sesso,
          codiceCatastale: codCatastale
        });

        rispondiBot(
          `🧮 <strong>Codice Fiscale calcolato</strong><br><br>` +
            `• Codice Fiscale: <code><strong>${escapeHtml(cfCalcolato)}</strong></code><br>` +
            `• Dati usati: ${escapeHtml(cognome)} ${escapeHtml(nome)} — nato/a a ${escapeHtml(comune)} (${escapeHtml(codCatastale)}) il ${String(data.giorno).padStart(2, "0")}/${String(data.mese).padStart(2, "0")}/${data.anno} (${escapeHtml(sesso)})<br><br>` +
            `🔎 <em>Nota:</em> verifica sempre il codice su un documento ufficiale o tramite i servizi dell'Agenzia delle Entrate (soprattutto in caso di omonimia/omocodia).`
        );
        return;
      }
    }

    if (_prevProcessQueryCF63) {
      return await _prevProcessQueryCF63(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-65-PAROLA-MODULO] GESTIONE PAROLA SINGOLA "MODULO"
   ⚠️ SOSTITUIRE [SEZ-65] IN FONDO A script.js (DOPO [SEZ-64])
   - Interviene solo quando l'utente scrive la parola singola "modulo"
     (o "moduli" / "modulistica" / "form") senza altri dettagli.
   - Chiede se vuole il significato oppure un modulo specifico, invitandolo
     a scrivere il nome del modulo che cerca.
   - Non interferisce con frasi più lunghe né con altre sezioni.
   ========================================================================== */
(function initArturoParolaModulo65() {
  if (typeof window === "undefined") return;

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’_\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isParolaSingolaModulo(q) {
    return /^(?:modulo|moduli|modulistica|form)$/.test(q);
  }

  const _prevProcessQueryModulo65 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (isParolaSingolaModulo(q) && typeof rispondiBot === "function") {
      rispondiBot(
        `📄 <strong>Modulo</strong><br><br>` +
          `Dimmi pure se vuoi sapere il <strong>significato</strong> della parola <em>"modulo"</em> oppure se stai cercando <strong>un modulo nello specifico</strong>.<br><br>` +
          `Scrivi pure il nome o l'argomento del modulo che cerchi e provo a riportartelo.`
      );
      return;
    }

    if (_prevProcessQueryModulo65) {
      return await _prevProcessQueryModulo65(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-64-MODULO-STRAORDINARIO-ATA] RICERCA FLESSIBILE PROSPETTO STRAORDINARIO ATA
   ⚠️ SOSTITUIRE [SEZ-64] IN FONDO A script.js (DOPO [SEZ-63])
   - Intercetta varianti naturali ("modulo recupero ata", "modulo recuperi ata",
     "modulo richiesta recupero ata", "prospetto straordinario ata", ecc.).
   - Ripristina il link diretto "Scarica il Prospetto per orario
     straordinario (PDF)" puntando a "Prospetto_per_orario_straordinario.pdf".
   ========================================================================== */
(function initArturoModuloStraordinarioATA64() {
  if (typeof window === "undefined") return;

  const URL_PROSPETTO_STRAORDINARIO_ATA = "Prospetto_per_orario_straordinario.pdf";

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’_\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isRichiestaProspettoStraordinarioATA(q) {
    if (!q) return false;

    if (/\b(?:password|credenzial\w*|account|argo|office\s*365|teams|outlook)\b/.test(q)) {
      return false;
    }

    const parlaDiPermessiBrevi = /\bpermess\w*\s+brev\w*\b/.test(q);
    const parlaDiStraordinario = /\bstraordinar\w*\b/.test(q);
    const parlaDiProspetto = /\bprospett\w*\b/.test(q);
    const parlaDiATA = /\bata\b/.test(q);
    const parlaDiRecupero = /\brecuper\w*\b/.test(q);
    const parlaDiModuloORichiesta = /\b(?:modul\w*|form\w*|richiest\w*|scaric\w*|pdf)\b/.test(q);

    if (parlaDiPermessiBrevi && !parlaDiStraordinario && !parlaDiProspetto) {
      return false;
    }

    if (
      parlaDiProspetto &&
      (parlaDiStraordinario || parlaDiATA || parlaDiModuloORichiesta || /\borari\w*\b/.test(q))
    ) {
      return true;
    }

    if (
      parlaDiStraordinario &&
      (parlaDiModuloORichiesta || parlaDiATA || parlaDiRecupero || /\bor\w*\b/.test(q))
    ) {
      return true;
    }

    if (parlaDiATA && parlaDiRecupero) {
      return true;
    }

    if (/\bprospetto\s+(?:per\s+)?orario\s+straordinario\b/.test(q)) {
      return true;
    }

    return false;
  }

  const _prevProcessQueryStraordinario64 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (isRichiestaProspettoStraordinarioATA(q) && typeof rispondiBot === "function") {
      const html =
        `📄 <strong>Prospetto per orario straordinario — Personale ATA</strong><br><br>` +
        `È disponibile il modulo <strong>"Prospetto per orario straordinario"</strong> (con campi per Dipendente, A.S., Mese, Data, Dalle/Alle ore, Motivazione, Autorizzazione DS/DSGA e Firma del dipendente).<br><br>` +
        `👉 <a href="${URL_PROSPETTO_STRAORDINARIO_ATA}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">Scarica il Prospetto per orario straordinario (PDF)</a><br><br>` +
        `⚠️ <strong>Nota:</strong> le ore di straordinario possono essere effettuate solo se <strong>preventivamente comunicate</strong> (anche verbalmente o telefonicamente) e <strong>concesse dal DSGA o dal Dirigente Scolastico</strong>.<br><br>` +
        `🔍 <em>Nel dubbio: stavi cercando anche altri moduli simili (ad esempio la scheda su <strong>Recupero Ore e Permessi Brevi</strong> o un'altra modulistica ATA)? Se ti serve un modulo diverso, indicami pure quale pratica ti interessa.</em>`;

      rispondiBot(html);
      return;
    }

    if (_prevProcessQueryStraordinario64) {
      return await _prevProcessQueryStraordinario64(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-66-MODULI-DIDATTICA-UNIFICATA] MODULI DIDATTICA SENZA CONFLITTI
   ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-65])
   Gestisce in modo ordinato e senza sovrapposizioni i moduli della sezione
   "Moduli per la didattica", evitando doppioni e conflitti tra verbali
   simili (standard, asse, area, dipartimento, consiglio di classe,
   programmazione, mediazione).
   ========================================================================== */
(function initArturoModuliDidattica66() {
  if (typeof window === "undefined") return;

  const CATALOGO_MODULI_DIDATTICA_66 = [
    {
      id: "asse-disciplinare",
      titolo: "M.V.-07_Verbale riunione di Asse disciplinare",
      descrizione: "Verbale per le riunioni di Asse disciplinare.",
      file: [
        {
          etichetta: "Scarica Verbale riunione di Asse disciplinare (DOCX)",
          url: "https://www.istitutochecchi.edu.it/download/776/moduli-per-la-didattica/2869/m-v-07_verbale-riunione-di-asse-disciplinare.docx"
        }
      ],
      match: function (q) {
        return /\basse\b/.test(q) && /\b(?:disciplinare|verbale|riunione|modulo|modello|m\s*v\s*07)\b/.test(q);
      }
    },
    {
      id: "area-disciplinare",
      titolo: "M.V.-07_Verbale riunione di Area disciplinare",
      descrizione: "Verbale per le riunioni di Area disciplinare.",
      file: [
        {
          etichetta: "Scarica Verbale riunione di Area disciplinare (DOCX)",
          url: "https://www.istitutochecchi.edu.it/download/776/moduli-per-la-didattica/2872/m-v-07_verbale-riunione-di-area-disciplinare.docx"
        }
      ],
      match: function (q) {
        return /\barea\b/.test(q) && /\b(?:disciplinare|verbale|riunione|modulo|modello|m\s*v\s*07)\b/.test(q);
      }
    },
    {
      id: "dipartimento",
      titolo: "Verbale riunione di Dipartimento",
      descrizione: "Verbale per le riunioni di Dipartimento.",
      file: [
        {
          etichetta: "Scarica Verbale riunione di Dipartimento (DOCX)",
          url: "https://www.istitutochecchi.edu.it/download/776/moduli-per-la-didattica/2864/verbale-riunione-di-dipartimento.docx"
        }
      ],
      match: function (q) {
        return /\bdipartiment\w*\b/.test(q) && /\b(?:verbale|riunione|modulo|modello)\b/.test(q);
      }
    },
    {
      id: "programmazione-consiglio-classe",
      titolo: "Modulo Programmazione Consiglio di Classe (editabile)",
      descrizione: "Modulo editabile per la Programmazione del Consiglio di Classe.",
      file: [
        {
          etichetta: "Scarica Modulo Programmazione Consiglio di Classe (PDF editabile)",
          url: "https://www.istitutochecchi.edu.it/download/776/moduli-per-la-didattica/2868/modulo-programmazione-consiglio-di-classe-editabile.pdf"
        }
      ],
      match: function (q) {
        return /\bprogrammazion\w*\b/.test(q) && /\b(?:consiglio|classe|modulo|modello)\b/.test(q);
      }
    },
    {
      id: "verbale-consiglio-classe",
      titolo: "Verbale Consiglio di Classe_con rappresentanti",
      descrizione: "Verbale per il Consiglio di Classe con rappresentanti.",
      file: [
        {
          etichetta: "Scarica Verbale Consiglio di Classe_con rappresentanti (DOCX)",
          url: "https://www.istitutochecchi.edu.it/download/776/moduli-per-la-didattica/2871/verbale-consiglio-di-classe_con-rappresentanti.docx"
        }
      ],
      match: function (q) {
        if (/\bprogrammazion\w*\b/.test(q)) return false;
        return (
          (/\bconsiglio\s+di\s+classe\b/.test(q) && /\b(?:verbale|modulo|modello|rappresentant\w*)\b/.test(q)) ||
          /\brappresentant\w*\b/.test(q) && /\b(?:consiglio|classe|verbale)\b/.test(q)
        );
      }
    },
    {
      id: "mediazione-scuole",
      titolo: "MODELLO RICHIESTA MEDIAZIONE PER SCUOLE 25-28",
      descrizione: "Modello per la richiesta di mediazione per scuole (25-28).",
      file: [
        {
          etichetta: "Scarica MODELLO RICHIESTA MEDIAZIONE PER SCUOLE 25-28 (DOCX)",
          url: "https://www.istitutochecchi.edu.it/download/776/moduli-per-la-didattica/5696/modello-richiesta-mediazione-per-scuole-25-28.docx"
        }
      ],
      match: function (q) {
        return /\bmediazion\w*\b/.test(q) || (/\bscuol\w*\b/.test(q) && /\b25\s*28\b/.test(q));
      }
    },
    {
      id: "verbale-riunione-standard",
      titolo: "Verbale di riunione standard",
      descrizione: "Modello standard per il verbale di riunione (disponibile in PDF e DOC).",
      file: [
        {
          etichetta: "Scarica Verbale riunione standard (PDF)",
          url: "https://www.istitutochecchi.edu.it/download/776/moduli-per-la-didattica/2873/verbale-riunione-standard-pdf.pdf"
        },
        {
          etichetta: "Scarica Verbale di riunione standard (DOC)",
          url: "https://www.istitutochecchi.edu.it/download/776/moduli-per-la-didattica/2870/verbale-di-riunione-standard.doc"
        }
      ],
      match: function (q) {
        // Evita di catturare verbali specifici o domande generiche sulle riunioni Teams
        if (/\b(?:asse|area|dipartiment\w*|consiglio|classe|rappresentant\w*|programmazion\w*|mediazion\w*)\b/.test(q)) {
          return false;
        }
        const haVerbale = /\bverbal\w*\b/.test(q);
        const haRiunione = /\briunion\w*\b/.test(q);
        const haModulo = /\b(?:modul\w*|modell\w*|standard|pdf|doc\w*|scaric\w*)\b/.test(q);

        return (haVerbale && (haRiunione || haModulo)) || (haRiunione && /\b(?:modul\w*|modell\w*)\b/.test(q));
      }
    }
  ];

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’_\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function formattaSchedaModulo(modulo) {
    const righeLink = modulo.file
      .map(
        (f) =>
          `👉 <a href="${f.url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">${f.etichetta}</a>`
      )
      .join("<br>");

    return (
      `📄 <strong>${modulo.titolo}</strong><br><br>` +
      `${modulo.descrizione}<br><br>` +
      `${righeLink}<br><br>` +
      `🔍 <em>Se cercavi un altro verbale o modulo didattico (Asse, Area, Dipartimento, Consiglio di Classe, Programmazione o Mediazione), scrivi pure il nome esatto.</em>`
    );
  }

  const _prevProcessQueryDidattica66 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (typeof rispondiBot === "function" && q) {
      const trovati = CATALOGO_MODULI_DIDATTICA_66.filter((m) => m.match(q));

      // Se matchano più moduli (es. utente chiede "verbali riunione" senza specificare),
      // mostra un elenco ordinato senza ripetere schede identiche o inventare risposte
      if (trovati.length > 1) {
        const elenco = trovati
          .map((m) => `• <strong>${m.titolo}</strong> — scrivi <code>${m.titolo}</code>`)
          .join("<br>");

        rispondiBot(
          `📂 <strong>Ho trovato più moduli compatibili con la tua ricerca:</strong><br><br>` +
            `${elenco}<br><br>` +
            `<em>Indica quale di questi moduli ti serve per aprire il download diretto.</em>`
        );
        return;
      }

      if (trovati.length === 1) {
        rispondiBot(formattaSchedaModulo(trovati[0]));
        return;
      }
    }

    if (_prevProcessQueryDidattica66) {
      return await _prevProcessQueryDidattica66(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-67-STOP-RISPOSTE-A-CASO] REGOLA UNIVERSALE "NEL DUBBIO CHIEDI"
   ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-66])
   - Ultima guardia di sicurezza per impedire risposte a caso su tutto.
   - Se una query non trova una corrispondenza chiara nelle sezioni
     precedenti (oppure se un fallback precedente ha sparato una risposta
     palesemente fuori tema, es. TV/palinsesti su frasi di file/GitHub/PDF),
     sostituisce la risposta con una richiesta di chiarimento chiara.
   - Non interferisce con le risposte già corrette delle sezioni precedenti.
   ========================================================================== */
(function initArturoStopRisposteACaso67() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  let ultimaQueryUtente67 = "";
  let queryAttualmenteInElaborazione67 = "";

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’_\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function messaggioChiarimentoGenerale(rawQuery) {
    const q = normalizzaTesto(rawQuery);
    const qMfa = normalizzaTesto(rawQuery);
  if (
    /\b(authenticator|autenticazione a due fattori|due fattori|2fa|mfa|verifica in due passaggi|codice otp)\b/.test(qMfa)
  ) {
    return (
      `🛡️ <strong>Autenticazione a Due Fattori (MFA) – Microsoft 365 Education</strong><br><br>` +
      `Per proteggere l’account istituzionale (<strong>@istitutochecchi.edu.it</strong>) e i dati della scuola, Microsoft richiede spesso una <strong>verifica di sicurezza aggiuntiva</strong> oltre alla password (al primo accesso, da un nuovo dispositivo o dopo periodi di inattività).<br>` +
      `• <strong>Metodi più comuni richiesti da Microsoft:</strong><br>` +
      `  - <strong>App Microsoft Authenticator</strong> sullo smartphone: approvazione tramite notifica/<em>number matching</em> (inserendo sullo schermo del telefono il numero visualizzato sul PC) oppure codice temporaneo a 6 cifre (<em>OTP</em>) generato dall’app.<br>` +
      `  - <strong>SMS o chiamata vocale</strong> sul numero di cellulare associato al profilo.<br>` +
      `  - <strong>Metodo alternativo / chiave di sicurezza</strong> (ove configurati, come email secondaria o verifica del dispositivo).<br>` +
      `• <strong>Consigli utili per i neofiti:</strong> tieni sempre aggiornato il metodo di verifica (soprattutto se cambi smartphone) e porta con te il telefono quando lavori in laboratorio o con i notebook d’aula.<br>` +
      `• <em>Se non riesci più a superare la verifica (es. telefono cambiato o perso) o hai problemi con le credenziali, rivolgiti ai canali/moduli ufficiali di supporto dell’Istituto.</em>`
    );
  }
    if (
    /\b(onedrive|one\s*drive)\b/.test(q) &&
    /\b(notebook|laborator\w*|aula|pc|account|credenzial\w*)\b/.test(q)
  ) {
    return (
      `🔒 <strong>Custodia Credenziali &amp; Uso su PC di Laboratorio / Notebook d'Aula</strong><br><br>` +
      `Le credenziali istituzionali (<strong>@istitutochecchi.edu.it</strong>) sono <strong>strettamente personali e riservate</strong>: custodiscile con cura perché possono servirti in qualsiasi momento anche a scuola, quando utilizzi i <strong>PC dei laboratori o i notebook d'aula</strong> (anche per accedere a <strong>OneDrive</strong>, Teams e Outlook).<br>` +
      `• <strong>Portali sempre con te:</strong> username, password e il metodo di verifica in due passaggi (es. smartphone con <em>Authenticator</em> o codice SMS), poiché sui computer condivisi o dei laboratori non trovi il tuo accesso già pronto.<br>` +
      `• <strong>Non salvare la password sui PC condivisi:</strong> quando il browser di un laboratorio o di un notebook d'aula chiede se salvare la password, scegli sempre di <strong>non salvarla</strong> e non spuntare <em>“Mantieni l'accesso”</em>.<br>` +
      `• <strong>Esci sempre a fine utilizzo:</strong> prima di lasciare il laboratorio o chiudere il notebook d'aula, effettua la <strong>disconnessione (Esci)</strong> da Teams, Outlook, OneDrive e dal browser per tutelare i tuoi dati e i file scolastici.`
    );
  }
    const parlaDiFileOGithub =
      /\b(?:github|guthub|repo|repository|pdf|compilabil\w*|collegament\w*|link|file|codice|script|html|js)\b/.test(
        q
      );

    if (parlaDiFileOGithub) {
      return (
        `🤔 <strong>Non sono sicuro di aver capito cosa ti serve per la scuola.</strong><br><br>` +
        `Volevi cercare un <strong>modulo o documento scolastico</strong> da scaricare, oppure hai bisogno di aiuto su un <strong>servizio o strumento dell'Istituto</strong> (come Outlook, Teams, Argo o modulistica)?<br><br>` +
        `<em>Scrivimi pure con parole semplici cosa stai cercando e ti aiuto senza tirare a indovinare.</em>`
      );
    }

    return (
      `🤔 <strong>Non ho capito bene cosa intendi: preferisci che ti chieda conferma prima di procedere?</strong><br><br>` +
      `Per non darti una risposta a caso, indicami con precisione cosa cerchi — ad esempio:<br>` +
      `• un <strong>modulo</strong> o <strong>verbale</strong> specifico,<br>` +
      `• un problema tecnico su <strong>Outlook</strong> o <strong>Teams</strong>,<br>` +
      `• una <strong>ricerca CAP</strong> o il <strong>calcolo del codice fiscale</strong>.`
    );
  }

  function isRispostaPalesementeFuoriTema(queryNorm, testoRispostaNorm) {
    if (!queryNorm || !testoRispostaNorm) return false;

    const queryParlaDiTV = /\b(?:tv|televisione|rai|mediaset|palinsest\w*|canale|canali|digitale\s+terrestre|streaming)\b/.test(
      queryNorm
    );
    const rispostaParlaDiTV = /\b(?:palinsesto\s+tv|digitale\s+terrestre|rai\s+2|mediaset|guida\s+tv)\b/.test(
      testoRispostaNorm
    );
    if (rispostaParlaDiTV && !queryParlaDiTV) {
      return true;
    }

    return false;
  }

  // Intercetta eventuali risposte del bot che risultano palesemente fuori tema per la query
  const _prevRispondiBot67 =
    typeof window.rispondiBot === "function" ? window.rispondiBot : null;

  if (_prevRispondiBot67) {
    window.rispondiBot = function (html) {
      const qAttuale = normalizzaTesto(queryAttualmenteInElaborazione67 || ultimaQueryUtente67);
      const respNorm = normalizzaTesto(String(html || "").replace(/<[^>]+>/g, " "));

      if (qAttuale && isRispostaPalesementeFuoriTema(qAttuale, respNorm)) {
        return _prevRispondiBot67.call(this, messaggioChiarimentoGenerale(qAttuale));
      }

      return _prevRispondiBot67.apply(this, arguments);
    };
  }

  const _prevProcessQuery67 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    ultimaQueryUtente67 = rawQuery;
    queryAttualmenteInElaborazione67 = rawQuery;

    try {
      if (_prevProcessQuery67) {
        return await _prevProcessQuery67(query);
      }
    } finally {
      queryAttualmenteInElaborazione67 = "";
    }
  };
})();
/* ==========================================================================
   [SEZ-68-MODULI-COMPILABILI-INFORTUNI-FONOGRAMMA] PDF COMPILABILI + INVIO
   ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-67])
   Collega i due PDF compilabili caricati nella radice del repository:
   - "Modulo_Segnalazioni_Infortuni.pdf"
   - "Fonogramma_IIS-A._Checchi-.pdf"
   Include la procedura di invio email istituzionale a fiis00300c@istruzione.it
   con il formato dell'oggetto richiesto per ciascun modulo.
   ========================================================================== */
(function initArturoModuliCompilabili68() {
  if (typeof window === "undefined") return;

  const EMAIL_DESTINAZIONE_68 = "fiis00300c@istruzione.it";

  const MODULI_COMPILABILI_68 = [
    {
      id: "segnalazioni-infortuni",
      titolo: "Modulo Segnalazioni Infortuni (PDF compilabile)",
      descrizione:
        "Modulo PDF compilabile per la segnalazione di infortuni scolastici/sul lavoro.",
      fileName: "Modulo_Segnalazioni_Infortuni.pdf",
      etichettaLink: "Scarica / Apri Modulo Segnalazioni Infortuni (PDF compilabile)",
      oggettoEsempio: 'Segnalazione infortunio alunno Nome e cognome Classe "Classe"',
      match: function (q) {
        return /\binfortun\w*\b/.test(q);
      }
    },
    {
      id: "fonogramma-checchi",
      titolo: "Fonogramma IIS -A. Checchi- (PDF compilabile)",
      descrizione:
        "Modulo PDF compilabile per il fonogramma dell'I.I.S. Arturo Checchi.",
      fileName: "Fonogramma_IIS-A._Checchi-.pdf",
      etichettaLink: "Scarica / Apri Fonogramma IIS -A. Checchi- (PDF compilabile)",
      oggettoEsempio: 'Fonogramma alunno Nome e cognome Classe "Classe"',
      match: function (q) {
        return /\bfonogramm\w*\b/.test(q);
      }
    }
  ];

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’_\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function formattaSchedaCompilabile(mod) {
    const urlSicuro = encodeURI(mod.fileName);
    return (
      `📄 <strong>${mod.titolo}</strong><br><br>` +
      `${mod.descrizione}<br><br>` +
      `👉 <a href="${urlSicuro}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">${mod.etichettaLink}</a><br><br>` +
      `✉️ <strong>Procedura dopo la compilazione:</strong><br>` +
      `• Invia il PDF compilato all'indirizzo <strong>${EMAIL_DESTINAZIONE_68}</strong> utilizzando il <strong>proprio account istituzionale</strong>.<br>` +
      `• Indica nell'<strong>oggetto</strong> il nome dell'alunno e la classe frequentante, seguendo questo formato:<br>` +
      `<code>${mod.oggettoEsempio}</code><br><br>` +
      `🔍 <em>Se cercavi un altro modulo o documento scolastico, indicami pure il nome esatto della pratica.</em>`
    );
  }

  const _prevProcessQueryCompilabili68 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (typeof rispondiBot === "function" && q) {
      const trovati = MODULI_COMPILABILI_68.filter((m) => m.match(q));

      if (trovati.length === 1) {
        rispondiBot(formattaSchedaCompilabile(trovati[0]));
        return;
      }

      if (trovati.length > 1) {
        const elenco = trovati
          .map((m) => `• <strong>${m.titolo}</strong> — scrivi <code>${m.fileName.replace(/\.pdf$/i, "")}</code>`)
          .join("<br>");
        rispondiBot(
          `📂 <strong>Ho trovato più moduli compilabili compatibili:</strong><br><br>` +
            `${elenco}<br><br>` +
            `<em>Indica quale ti serve per aprire il collegamento diretto.</em>`
        );
        return;
      }
    }

    if (_prevProcessQueryCompilabili68) {
      return await _prevProcessQueryCompilabili68(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-69-FAQ-RSU] SIGNIFICATO, RUOLO A SCUOLA ED ELETTI IN CARICA
   ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-68])
   - Parola singola "rsu": spiega l'acronimo (Rappresentanza Sindacale
     Unitaria), il ruolo a scuola e chiede se vuole sapere chi è in carica.
   - Domande su chi è/sono in carica o eletti (o conferma dopo "rsu"):
     restituisce la tabella degli RSU eletti dallo screenshot.
   ========================================================================== */
(function initArturoFaqRsu69() {
  if (typeof window === "undefined") return;

  let inAttesaConfermaRsu69 = false;

  const ELETTI_RSU_69 = [
    {
      cognomeNome: "SENESE AGOSTINO",
      lista: "N. 2",
      sindacato: "UIL-SCUOLA RUA"
    },
    {
      cognomeNome: "FRIA MARIANO",
      lista: "N. 5",
      sindacato: "CISL"
    },
    {
      cognomeNome: "DIAZZI ALESSIO",
      lista: "N. 1",
      sindacato: "GILDA UNAMS"
    }
  ];

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’_\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isSoloRsu(q) {
    return /^rsu$/.test(q);
  }

  function isDomandaInCarica(q) {
    if (!/\brsu\b/.test(q)) return false;
    return /\b(?:chi\s+e|chi\s+sono|in\s+carica|incaricat\w*|elett\w*|attual\w*|membri|component\w*|nom\w*)\b/.test(
      q
    );
  }

  function isConfermaDopoRsu(q) {
    if (!inAttesaConfermaRsu69) return false;
    return /^(?:si|certo|ok|va\s+bene|dimmi|chi\s+e|chi\s+sono|quali\s+sono|in\s+carica|elett\w*)$/.test(
      q
    );
  }

  function htmlSpiegazioneRsu() {
    return (
      `🏛️ <strong>RSU — Rappresentanza Sindacale Unitaria</strong><br><br>` +
      `L'acronimo <strong>RSU</strong> significa <strong>Rappresentanza Sindacale Unitaria</strong>: è l'organismo di rappresentanza del personale all'interno della scuola, eletto tramite votazioni interne.<br><br>` +
      `<strong>Cosa fa a scuola:</strong><br>` +
      `• Rappresenta i lavoratori della scuola (docenti e personale ATA) nei rapporti con l'Amministrazione.<br>` +
      `• Partecipa alla contrattazione e al confronto d'istituto su materie come l'organizzazione del lavoro, la sicurezza, i criteri di utilizzo delle risorse/fondo d'istituto e le relazioni sindacali.<br><br>` +
      `❓ <em>Vuoi sapere attualmente chi è in carica o chi sono gli incaricati/eletti RSU?</em>`
    );
  }

  function htmlElettiRsu() {
    const righeHtml = ELETTI_RSU_69.map(
      (p) =>
        `<tr>` +
        `<td style="padding:6px 10px;border:1px solid #cbd5e1;"><strong>${p.cognomeNome}</strong></td>` +
        `<td style="padding:6px 10px;border:1px solid #cbd5e1;">${p.lista}</td>` +
        `<td style="padding:6px 10px;border:1px solid #cbd5e1;">${p.sindacato}</td>` +
        `</tr>`
    ).join("");

    return (
      `📋 <strong>RSU in carica — Eletti</strong><br><br>` +
      `<table style="border-collapse:collapse;width:100%;max-width:560px;font-size:0.95em;">` +
      `<thead>` +
      `<tr style="background:#f1f5f9;text-align:left;">` +
      `<th style="padding:6px 10px;border:1px solid #cbd5e1;">Cognome e Nome</th>` +
      `<th style="padding:6px 10px;border:1px solid #cbd5e1;">Lista</th>` +
      `<th style="padding:6px 10px;border:1px solid #cbd5e1;">Sindacato</th>` +
      `</tr>` +
      `</thead>` +
      `<tbody>${righeHtml}</tbody>` +
      `</table><br>` +
      `🔍 <em>Se avevi bisogno di altro sulla modulistica o sui servizi della scuola, dimmi pure.</em>`
    );
  }

  const _prevProcessQueryRsu69 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (typeof rispondiBot === "function" && q) {
      if (isDomandaInCarica(q) || isConfermaDopoRsu(q)) {
        inAttesaConfermaRsu69 = false;
        rispondiBot(htmlElettiRsu());
        return;
      }

      if (isSoloRsu(q)) {
        inAttesaConfermaRsu69 = true;
        rispondiBot(htmlSpiegazioneRsu());
        return;
      }

      inAttesaConfermaRsu69 = false;
    }

    if (_prevProcessQueryRsu69) {
      return await _prevProcessQueryRsu69(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-70-GUIDA-WACOM] GUIDA FIRMA PDF CON TAVOLETTA WACOM SIGN PRO PDF
   ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-69])
   - Intercetta varianti naturali ("wacom", "sign pro", "tavoletta firma",
     "come firmare un pdf con la tavoletta", "firma grafometrica", ecc.).
   - Evita conflitti escludendo richieste su moduli specifici, password,
     Outlook, Teams, Argo, RSU, CAP o codice fiscale.
   - Precisa la presenza delle tavolette in tutti i plessi e il supporto
     del tecnico del plesso in cui la si utilizza.
   ========================================================================== */
(function initArturoGuidaWacom70() {
  if (typeof window === "undefined") return;

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’_\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isRichiestaWacomOFirmaTavoletta(q) {
    if (!q) return false;

    // Esclusioni per non rubare richieste ad altri moduli o servizi
    if (
      /\b(?:password|credenzial\w*|account|argo|outlook|teams|office\s*365|rsu|codice\s+fiscale|cap|verbale|straordinar\w*|infortun\w*|fonogramm\w*|mediazion\w*|dipartiment\w*)\b/.test(
        q
      )
    ) {
      return false;
    }

    // Match diretti su Wacom / sign pro / grafometrica
    if (/\b(?:wacom|sign\s*pro|grafometric\w*)\b/.test(q)) {
      return true;
    }

    // Match su tavoletta (da sola o con firma/documenti/pdf/penna)
    if (/\btavolett\w*\b/.test(q) && /\b(?:firm\w*|pdf|document\w*|penn\w*|digital\w*|elettronic\w*|come|usare|uso|funziona)\b/.test(q)) {
      return true;
    }

    // Se scrive solo "tavoletta"
    if (/^tavolett\w*$/.test(q)) {
      return true;
    }

    // Match su "firmare un pdf/documento" con contesto digitale/elettronico/pad
    if (/\bfirm\w*\b/.test(q) && /\b(?:pad|penn\w*|tavolett\w*|display|schermo|digital\w*|elettronic\w*)\b/.test(q)) {
      return true;
    }

    return false;
  }

  function htmlGuidaWacom() {
    return (
      `✍️ <strong>Come firmare un documento con la tavoletta Wacom (sign pro PDF)</strong><br><br>` +
      `<strong>1.</strong> Assicurati che la tavoletta Wacom sia collegata al computer via USB e avvia <strong>sign pro PDF</strong>.<br>` +
      `<strong>2.</strong> Clicca su <strong>Apri</strong> (o <em>File → Apri</em>) e seleziona il PDF da firmare.<br>` +
      `<strong>3.</strong> Seleziona lo strumento <strong>Firma</strong> (icona penna/firma) nella barra in alto e disegna il riquadro nel punto in cui vuoi inserire la firma.<br>` +
      `<strong>4.</strong> Se richiesto, inserisci nome del firmatario e motivo, poi premi <strong>OK / Avanti</strong> per attivare la tavoletta.<br>` +
      `<strong>5.</strong> Firma sullo schermo della tavoletta con la penna: se serve puoi premere <strong>Cancella</strong> per rifarla, poi conferma con <strong>OK</strong> (o spunta verde).<br>` +
      `<strong>6.</strong> Vai su <strong>File → Salva con nome</strong> per salvare il PDF firmato (meglio con un nuovo nome, es. <code>Documento_Firmato.pdf</code>, per tenere l'originale pulito).<br><br>` +
      `🏫 <strong>Dove si trovano:</strong> le tavolette per firmare i documenti sono <strong>presenti in tutti i plessi</strong> dell'Istituto.<br>` +
      `🛠️ <strong>Assistenza:</strong> in caso di problemi o dubbi durante l'utilizzo, puoi contattare il <strong>tecnico del plesso</strong> in cui ti trovi.`
    );
  }

  const _prevProcessQueryWacom70 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (isRichiestaWacomOFirmaTavoletta(q) && typeof rispondiBot === "function") {
      rispondiBot(htmlGuidaWacom());
      return;
    }

    if (_prevProcessQueryWacom70) {
      return await _prevProcessQueryWacom70(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-71-NUMERI-CENTRALINO-PLESSI] CENTRALINO SEDE CENTRALE, MODA E LICEO
   ⚠️ SOSTITUIRE [SEZ-71] IN FONDO A script.js (DOPO [SEZ-70])
   - Fornisce i numeri di centralino:
     * Sede Centrale: 057120889 / 057122292
     * Plesso Moda e Calzaturiero: 057120825
     * Liceo: 057120112
   - Gestisce richieste per singolo plesso o centralino generico senza
     creare conflitti con altre sezioni.
   ========================================================================== */
(function initArturoCentralinoPlessi71() {
  if (typeof window === "undefined") return;

  const CENTRALINO_PLESSI_71 = {
    centrale: {
      nome: "Sede Centrale",
      numeri: [
        { etichetta: "057120889", tel: "057120889" },
        { etichetta: "057122292", tel: "057122292" }
      ]
    },
    moda: {
      nome: "Plesso Moda e Calzaturiero",
      numeri: [{ etichetta: "057120825", tel: "057120825" }]
    },
    liceo: {
      nome: "Liceo",
      numeri: [{ etichetta: "057120112", tel: "057120112" }]
    }
  };

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’_\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function linkNumeri(numeri) {
    return numeri
      .map(
        (n) =>
          `<a href="tel:${n.tel}" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">${n.etichetta}</a>`
      )
      .join(" / ");
  }

  function formattaSingoloCentralino(plesso) {
    return (
      `📞 <strong>Centralino — ${plesso.nome}</strong><br><br>` +
      `• Numero di telefono: ${linkNumeri(plesso.numeri)}<br><br>` +
      `🔍 <em>Se ti serve anche il centralino di un altro plesso o un'altra informazione, chiedi pure.</em>`
    );
  }

  function formattaTuttiCentralini() {
    return (
      `📞 <strong>Numeri di centralino dei plessi</strong><br><br>` +
      `• <strong>Sede Centrale:</strong> ${linkNumeri(CENTRALINO_PLESSI_71.centrale.numeri)}<br>` +
      `• <strong>Plesso Moda e Calzaturiero:</strong> ${linkNumeri(CENTRALINO_PLESSI_71.moda.numeri)}<br>` +
      `• <strong>Liceo:</strong> ${linkNumeri(CENTRALINO_PLESSI_71.liceo.numeri)}<br><br>` +
      `🔍 <em>Indica pure se ti serve un contatto o un servizio specifico.</em>`
    );
  }

  function valutaRichiestaCentralino(q) {
    if (!q) return null;

    // Evita conflitti con moduli, verbali, RSU, Wacom, credenziali, CAP, CF
    if (
      /\b(?:modul\w*|verbal\w*|rsu|wacom|sign\s*pro|tavolett\w*|password|credenzial\w*|account|argo|outlook|teams|cap|codice\s+fiscale|infortun\w*|fonogramm\w*|straordinar\w*)\b/.test(
        q
      )
    ) {
      return null;
    }

    const parlaDiTelefono = /\b(?:centralin\w*|telefon\w*|numer\w*|chiam\w*|contatt\w*|prefiss\w*|fisso)\b/.test(
      q
    );
    const parlaDiCentrale = /\b(?:sede\s+centrale|centrale)\b/.test(q);
    const parlaDiModa = /\b(?:moda|calzaturier\w*)\b/.test(q);
    const parlaDiLiceo = /\blice\w*\b/.test(q);

    const contati = [parlaDiCentrale, parlaDiModa, parlaDiLiceo].filter(Boolean).length;
    if (contati > 1) return "tutti";

    if (parlaDiCentrale) return "centrale";
    if (parlaDiModa) return "moda";
    if (parlaDiLiceo) return "liceo";

    if (parlaDiTelefono && /\b(?:pless\w*|scuol\w*|sede|sedi|istitut\w*)\b/.test(q)) {
      return "tutti";
    }

    if (/^(?:centralin\w*|numeri\s+centralin\w*|telefono\s+centralin\w*)$/.test(q)) {
      return "tutti";
    }

    return null;
  }

  const _prevProcessQueryCentralino71 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);
    const esito = valutaRichiestaCentralino(q);

    if (esito && typeof rispondiBot === "function") {
      if (esito === "centrale") {
        rispondiBot(formattaSingoloCentralino(CENTRALINO_PLESSI_71.centrale));
        return;
      }
      if (esito === "moda") {
        rispondiBot(formattaSingoloCentralino(CENTRALINO_PLESSI_71.moda));
        return;
      }
      if (esito === "liceo") {
        rispondiBot(formattaSingoloCentralino(CENTRALINO_PLESSI_71.liceo));
        return;
      }
      if (esito === "tutti") {
        rispondiBot(formattaTuttiCentralini());
        return;
      }
    }

    if (_prevProcessQueryCentralino71) {
      return await _prevProcessQueryCentralino71(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-72-PROCEDURA-ASSEMBLEA-CLASSE] GUIDA PROCEDURA ASSEMBLEA DI CLASSE
   ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-71])
   - NON tocca né sovrascrive la risposta già funzionante per
     "assemblea di classe" (scelta 1: Classe / 2: Istituto).
   - Interviene SOLO se l'utente chiede esplicitamente procedura, regole,
     tempistiche o "come si richiede / come funziona" l'assemblea di classe.
   - Se poi l'utente risponde "sì" / "voglio il link", fornisce direttamente
     il link ufficiale del modulo Microsoft Forms.
   ========================================================================== */
(function initArturoProceduraAssemblea72() {
  if (typeof window === "undefined") return;

  const LINK_MODULO_ASSEMBLEA_72 = "https://forms.office.com/e/1YvNAhvTFR";
  let inAttesaLinkAssemblea72 = false;

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’_\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isRichiestaProceduraAssemblea(q) {
    if (!q) return false;
    if (!/\bassemble\w*\b/.test(q)) return false;

    // Non interferire con il flusso semplice "assemblea di classe" / "assemblea d'istituto"
    if (/^(?:assemblea|assemblea\s+di\s+classe|assemblea\s+d\s*istituto|assemblea\s+istituto)$/.test(q)) {
      return false;
    }

    // Evita di intercettare altri verbali/moduli o Assemblea d'Istituto
    if (
      /\b(?:istituto|dipartiment\w*|asse\s+disciplinare|area\s+disciplinare|infortun\w*|fonogramm\w*|straordinar\w*|mediazion\w*|rsu|wacom|cap|codice\s+fiscale)\b/.test(
        q
      )
    ) {
      return false;
    }

    // Scatta solo su domande di procedura, regole, tempistiche o "come si richiede/fa"
    return /\b(?:procedur\w*|come\s+(?:si\s+)?(?:fa|richied\w*|funzion\w*|organizz\w*|prenot\w*|invi\w*)|passagg\w*|modalit\w*|tempi|tempistich\w*|scadenz\w*|cosa\s+serve|regol\w*|verbal\w*|giorni\s+prima)\b/.test(
      q
    );
  }

  function isConfermaLinkAssemblea(q) {
    if (!inAttesaLinkAssemblea72) return false;
    return /^(?:si|certo|ok|va\s+bene|dimmi|link|modulo|mostrami\s+il\s+link|voglio\s+il\s+link|dammi\s+il\s+link)$/.test(
      q
    );
  }

  function htmlProceduraAssemblea() {
    return (
      `📋 <strong>Come funziona la richiesta di Assemblea di Classe</strong><br><br>` +
      `Gli studenti <strong>rappresentanti di classe</strong> possono richiedere l'assemblea seguendo questa procedura:<br><br>` +
      `<strong>1. Compila il modulo online:</strong> accedi con le tue <strong>credenziali istituzionali</strong> almeno <strong>5 giorni prima</strong> della data prevista.<br>` +
      `<strong>2. Approvazione e conferma:</strong> la richiesta viene approvata tramite <strong>Teams</strong> dai docenti e dai responsabili di plesso; il rappresentante riceve conferma via <strong>email istituzionale</strong>.<br>` +
      `<strong>3. Pubblicazione:</strong> la vicepresidenza pubblica la comunicazione ufficiale in <strong>bacheca Argo</strong> (visibile a docenti, studenti e famiglie).<br>` +
      `<strong>4. Verbale dopo l'assemblea:</strong> entro <strong>3 giorni</strong> dallo svolgimento, invia il verbale dell'assemblea all'Ufficio Alunni all'indirizzo <strong>fiis00300c@istruzione.it</strong>.<br><br>` +
      `ℹ️ <em>Il servizio è attivo salvo impedimenti didattici o disposizioni specifiche della Dirigente Scolastica.</em><br><br>` +
      `❓ <strong>Vuoi anche il link diretto al modulo per la richiesta?</strong> (Rispondi <strong>sì</strong>)`
    );
  }

  function htmlRispostaLinkAssemblea() {
    return (
      `👉 Ecco il collegamento al modulo ufficiale:<br><br>` +
      `<a href="${LINK_MODULO_ASSEMBLEA_72}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">Richiesta Assemblea di Classe (Microsoft Forms)</a><br><br>` +
      `<em>Ricorda di accedere con le credenziali istituzionali e di inviare la richiesta almeno 5 giorni prima della data prevista.</em>`
    );
  }

  const _prevProcessQueryAssemblea72 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (typeof rispondiBot === "function" && q) {
      if (isConfermaLinkAssemblea(q)) {
        inAttesaLinkAssemblea72 = false;
        rispondiBot(htmlRispostaLinkAssemblea());
        return;
      }

      if (isRichiestaProceduraAssemblea(q)) {
        inAttesaLinkAssemblea72 = true;
        rispondiBot(htmlProceduraAssemblea());
        return;
      }

      inAttesaLinkAssemblea72 = false;
    }

    if (_prevProcessQueryAssemblea72) {
      return await _prevProcessQueryAssemblea72(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-73-DIRIGENZA-E-CV] NOME DIRETTO + RIASSUNTO DIRIGENZA + CV
   ⚠️ SOSTITUISCI [SEZ-73] IN FONDO A script.js (DOPO [SEZ-72])
   - Domande sul nome ("come si chiama il preside/dirigente", "chi è il
     preside/dirigente del checchi"): risposta secca e diretta.
   - Domande su compiti/ruolo/ricevimento/dirigenza: riassunto della pagina
     e proposta di mostrare il CV.
   - Richiesta diretta di CV/curriculum (o conferma "sì"): mostra il link
     impostato in LINK_CV_PELLITTERI_73.
   ========================================================================== */
(function initArturoDirigenza73() {
  if (typeof window === "undefined") return;

  // Inserisci qui il link funzionante del CV (oppure il nome del PDF se lo carichi su GitHub)
  const LINK_CV_PELLITTERI_73 =
    "https://www.istitutochecchi.edu.it/wp-content/uploads/2024/03/CV-Pellitteri-Genny-luglio-2025.pdf";

  let inAttesaConfermaCv73 = false;

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’_\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isTemaDirigenza(q) {
    if (!q) return false;
    return /\b(?:dirigent\w*|presid\w*|dirigenz\w*|pellitteri|genny)\b/.test(q);
  }

  function isRichiestaCurriculum(q) {
    if (!q) return false;
    return /\b(?:curricul\w*|cv|biografi\w*)\b/.test(q);
  }

  function isDomandaSoloNome(q) {
    if (!q) return false;
    // Esclude se sta chiedendo compiti, cosa fa, ricevimento o CV
    if (
      /\b(?:compit\w*|cosa\s+fa|ruol\w*|funzion\w*|ricev\w*|appuntament\w*|orari\w*|curricul\w*|cv|biografi\w*)\b/.test(
        q
      )
    ) {
      return false;
    }
    return /\b(?:come\s+si\s+chiama|chi\s+e|nome(?:\s+del|\s+della)?|quale\s+e)\b/.test(
      q
    );
  }

  function isConfermaCv(q) {
    if (!inAttesaConfermaCv73) return false;
    return /^(?:si|certo|ok|va\s+bene|dimmi|mostramelo|vediamo|curricul\w*|cv|sisi)$/.test(
      q
    );
  }

  function htmlNomeDiretto() {
    return (
      `La Dirigente Scolastica attualmente in servizio all'I.I.S. "Arturo Checchi" è la <strong>Prof.ssa Genny Pellitteri</strong>.`
    );
  }

  function htmlCurriculumDirigente() {
    const linkHtml = LINK_CV_PELLITTERI_73
      ? `<br>👉 <a href="${LINK_CV_PELLITTERI_73}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">Apri / Scarica CV Pellitteri Genny luglio 2025 (PDF)</a><br>`
      : `<br>📄 Documento indicato nella pagina: <strong>CV Pellitteri Genny luglio 2025</strong>.<br>`;

    return (
      `📄 <strong>Curriculum — Dirigente Scolastico (Genny Pellitteri)</strong><br><br>` +
      `Il Dirigente Scolastico dell'I.I.S. "Arturo Checchi" è la <strong>Prof.ssa Genny Pellitteri</strong> (Amministrazione: <em>Ministero dell'Istruzione</em>).<br>` +
      `In ottemperanza alla <strong>Legge n. 69/2009</strong> e alla <strong>C.M. del D.F.P. n. 3/2009</strong>, il dirigente comunica il proprio curriculum vitae e le informazioni previste dalla normativa.` +
      `${linkHtml}<br>` +
      `🔍 <em>Se ti servono altre informazioni sulla Dirigenza, chiedi pure.</em>`
    );
  }

  function htmlRiassuntoDirigenza() {
    return (
      `🏫 <strong>Dirigenza — I.I.S. "Arturo Checchi"</strong><br><br>` +
      `Il Dirigente Scolastico organizza e coordina tutta l'attività della scuola sotto il profilo <strong>didattico, amministrativo e finanziario</strong>.<br><br>` +
      `<strong>Chi è e ricevimento:</strong><br>` +
      `• Dirigente Scolastico: <strong>Prof.ssa Genny Pellitteri</strong> (Amministrazione: <em>Ministero dell'Istruzione</em>).<br>` +
      `• Riceve <strong>su appuntamento</strong> presso il proprio ufficio nella <strong>sede centrale</strong>.<br><br>` +
      `<strong>Cosa fa (punti principali):</strong><br>` +
      `• Presiede il <strong>Collegio Docenti</strong>, i <strong>Consigli di Classe</strong> e i percorsi di valutazione; partecipa ai <strong>Consigli di Istituto</strong>.<br>` +
      `• Collabora con l'<strong>Ufficio scolastico territoriale</strong> (nomine docenti, ispezioni, provvedimenti disciplinari, adeguamento alle normative).<br>` +
      `• Gestisce il <strong>bilancio</strong> della scuola (risorse statali/enti pubblici, bandi pubblici o finanziamenti privati) e garantisce la pianificazione del <strong>Piano dell'Offerta Formativa (PTOF)</strong>.<br>` +
      `• È responsabile della <strong>sicurezza</strong> nei luoghi di lavoro, gestisce i rapporti con i <strong>sindacati</strong> del personale e rappresenta l'Istituto nei rapporti con enti locali e territorio.<br><br>` +
      `❓ <strong>Vuoi visualizzare il curriculum della Dirigente Scolastica?</strong> (Rispondi <strong>sì</strong>)`
    );
  }

  const _prevProcessQueryDirigenza73 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (typeof rispondiBot === "function" && q) {
      if (isConfermaCv(q)) {
        inAttesaConfermaCv73 = false;
        rispondiBot(htmlCurriculumDirigente());
        return;
      }

      if (isTemaDirigenza(q)) {
        if (isRichiestaCurriculum(q)) {
          inAttesaConfermaCv73 = false;
          rispondiBot(htmlCurriculumDirigente());
          return;
        }

        if (isDomandaSoloNome(q)) {
          inAttesaConfermaCv73 = false;
          rispondiBot(htmlNomeDiretto());
          return;
        }

        inAttesaConfermaCv73 = true;
        rispondiBot(htmlRiassuntoDirigenza());
        return;
      }

      inAttesaConfermaCv73 = false;
    }

    if (_prevProcessQueryDirigenza73) {
      return await _prevProcessQueryDirigenza73(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-74-CONTATTI-CLICCABILI] SCHEDA CONTATTI CON MAPPA, TELEFONO, EMAIL E PEC
   ⚠️ INCOLLARE IN FONDO A script.js (DOPO [SEZ-73])
   Genera un riquadro con:
   - Indirizzo cliccabile -> apre Google Maps
   - Numeri di telefono cliccabili -> tel:
   - Email e PEC cliccabili -> mailto:
   ========================================================================== */
function formattaBoxContattiCliccabili(dati) {
  const indirizzo = dati.indirizzo || "Viale Gramsci, 7 - 50054 Fucecchio (FI)";
  const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(indirizzo);

  const telefoniHtml = (dati.telefoni || [
    { testo: "+39 0571 20889", tel: "+39057120889" },
    { testo: "22292", tel: "+39057122292" }
  ])
    .map(
      (t) =>
        `<a href="tel:${t.tel}" style="color:#0f172a;text-decoration:underline;font-weight:500;">${t.testo}</a>`
    )
    .join(" / ");

  const email = dati.email || "FIIS00300C@istruzione.it";
  const pec = dati.pec || "FIIS00300C@pec.istruzione.it";

  return (
    `<div style="border-left:4px solid #10b981;background:#ffffff;border-top:1px solid #e2e8f0;border-right:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;border-radius:10px;padding:12px 14px;line-height:1.6;max-width:460px;">` +
    `📍 <strong>Indirizzo:</strong> <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;text-decoration:underline;font-weight:500;">${indirizzo}</a><br>` +
    `📞 <strong>Telefono:</strong> ${telefoniHtml}<br>` +
    `✉️ <strong>Email:</strong> <a href="mailto:${email}" style="color:#1e3a8a;text-decoration:underline;font-weight:500;">${email}</a><br>` +
    `🚀 <strong>PEC:</strong> <a href="mailto:${pec}" style="color:#1e3a8a;text-decoration:underline;font-weight:500;">${pec}</a>` +
    `</div>`
  );
}
/* ==========================================================================
   [SEZ-75-UFFICI-E-PERSONALE-ATA] UFFICI SEGRETERIA + CS + AT + AA
   ⚠️ SOSTITUISCI [SEZ-75] IN FONDO A script.js (DOPO [SEZ-74])
   - Risponde su:
     * Ufficio Alunni / Segreteria Didattica
     * Ufficio Personale
     * Ufficio Amministrativo / Contabilità
     * Collaboratore Scolastico (CS)
     * Assistente Tecnico (AT) — con specifica sulle aree di appartenenza
     * Assistente Amministrativo (AA) — ruolo generale (senza rubare Md_30 / moduli)
   - Evita conflitti con moduli, PDF, relazioni, verbali, RSU, Wacom,
     centralini, assemblee, dirigenza/CV, password, CAP, codice fiscale.
   ========================================================================== */
(function initArturoUfficiEPersonaleAta75() {
  if (typeof window === "undefined") return;

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’_\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function valutaRichiestaAta(q) {
    if (!q) return null;

    // Se cerca un modulo, PDF, relazione o attività aggiuntive, lascia lavorare i moduli
    if (
      /\b(?:modul\w*|pdf|relazion\w*|attivita\s+aggiuntiv\w*|scaric\w*|compil\w*|verbal\w*|infortun\w*|fonogramm\w*|straordinar\w*|mediazion\w*|rsu|wacom|sign\s*pro|tavolett\w*|centralin\w*|telefon\w*|assemble\w*|dirigent\w*|presid\w*|dirigenz\w*|pellitteri|curricul\w*|cv|password|credenzial\w*|account|argo|outlook|teams|cap|codice\s+fiscale)\b/.test(
        q
      )
    ) {
      return null;
    }

    const parlaAlunni = /\b(?:ufficio\s+alunni|segreteria\s+didattica|didattica\s+alunni)\b/.test(q);
    const parlaPersonale = /\b(?:ufficio\s+personale|segreteria\s+personale)\b/.test(q);
    const parlaAmministrativo = /\b(?:ufficio\s+amministrativ\w*|ufficio\s+contabilit\w*|segreteria\s+amministrativ\w*|dsga)\b/.test(q);
    const parlaAssistenteAmm = /\b(?:assistent\w*\s+amministrativ\w*)\b/.test(q);
    const parlaCollaboratore = /\b(?:collaborator\w*\s+scolastic\w*|bidell\w*)\b/.test(q);
    const parlaTecnico = /\b(?:assistent\w*\s+tecnic\w*)\b/.test(q);
    const parlaGenericoAta = /^(?:personale\s+ata|ata|uffici|uffici\s+scuola|uffici\s+segreteria|cosa\s+fanno\s+gli\s+uffici)$/.test(q);

    if (parlaAlunni) return "alunni";
    if (parlaPersonale) return "personale";
    if (parlaAmministrativo) return "amministrativo";
    if (parlaAssistenteAmm) return "assistente_amm";
    if (parlaCollaboratore) return "collaboratore";
    if (parlaTecnico) return "tecnico";
    if (parlaGenericoAta) return "riepilogo";

    return null;
  }

  function htmlUfficioAlunni() {
    return (
      `🎓 <strong>Ufficio Alunni (Segreteria Didattica)</strong><br><br>` +
      `Gestisce il percorso scolastico degli studenti dall'iscrizione al diploma:<br>` +
      `• <strong>Iscrizioni e trasferimenti:</strong> nuove iscrizioni, nulla osta, entrate e uscite verso altre scuole.<br>` +
      `• <strong>Certificati e carriera:</strong> fascicoli personali, certificati di iscrizione/frequenza, elenchi classi e diplomi.<br>` +
      `• <strong>Esami e scrutini:</strong> pratiche per ammissioni, esami integrativi/idoneità ed Esami di Stato.<br>` +
      `• <strong>Altre pratiche:</strong> supporto per registro elettronico, pratiche assicurazione/infortuni alunni, uscite didattiche e documentazione inclusione (BES/DSA/L. 104).`
    );
  }

  function htmlUfficioPersonale() {
    return (
      `👥 <strong>Ufficio Personale</strong><br><br>` +
      `Si occupa della gestione amministrativa del personale <strong>docente e ATA</strong>:<br>` +
      `• <strong>Contratti e nomine:</strong> assunzioni, supplenze, proroghe e prese di servizio.<br>` +
      `• <strong>Presenze e assenze:</strong> ferie, permessi, malattie, congedi e aspettative.<br>` +
      `• <strong>Carriera e graduatorie:</strong> fascicoli personali, ricostruzioni di carriera, pensionamenti, mobilità e graduatorie d'istituto.`
    );
  }

  function htmlUfficioAmministrativo() {
    return (
      `💼 <strong>Ufficio Amministrativo / Contabilità</strong><br><br>` +
      `Cura la gestione economico-finanziaria e patrimoniale dell'Istituto:<br>` +
      `• <strong>Bilancio e pagamenti:</strong> gestione del Programma Annuale, mandati, reversali e compensi accessori.<br>` +
      `• <strong>Acquisti e fornitori:</strong> ordini, preventivi, gare/affidamenti e fatturazione elettronica.<br>` +
      `• <strong>Progetti e patrimonio:</strong> gestione contabile dei fondi/progetti (es. bandi e finanziamenti) e inventario dei beni scolastici.`
    );
  }

  function htmlAssistenteAmministrativo() {
    return (
      `🗂️ <strong>Assistente Amministrativo (AA)</strong><br><br>` +
      `È il profilo amministrativo-contabile di segreteria che opera nei diversi settori dell'Istituto (ad esempio <strong>didattica/alunni</strong>, <strong>personale</strong>, <strong>protocollo/affari generali</strong> o <strong>contabilità/acquisti</strong>):<br>` +
      `• <strong>Istruttoria e pratiche:</strong> redazione atti, registrazioni, protocollo, fascicoli, certificazioni e graduatorie.<br>` +
      `• <strong>Gestione dati e archivi:</strong> aggiornamento gestionali scolastici, registro elettronico, pratiche amministrative per studenti, famiglie e personale.<br>` +
      `• <strong>Supporto contabile e organizzativo:</strong> collaborazione nella gestione di ordini, fatture, inventari e procedure d'ufficio secondo l'assegnazione interna.`
    );
  }

  function htmlCollaboratoreScolastico() {
    return (
      `🏫 <strong>Collaboratore Scolastico (CS)</strong><br><br>` +
      `È la figura ATA che garantisce accoglienza, cura degli spazi e supporto quotidiano alla scuola:<br>` +
      `• <strong>Accoglienza e sorveglianza:</strong> controllo ingressi/uscite, vigilanza nei corridoi, nelle aree comuni e sugli alunni.<br>` +
      `• <strong>Pulizia e igiene:</strong> pulizia e sanificazione di aule, laboratori, corridoi, uffici e servizi.<br>` +
      `• <strong>Supporto operativo:</strong> fotocopie, spostamento materiali, piccola manutenzione ordinaria e assistenza agli alunni in caso di necessità.`
    );
  }

  function htmlAssistenteTecnico() {
    return (
      `🛠️ <strong>Assistente Tecnico (AT) — Operatività per area di appartenenza</strong><br><br>` +
      `Gli Assistenti Tecnici si occupano della <strong>conduzione tecnica e della manutenzione ordinaria dei laboratori</strong>, preparando attrezzature, postazioni e materiali per le esercitazioni e collaborando con i docenti durante le lezioni pratiche.<br><br>` +
      `⚠️ <strong>Nota importante sulle aree di competenza:</strong><br>` +
      `Il lavoro dell'Assistente Tecnico è suddiviso per <strong>area di appartenenza (profilo specifico)</strong>. Non interviene indistintamente su tutti i laboratori, ma solo su quelli dell'area per cui è incaricato — ad esempio:<br>` +
      `• <strong>Area Informatica:</strong> laboratori PC, reti, software didattici, LIM/postazioni informatiche.<br>` +
      `• <strong>Area Elettronica / Elettrotecnica:</strong> strumentazione elettrica/elettronica e banchi prova.<br>` +
      `• <strong>Area Meccanica / Manutenzione:</strong> macchine, utensili e attrezzature d'officina.<br>` +
      `• <strong>Altre aree di indirizzo:</strong> laboratori specifici dei vari indirizzi (es. moda/calzaturiero, linguistico, scientifico, ecc.).<br><br>` +
      `🔍 <em>Se ti serve sapere chi è il tecnico per un laboratorio specifico, specifica il plesso o l'indirizzo.</em>`
    );
  }

  function htmlRiepilogoAta() {
    return (
      `🏢 <strong>Uffici e Personale ATA</strong><br><br>` +
      `Posso spiegarti nel dettaglio di cosa si occupa:<br>` +
      `• <strong>Ufficio Alunni</strong> (segreteria didattica)<br>` +
      `• <strong>Ufficio Personale</strong><br>` +
      `• <strong>Ufficio Amministrativo</strong> (contabilità)<br>` +
      `• <strong>Assistente Amministrativo</strong><br>` +
      `• <strong>Collaboratore Scolastico</strong><br>` +
      `• <strong>Assistente Tecnico</strong> (suddiviso per area di appartenenza)<br><br>` +
      `❓ <em>Di quale ufficio o figura vuoi sapere di più?</em>`
    );
  }

  const _prevProcessQueryAta75 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);
    const esito = valutaRichiestaAta(q);

    if (esito && typeof rispondiBot === "function") {
      if (esito === "alunni") {
        rispondiBot(htmlUfficioAlunni());
        return;
      }
      if (esito === "personale") {
        rispondiBot(htmlUfficioPersonale());
        return;
      }
      if (esito === "amministrativo" && !/\bdsga\b|direttore dei servizi generali/i.test(query || "")) {
  rispondiBot(htmlUfficioAmministrativo());
  return;
}
      if (esito === "assistente_amm") {
        rispondiBot(htmlAssistenteAmministrativo());
        return;
      }
      if (esito === "collaboratore") {
        rispondiBot(htmlCollaboratoreScolastico());
        return;
      }
      if (esito === "tecnico") {
        rispondiBot(htmlAssistenteTecnico());
        return;
      }
      if (esito === "riepilogo") {
        rispondiBot(htmlRiepilogoAta());
        return;
      }
    }

    if (_prevProcessQueryAta75) {
      return await _prevProcessQueryAta75(query);
    }
  };
})();
/* ==========================================================================
   [SEZ-76-AGGANCIO-RESET-M365] COLLEGA "password teams" + DISAMBIGUAZIONE
   ⚠️ SOSTITUISCI IL VECCHIO [SEZ-76] IN FONDO A js/script.js
   - Se l'utente è in attesa di scelta dopo "password":
     * office365 / office / o365 / m365 / microsoft365 / teams / outlook / 2
       -> apre la scheda ufficiale "reset password microsoft 365"
     * argo / didup / registro / 1
       -> apre la scheda ufficiale "recupero credenziali argo"
   - Se l'utente scrive solo "office" / "office365" / "m365" / "microsoft 365"
     SENZA contesto precedente:
     -> mostra una breve definizione e chiede se cerca il recupero credenziali
        o una guida all'uso (nessuna risposta a caso!).
   ========================================================================== */
(function initArturoAggancioResetM365_76() {
  if (typeof window === "undefined") return;

  let inAttesaSceltaCredenziali = false;
  let inAttesaAiutoOffice = false;
  let rientroInCorso = false;

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’_\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isRichiestaPasswordM365(q) {
    if (!q) return false;
    if (/\bargo\b/.test(q)) return false;

    if (
      /\b(?:condivid\w*\s+schermo|alzar\w*\s+la\s+mano|registr\w*\s+riunion\w*|sfondo|calendario\s+teams)\b/.test(
        q
      )
    ) {
      return false;
    }

    const haParolaCredenziali =
      /\b(?:password|pwd|reset\w*|recuper\w*|dimenticat\w*|smarrit\w*|sblocc\w*|credenzial\w*|scadut\w*|cambio\s+password|cambiare\s+password)\b/.test(
        q
      );
    const haServizioM365 =
      /\b(?:teams|outlook|office(?:\s*365)?|office365|o365|m\s*365|microsoft(?:\s*365)?|microsoft365|account\s+scolastico|istituzionale)\b/.test(
        q
      );

    return haParolaCredenziali && haServizioM365;
  }

  function isSoloParolaOffice(q) {
    return /^(?:office|office\s*365|office365|o365|m\s*365|m365|microsoft|microsoft\s*365|microsoft365)$/.test(
      q
    );
  }

  function isSceltaOffice365(q) {
    return /^(?:office|office\s*365|office365|o365|m\s*365|m365|microsoft|microsoft\s*365|microsoft365|teams|outlook|2)$/.test(
      q
    );
  }

  function isSceltaArgo(q) {
    return /^(?:argo|didup|registro|registro\s+elettronico|1)$/.test(q);
  }

  function isSceltaRecuperoDaOffice(q) {
    return /^(?:1|password|credenzial\w*|reset\w*|recuper\w*|reset\s+password|recupero\s+credenzial\w*)$/.test(
      q
    );
  }

  function isSceltaGuidaDaOffice(q) {
    return /^(?:2|guida|guid\w*|uso|come\s+si\s+usa|manual\w*)$/.test(q);
  }

  function htmlAiutoOffice365() {
    return (
      `💻 <strong>Microsoft 365 (Office 365) — I.I.S. "Arturo Checchi"</strong><br><br>` +
      `<strong>Microsoft 365</strong> è la suite scolastica accessibile con l'account istituzionale <strong>@istitutochecchi.edu.it</strong> (include <strong>Outlook</strong>, <strong>Teams</strong>, <strong>Word</strong>, <strong>Excel</strong>, <strong>PowerPoint</strong>, <strong>OneDrive</strong> e <strong>Forms</strong>).<br><br>` +
      `❓ <strong>Come posso aiutarti?</strong> Scrivimi:<br>` +
      `• <strong>1</strong> o <strong>password</strong> → se devi recuperare/resettare la password<br>` +
      `• <strong>2</strong> o <strong>guida</strong> → se cerchi una guida su come usare Teams o i servizi Microsoft 365`
    );
  }

  function aggiornaStatoDisambiguazione() {
    const messaggi = document.querySelectorAll(
      ".bot-message .message-content, .msg-bot, #chat-messages .message:last-child"
    );
    if (!messaggi.length) return;
    const ultimoTesto = (messaggi[messaggi.length - 1].textContent || "").toLowerCase();
    if (
      ultimoTesto.includes("per quale servizio devi recuperare credenziali") &&
      ultimoTesto.includes("office 365")
    ) {
      inAttesaSceltaCredenziali = true;
      inAttesaAiutoOffice = false;
    }
  }

  const _prevProcessQueryAggancio76 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    aggiornaStatoDisambiguazione();

    if (!rientroInCorso && _prevProcessQueryAggancio76 && q) {
      // 1. Risposta alla domanda "Come posso aiutarti?" di Office 365
      if (inAttesaAiutoOffice) {
        if (isSceltaRecuperoDaOffice(q)) {
          inAttesaAiutoOffice = false;
          rientroInCorso = true;
          try {
            return await _prevProcessQueryAggancio76("reset password microsoft 365");
          } finally {
            rientroInCorso = false;
          }
        }
        if (isSceltaGuidaDaOffice(q)) {
          inAttesaAiutoOffice = false;
          rientroInCorso = true;
          try {
            return await _prevProcessQueryAggancio76("come si usa teams");
          } finally {
            rientroInCorso = false;
          }
        }
        inAttesaAiutoOffice = false;
      }

      // 2. Se eravamo nella scelta Argo / Office 365 dopo "password"
      if (inAttesaSceltaCredenziali && isSceltaOffice365(q)) {
        inAttesaSceltaCredenziali = false;
        rientroInCorso = true;
        try {
          return await _prevProcessQueryAggancio76("reset password microsoft 365");
        } finally {
          rientroInCorso = false;
        }
      }

      if (inAttesaSceltaCredenziali && isSceltaArgo(q)) {
        inAttesaSceltaCredenziali = false;
        rientroInCorso = true;
        try {
          return await _prevProcessQueryAggancio76("recupero credenziali argo");
        } finally {
          rientroInCorso = false;
        }
      }

      // 3. Richiesta esplicita: "password office", "recupero password office", "password teams", ecc.
      if (isRichiestaPasswordM365(q)) {
        inAttesaSceltaCredenziali = false;
        inAttesaAiutoOffice = false;
        rientroInCorso = true;
        try {
          return await _prevProcessQueryAggancio76("reset password microsoft 365");
        } finally {
          rientroInCorso = false;
        }
      }

      // 4. Parola singola da sola ("office", "office365", "m365", "microsoft365")
      if (isSoloParolaOffice(q) && typeof rispondiBot === "function") {
        inAttesaSceltaCredenziali = false;
        inAttesaAiutoOffice = true;
        rispondiBot(htmlAiutoOffice365());
        return;
      }
    }

    const risultato = _prevProcessQueryAggancio76
      ? await _prevProcessQueryAggancio76(query)
      : undefined;

    aggiornaStatoDisambiguazione();
    return risultato;
  };
})();

/* ==========================================================================
   [SEZ-77-REGOLAMENTI-ISTITUTO] GESTIONE INTELLIGENTE REGOLAMENTI PDF
   ⚠️ INCOLLARE IN FONDO A js/script.js (DOPO [SEZ-76])
   - Sostituisce la vecchia scheda con link corrotto.
   - Gestisce errori di battitura ("regolamento di istituo", "regolamnto", ecc.)
     e verbi come "scarica", "visualizza", "apri", "vedi", "leggi", "trova".
   - Evita conflitti con privacy/GDPR, assemblea, RSU, circolari e modulistica.
   ========================================================================== */
(function initArturoRegolamentiIstituto77() {
  if (typeof window === "undefined") return;

  const REGOLAMENTI = [
    {
      id: "generale",
      titolo: "Regolamento d'Istituto Checchi (aggiornato a.s. 23-24)",
      url: "https://www.istitutochecchi.edu.it/download/793/regolamenti-distituto/4011/regolamento-distituto-checchi-aggiornato-a-s-23-24.pdf",
      match: /\b(?:generale|completo|a\.?\s*s\.?\s*23|23\s*24)\b/
    },
    {
      id: "smartphone",
      titolo: "Integrazione Regolamento di Istituto e di Disciplina (utilizzo smartphone)",
      url: "https://www.istitutochecchi.edu.it/download/793/regolamenti-distituto/5595/integrazione-regolamento-di-istituto-e-regolamento-di-disciplina-utilizzo-smartphone.pdf",
      match: /\b(?:smartphone|cellulare|cellulari|telefono|telefoni|disciplina|integrazione)\b/
    },
    {
      id: "sciopero",
      titolo: "Regolamento d'Istituto in caso di sciopero",
      url: "https://www.istitutochecchi.edu.it/download/793/regolamenti-distituto/2958/regolamento-distituto-in-caso-di-sciopero.pdf",
      match: /\b(?:sciopero|scioperi)\b/
    },
    {
      id: "garanzia",
      titolo: "Regolamento Organo di Garanzia di Istituto Checchi",
      url: "https://www.istitutochecchi.edu.it/download/793/regolamenti-distituto/2957/regolamento-organo-di-garanzia-di-istituto-checchi.pdf",
      match: /\b(?:organo\s+di\s+garanzia|garanzia)\b/
    },
    {
      id: "consiglio",
      titolo: "Regolamento del Consiglio di Istituto Checchi",
      url: "https://www.istitutochecchi.edu.it/download/793/regolamenti-distituto/2953/regolamento-del-consiglio-di-istituto-checchi.pdf",
      match: /\b(?:consiglio\s+di\s+istituto|consiglio\s+istituto|consiglio\s+d\s+istituto)\b/
    }
  ];

  function normalizzaTesto(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’_\/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function haEsclusioni(q) {
    return /\b(?:privacy|gdpr|trattamento\s+dati|cookie|password|pwd|reset\w*|recuper\w*|credenzial\w*|argo|teams|office|microsoft|wacom|rsu|assemblea|sportello)\b/.test(
      q
    );
  }

  function isRichiestaRegolamenti(q) {
    if (!q || haEsclusioni(q)) return false;

    const haRegolamento = /\bregolam[ae]nt\w*\b|\bregolamnto\b/.test(q);
    const haIstituoTypo =
      /\b(?:istituto|istituo|istituro|istitito|scuola|scolastico|checchi)\b/.test(q);
    const haSpecifico = REGOLAMENTI.some((r) => r.match.test(q));

    return (
      (haRegolamento && (haIstituoTypo || haSpecifico)) ||
      /^(?:regolamento|regolamenti)$/.test(q) ||
      /\b(?:scarica|visualizza|apri|vedi|leggi|dove\s+trovo|cerca)\s+(?:il\s+|i\s+)?regolam[ae]nt\w*\b/.test(
        q
      ) ||
      /\b(?:organo\s+di\s+garanzia|regolamento\s+smartphone|regolamento\s+sciopero)\b/.test(q)
    );
  }

  function htmlSchedaRegolamentoSingolo(item) {
    const altri = REGOLAMENTI.filter((r) => r.id !== item.id)
      .map(
        (r) =>
          `<li style="margin:4px 0;"><a href="${r.url}" target="_blank" rel="noopener noreferrer" style="color:#1e40af;text-decoration:underline;">${r.titolo} (PDF)</a></li>`
      )
      .join("");

    return (
      `📄 <strong>${item.titolo}</strong><br><br>` +
      `👉 <a href="${item.url}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:8px 14px;background:#1e3a8a;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;">📥 Apri / Scarica PDF</a>` +
      `<hr style="margin:12px 0;border:none;border-top:1px solid #e2e8f0;">` +
      `<div style="font-size:0.92em;"><strong>Altri regolamenti disponibili:</strong><ul style="margin:6px 0 0 18px;padding:0;">${altri}</ul></div>`
    );
  }

  function htmlElencoRegolamenti() {
    const voci = REGOLAMENTI.map(
      (r) =>
        `<li style="margin:8px 0;">` +
        `<a href="${r.url}" target="_blank" rel="noopener noreferrer" style="color:#1e3a8a;font-weight:600;text-decoration:underline;">📄 ${r.titolo}</a>` +
        ` <span style="font-size:0.85em;color:#475569;">(PDF)</span>` +
        `</li>`
    ).join("");

    return (
      `📚 <strong>Regolamenti d'Istituto — I.I.S. "Arturo Checchi"</strong><br>` +
      `Seleziona il documento PDF che vuoi visualizzare o scaricare:` +
      `<ul style="margin:10px 0 4px 18px;padding:0;">${voci}</ul>`
    );
  }

  const _prevProcessQueryReg77 =
    typeof processUserQuery === "function" ? processUserQuery : null;

  processUserQuery = async function (query) {
    const rawQuery = (query || "").trim();
    const q = normalizzaTesto(rawQuery);

    if (isRichiestaRegolamenti(q) && typeof rispondiBot === "function") {
      const specifico = REGOLAMENTI.find((r) => r.match.test(q));
      if (specifico) {
        rispondiBot(htmlSchedaRegolamentoSingolo(specifico));
      } else {
        rispondiBot(htmlElencoRegolamenti());
      }
      return;
    }

    return _prevProcessQueryReg77
      ? await _prevProcessQueryReg77(query)
      : undefined;
  };
})();
/* =====================================================================
   [SEZ-78-ELENCO-TELEFONICO-PUBBLICO] RICERCA GUIDATA NUMERI ESTERNI
   ⚠️ INCOLLARE IN FONDO A js/script.js (DOPO [SEZ-77])
   - Intercetta richieste di numeri telefonici di enti/luoghi esterni.
   - Evita conflitti con i numeri interni/uffici dell'I.I.S. "Arturo Checchi".
   - Restituisce link diretti a Google, Google Maps e PagineBianche.
   ===================================================================== */
(function initArturoElencoTelefonico78() {
  if (typeof window === "undefined") return;

  function normalizzaTesto78(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’_/\-]/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function gestisciElencoTelefonico78(rawQuery) {
    const q = normalizzaTesto78(rawQuery);
    if (!q) return null;

    const chiedeNumero = /\b(numero|numeri|telefono|telefonico|tel|centralino|recapito|contatto|contatti)\b/.test(q);
    if (!chiedeNumero) return null;

    const parlaDiScuolaInterna = /\b(checchi|segreteria|preside|dirigente|ds|dsga|plesso|alunni|personale|amministrativo|bidell\w*|collaborator\w*|liceo|moda|calzaturiero|sede\s+centrale|ufficio\s+tecnico|istituto|scuola)\b/.test(q);
    if (parlaDiScuolaInterna) return null;

    const targetPulito = q
      .replace(/\b(trovami|cercami|dammi|mi\s+dai|mi\s+servirebbe|vorrei|qual\s+e|quale\s+e|il|lo|la|i|gli|le|del|dello|della|dei|degli|delle|un|uno|una|di|da|per|in|su|a|numero|numeri|telefono|telefonico|tel|centralino|recapito|contatto|contatti|chiamare|per\s+favore|grazie)\b/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (targetPulito.length < 3) return null;

    const encodedGoogle = encodeURIComponent("telefono " + targetPulito);
    const encodedMaps = encodeURIComponent(targetPulito);
    const encodedPB = encodeURIComponent(targetPulito);

    return (
      `📞 <strong>Ricerca numero telefonico: "${targetPulito}"</strong><br><br>` +
      `Non ho accesso diretto in tempo reale ai database telefonici esterni, ma puoi aprire subito i risultati ufficiali qui:<br>` +
      `• <a href="https://www.google.com/search?q=${encodedGoogle}" target="_blank" rel="noopener noreferrer"><strong>Cerca su Google</strong></a><br>` +
      `• <a href="https://www.google.com/maps/search/?api=1&query=${encodedMaps}" target="_blank" rel="noopener noreferrer"><strong>Cerca su Google Maps</strong></a> (orari e tasto chiama)<br>` +
      `• <a href="https://www.paginebianche.it/ricerca?qs=${encodedPB}" target="_blank" rel="noopener noreferrer"><strong>Cerca su PagineBianche</strong></a><br><br>` +
      `<em>Se invece cercavi il numero dell'I.I.S. "Arturo Checchi", specifica ad esempio "numero di telefono sede centrale" o "Segreteria".</em>`
    );
  }

  const _prevProcessQuery78 = window.processUserQuery;
  if (typeof _prevProcessQuery78 === "function") {
    window.processUserQuery = async function (query) {
      const rispostaTel = gestisciElencoTelefonico78(query);
      if (rispostaTel) {
        if (typeof window.rispondiBot === "function") {
          window.rispondiBot(rispostaTel);
          return;
        }
        return rispostaTel;
      }
      return await _prevProcessQuery78(query);
    };
  }
})();
/* =====================================================================
   [SEZ-82-DISAMBIGUA-AUTORIZZAZIONI-GITE] G_10 + G_09 INSIEME
   ===================================================================== */
(function initArturoAutorizzazioniGite82() {
  if (typeof window === "undefined") return;

  const URL_G10 = "https://www.istitutochecchi.edu.it/download/783/viaggi-di-istruzione/2907/g_10_autorizzazione-a-viaggio-di-istruzione-per-alunni-minorenni-2.pdf";
  const URL_G09 = "https://www.istitutochecchi.edu.it/download/783/viaggi-di-istruzione/2906/g_09_autorizzazione-a-viaggio-di-istruzione-per-alunni-maggiorenni-2.pdf";

  function norm82(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  window.arturoCheckAutorizzazioniGite82 = function (rawQuery) {
    const q = norm82(rawQuery);
    const haAutorizzazione = /\bautorizzazion\w*\b/.test(q);
    const haViaggio = /\b(viagg\w*|git[ae]|uscit\w*)\b/.test(q);
    const specificaEta = /\b(minorenn\w*|maggiorenn\w*|g\s*0?9|g\s*10)\b/.test(q);

    if (!haAutorizzazione || !haViaggio || specificaEta) return null;

    return (
      `📋 Ho trovato due moduli di autorizzazione per i viaggi di istruzione. Quale ti serve?<br>` +
      `<ul>` +
      `<li><strong>G_10 Autorizzazione Viaggio di Istruzione – Alunni Minorenni</strong> — <a href="${URL_G10}" target="_blank" rel="noopener noreferrer">Scarica / Apri (PDF)</a></li>` +
      `<li><strong>G_09 Autorizzazione Viaggio di Istruzione – Alunni Maggiorenni</strong> — <a href="${URL_G09}" target="_blank" rel="noopener noreferrer">Scarica / Apri (PDF)</a></li>` +
      `</ul>`
    );
  };
})();
