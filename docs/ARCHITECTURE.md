# Architettura dell'Applicazione

Questo documento fornisce una panoramica di alto livello dell'architettura dell'applicazione UPZ0.2. È destinato agli sviluppatori che desiderano contribuire al progetto.

## Principi Fondamentali

- **Zero Build-Step**: L'applicazione è progettata per funzionare direttamente nel browser senza una fase di transpiling o bundling. Utilizza ES Modules nativi tramite un `importmap` in `index.html`.
- **UI Basata su Componenti**: L'interfaccia utente è costruita con React.
- **Logica Orientata ai Servizi**: La logica di business, le chiamate API e le trasformazioni complesse dei dati sono incapsulate in uno strato di `services`, mantenendo i componenti snelli.
- **Gestione Centralizzata dello Stato**: Lo stato globale dell'applicazione (come le impostazioni e le configurazioni AI) è gestito tramite React Context per evitare il prop-drilling e fornire un'unica fonte di verità.

## Struttura delle Directory

```
/
├── components/         # Componenti React per l'interfaccia utente
│   ├── common/         # Componenti comuni e riutilizzabili (es. bottoni, modali)
│   └── ...             # Componenti specifici delle funzionalità (EditorView, InputView, ecc.)
├── contexts/           # Provider di React Context per lo stato globale
├── services/           # Logica di business e client API di terze parti
│   └── i18n.ts         # Servizio di internazionalizzazione
├── docs/               # Documentazione del progetto (inclusi esempi di deploy)
├── .github/            # File specifici di GitHub (template per issue/PR)
├── index.html          # Il punto di ingresso HTML principale
├── index.tsx           # Il punto di ingresso principale dell'applicazione React
├── types.ts            # Definizioni globali dei tipi TypeScript
├── metadata.json       # Metadati dell'applicazione per l'ambiente host
└── ...                 # Altri file di configurazione (LICENSE, .gitignore, ecc.)
```

## Flusso Dati Principale (Generazione Progetto)

1.  **Input Utente** (`components/InputView.tsx`): L'utente fornisce input tramite upload, GitHub, testo o chat. Seleziona anche un preset di configurazione AI.
2.  **Orchestrazione** (`App.tsx`): Il componente `App` riceve l'input. Chiama i servizi appropriati per elaborarlo (es. `processInputFiles` o `expandProjectIdea`).
3.  **Analisi Progetto** (`services/projectParser.ts`): Questo servizio riceve il contenuto grezzo del progetto. Usa una combinazione di `parseWithRegex` e chiamate AI (tramite `aiClient.ts`) per estrarre una struttura di file (`ParsedFile[]`) e note di documentazione.
4.  **Azioni Aggiuntive** (`App.tsx`): Basandosi sulla configurazione AI (es. `readmeGenerator.enabled`), `App.tsx` chiama altri servizi come `documentationService.ts` per generare file aggiuntivi.
5.  **Renderizzazione Editor** (`components/EditorView.tsx`): Lo stato `parsedFiles` viene passato a `EditorView`, che renderizza l'albero dei file e l'editor.

## Componenti e Servizi Chiave

### `services/aiClient.ts`

- **Scopo**: Il servizio più critico. Agisce come un **adattatore** unificato per tutti i provider AI esterni.
- **Responsabilità**:
  - `performAiGeneration` e `performAiChat` sono le uniche funzioni che comunicano con le API esterne.
  - Traduce una richiesta interna standardizzata (che include le `AppSettings`) nel formato specifico richiesto dall'API di destinazione (es. SDK Google GenAI, API REST compatibile con OpenAI).
  - Centralizza la logica di recupero delle chiavi API (`getApiKeyForProvider`), rimuovendo la duplicazione da altri servizi.
- **Vantaggio**: Questo design rende banale aggiungere nuovi provider AI in futuro, poiché le modifiche sono isolate in questo singolo file.

### `contexts/AppContext.tsx`

