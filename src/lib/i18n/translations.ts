import { Locale } from './types';
import { IdeaStatus, PlanType, Potential, Difficulty, ProjectStatus } from '../types';

type Vars = Record<string, string | number>;

function interpolate(template: string, vars?: Vars): string {
  if (!vars) return template;
  return Object.entries(vars).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template
  );
}

function getNested(obj: Record<string, unknown>, path: string): unknown {
  return path.split('.').reduce<unknown>((current, part) => {
    if (current && typeof current === 'object' && part in current) {
      return (current as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj);
}

export const it = {
  common: {
    loading: 'Caricamento...',
    save: 'Salva',
    cancel: 'Annulla',
    delete: 'Elimina',
    edit: 'Modifica',
    back: 'Indietro',
    close: 'Chiudi',
    continue: 'Continua',
    start: 'Inizia',
    email: 'Email',
    password: 'Password',
    currentPlan: 'Il tuo piano attuale',
    mostPopular: 'Più popolare',
    included: 'Incluso',
    orYearly: 'oppure {price}/anno',
    unlimited: 'Illimitate',
    idea: 'Idea',
    plan: 'Piano',
    yes: 'Si',
  },
  nav: {
    ideas: 'Idee',
    projects: 'Progetti',
    yourIdea: 'La tua idea',
    account: 'Account',
  },
  meta: {
    title: 'SmartBooks Ideas',
    description: 'Trova l\'idea giusta per il tuo prossimo libretto. Idee personalizzate ogni giorno.',
  },
  login: {
    tagline: 'Trova l\'idea giusta per il tuo prossimo libretto',
    signIn: 'Accedi',
    register: 'Registrati',
    fullName: 'Nome completo',
    signingIn: 'Accesso in corso...',
    registering: 'Registrazione in corso...',
    createAccount: 'Crea account',
    passwordPlaceholder: 'La tua password',
    passwordMinPlaceholder: 'Minimo 6 caratteri',
    emailPlaceholder: 'la-tua@email.com',
    namePlaceholder: 'Mario Rossi',
    errorCredentials: 'Email o password non corretti. Riprova.',
    errorName: 'Inserisci il tuo nome.',
    errorPassword: 'La password deve avere almeno 6 caratteri.',
    errorRegister: 'Errore durante la registrazione. Riprova.',
  },
  onboarding: {
    multiSelectHint: 'Puoi selezionare più opzioni',
    questions: {
      categories: 'Che tipo di libretti vuoi creare?',
      goal: 'Qual è il tuo obiettivo?',
      level: 'Qual è il tuo livello?',
      time: 'Quanto tempo hai?',
    },
    options: {
      categories: {
        childrenStories: 'Storie per bambini',
        educational: 'Libretti educativi',
        selfHelp: 'Self-help',
        activities: 'Attività / quiz',
        business: 'Business / formazione',
        other: 'Altro',
      },
      goal: {
        findIdeas: 'Trovare idee',
        publishFirst: 'Pubblicare il primo libretto',
        createMultiple: 'Creare più libretti',
        improveExisting: 'Migliorare idee già esistenti',
      },
      level: {
        beginner: 'Principiante',
        started: 'Ho già iniziato',
        published: 'Ho già pubblicato',
      },
      time: {
        thirtyMin: '30 minuti al giorno',
        oneHour: '1 ora al giorno',
        weekends: 'Solo weekend',
        moreTime: 'Più tempo disponibile',
      },
    },
  },
  ideas: {
    title: 'Le tue idee di oggi',
    remainingOne: 'rimasta',
    remainingMany: 'rimaste',
    unlimitedIdeas: '∞ idee',
    loading: 'Cerchiamo le idee migliori per te...',
    limitReachedTitle: 'Hai raggiunto il limite di oggi',
    limitReachedBody: 'Torna domani per nuove idee, oppure passa a un piano superiore.',
    allSeenTitle: 'Hai visto tutte le idee di oggi',
    allSeenBody: 'Torna domani per nuove idee!',
    noneAvailable: 'Nessuna idea disponibile al momento.',
    seePlans: 'Vedi i piani',
    audience: 'Pubblico',
    whySuggest: 'Perché te la proponiamo',
    potential: 'Potenziale',
    difficulty: 'Difficoltà',
    feasibility: 'Fattibilità',
    interested: 'Mi piace',
    notForMe: 'Non fa per me',
    viewDetails: 'Vedi dettagli →',
    undoCreator: 'Torna indietro (disponibile da Creator)',
    undoRemaining: 'Torna indietro ({remaining}/{max} rimasti oggi)',
    undoUsedUp: 'Hai usato tutti i "torna indietro" di oggi',
    undo: 'Torna indietro',
    notFound: 'Idea non trovata.',
    backToIdeas: 'Torna alle idee',
    saveIdea: 'Salva idea',
    saved: 'Idea salvata!',
    createProject: 'Crea progetto',
    whyCouldWork: 'Perché potrebbe funzionare',
    risks: 'Rischi dell\'idea',
    howToImprove: 'Come renderla più forte',
    fullReason: 'Perché te la proponiamo (analisi completa)',
    savedCheck: 'Idea salvata ✓',
  },
  createProject: {
    title: 'Crea progetto',
    fromIdea: 'A partire da: {title}',
    generating: 'Generazione del progetto in corso...',
    generatingHint: 'Stiamo creando il tuo progetto personalizzato',
    save: 'Salva progetto',
    saved: 'Progetto salvato ✓',
  },
  usage: {
    title: 'Utilizzo',
    ideasToday: 'Idee viste oggi',
    ideasSaved: 'Idee salvate',
    projectsMonth: 'Progetti questo mese',
  },
  potential: {
    high: 'Alto',
    medium: 'Medio',
    low: 'Basso',
  },
  difficulty: {
    easy: 'Facile',
    medium: 'Media',
    advanced: 'Avanzata',
  },
  ideaStatus: {
    saved: 'Idea salvata',
    to_evaluate: 'Da valutare',
    project_created: 'Progetto creato',
    writing: 'In scrittura',
    ready_to_publish: 'Pronto per pubblicazione',
    published: 'Pubblicato',
  },
  projectStatus: {
    draft: 'Bozza',
    in_progress: 'In corso',
    completed: 'Completato',
  },
  feasibility: {
    title: 'Analisi fattibilità',
    audience: 'Chiarezza del pubblico',
    problem: 'Interesse/problema concreto',
    creation: 'Facilità di creazione',
    differentiation: 'Differenziazione',
    series: 'Potenziale serie/collana',
  },
  projects: {
    title: 'I tuoi progetti',
    tabSaved: 'Idee salvate',
    tabProjects: 'Progetti',
    noSaved: 'Non hai ancora salvato nessuna idea.',
    noSavedHint: 'Esplora le idee e salva quelle che ti interessano!',
    noSavedTab: 'Nessuna idea salvata ancora.',
    noProjectsTab: 'Nessun progetto creato ancora.',
    viewIdea: 'Vedi idea',
    openProject: 'Apri progetto',
    deleteConfirm: 'Vuoi davvero eliminare questa idea?',
    studioRequiredTitle: 'I progetti completi sono disponibili dal piano Creator',
    studioRequiredBody: 'Passa a Creator o Studio per generare progetti strutturati dalle tue idee.',
    upgradePlan: 'Vedi i piani',
    whatsappSavedHint: 'Hai bisogno di aiuto per scegliere tra le tue idee?',
    whatsappSavedLabel: 'Chiedi consiglio su WhatsApp',
    whatsappSavedMessage: 'Ciao SmartBooks! Ho {count} idee salvate e vorrei un consiglio per scegliere quella giusta. Potete aiutarmi?',
    whatsappProjectsHint: 'Vuoi supporto per i tuoi progetti?',
    whatsappProjectsLabel: 'Chiedi supporto su WhatsApp',
    whatsappProjectsMessage: 'Ciao SmartBooks! Ho creato {count} progetti e vorrei un supporto per andare avanti. Potete aiutarmi?',
    backToProjects: 'Torna ai progetti',
    goToProjects: 'Vai ai tuoi progetti',
    generating: 'Generazione del progetto in corso...',
    promisePreview: 'Promessa',
    idealAudience: 'Pubblico ideale',
    emptyTitle: 'Non hai ancora salvato idee',
    emptyBody: 'Vai alla pagina Idee per iniziare!',
    goToIdeas: 'Vai alle idee',
    whatsappProjectsHint2: 'Vuoi aiuto per sviluppare il tuo progetto?',
    whatsappSavedHint2: 'Hai bisogno di aiuto con le tue idee?',
    notFound: 'Progetto non trovato.',
    whatsappDetailHint: 'Vuoi aiuto per realizzare questo progetto?',
    whatsappDetailLabel: 'Chiedi supporto su WhatsApp',
    whatsappDetailMessage: 'Ciao SmartBooks! Sto lavorando al progetto "{title}" per {audience}. Vorrei un supporto per svilupparlo al meglio. Potete aiutarmi?',
  },
  yourIdea: {
    title: 'Valuta la tua idea',
    subtitle: 'Descrivi la tua idea e ricevi un\'analisi di fattibilità completa.',
    studioOnlyTitle: 'Valuta la tua idea',
    studioOnlyBody: 'Questa funzione è disponibile solo con il piano Studio.',
    studioOnlyHint: 'Passa a Studio per valutare le tue idee personali con analisi avanzata.',
    ideaLabel: 'Titolo o descrizione dell\'idea',
    ideaPlaceholder: 'Descrivi la tua idea per un libretto...',
    categoryLabel: 'Categoria',
    audienceLabel: 'Pubblico (opzionale)',
    audiencePlaceholder: 'Es. mamme lavoratrici, studenti universitari...',
    evaluating: 'Valutazione in corso...',
    evaluate: 'Valuta la mia idea',
    idealAudience: 'Pubblico ideale',
    whyWork: 'Perché potrebbe funzionare',
    risks: 'Rischi',
    howImprove: 'Come renderla più forte',
    whatsappLabel: 'Parlane con SmartBooks su WhatsApp',
    whatsappMessage: 'Ciao SmartBooks! Ho valutato la mia idea "{title}" (fattibilità: {score}/100) e vorrei un vostro parere. Potete aiutarmi a capire se vale la pena svilupparla?',
    selectCategory: 'Seleziona una categoria',
    createProjectFromIdea: 'Crea progetto da questa idea',
    saveIdea: 'Salva idea',
    savedCheck: 'Idea salvata ✓',
    viewInProjects: 'Vedi in Progetti → Idee salvate',
    evaluateAnother: 'Valuta un\'altra idea',
    studioOnlyDetail: 'Inserisci la tua idea e ricevi una valutazione completa con punteggi, rischi e suggerimenti per migliorarla.',
  },
  pricing: {
    title: 'Scegli il piano giusto per te',
    subtitle: 'Tutti i piani includono idee giornaliere personalizzate',
    upgradeSuccess: 'Upgrade effettuato!',
    upgradeSuccessBody: 'Il tuo piano è stato aggiornato a {plan}.',
    backToIdeas: 'Torna alle idee',
    perMonth: '/mese',
    perYear: '/anno',
    plans: {
      base: {
        name: 'SmartBooks Base',
        price: 'Incluso',
        cta: 'Continua con Base',
        features: [
          '2 idee al giorno',
          '5 idee salvate al mese',
          '1 progetto al mese',
          'Fattibilità base',
        ],
      },
      creator: {
        name: 'SmartBooks Creator',
        price: '€4,99/mese',
        yearlyNote: 'oppure €49/anno',
        cta: 'Passa a Creator',
        features: [
          '5 idee al giorno',
          '20 idee salvate al mese',
          '2 progetti al mese',
          'Analisi completa',
          'Strutture e titoli alternativi',
          'Suggerimenti differenziazione',
          'Idee per copertina',
          '1 "torna indietro" al giorno',
        ],
      },
      studio: {
        name: 'SmartBooks Studio',
        price: '€19,99/mese',
        yearlyNote: 'oppure €199/anno',
        cta: 'Passa a Studio',
        features: [
          'Idee illimitate',
          'Idee salvate illimitate',
          '5 progetti al mese',
          'Analisi avanzata',
          'Serie e collane',
          'KDP pack completo',
          'Valutazione idee proprie',
          'Piano operativo',
          '3 "torna indietro" al giorno',
        ],
      },
    },
  },
  account: {
    title: 'Il tuo account',
    categoriesTitle: 'Categorie di interesse',
    categoriesHint: 'Seleziona le categorie che ti interessano. Le idee giornaliere saranno personalizzate in base alle tue scelte.',
    savePreferences: 'Salva preferenze',
    saving: 'Salvataggio...',
    noCategories: 'Nessuna categoria selezionata',
    upgradePlan: 'Passa a un piano superiore',
    managePlan: 'Gestisci piano',
    logout: 'Esci dall\'account',
    changePlan: 'Cambia piano',
    languageTitle: 'Lingua',
    languageHint: 'Scegli la lingua dell\'app. Italiano è la lingua predefinita.',
    languageItalian: 'Italiano',
    languageEnglish: 'English',
  },
  upgrade: {
    title: 'Hai raggiunto il limite del tuo piano',
    body: 'Per utilizzare {feature}, passa al piano {plan}.',
    seePlans: 'Vedi i piani',
    features: {
      saveMoreIdeas: 'salvare più idee',
      undo: 'la funzione "torna indietro"',
      moreUndo: 'più "torna indietro" giornalieri',
      moreIdeasToday: 'vedere più idee oggi',
      unlimitedIdeas: 'idee illimitate',
      createMoreProjects: 'creare più progetti',
      submitOwnIdea: 'valutare la tua idea',
    },
  },
  projectSections: {
    title: 'Titolo provvisorio',
    audience: 'Pubblico ideale',
    promise: 'Promessa del libretto',
    structure: 'Struttura consigliata',
    outline: 'Scaletta pagina per pagina',
    writingStyle: 'Stile di scrittura consigliato',
    coverIdeas: 'Idee per copertina',
    altTitles: 'Titoli alternativi',
    differentiation: 'Come differenziare il libretto',
    risks: 'Rischi e attenzioni',
    series: 'Possibile serie/collana',
    amazon: 'Descrizione Amazon/KDP',
    keywords: 'Keyword iniziali',
    imagePrompts: 'Prompt per immagini/copertina',
    actionPlan: 'Piano operativo passo-passo',
    nextStep: 'Prossimo passo consigliato',
    nextStepLabel: 'Prossimo passo:',
    lockedStudio: 'Questa funzione è disponibile nel piano Studio.',
    lockedCreator: 'Questa funzione è disponibile dal piano Creator.',
    seePlans: 'Vedi i piani →',
  },
  categories: {
    childrenStories: 'Storie per bambini',
    educational: 'Libretti educativi',
    selfHelp: 'Self-help',
    activities: 'Attività / quiz',
    business: 'Business / formazione',
    childrenEmotions: 'Emozioni bambini',
    childrenFinance: 'Educazione finanziaria per bambini',
    familyActivities: 'Attività per famiglie',
    personalGrowth: 'Crescita personale',
    productivity: 'Produttività',
    habits: 'Abitudini',
    simpleSelfHelp: 'Self-help semplice',
    basicBusiness: 'Business base',
    cooking: 'Cucina e ricette',
    fitness: 'Fitness e benessere',
    travel: 'Viaggi e avventure',
    art: 'Arte e creatività',
    languages: 'Lingue straniere',
    technology: 'Tecnologia semplice',
    gardening: 'Giardinaggio',
    animals: 'Animali e natura',
    other: 'Altro',
  },
} as const;

export const en = {
  common: {
    loading: 'Loading...',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    back: 'Back',
    close: 'Close',
    continue: 'Continue',
    start: 'Start',
    email: 'Email',
    password: 'Password',
    currentPlan: 'Your current plan',
    mostPopular: 'Most popular',
    included: 'Included',
    orYearly: 'or {price}/year',
    unlimited: 'Unlimited',
    idea: 'Idea',
    plan: 'Plan',
    yes: 'Yes',
  },
  nav: {
    ideas: 'Ideas',
    projects: 'Projects',
    yourIdea: 'Your idea',
    account: 'Account',
  },
  meta: {
    title: 'SmartBooks Ideas',
    description: 'Find the right idea for your next booklet. Personalized ideas every day.',
  },
  login: {
    tagline: 'Find the right idea for your next booklet',
    signIn: 'Sign in',
    register: 'Register',
    fullName: 'Full name',
    signingIn: 'Signing in...',
    registering: 'Creating account...',
    createAccount: 'Create account',
    passwordPlaceholder: 'Your password',
    passwordMinPlaceholder: 'At least 6 characters',
    emailPlaceholder: 'you@email.com',
    namePlaceholder: 'Jane Doe',
    errorCredentials: 'Incorrect email or password. Try again.',
    errorName: 'Please enter your name.',
    errorPassword: 'Password must be at least 6 characters.',
    errorRegister: 'Registration failed. Try again.',
  },
  onboarding: {
    multiSelectHint: 'You can select multiple options',
    questions: {
      categories: 'What kind of booklets do you want to create?',
      goal: 'What is your goal?',
      level: 'What is your experience level?',
      time: 'How much time do you have?',
    },
    options: {
      categories: {
        childrenStories: "Children's stories",
        educational: 'Educational booklets',
        selfHelp: 'Self-help',
        activities: 'Activities / quizzes',
        business: 'Business / training',
        other: 'Other',
      },
      goal: {
        findIdeas: 'Find ideas',
        publishFirst: 'Publish my first booklet',
        createMultiple: 'Create multiple booklets',
        improveExisting: 'Improve existing ideas',
      },
      level: {
        beginner: 'Beginner',
        started: 'Already started',
        published: 'Already published',
      },
      time: {
        thirtyMin: '30 minutes per day',
        oneHour: '1 hour per day',
        weekends: 'Weekends only',
        moreTime: 'More time available',
      },
    },
  },
  ideas: {
    title: "Today's ideas",
    remainingOne: 'left',
    remainingMany: 'left',
    unlimitedIdeas: '∞ ideas',
    loading: 'Finding the best ideas for you...',
    limitReachedTitle: "You've reached today's limit",
    limitReachedBody: 'Come back tomorrow for new ideas, or upgrade your plan.',
    allSeenTitle: "You've seen all of today's ideas",
    allSeenBody: 'Come back tomorrow for new ideas!',
    noneAvailable: 'No ideas available at the moment.',
    seePlans: 'See plans',
    audience: 'Audience',
    whySuggest: 'Why we suggest this',
    potential: 'Potential',
    difficulty: 'Difficulty',
    feasibility: 'Feasibility',
    interested: 'Like',
    notForMe: 'Not for me',
    viewDetails: 'View details →',
    undoCreator: 'Go back (available on Creator)',
    undoRemaining: 'Go back ({remaining}/{max} left today)',
    undoUsedUp: 'You used all your "go back" actions for today',
    undo: 'Go back',
    notFound: 'Idea not found.',
    backToIdeas: 'Back to ideas',
    saveIdea: 'Save idea',
    saved: 'Idea saved!',
    createProject: 'Create project',
    whyCouldWork: 'Why it could work',
    risks: 'Risks of this idea',
    howToImprove: 'How to make it stronger',
    fullReason: 'Why we suggest this (full analysis)',
    savedCheck: 'Idea saved ✓',
  },
  createProject: {
    title: 'Create project',
    fromIdea: 'Based on: {title}',
    generating: 'Generating your project...',
    generatingHint: 'We are creating your personalized project',
    save: 'Save project',
    saved: 'Project saved ✓',
  },
  usage: {
    title: 'Usage',
    ideasToday: 'Ideas viewed today',
    ideasSaved: 'Saved ideas',
    projectsMonth: 'Projects this month',
  },
  potential: {
    high: 'High',
    medium: 'Medium',
    low: 'Low',
  },
  difficulty: {
    easy: 'Easy',
    medium: 'Medium',
    advanced: 'Advanced',
  },
  ideaStatus: {
    saved: 'Saved idea',
    to_evaluate: 'To evaluate',
    project_created: 'Project created',
    writing: 'Writing',
    ready_to_publish: 'Ready to publish',
    published: 'Published',
  },
  projectStatus: {
    draft: 'Draft',
    in_progress: 'In progress',
    completed: 'Completed',
  },
  feasibility: {
    title: 'Feasibility analysis',
    audience: 'Audience clarity',
    problem: 'Concrete interest / problem',
    creation: 'Ease of creation',
    differentiation: 'Differentiation',
    series: 'Series / collection potential',
  },
  projects: {
    title: 'Your projects',
    tabSaved: 'Saved ideas',
    tabProjects: 'Projects',
    noSaved: "You haven't saved any ideas yet.",
    noSavedHint: 'Explore ideas and save the ones you like!',
    noSavedTab: 'No saved ideas yet.',
    noProjectsTab: 'No projects created yet.',
    viewIdea: 'View idea',
    openProject: 'Open project',
    deleteConfirm: 'Do you really want to delete this idea?',
    studioRequiredTitle: 'Full projects are available from the Creator plan',
    studioRequiredBody: 'Upgrade to Creator or Studio to generate structured projects from your ideas.',
    upgradePlan: 'See plans',
    whatsappSavedHint: 'Need help choosing between your ideas?',
    whatsappSavedLabel: 'Ask for advice on WhatsApp',
    whatsappSavedMessage: 'Hi SmartBooks! I have {count} saved ideas and would like advice on choosing the right one. Can you help?',
    whatsappProjectsHint: 'Want support with your projects?',
    whatsappProjectsLabel: 'Ask for support on WhatsApp',
    whatsappProjectsMessage: 'Hi SmartBooks! I created {count} projects and would like support to move forward. Can you help?',
    backToProjects: 'Back to projects',
    goToProjects: 'Go to your projects',
    generating: 'Generating your project...',
    promisePreview: 'Promise',
    idealAudience: 'Ideal audience',
    emptyTitle: "You haven't saved any ideas yet",
    emptyBody: 'Go to the Ideas page to get started!',
    goToIdeas: 'Go to ideas',
    whatsappProjectsHint2: 'Want help developing your project?',
    whatsappSavedHint2: 'Need help with your ideas?',
    notFound: 'Project not found.',
    whatsappDetailHint: 'Want help bringing this project to life?',
    whatsappDetailLabel: 'Ask for support on WhatsApp',
    whatsappDetailMessage: 'Hi SmartBooks! I\'m working on the project "{title}" for {audience}. I\'d like support to develop it further. Can you help?',
  },
  yourIdea: {
    title: 'Evaluate your idea',
    subtitle: 'Describe your idea and get a full feasibility analysis.',
    studioOnlyTitle: 'Evaluate your idea',
    studioOnlyBody: 'This feature is available only on the Studio plan.',
    studioOnlyHint: 'Upgrade to Studio to evaluate your own ideas with advanced analysis.',
    ideaLabel: 'Title or description of your idea',
    ideaPlaceholder: 'Describe your booklet idea...',
    categoryLabel: 'Category',
    audienceLabel: 'Audience (optional)',
    audiencePlaceholder: 'e.g. working moms, college students...',
    evaluating: 'Evaluating...',
    evaluate: 'Evaluate my idea',
    idealAudience: 'Ideal audience',
    whyWork: 'Why it could work',
    risks: 'Risks',
    howImprove: 'How to make it stronger',
    whatsappLabel: 'Talk to SmartBooks on WhatsApp',
    whatsappMessage: 'Hi SmartBooks! I evaluated my idea "{title}" (feasibility: {score}/100) and would like your opinion. Can you help me understand if it\'s worth developing?',
    selectCategory: 'Select a category',
    createProjectFromIdea: 'Create project from this idea',
    saveIdea: 'Save idea',
    savedCheck: 'Idea saved ✓',
    viewInProjects: 'View in Projects → Saved ideas',
    evaluateAnother: 'Evaluate another idea',
    studioOnlyDetail: 'Enter your idea and get a full evaluation with scores, risks, and suggestions to improve it.',
  },
  pricing: {
    title: 'Choose the right plan for you',
    subtitle: 'All plans include personalized daily ideas',
    upgradeSuccess: 'Upgrade complete!',
    upgradeSuccessBody: 'Your plan has been updated to {plan}.',
    backToIdeas: 'Back to ideas',
    perMonth: '/month',
    perYear: '/year',
    plans: {
      base: {
        name: 'SmartBooks Base',
        price: 'Included',
        cta: 'Continue with Base',
        features: [
          '2 ideas per day',
          '5 saved ideas per month',
          '1 project per month',
          'Basic feasibility',
        ],
      },
      creator: {
        name: 'SmartBooks Creator',
        price: '€4.99/month',
        yearlyNote: 'or €49/year',
        cta: 'Upgrade to Creator',
        features: [
          '5 ideas per day',
          '20 saved ideas per month',
          '2 projects per month',
          'Full analysis',
          'Structures and alternative titles',
          'Differentiation tips',
          'Cover ideas',
          '1 "go back" per day',
        ],
      },
      studio: {
        name: 'SmartBooks Studio',
        price: '€19.99/month',
        yearlyNote: 'or €199/year',
        cta: 'Upgrade to Studio',
        features: [
          'Unlimited ideas',
          'Unlimited saved ideas',
          '5 projects per month',
          'Advanced analysis',
          'Series and collections',
          'Full KDP pack',
          'Evaluate your own ideas',
          'Step-by-step action plan',
          '3 "go back" per day',
        ],
      },
    },
  },
  account: {
    title: 'Your account',
    categoriesTitle: 'Interest categories',
    categoriesHint: 'Select the categories you care about. Daily ideas will be personalized based on your choices.',
    savePreferences: 'Save preferences',
    saving: 'Saving...',
    noCategories: 'No categories selected',
    upgradePlan: 'Upgrade your plan',
    managePlan: 'Manage plan',
    logout: 'Log out',
    changePlan: 'Change plan',
    languageTitle: 'Language',
    languageHint: 'Choose the app language. Italian is the default.',
    languageItalian: 'Italiano',
    languageEnglish: 'English',
  },
  upgrade: {
    title: 'You reached your plan limit',
    body: 'To use {feature}, upgrade to the {plan} plan.',
    seePlans: 'See plans',
    features: {
      saveMoreIdeas: 'save more ideas',
      undo: 'the "go back" feature',
      moreUndo: 'more daily "go back" actions',
      moreIdeasToday: 'view more ideas today',
      unlimitedIdeas: 'unlimited ideas',
      createMoreProjects: 'create more projects',
      submitOwnIdea: 'evaluate your own idea',
    },
  },
  projectSections: {
    title: 'Working title',
    audience: 'Ideal audience',
    promise: 'Booklet promise',
    structure: 'Suggested structure',
    outline: 'Page-by-page outline',
    writingStyle: 'Recommended writing style',
    coverIdeas: 'Cover ideas',
    altTitles: 'Alternative titles',
    differentiation: 'How to differentiate the booklet',
    risks: 'Risks and cautions',
    series: 'Possible series/collection',
    amazon: 'Amazon/KDP description',
    keywords: 'Starter keywords',
    imagePrompts: 'Image/cover prompts',
    actionPlan: 'Step-by-step action plan',
    nextStep: 'Recommended next step',
    nextStepLabel: 'Next step:',
    lockedStudio: 'This feature is available on the Studio plan.',
    lockedCreator: 'This feature is available from the Creator plan.',
    seePlans: 'See plans →',
  },
  categories: {
    childrenStories: "Children's stories",
    educational: 'Educational booklets',
    selfHelp: 'Self-help',
    activities: 'Activities / quizzes',
    business: 'Business / training',
    childrenEmotions: "Children's emotions",
    childrenFinance: 'Financial education for children',
    familyActivities: 'Family activities',
    personalGrowth: 'Personal growth',
    productivity: 'Productivity',
    habits: 'Habits',
    simpleSelfHelp: 'Simple self-help',
    basicBusiness: 'Basic business',
    cooking: 'Cooking and recipes',
    fitness: 'Fitness and wellness',
    travel: 'Travel and adventures',
    art: 'Art and creativity',
    languages: 'Foreign languages',
    technology: 'Simple technology',
    gardening: 'Gardening',
    animals: 'Animals and nature',
    other: 'Other',
  },
};

const dictionaries = { it, en };

export function translate(locale: Locale, key: string, vars?: Vars): string {
  const value = getNested(dictionaries[locale] as Record<string, unknown>, key);
  if (typeof value === 'string') return interpolate(value, vars);
  return key;
}

export function getPotentialLabel(locale: Locale, potential: Potential): string {
  return translate(locale, `potential.${potential}`);
}

export function getDifficultyLabel(locale: Locale, difficulty: Difficulty): string {
  return translate(locale, `difficulty.${difficulty}`);
}

export function getIdeaStatusLabel(locale: Locale, status: IdeaStatus): string {
  return translate(locale, `ideaStatus.${status}`);
}

export function getProjectStatusLabel(locale: Locale, status: ProjectStatus): string {
  return translate(locale, `projectStatus.${status}`);
}

export function getNextPlanName(currentPlan: PlanType): string {
  if (currentPlan === 'base') return 'Creator';
  return 'Studio';
}

export const ACCOUNT_CATEGORY_KEYS = [
  'childrenStories',
  'educational',
  'selfHelp',
  'activities',
  'business',
  'childrenEmotions',
  'childrenFinance',
  'familyActivities',
  'personalGrowth',
  'productivity',
  'habits',
  'simpleSelfHelp',
  'basicBusiness',
  'cooking',
  'fitness',
  'travel',
  'art',
  'languages',
  'technology',
  'gardening',
  'animals',
  'other',
] as const;

export type CategoryKey = (typeof ACCOUNT_CATEGORY_KEYS)[number];

export function getCategoryLabel(locale: Locale, key: CategoryKey): string {
  return translate(locale, `categories.${key}`);
}

export function getCategoryKeyFromLabel(label: string): CategoryKey | null {
  for (const key of ACCOUNT_CATEGORY_KEYS) {
    if (it.categories[key] === label || en.categories[key] === label) return key;
  }
  return null;
}

export function getCategoryLabelFromStored(locale: Locale, stored: string): string {
  const key = getCategoryKeyFromLabel(stored);
  if (key) return getCategoryLabel(locale, key);
  return stored;
}

export const ONBOARDING_CATEGORY_OPTIONS: CategoryKey[] = [
  'childrenStories',
  'educational',
  'selfHelp',
  'activities',
  'business',
  'other',
];

export const YOUR_IDEA_CATEGORY_KEYS: CategoryKey[] = [
  'childrenStories',
  'childrenEmotions',
  'childrenFinance',
  'familyActivities',
  'simpleSelfHelp',
  'personalGrowth',
  'basicBusiness',
  'productivity',
  'habits',
  'educational',
  'other',
];

export function getOnboardingCategoryValue(key: CategoryKey): string {
  return it.categories[key];
}

export function getOnboardingGoalValue(key: keyof typeof it.onboarding.options.goal): string {
  return it.onboarding.options.goal[key];
}

export function getOnboardingLevelValue(key: keyof typeof it.onboarding.options.level): string {
  return it.onboarding.options.level[key];
}

export function getOnboardingTimeValue(key: keyof typeof it.onboarding.options.time): string {
  return it.onboarding.options.time[key];
}

export function getOnboardingGoalLabel(locale: Locale, stored: string): string {
  const entries = Object.entries(it.onboarding.options.goal) as [keyof typeof it.onboarding.options.goal, string][];
  const match = entries.find(([, value]) => value === stored);
  if (match) return translate(locale, `onboarding.options.goal.${match[0]}`);
  return stored;
}

export function getOnboardingLevelLabel(locale: Locale, stored: string): string {
  const entries = Object.entries(it.onboarding.options.level) as [keyof typeof it.onboarding.options.level, string][];
  const match = entries.find(([, value]) => value === stored);
  if (match) return translate(locale, `onboarding.options.level.${match[0]}`);
  return stored;
}

export function getOnboardingTimeLabel(locale: Locale, stored: string): string {
  const entries = Object.entries(it.onboarding.options.time) as [keyof typeof it.onboarding.options.time, string][];
  const match = entries.find(([, value]) => value === stored);
  if (match) return translate(locale, `onboarding.options.time.${match[0]}`);
  return stored;
}
