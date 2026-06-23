import { UserProfile, Idea, Project, PlanType } from './types';
import { SEED_IDEAS } from '../data/seed-ideas';

/**
 * Mock AI module — returns realistic Italian data that mirrors
 * the shape of future OpenAI responses. Each exported function has the
 * same signature it will keep once wired to the real API; only the body
 * needs to change.
 */

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function shuffled<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pick<T>(arr: T[], n: number): T[] {
  return shuffled(arr).slice(0, n);
}

function uuid(): string {
  return 'proj-' + Math.random().toString(36).slice(2, 10);
}

// ---------------------------------------------------------------------------
// 1. generateIdeasForUser
// ---------------------------------------------------------------------------

export function generateIdeasForUser(userProfile: UserProfile): Idea[] {
  const { preferred_categories } = userProfile;

  if (!preferred_categories || preferred_categories.length === 0) {
    return pick(SEED_IDEAS, 5);
  }

  const matching = SEED_IDEAS.filter((idea) =>
    preferred_categories.includes(idea.category),
  );
  const nonMatching = SEED_IDEAS.filter(
    (idea) => !preferred_categories.includes(idea.category),
  );

  const fromMatching = pick(matching, Math.min(4, matching.length));
  const needed = 5 - fromMatching.length;
  const fromOther = pick(nonMatching, needed);

  return shuffled([...fromMatching, ...fromOther]).slice(0, 5);
}

// ---------------------------------------------------------------------------
// 2. generateProjectFromIdea
// ---------------------------------------------------------------------------

const PAGE_OUTLINE_DRAGON = `Pagina 1-2: Presentazione del piccolo drago Fiammetta che vive in una grotta accogliente con la sua famiglia.
Pagina 3-4: Il sole tramonta e tutti i draghi si preparano per la notte. Fiammetta inizia a sentirsi nervoso.
Pagina 5-6: La mamma drago spegne le lucciole-lampada. Fiammetta si nasconde sotto l'ala.
Pagina 7-8: Fiammetta confessa alla mamma: "Ho paura del buio." La mamma lo abbraccia.
Pagina 9-10: La mamma racconta che anche il nonno drago aveva paura del buio da piccolo.
Pagina 11-12: La mamma porta Fiammetta fuori dalla grotta. Il cielo è pieno di stelle.
Pagina 13-14: Fiammetta scopre che nel buio ci sono suoni dolci: i grilli, il vento, il fiume.
Pagina 15-16: Un piccolo gufo si avvicina e diventa amico di Fiammetta. "Il buio è il mio momento preferito!" dice il gufo.
Pagina 17-18: Fiammetta scopre che la sua piccola fiamma interiore brilla di più quando è buio.
Pagina 19-20: Fiammetta illumina il sentiero per altri animaletti che hanno paura.
Pagina 21-22: Tornato nella grotta, Fiammetta si sente coraggioso. La sua fiamma interiore brilla dolcemente.
Pagina 23-24: Fiammetta si addormenta sereno. "Il buio non è spaventoso, è solo il cielo che riposa."
Nota per genitori: Consigli pratici per aiutare il bambino ad affrontare la paura del buio.`;

function buildBaseProject(idea: Idea): Project {
  return {
    id: uuid(),
    user_id: '',
    idea_id: idea.id,
    title: idea.title,
    ideal_audience: idea.ideal_audience,
    promise: buildPromise(idea),
    structure: buildStructure(idea),
    page_by_page_outline: '',
    writing_style: buildWritingStyle(idea),
    cover_ideas: '',
    alternative_titles: [],
    differentiation_strategy: '',
    risks: '',
    series_ideas: '',
    amazon_description: '',
    keywords: [],
    image_prompts: [],
    action_plan: '',
    next_step: buildNextStep(idea),
    status: 'draft',
    created_at: new Date().toISOString(),
  };
}