- **Scopo**: Fornisce un contenitore di stato globale per `AppSettings` e `AIPromptConfig`.
- **Responsabilità**:
  - Caricamento delle impostazioni da `localStorage` (eccetto la chiave Google, che proviene da `process.env`).
  - Fornire funzioni per aggiornare le impostazioni e le configurazioni AI.
  - Gestire la lingua globale e fornire una funzione di traduzione (`t`).
  - Rendere `modelsByProvider` disponibile a livello globale.

### Altri Servizi

- **`projectParser.ts`**: Gestisce l'elaborazione iniziale dell'input dell'utente.
- **`scaffoldingService.ts`**: Contiene la logica per la chat interattiva con l'architetto AI.
- **`wikiGenerationService.ts`**: Contiene la logica per la nuova funzionalità di generazione di una wiki di documentazione.
- **Altri servizi** (`documentationService.ts`, `codeRefactorService.ts`, ecc.): Ciascuno incapsula un'azione specifica potenziata dall'AI. Sono responsabili della formattazione del prompt, della chiamata a `aiClient.ts` e dell'elaborazione della risposta.

## Esempi di Deployment

Questa sezione fornisce esempi di file di configurazione da copiare e incollare nel tuo progetto per distribuire l'applicazione su varie piattaforme. Poiché si tratta di un'applicazione statica senza fase di build, le configurazioni sono molto semplici.

### Netlify (`netlify.toml`)

Netlify rileverà automaticamente che non c'è un comando di build. Questo file è utile per configurare le regole di reindirizzamento per una Single Page Application (SPA).

```toml
# Esempio di netlify.toml
# Questo file va inserito nella radice del tuo progetto.

# Non è necessario un comando di build per questa app statica
[build]
  command = ""
  publish = "/" # La root del repository è la directory di pubblicazione

# Reindirizza tutte le richieste a index.html per gestire il routing lato client
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Vercel (`vercel.json`)

Simile a Netlify, Vercel ha bisogno di una regola di riscrittura per funzionare correttamente come SPA.

```json
// Esempio di vercel.json
// Questo file va inserito nella radice del tuo progetto.
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Docker (`Dockerfile` e `.dockerignore`)

Questi file ti consentono di containerizzare l'applicazione per distribuirla su servizi come Coolify, AWS, Google Cloud Run, o il tuo server personale.

#### `Dockerfile`

Questo Dockerfile utilizza Nginx per servire i file statici.

```dockerfile
# Esempio di Dockerfile
# Questo file va inserito nella radice del tuo progetto.

# Fase 1: Servizio
# Usa un'immagine Nginx leggera per servire i file statici.
FROM nginx:alpine

# Copia tutti i file dell'applicazione nella directory di servizio di Nginx.
COPY . /usr/share/nginx/html

# Esponi la porta 80.
EXPOSE 80

# Avvia Nginx quando il container parte.
CMD ["nginx", "-g", "daemon off;"]
```

#### `.dockerignore`

Questo file previene che file non necessari vengano inclusi nell'immagine Docker, mantenendola leggera.

```
# Esempio di .dockerignore
# Questo file va inserito nella radice del tuo progetto.

# Ignora tutti i file di configurazione e la documentazione di Git
.git
.gitignore
.github/

# Ignora la documentazione del progetto
docs/

# Ignora i file di configurazione per altre piattaforme e Docker stesso
netlify.toml
vercel.json
README.md
CONTRIBUTING.md
CODE_OF_CONDUCT.md
LICENSE
Dockerfile
docker-compose.yml
```

### Docker Compose (`docker-compose.yml`)

Questo file è utile per lo sviluppo locale o per piattaforme come Coolify che possono usarlo per definire i servizi.

```yaml
# Esempio di docker-compose.yml
# Questo file va inserito nella radice del tuo progetto.

version: '3.8'

services:
  app:
    # Nome dell'immagine da costruire
    image: upz-app
    # Usa il Dockerfile nella directory corrente
    build: .
    ports:
      # Mappa la porta 80 del container alla porta 3000 dell'host
      - "3000:80"
```