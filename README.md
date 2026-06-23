# SmartBooks Ideas

MVP per aiutare i clienti SmartBooks a trovare idee per libretti, capire perché hanno potenziale e trasformarle in progetti strutturati.

## Stack

- **Frontend:** Next.js 15 + React 19
- **Styling:** Tailwind CSS
- **Backend/Database:** Supabase
- **Auth:** Supabase Auth
- **Payments:** Stripe (struttura mock per MVP)
- **AI:** Funzioni mock (predisposte per OpenAI)

## Setup

### 1. Installa le dipendenze

```bash
npm install
```

### 2. Configura Supabase (opzionale per demo)

Crea un progetto su [supabase.com](https://supabase.com) e copia le credenziali nel file `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Poi esegui lo schema SQL in `supabase/schema.sql` nell'editor SQL di Supabase.

**Nota:** L'app funziona anche senza Supabase in modalità demo con dati locali.

### 3. Avvia il server di sviluppo

```bash
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000).

## Piani

| | Base | Creator | Studio |
|---|---|---|---|
| Prezzo | Incluso | €4,99/mese | €19,99/mese |
| Idee/giorno | 2 | 5 | Illimitate |
| Idee salvate | 10 | 50 | Illimitate |
| Progetti/mese | 1 | 5 | 20 |

## Struttura progetto

```
src/
├── app/                  # Pages (Next.js App Router)
│   ├── login/            # Login / Registrazione
│   ├── onboarding/       # Onboarding utente
│   ├── idee/             # Home - Idee di oggi
│   │   └── [id]/         # Dettaglio idea
│   ├── crea-progetto/
│   │   └── [ideaId]/     # Generazione progetto
│   ├── progetti/         # I miei progetti
│   ├── la-tua-idea/      # Carica una tua idea (Studio)
│   ├── pricing/          # Piani e upgrade
│   └── account/          # Account utente
├── components/           # Componenti UI riutilizzabili
├── contexts/             # React Context (Auth)
├── data/                 # Seed data
└── lib/                  # Utilities, types, config
```