function buildPromise(idea: Idea): string {
  const promiseMap: Record<string, string> = {
    'Storie per bambini':
      `Una storia coinvolgente e illustrata che accompagna i bambini in un'avventura ricca di emozioni e insegnamenti, perfetta per la lettura condivisa con i genitori.`,
    'Emozioni bambini':
      `Un libro che aiuta bambini e genitori a esplorare le emozioni in modo semplice, giocoso e rassicurante, trasformando i momenti difficili in opportunità di crescita.`,
    'Educazione finanziaria per bambini':
      `Un modo divertente e accessibile per insegnare ai bambini i primi concetti di educazione finanziaria, attraverso storie e attività coinvolgenti.`,
    'Attività per famiglie':
      `Una raccolta pratica di idee e strumenti per trascorrere tempo di qualità in famiglia, trasformando i momenti quotidiani in ricordi speciali.`,
    'Self-help semplice':
      `Una guida pratica e accessibile per migliorare il proprio benessere quotidiano con piccoli passi concreti, senza promesse irrealistiche.`,
    'Crescita personale':
      `Un percorso semplice e guidato per chi vuole iniziare un cammino di crescita personale senza sentirsi sopraffatto dalla teoria.`,
    'Business base':
      `Una guida chiara e pratica per chi muove i primi passi nel mondo del business, con consigli concreti e immediatamente applicabili.`,
    'Produttività':
      `Un libretto pratico con strumenti e tecniche per organizzarsi meglio e ottenere di più dal proprio tempo, senza stress.`,
    'Abitudini':
      `Un sistema pratico e motivante per costruire abitudini positive passo dopo passo, con esercizi quotidiani e tracciamento dei progressi.`,
    'Libretti educativi':
      `Un libretto educativo che rende l'apprendimento divertente e coinvolgente, perfetto per bambini curiosi e genitori attenti.`,
  };
  return promiseMap[idea.category] ?? promiseMap['Self-help semplice'];
}

function buildStructure(idea: Idea): string {
  const childCategories = [
    'Storie per bambini',
    'Emozioni bambini',
    'Educazione finanziaria per bambini',
  ];
  if (childCategories.includes(idea.category)) {
    return 'Libretto illustrato di 24-32 pagine, formato quadrato, con illustrazioni a tutta pagina e testo breve per ogni scena. Ideale per la lettura ad alta voce.';
  }
  if (idea.category === 'Attività per famiglie') {
    return 'Libretto pratico di 40-60 pagine con schede attività, illustrazioni e spazi da compilare. Formato A5, adatto da portare in borsa o in viaggio.';
  }
  return 'Libretto pratico di 30-50 pagine, formato A5, con capitoli brevi, esercizi pratici e spazi per annotazioni personali. Struttura modulare che permette di leggere anche singoli capitoli.';
}

function buildWritingStyle(idea: Idea): string {
  const childCategories = [
    'Storie per bambini',
    'Emozioni bambini',
    'Educazione finanziaria per bambini',
  ];
  if (childCategories.includes(idea.category)) {
    return 'Linguaggio semplice, frasi brevi, tono rassicurante. Usare ripetizioni e rime dove possibile. Evitare parole troppo complesse. Preferire il presente narrativo.';
  }
  return 'Tono amichevole e diretto, come un amico esperto che dà consigli. Frasi brevi e chiare. Usare il "tu" per creare vicinanza. Esempi pratici e concreti. Evitare gergo tecnico.';
}

function buildNextStep(idea: Idea): string {
  const childCategories = [
    'Storie per bambini',
    'Emozioni bambini',
    'Educazione finanziaria per bambini',
  ];
  if (childCategories.includes(idea.category)) {
    return `Il primo passo è scrivere la bozza delle prime 5 pagine, concentrandoti sul presentare il personaggio principale e il conflitto iniziale. Non preoccuparti delle illustrazioni per ora: prima la storia, poi le immagini.`;
  }
  return `Il primo passo è creare l'indice dettagliato del libretto con i titoli di ogni sezione. Scrivi una frase per ogni capitolo che riassuma il contenuto. Questo ti darà una mappa chiara di tutto il progetto.`;
}

function enrichCreator(project: Project, idea: Idea): Project {
  return {
    ...project,
    alternative_titles: buildAlternativeTitles(idea),
    cover_ideas: buildCoverIdeas(idea),
    differentiation_strategy: buildDifferentiation(idea),
    page_by_page_outline: buildOutline(idea),
    series_ideas: buildSeriesIdeas(idea),
    risks: idea.risks,
  };
}

