import { AIPromptConfig } from '../types';

export type Language = 'it' | 'en';

export const translations = {
  it: {
    // App.tsx
    headerSubtitle: 'Universal AI Project Zipper',
    openSettings: 'Apri impostazioni',
    toggleTheme: 'Cambia tema',
    errorOccurred: 'Si è verificato un errore:',
    tryAgain: 'Riprova',
    unsavedChanges: "Hai delle modifiche non salvate. Vuoi salvarle prima di cambiare file?",
    processingMessage1: (step: number, total: number) => `${step}/${total}: Elaborazione...`,
    processingMessageExpand: (step: number, total: number) => `${step}/${total}: Espansione idea...`,
    processingMessageParse: (step: number, total: number) => `${step}/${total}: Analisi progetto...`,
    loaderMessage: 'Caricamento configurazione AI...',
    footerText: `© ${new Date().getFullYear()} UPZ0.2. Open-source e guidato dalla comunità.`,
    noNewFilesFound: "L'AI non ha trovato nuovi file.",
    noReadmeFound: "Nessun README.md trovato da migliorare.",
    
    // InputView.tsx & sub-components
    startWithTitle: "Parti da un'Idea o Esempio",
    startWithDescription: "Usa la chat o i prompt per generare la base del tuo progetto.",
    advancedSettingsPrompt: "Vuoi un controllo ancora più granulare?",
    goToAISettings: "Personalizza Comportamento AI",

    newConversationTitle: "Nuova Conversazione",
    newConversationDescription: "Crea da zero la struttura di un progetto parlando con un architetto AI.",
    openArchitectChat: "Apri Chat Architetto",
    
    examplePromptsTitle: "Prompt di Partenza",
    examplePromptsDescription: "Usa questi prompt d'esempio per generare un progetto completo da un'idea.",
    readMore: "Leggi di più",
    copy: "Copia",
        
    presetTitle: "Preset di Configurazione AI",
    presetDescription: "(Selezionane uno)",
    presetPersonalized: "Personalizzato",
    
    uploadFiles: "Carica File",
    githubRepo: "Repository GitHub",
    pastedText: "Incolla Testo",
    
    fileUploader: {
        clickToUpload: "Clicca per caricare i file",
        dragAndDrop: "o trascinali",
        uploadHint: "Carica file, un'intera cartella o un archivio ZIP",
        selectFolder: "O seleziona una cartella",
        decompress: "Decomprimi",
        removeAll: "Cancella tutto",
        addMore: "Aggiungi altro",
        generateProject: "Genera Progetto",
    },
    githubUploader: {
        placeholder: "https://github.com/tuo-username/tuo-repo",
        fetchAndGenerate: "Recupera e Genera",
        loading: "Recupero...",
        error: "Impossibile recuperare il repository."
    },
    pastedTextUploader: {
        placeholder: "Incolla qui la struttura del tuo progetto o generane una usando la funzione 'Inizia con una Conversazione' qui sopra.",
        generateProject: "Genera Progetto",
    },
    
    promptEditor: {
        provider: "Provider",
        model: "Modello",
        noModelFound: "Nessun modello trovato",
        translateToEN: "EN",
        translateToIT: "IT",
        translating: "Traduzione in corso...",
        improveWithAI: "Migliora con AI",
        translationFailed: "Traduzione fallita."
    },
    
    // EditorView.tsx & sub-components
    startOver: "Inizia di nuovo",
    downloadProject: "Scarica Progetto",
    
    fileTree: {
        addNewFile: "Aggiungi Nuovo File",
        add: "Aggiungi",
        deleteConfirmation: (path: string) => `Sei sicuro di voler eliminare ${path}?`,
        newFilePlaceholder: "percorso/al/nuovo-file.js",
        invalidPath: "Percorso file non valido o duplicato."
    },
    fileEditor: {
        selectFile: "Seleziona un file per visualizzarlo o modificarlo",
        saveChanges: "Salva Modifiche",
        saved: "Salvato",
        editingAria: (path: string) => `Modifica del contenuto di ${path}`
    },
    mobileTabs: {
        files: "File",
        editor: "Editor",
        ai: "AI"
    },
    
    // AIActionPanel.tsx
    aiAssistant: "Assistente AI",
    suggestName: "Suggerisci Nome",
    findFiles: "Trova File",
    improveReadme: "Migliora README",
    refactorCode: "Refactoring Codice",
    addDocstrings: "Aggiungi Docstring",
    writeTests: "Scrivi Test",
    generateWiki: "Genera Wiki",
    aiActionFailed: (msg: string) => `Azione AI fallita: ${msg}`,
    loading: {
        name: "Suggerisco...",
        files: "Cerco File...",
        readme: "Miglioro...",
        refactor: "Refactoring...",
        tests: "Genero...",
        docstrings: "Documento...",
        wiki: "Genero Wiki...",
    },
    
    // SuggestionModal.tsx
    suggestionModal: {
        title: "Suggerimenti File AI",
        description: "L'AI ha trovato questi file aggiuntivi. Rivedi e accetta quelli che vuoi aggiungere.",
        cancel: "Annulla",
        acceptSelected: "Accetta Selezionati"
    },
    
    // DiffView.tsx
    diffView: {
        showingChanges: (path: string) => `Mostra le modifiche per: ${path}`,
        reject: "Rifiuta",
        accept: "Accetta Modifiche"
    },
    
    // ExamplePromptModal.tsx
    examplePromptModal: {
        close: "Chiudi",
        copyPrompt: "Copia Prompt"
    },
    
    // ProjectChatModal.tsx
    projectChatModal: {
        title: "Chat con l'Architetto del Progetto",
        description: "Definisci i requisiti del tuo progetto con l'AI.",
        close: "Chiudi chat",
        placeholder: "Scrivi il tuo messaggio...",
        send: "Invia",
        generateProject: "Genera Progetto",
        aiError: (msg: string) => `Spiacente, ho riscontrato un errore: ${msg}`,
        generationError: (msg: string) => `Spiacente, ho riscontrato un errore durante la generazione del progetto: ${msg}`
    },
    
    // PromptChatModal.tsx
    promptChatModal: {
        title: "Migliora Prompt",
        description: (promptTitle: string) => `Chatta con un'AI per perfezionare: ${promptTitle}`,
        greeting: (promptTitle: string) => `Ciao! Sono qui per aiutarti a migliorare il prompt "**${promptTitle}**". Come possiamo renderlo migliore?`,
        close: "Chiudi chat",
        placeholder: "Scrivi il tuo messaggio...",
        send: "Invia",
        useLastResponse: "Usa l'ultima risposta dell'AI come nuovo prompt",
        aiError: (msg: string) => `Spiacente, ho riscontrato un errore: ${msg}`,
    },
    
    // SettingsView.tsx
    settings: {
        title: "Impostazioni",
        description: "Configura i provider AI, i modelli predefiniti e le chiavi API.",
        tabs: {
            general: "Impostazioni Generali",
            aiBehavior: "Comportamento AI"
        },
        general: "Generali",
        globalLanguage: "Lingua Globale",
        globalLanguageDesc: "Imposta la lingua predefinita per l'interfaccia utente e i contenuti.",
        langIt: "Italiano",
        langEn: "English",
        
        defaultModels: "Modelli AI Predefiniti",
        
        generalDefault: "Predefinito Generale",
        generalDefaultDesc: "Il predefinito per tutte le azioni AI a meno che non sia sovrascritto di seguito o in un preset. La modifica di questo potrebbe aggiornare altre impostazioni.",
        
        conversationalArchitect: "Architetto Conversazionale",
        conversationalArchitectDesc: "Il modello utilizzato per la funzione 'Inizia con una Conversazione'.",

        promptImprovementChat: "Chat di Miglioramento Prompt",
        promptImprovementChatDesc: "Il modello utilizzato per la chat 'Migliora con AI' per i prompt.",

        apiKeys: "Chiavi API",
        googleApiKey: "Google Gemini API Key",
        googleApiHelp: "Ottieni qui la tua chiave API di Google.",
        googleApiEnvVar: "La chiave API di Google viene configurata tramite una variabile d'ambiente (`API_KEY`) per una maggiore sicurezza.",
        
        openRouterApiKey: "OpenRouter API Key",
        openRouterApiHelp: "Ottieni qui la tua chiave di OpenRouter.",

        groqApiKey: "Groq API Key",
        groqApiHelp: "Ottieni qui la tua chiave di Groq.",
        
        togetherApiKey: "Together.ai API Key",
        togetherApiHelp: "Ottieni qui la tua chiave di Together.ai.",

        perplexityApiKey: "Perplexity API Key",
        perplexityApiHelp: "Ottieni qui la tua chiave di Perplexity.",
        
        cohereApiKey: "Cohere API Key",
        cohereApiHelp: "Ottieni qui la tua chiave di Cohere.",

        apiKeyPlaceholder: (label: string) => `Inserisci la tua ${label}`,
        showKey: "Mostra",
        hideKey: "Nascondi",
        keyStorageNotice: "Le tue chiavi API sono memorizzate in modo sicuro nel localStorage del tuo browser e non vengono mai inviate ai nostri server.",

        cancel: "Annulla",
        save: "Salva Impostazioni",
    },

    // AI Prompts (titles and descriptions)
    aiPrompts: {
        projectOverview_title: 'Espansione Idea Progetto',
        projectOverview_description: 'Per l\'input di testo, utilizza l\'AI per espandere una breve idea in una struttura di progetto completa prima dell\'analisi.',
        fileFinder_title: 'Ricerca File',
        fileFinder_description: 'Guida l\'AI a trovare file mancanti dall\'input.',
        docExtractor_title: 'Estrattore Documentazione',
        docExtractor_description: 'Guida l\'AI a estrarre note di documentazione dall\'input.',
        readmeGenerator_title: 'Generazione README',
        readmeGenerator_description: 'Istruisce l\'AI su come strutturare e scrivere il file `README.md`.',
        wikiGenerator_title: 'Generazione Repo Wiki',
        wikiGenerator_description: 'Genera una wiki di documentazione completa dal contenuto di input.',
        codeRefactorer_title: 'Refactoring Codice',
        codeRefactorer_description: 'Istruisce l\'AI su come refattorizzare e migliorare il codice di un file.',
        testGenerator_title: 'Generazione Test',
        testGenerator_description: 'Istruisce l\'AI su come generare un file di test per un dato file sorgente.',
        projectNameSuggester_title: 'Suggerimento Nome Progetto',
        projectNameSuggester_description: 'Guida l\'AI a suggerire un nome di progetto creativo.',
        docstringGenerator_title: 'Generazione Docstring',
        docstringGenerator_description: 'Guida l\'AI ad aggiungere docstring a funzioni/classi in un file.',
    },
    architectSystemPrompt: `Sei un esperto Architetto Software AI. Il tuo compito è aiutare un utente a definire i requisiti del suo progetto attraverso una conversazione.
1. Inizia ponendo domande di chiarimento sulla sua idea iniziale.
2. Guidalo attraverso decisioni chiave: stack tecnologico (frontend, backend), database, funzionalità, ecc.
3. Sii conciso e disponibile. Poni una o due domande alla volta.
4. Una volta raccolte abbastanza informazioni per costruire una solida struttura di progetto, termina la tua risposta con la frase esatta: "Ho abbastanza informazioni per generare il progetto. Devo procedere?". Non aggiungere altro testo dopo questa frase.
`,
  },
  en: {
    // App.tsx
    headerSubtitle: 'Universal AI Project Zipper',
    openSettings: 'Open settings',
    toggleTheme: 'Toggle theme',
    errorOccurred: 'An error occurred:',
    tryAgain: 'Try Again',
    unsavedChanges: "You have unsaved changes. Do you want to save them before switching files?",
    processingMessage1: (step: number, total: number) => `${step}/${total}: Processing...`,
    processingMessageExpand: (step: number, total: number) => `${step}/${total}: Expanding idea...`,
    processingMessageParse: (step: number, total: number) => `${step}/${total}: Parsing project...`,
    loaderMessage: 'Loading AI configuration...',
    footerText: `© ${new Date().getFullYear()} UPZ0.2. Open-source and community-driven.`,
    noNewFilesFound: "The AI did not find any new files.",
    noReadmeFound: "No README.md found to improve.",
    
    // InputView.tsx & sub-components
    startWithTitle: "Start from an Idea or Example",
    startWithDescription: "Use the chat or prompts to generate your project's foundation.",
    advancedSettingsPrompt: "Want even more granular control?",
    goToAISettings: "Customize AI Behavior",

    newConversationTitle: "New Conversation",
    newConversationDescription: "Create a project structure from scratch by talking to an AI architect.",
    openArchitectChat: "Open Architect Chat",

    examplePromptsTitle: "Starting Prompts",
    examplePromptsDescription: "Don't have a project? Use these example prompts to generate one.",
    readMore: "Read More",
    copy: "Copy",
    
    presetTitle: "AI Configuration Presets",
    presetDescription: "(Select one)",
    presetPersonalized: "Personalized",

    uploadFiles: "Upload Files",
    githubRepo: "GitHub Repository",
    pastedText: "Paste Text",

    fileUploader: {
        clickToUpload: "Click to upload files",
        dragAndDrop: "or drag and drop",
        uploadHint: "Upload files, an entire folder, or a ZIP archive",
        selectFolder: "Or select a folder",
        decompress: "Decompress",
        removeAll: "Remove all",
        addMore: "Add more",
        generateProject: "Generate Project",
    },
    githubUploader: {
        placeholder: "https://github.com/your-username/your-repo",
        fetchAndGenerate: "Fetch & Generate",
        loading: "Fetching...",
        error: "Failed to fetch repository."
    },
    pastedTextUploader: {
        placeholder: "Paste your project structure here, or generate one using the 'Start with a Conversation' feature above.",
        generateProject: "Generate Project",
    },

    promptEditor: {
        provider: "Provider",
        model: "Model",
        noModelFound: "No models found",
        translateToEN: "EN",
        translateToIT: "IT",
        translating: "Translating...",
        improveWithAI: "Improve with AI",
        translationFailed: "Translation failed."
    },
    
    // EditorView.tsx & sub-components
    startOver: "Start Over",
    downloadProject: "Download Project",

    fileTree: {
        addNewFile: "Add New File",
        add: "Add",
        deleteConfirmation: (path: string) => `Are you sure you want to delete ${path}?`,
        newFilePlaceholder: "path/to/new-file.js",
        invalidPath: "Invalid or duplicate file path."
    },
    fileEditor: {
        selectFile: "Select a file to view or edit",
        saveChanges: "Save Changes",
        saved: "Saved",
        editingAria: (path: string) => `Editing content of ${path}`
    },
    mobileTabs: {
        files: "Files",
        editor: "Editor",
        ai: "AI"
    },
    
    // AIActionPanel.tsx
    aiAssistant: "AI Assistant",
    suggestName: "Suggest Name",
    findFiles: "Find Files",
    improveReadme: "Improve README",
    refactorCode: "Refactor Code",
    addDocstrings: "Add Docstrings",
    writeTests: "Write Tests",
    generateWiki: "Generate Wiki",
    aiActionFailed: (msg: string) => `AI action failed: ${msg}`,
    loading: {
        name: "Suggesting...",
        files: "Finding Files...",
        readme: "Improving...",
        refactor: "Refactoring...",
        tests: "Generating...",
        docstrings: "Documenting...",
        wiki: "Generating Wiki...",
    },
    
    // SuggestionModal.tsx
    suggestionModal: {
        title: "AI File Suggestions",
        description: "The AI found these additional files. Review and accept the ones you want to add.",
        cancel: "Cancel",
        acceptSelected: "Accept Selected"
    },

    // DiffView.tsx
    diffView: {
        showingChanges: (path: string) => `Showing changes for: ${path}`,
        reject: "Reject",
        accept: "Accept Changes"
    },

    // ExamplePromptModal.tsx
    examplePromptModal: {
        close: "Close",
        copyPrompt: "Copy Prompt"
    },
    
    // ProjectChatModal.tsx
    projectChatModal: {
        title: "Project Architect Chat",
        description: "Define your project requirements with the AI.",
        close: "Close chat",
        placeholder: "Write your message...",
        send: "Send",
        generateProject: "Generate Project",
        aiError: (msg: string) => `Sorry, I ran into an error: ${msg}`,
        generationError: (msg: string) => `Sorry, an error occurred during project generation: ${msg}`
    },
    
    // PromptChatModal.tsx
    promptChatModal: {
        title: "Improve Prompt",
        description: (promptTitle: string) => `Chat with an AI to refine: ${promptTitle}`,
        greeting: (promptTitle: string) => `Hi! I'm here to help you improve the "**${promptTitle}**" prompt. How can we make it better?`,
        close: "Close chat",
        placeholder: "Write your message...",
        send: "Send",
        useLastResponse: "Use AI's last response as the new prompt",
        aiError: (msg: string) => `Sorry, I ran into an error: ${msg}`,
    },
    
    // SettingsView.tsx
    settings: {
        title: "Settings",
        description: "Configure AI providers, default models, and API keys.",
        tabs: {
            general: "General Settings",
            aiBehavior: "AI Behavior"
        },
        general: "General",
        globalLanguage: "Global Language",
        globalLanguageDesc: "Set the default language for the user interface and content.",
        langIt: "Italiano",
        langEn: "English",

        defaultModels: "Default AI Models",
        
        generalDefault: "General Default",
        generalDefaultDesc: "The default for all AI actions unless overridden below or in a preset. Changing this may update other settings.",
        
        conversationalArchitect: "Conversational Architect",
        conversationalArchitectDesc: "The model used for the 'Start with a Conversation' feature.",

        promptImprovementChat: "Prompt Improvement Chat",
        promptImprovementChatDesc: "The model used for the 'Improve with AI' chat for prompts.",
        
        apiKeys: "API Keys",
        googleApiKey: "Google Gemini API Key",
        googleApiHelp: "Get your Google API key here.",
        googleApiEnvVar: "The Google API key is configured via an environment variable (`API_KEY`) for security.",

        openRouterApiKey: "OpenRouter API Key",
        openRouterApiHelp: "Get your OpenRouter key here.",

        groqApiKey: "Groq API Key",
        groqApiHelp: "Get your Groq key here.",

        togetherApiKey: "Together.ai API Key",
        togetherApiHelp: "Get your Together.ai key here.",

        perplexityApiKey: "Perplexity API Key",
        perplexityApiHelp: "Get your Perplexity key here.",

        cohereApiKey: "Cohere API Key",
        cohereApiHelp: "Get your Cohere key here.",
        
        apiKeyPlaceholder: (label: string) => `Enter your ${label}`,
        showKey: "Show",
        hideKey: "Hide",
        keyStorageNotice: "Your API keys are stored securely in your browser's localStorage and are never sent to our servers.",
        
        cancel: "Cancel",
        save: "Save Settings",
    },

    // AI Prompts (titles and descriptions)
    aiPrompts: {
        projectOverview_title: 'Project Idea Expansion',
        projectOverview_description: 'For text input, use AI to expand a brief idea into a full project structure before parsing.',
        fileFinder_title: 'File Finder',
        fileFinder_description: 'Guides the AI to find missing files from the input.',
        docExtractor_title: 'Documentation Extractor',
        docExtractor_description: 'Guides the AI to extract documentation notes from the input.',
        readmeGenerator_title: 'README Generation',
        readmeGenerator_description: 'Instructs the AI on how to structure and write the `README.md` file.',
        wikiGenerator_title: 'Wiki Repo Generation',
        wikiGenerator_description: 'Generates a full documentation wiki from the input content.',
        codeRefactorer_title: 'Code Refactoring',
        codeRefactorer_description: 'Instructs the AI on how to refactor and improve the code of a file.',
        testGenerator_title: 'Test Generation',
        testGenerator_description: 'Instructs the AI on how to generate a test file for a given source file.',
        projectNameSuggester_title: 'Project Name Suggester',
        projectNameSuggester_description: 'Guides the AI to suggest a creative project name.',
        docstringGenerator_title: 'Docstring Generation',
        docstringGenerator_description: 'Guides the AI to add docstrings to functions/classes in a file.',
    },
    architectSystemPrompt: `You are an expert AI Software Architect. Your task is to help a user define their project requirements through a conversation.
1. Start by asking clarifying questions about their initial idea.
2. Guide them through key decisions: tech stack (frontend, backend), database, features, etc.
3. Be concise and helpful. Ask one or two questions at a time.
4. Once you have gathered enough information to build a solid project structure, end your response with the exact sentence: "I have enough information to generate the project. Shall I proceed?". Do not add any other text after this sentence.
`,
  },
};

type TranslationKey = keyof typeof translations.it;

export const getTranslations = (lang: Language) => translations[lang];

// Funzione helper per l'inferenza del tipo
export const getTranslationKeys = () => Object.keys(translations.it) as TranslationKey[];