function enrichStudio(project: Project, idea: Idea): Project {
  return {
    ...project,
    amazon_description: buildAmazonDescription(idea),
    keywords: buildKeywords(idea),
    image_prompts: buildImagePrompts(idea),
    action_plan: buildActionPlan(idea),
  };
}

function buildAlternativeTitles(idea: Idea): string[] {
  const titleVariants: Record<string, string[]> = {
    'idea-1': [
      'Drago ha paura del buio',
      'La notte del piccolo drago',
      'Drago e la luce nel cuore',
    ],
    'idea-2': [
      'Risparmia come una formica',
      'La formica e il salvadanaio magico',
      'Piccola formica, grandi risparmi',
    ],
    'idea-5': [
      'Io non sono capace! (O forse sì?)',
      'Il bambino che scoprì di essere capace',
      "Ce la posso fare! Una storia di coraggio",
    ],
    'idea-19': [
      'Storie brevi per sognare',
      'Buonanotte in cinque minuti',
      'Piccole storie per grandi sogni',
    ],
  };

  if (titleVariants[idea.id]) return titleVariants[idea.id];

  const base = idea.title;
  return [
    `${base} — Edizione illustrata`,
    `${base}: una storia per crescere`,
    `${base} (e altre avventure)`,
  ];
}

function buildCoverIdeas(idea: Idea): string {
  const coverMap: Record<string, string> = {
    'idea-1':
      'Illustrazione del piccolo drago in una notte stellata, con una piccola luce nel petto. Colori caldi su sfondo scuro ma non spaventoso. Il drago ha un\'espressione dolce e un po\' timida.',
    'idea-2':
      'La formica protagonista davanti a un grande salvadanaio dorato, con monete colorate sparse intorno. Sfondo verde prato con fiori. Stile cartoon allegro.',
    'idea-5':
      'Un bambino con espressione incerta davanti a una montagna di giochi e attività. Colori pastello, atmosfera incoraggiante. Una mano amica che si tende verso di lui.',
    'idea-19':
      'Un cielo notturno con stelle e luna sorridente. Un bambino addormentato su una nuvola morbida. Colori blu e viola pastello, atmosfera serena e onirica.',
  };
  return (
    coverMap[idea.id] ??
    `Illustrazione professionale che cattura il tema principale del libro. Colori accattivanti e adatti al pubblico target (${idea.ideal_audience}). Titolo ben leggibile anche in miniatura.`
  );
}

function buildDifferentiation(idea: Idea): string {
  return `Per distinguere "${idea.title}" dalla concorrenza, è importante puntare su tre elementi chiave: (1) un angolo narrativo unico che non si trova nei prodotti simili già presenti su Amazon, (2) una qualità visiva superiore nelle illustrazioni o nel design, (3) un elemento pratico aggiuntivo (guida per genitori, attività bonus, risorse scaricabili) che aumenti il valore percepito. Analizzando i primi 10 risultati su Amazon per keyword correlate, si nota che la maggior parte dei prodotti ha recensioni miste sulla qualità delle illustrazioni: investire in questo aspetto può essere il fattore differenziante decisivo.`;
}

function buildOutline(idea: Idea): string {
  if (idea.id === 'idea-1') return PAGE_OUTLINE_DRAGON;

  const childCategories = [
    'Storie per bambini',
    'Emozioni bambini',
    'Educazione finanziaria per bambini',
  ];
  if (childCategories.includes(idea.category)) {
    return `Pagina 1-2: Introduzione del personaggio principale e del suo mondo.
Pagina 3-4: Presentazione della situazione iniziale e della routine quotidiana.
Pagina 5-6: Evento scatenante che introduce il tema centrale del libro.
Pagina 7-8: Il personaggio affronta la prima difficoltà legata al tema.
Pagina 9-10: Incontro con un personaggio secondario che offre una nuova prospettiva.
Pagina 11-12: Il protagonista prova un primo tentativo che non va come sperato.
Pagina 13-14: Momento di riflessione e comprensione più profonda.
Pagina 15-16: Secondo tentativo con un approccio diverso.
Pagina 17-18: Piccolo successo che dà fiducia al protagonista.
Pagina 19-20: Il protagonista aiuta qualcun altro con lo stesso problema.
Pagina 21-22: Risoluzione positiva e celebrazione del percorso fatto.
Pagina 23-24: Chiusura con messaggio positivo e apertura verso nuove avventure.
Nota finale: Suggerimenti per genitori ed educatori.`;
  }

  return `Introduzione (2 pagine): Perché questo libretto e come usarlo al meglio.
Capitolo 1 (4-6 pagine): Le basi — comprensione del tema e autovalutazione iniziale.
Capitolo 2 (4-6 pagine): I primi passi — esercizi pratici per iniziare subito.
Capitolo 3 (4-6 pagine): Approfondimento — strategie avanzate e casi pratici.
Capitolo 4 (4-6 pagine): Superare gli ostacoli — come affrontare le difficoltà più comuni.
Capitolo 5 (4-6 pagine): Mantenere i risultati — creare un sistema sostenibile.
Sezione bonus (4 pagine): Template, checklist e risorse aggiuntive.
Conclusione (2 pagine): Riepilogo e prossimi passi consigliati.`;
}

function buildSeriesIdeas(idea: Idea): string {
  const seriesMap: Record<string, string> = {
    'idea-1':
      "Serie 'Le paure del piccolo drago': paura del buio, paura del temporale, paura del primo giorno di scuola, paura dei mostri, paura di stare da solo. Ogni volume affronta una paura comune con lo stesso personaggio amato dai bambini.",
    'idea-2':
      "Serie 'La formica e i soldi': risparmiare, guadagnare, condividere, investire (per i più grandi). Ogni volume insegna un concetto finanziario diverso attraverso avventure della stessa formica.",
    'idea-5':
      "Serie 'Le frasi dei bambini': \"Non sono capace\", \"Non è giusto!\", \"Voglio farlo da solo!\", \"Perché devo andare a scuola?\". Ogni volume affronta una frase tipica e la trasforma in un'opportunità di crescita.",
    'idea-19':
      "Serie stagionale 'Storie della buonanotte': storie d'estate, storie d'autunno, storie d'inverno, storie di primavera. Ogni volume con storie ambientate nella stagione corrispondente.",
  };
  return (
    seriesMap[idea.id] ??
    `Questa idea ha potenziale per diventare una serie di 3-5 volumi, ciascuno focalizzato su un aspetto diverso del tema "${idea.category}". Una serie permette di fidelizzare i lettori e aumentare il valore medio per cliente.`
  );
}

function buildAmazonDescription(idea: Idea): string {
  return `📚 ${idea.title}

${buildPromise(idea)}

✅ Cosa troverai in questo libretto:
• Contenuti pensati specificamente per ${idea.ideal_audience.toLowerCase()}
• Un approccio pratico e coinvolgente al tema
• Attività e spunti di riflessione per mettere subito in pratica
• Illustrazioni e grafica curate per un'esperienza di lettura piacevole

👤 Per chi è questo libretto?
Perfetto per ${idea.ideal_audience.toLowerCase()} che cercano una risorsa pratica, breve e di qualità.

⭐ Perché scegliere questo libretto?
${idea.why_it_could_work}

📖 Inizia oggi il tuo percorso!

🏷️ Parole chiave: ${idea.category.toLowerCase()}, ${idea.ideal_audience.toLowerCase()}`;
}

function buildKeywords(idea: Idea): string[] {
  const baseKeywords = [
    idea.title.toLowerCase(),
    idea.category.toLowerCase(),
    idea.ideal_audience.toLowerCase(),
  ];

  const categoryKeywords: Record<string, string[]> = {
    'Storie per bambini': [
      'storie bambini',
      'libri illustrati bambini',
      'favole bambini',
      'lettura bambini',
      'libri per bambini 3 anni',
      'storie della buonanotte',
      'libri bambini KDP',
    ],
    'Emozioni bambini': [
      'emozioni bambini',
      'intelligenza emotiva bambini',
      'libri emozioni bambini',
      'educazione emotiva',
      'gestire emozioni bambini',
      'libri per genitori',
    ],
    'Educazione finanziaria per bambini': [
      'educazione finanziaria bambini',
      'soldi bambini',
      'risparmiare bambini',
      'storie educative bambini',
      'paghetta bambini',
      'libri educativi bambini',
    ],
    'Attività per famiglie': [
      'attività famiglie',
      'giochi famiglia',
      'tempo qualità famiglia',
      'attività bambini',
      'giochi viaggio bambini',
      'intrattenimento famiglia',
    ],
    'Self-help semplice': [
      'self help italiano',
      'crescita personale',
      'benessere personale',
      'miglioramento personale',
      'libretto pratico',
      'esercizi benessere',
    ],
    'Crescita personale': [
      'crescita personale',
      'mindfulness italiano',
      'meditazione principianti',
      'consapevolezza',
      'benessere mentale',
      'libri crescita personale',
    ],
    'Business base': [
      'vendere online',
      'business per principianti',
      'guadagnare online',
      'e-commerce italiano',
      'iniziare business',
      'manuale business',
    ],
    'Produttività': [
      'produttività personale',
      'organizzazione',
      'gestione tempo',
      'routine produttive',
      'anti procrastinazione',
      'time management',
    ],
    'Abitudini': [
      'abitudini positive',
      'cambiare abitudini',
      'sfide settimanali',
      'habit tracking',
      'migliorarsi ogni giorno',
      'quaderno abitudini',
    ],
    'Libretti educativi': [
      'libretti educativi',
      'educazione bambini',
      'apprendimento divertente',
      'libri didattici',
      'attività educative',
      'imparare giocando',
    ],
  };

  return [
    ...baseKeywords,
    ...(categoryKeywords[idea.category] ?? categoryKeywords['Self-help semplice']),
  ];
}

function buildImagePrompts(idea: Idea): string[] {
  if (idea.id === 'idea-1') {
    return [
      'A small, cute dragon with soft green scales and big expressive eyes, sitting in a cozy cave lit by warm firelight. Children\'s book illustration style, watercolor.',
      'The same small dragon hiding under a large wing, looking scared, in a dark cave. Soft moonlight coming through the entrance. Gentle, non-scary atmosphere.',
      'A small dragon and a friendly owl sitting together on a branch under a starry night sky. The dragon has a small warm glow in its chest. Whimsical, heartwarming.',
      'The small dragon walking bravely through a dark forest path, its chest glowing softly and illuminating the way. Small friendly forest animals watching from the sides.',
      'The dragon sleeping peacefully in its cave, a soft warm glow emanating from its chest, stars visible through the cave entrance. Serene, calming bedtime atmosphere.',
    ];
  }

  return [
    `Main character illustration for "${idea.title}". Appealing, modern children's book style with soft colors and expressive characters. Suitable for ${idea.ideal_audience.toLowerCase()}.`,
    `Key scene illustration showing the central conflict or theme of "${idea.title}". Emotionally engaging, age-appropriate for the target audience.`,
    `Resolution scene for "${idea.title}" showing a positive outcome. Warm colors, hopeful atmosphere. Children's book illustration style.`,
    `Cover illustration concept for "${idea.title}". Eye-catching, professional, with space for title text. Colors and style appropriate for ${idea.category.toLowerCase()}.`,
  ];
}

function buildActionPlan(idea: Idea): string {
  return `Piano operativo per "${idea.title}"

Settimana 1-2: Ricerca e pianificazione
• Analizzare i primi 20 risultati su Amazon per keyword correlate
• Identificare punti di forza e debolezza della concorrenza
• Definire l'angolo unico del tuo libretto
• Creare l'indice dettagliato o la struttura pagina per pagina

Settimana 3-4: Scrittura della prima bozza
• Scrivere la prima bozza completa senza preoccuparsi della perfezione
• Obiettivo: completare tutto il testo grezzo
• Dedicare almeno 30 minuti al giorno alla scrittura

Settimana 5: Revisione e editing
• Rileggere con occhio critico dopo una pausa di almeno 2 giorni
• Far leggere a 2-3 persone del target e raccogliere feedback
• Revisionare in base ai feedback ricevuti

Settimana 6: Design e impaginazione
• Creare o commissionare le illustrazioni/grafica
• Impaginare il libretto nel formato KDP scelto
• Creare la copertina (fronte, retro, costa)

Settimana 7: Preparazione alla pubblicazione
• Caricare su KDP e compilare tutti i metadati
• Inserire le keyword ottimizzate
• Scrivere la descrizione Amazon
• Impostare il prezzo (consigliato: €4,99-€9,99 per libretti)

Settimana 8: Lancio e promozione iniziale
• Pubblicare il libretto
• Condividere sui propri canali social
• Chiedere le prime recensioni a conoscenti del target
• Monitorare le prime vendite e le keyword

Mese 2-3: Ottimizzazione e crescita
• Analizzare i dati di vendita e le recensioni
• Ottimizzare keyword e descrizione in base ai risultati
• Iniziare a pianificare il secondo volume della serie`;
}

export function generateProjectFromIdea(
  idea: Idea,
  userPlan: PlanType,
): Project {
  let project = buildBaseProject(idea);

  if (userPlan === 'creator' || userPlan === 'studio') {
    project = enrichCreator(project, idea);
  }

  if (userPlan === 'studio') {
    project = enrichStudio(project, idea);
  }

  return project;
}

// ---------------------------------------------------------------------------
// 3. evaluateUserIdea
// ---------------------------------------------------------------------------

export function evaluateUserIdea(
  userInput: { title: string; category: string; audience?: string },
  userPlan: PlanType,
): Idea {
  const audience = userInput.audience ?? 'Pubblico generale interessato al tema';
  const category = userInput.category || 'Self-help semplice';

  const audienceScore = userInput.audience ? 4 : 3;
  const problemScore = 3;
  const creationScore = 4;
  const differentiationScore = 3;
  const seriesScore = 3;

  const feasibilityScore = Math.round(
    (audienceScore * 25 +
      problemScore * 20 +
      creationScore * 20 +
      differentiationScore * 20 +
      seriesScore * 15) /
      5,
  );

  const potential =
    feasibilityScore >= 80 ? 'high' : feasibilityScore >= 65 ? 'medium' : 'low';
  const difficulty = 'medium' as const;

  const idea: Idea = {
    id: 'user-idea-' + Math.random().toString(36).slice(2, 10),
    title: userInput.title,
    category,
    ideal_audience: audience,
    short_reason: `"${userInput.title}" ha potenziale perché affronta un tema rilevante per ${audience.toLowerCase()}. Il formato libretto è adatto a questo tipo di contenuto.`,
    full_reason: `Questa idea ha potenziale perché si rivolge a un pubblico specifico e motivato (${audience.toLowerCase()}). Il tema rientra nella categoria "${category}" che ha una domanda costante su Amazon KDP. La chiave del successo sarà trovare un angolo unico che distingua questo libretto dalla concorrenza esistente.`,
    why_it_could_work: `Il tema "${userInput.title}" risponde a un bisogno reale del pubblico target. Il formato libretto KDP è accessibile sia nella produzione che nel prezzo finale, il che abbassa la barriera all'acquisto. Con il giusto posizionamento e keyword, ha buone possibilità di trovare il suo pubblico.`,
    risks: `Il rischio principale è la concorrenza: serve analizzare attentamente i prodotti simili già presenti su Amazon prima di procedere. Inoltre, è importante validare l'idea con potenziali lettori del target prima di investire tempo nella scrittura completa.`,
    how_to_improve: `Per renderla più forte, definisci un angolo unico e specifico che ti differenzi dalla concorrenza. Considera di aggiungere elementi pratici (esercizi, schede, template) per aumentare il valore percepito del libretto.`,
    potential,
    difficulty,
    feasibility_score: feasibilityScore,
    audience_score: audienceScore,
    problem_score: problemScore,
    creation_score: creationScore,
    differentiation_score: differentiationScore,
    series_score: seriesScore,
    created_at: new Date().toISOString(),
  };

  if (userPlan === 'base') {
    return {
      ...idea,
      full_reason: '',
      why_it_could_work: '',
      how_to_improve: '',
    };
  }

  return idea;
}
