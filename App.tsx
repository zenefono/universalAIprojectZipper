import React, { useState, useCallback, useEffect } from 'react';
import { ParsedFile, AIPromptConfig, AISuggestion, FileUploadRequest, EditablePrompt, ChatMessage } from './types';
import { processInputFiles, processAndParse, suggestProjectName, expandProjectIdea, parseWithRegex } from './services/projectParser';
import { generateReadme } from './services/documentationService';
import { generateWiki } from './services/wikiGenerationService';
import { translateText } from './services/translationService';
import { addDocstringsToFile } from './services/docstringService';
import { generateTestsForFile } from './services/testGenerationService';
import { refactorCode } from './services/codeRefactorService';
import { useAppContext } from './contexts/AppContext';
import { InputView } from './components/InputView';
import { EditorView } from './components/EditorView';
import { SettingsView } from './components/SettingsView';
import { SunIcon, MoonIcon, LogoIcon, SettingsIcon } from './components/icons';
import { PromptChatModal } from './components/PromptChatModal';
import { ProjectChatModal } from './components/ProjectChatModal';

/**
 * @file Il componente radice dell'applicazione che gestisce lo stato principale e la logica di navigazione.
 * @module App
 */

type Theme = 'light' | 'dark';
type AppStep = 'input' | 'processing' | 'editor' | 'settings';
export type InputMode = 'upload' | 'github' | 'text';
export type SettingsTab = 'general' | 'ai';

/**
 * @interface DiffData
 * Rappresenta i dati necessari per visualizzare una diff tra due versioni di un file.
 * @property {string} path - Il percorso del file.
 * @property {string} original - Il contenuto originale del file.
 * @property {string} modified - Il contenuto modificato suggerito.
 */
interface DiffData {
    path: string;
    original: string;
    modified: string;
}

/**
 * Il componente principale e punto di ingresso dell'applicazione.
 *
 * @returns {JSX.Element} Il componente App renderizzato.
 */
const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('dark');
  const [appStep, setAppStep] = useState<AppStep>('input');
  
  // Stato specifico del flusso dell'applicazione
  const [processingMessage, setProcessingMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [initialSettingsTab, setInitialSettingsTab] = useState<SettingsTab>('general');
  
  // Stato relativo all'editor
  const [parsedFiles, setParsedFiles] = useState<ParsedFile[]>([]);
  const [selectedFilePath, setSelectedFilePath] = useState<string | null>(null);
  const [editorContent, setEditorContent] = useState('');
  const [isEditorDirty, setIsEditorDirty] = useState(false);
  const [projectName, setProjectName] = useState('UPZ-Project');
  const [fullInputContent, setFullInputContent] = useState<string>('');
  
  // Stato per le azioni e le modali AI
  const [suggestions, setSuggestions] = useState<AISuggestion[]>([]);
  const [isSuggestionModalOpen, setIsSuggestionModalOpen] = useState(false);
  const [diffData, setDiffData] = useState<DiffData | null>(null);
  const [translating, setTranslating] = useState<keyof AIPromptConfig | null>(null);
  const [promptToImprove, setPromptToImprove] = useState<EditablePrompt | null>(null);
  const [isPromptChatOpen, setIsPromptChatOpen] = useState(false);
  
  // Stato per la chat di architettura del progetto
  const [isProjectChatOpen, setIsProjectChatOpen] = useState(false);
  const [projectChatMessages, setProjectChatMessages] = useState<ChatMessage[]>([]);
  
  // Stato per l'input di testo, per persistere tra le viste
  const [pastedText, setPastedText] = useState('');
  const [inputMode, setInputMode] = useState<InputMode>('upload');

  const {
      appSettings,
      aiConfig,
      isLoadingSettings,
      handlePromptChange,
      t,
  } = useAppContext();

  // --- GESTIONE TEMA E IMPOSTAZIONI ---
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    const userPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (userPrefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
  }, []);

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  const handleOpenSettings = (tab: SettingsTab = 'general') => {
      setInitialSettingsTab(tab);
      setAppStep('settings');
  };

  // --- GESTIONE DELLO STATO E NAVIGAZIONE ---
  const isProcessing = appStep === 'processing';

  const clearState = useCallback(() => {
    setError(null);
    setParsedFiles([]);
    setSelectedFilePath(null);
    setAppStep('input');
    setProjectName('UPZ-Project');
    setFullInputContent('');
    setDiffData(null);
    setProjectChatMessages([]);
    setPastedText('');
  }, []);

  const handleFileSelect = (path: string | null) => {
    if (isEditorDirty && selectedFilePath && selectedFilePath !== path) {
        if (confirm(t('unsavedChanges'))) {
            const fileToSave = parsedFiles.find(f => f.path === selectedFilePath);
            if(fileToSave) {
                handleSaveFile(fileToSave.path, editorContent);
            }
        }
    }
    setSelectedFilePath(path);
    const newFile = parsedFiles.find(f => f.path === path);
    setEditorContent(newFile?.content || '');
    setIsEditorDirty(false);
  };
  
  const handleSaveFile = (path: string, content: string) => {
    setParsedFiles(current => current.map(f => (f.path === path ? { ...f, content } : f)));
    setIsEditorDirty(false);
  };
  
  const handleImprovePromptRequest = (promptId: keyof AIPromptConfig) => {
    setPromptToImprove(aiConfig[promptId]);
    setIsPromptChatOpen(true);
  };

  const handleSaveImprovedPrompt = (id: keyof AIPromptConfig, newContent: string) => {
    handlePromptChange(id, newContent);
    setIsPromptChatOpen(false);
    setPromptToImprove(null);
  };

  // --- ELABORAZIONE PRINCIPALE ---
  const runProjectGeneration = useCallback(async (content: string, isExpanded: boolean) => {
    setFullInputContent(content);

    const parseMessage = isExpanded ? t('processingMessageParse', 2, 2) : t('processingMessageParse', 2, 2);
    setProcessingMessage(parseMessage);
    const { files: parsed, documentationNotes } = await processAndParse(appSettings, content, aiConfig);
    if (parsed.length === 0) throw new Error("Could not parse any files. Check input format or AI expansion result.");
    
    let finalFiles = [...parsed];
    if (aiConfig.readmeGenerator.enabled) {
        const readmeContent = await generateReadme(appSettings, aiConfig.readmeGenerator, projectName, content, documentationNotes);
        const readmeIndex = finalFiles.findIndex(f => f.path.toLowerCase() === 'readme.md');
        if (readmeIndex > -1) {
            finalFiles[readmeIndex].content = readmeContent;
        } else {
            finalFiles.unshift({ path: 'README.md', content: readmeContent });
        }
    }

    setParsedFiles(finalFiles);
    handleFileSelect(finalFiles[0]?.path || null);
    setAppStep('editor');
  }, [aiConfig, appSettings, projectName, t]);

  const handleProcessInput = useCallback(async (input: string | FileUploadRequest[]) => {
    setError(null);
    setAppStep('processing');
    let content = '';
    const useProjectOverview = typeof input === 'string' && aiConfig.projectOverview.enabled;

    try {
        if (typeof input === 'string') {
            content = input;
            if (useProjectOverview) {
                setProcessingMessage(t('processingMessageExpand', 1, 2));
                content = await expandProjectIdea(appSettings, aiConfig.projectOverview, content);
            } else {
                setProcessingMessage(t('processingMessage1', 1, 2));
            }
        } else {
            setProcessingMessage(t('processingMessage1', 1, 2));
            content = await processInputFiles(input);
        }
        await runProjectGeneration(content, useProjectOverview);
    } catch (err: any) {
        setError(err.message || 'An unexpected error occurred.');
        setAppStep('input');
    } finally {
        setProcessingMessage(null);
    }
  }, [aiConfig.projectOverview, appSettings, runProjectGeneration, t]);
  
  const handleConversationComplete = (generatedText: string) => {
      setIsProjectChatOpen(false);
      setPastedText(generatedText);
      setInputMode('text');
  };
  
  // --- AZIONI AI SU RICHIESTA ---
  const handleSuggestName = async () => {
      const newName = await suggestProjectName(appSettings, aiConfig.projectNameSuggester, fullInputContent);
      setProjectName(newName);
  };
  
  const handleFindFiles = async () => {
      const parsedPaths = JSON.stringify(parsedFiles.map(f => f.path));
      const { files: additionalFiles } = await processAndParse(appSettings, fullInputContent, { ...aiConfig, docExtractor: { ...aiConfig.docExtractor, enabled: false}, fileFinder: { ...aiConfig.fileFinder, enabled: true }});
      const newSuggestions = additionalFiles
        .filter(file => !parsedFiles.some(pf => pf.path === file.path))
        .map((file, index) => ({ ...file, id: `${file.path}-${index}`, type: 'file', accepted: true } as AISuggestion));
      if (newSuggestions.length > 0) {
        setSuggestions(newSuggestions);
        setIsSuggestionModalOpen(true);
      } else {
        alert(t('noNewFilesFound'));
      }
  };

  const handleGenerateWiki = async () => {
    const wikiContent = await generateWiki(appSettings, aiConfig.wikiGenerator, projectName, fullInputContent);
    const newWikiFiles = parseWithRegex(wikiContent);
    const newSuggestions = newWikiFiles
        .filter(file => !parsedFiles.some(pf => pf.path === file.path))
        .map((file, index) => ({ ...file, id: `wiki-${file.path}-${index}`, type: 'file', accepted: true } as AISuggestion));
    if (newSuggestions.length > 0) {
        setSuggestions(newSuggestions);
        setIsSuggestionModalOpen(true);
      } else {
        alert(t('noNewFilesFound')); // Or a more specific message
      }
  };
  
  const handleGenerateTests = async (filePath: string) => {
      const sourceFile = parsedFiles.find(f => f.path === filePath);
      if (!sourceFile) return null;
      const testFile = await generateTestsForFile(appSettings, aiConfig.testGenerator, sourceFile);
      if (testFile) {
        setParsedFiles(prev => [...prev, testFile]);
        handleFileSelect(testFile.path);
      }
      return testFile;
  };
  
  const handleImproveReadme = async () => {
    const readmeFile = parsedFiles.find(f => f.path.toLowerCase() === 'readme.md');
    if (!readmeFile) {
        alert(t('noReadmeFound'));
        return;
    }
    const originalContent = readmeFile.content;
    const { documentationNotes } = await processAndParse(appSettings, fullInputContent, { ...aiConfig, readmeGenerator: { ...aiConfig.readmeGenerator, enabled: false }});
    const newContent = await generateReadme(appSettings, aiConfig.readmeGenerator, projectName, fullInputContent, documentationNotes);
    setDiffData({ path: readmeFile.path, original: originalContent, modified: newContent });

    if (selectedFilePath?.toLowerCase() !== 'readme.md') {
        handleFileSelect(readmeFile.path);
    }
  };
  
  const handleRefactorRequest = async () => {
    if (!selectedFilePath) return;
    const originalContent = editorContent;
    const newContent = await refactorCode(appSettings, aiConfig.codeRefactorer, originalContent);
    setDiffData({ path: selectedFilePath, original: originalContent, modified: newContent });
  };
  
  const handleAddDocstrings = async () => {
    if (!selectedFilePath) return;
    const originalContent = editorContent;
    const newContent = await addDocstringsToFile(appSettings, aiConfig.docstringGenerator, originalContent);
    setDiffData({ path: selectedFilePath, original: originalContent, modified: newContent });
  };

  const handleTranslate = async (promptType: keyof AIPromptConfig, targetLanguage: 'Italian' | 'English') => {
    setTranslating(promptType);
    try {
        const promptToTranslate = aiConfig[promptType].content;
        const translated = await translateText(appSettings, aiConfig[promptType], promptToTranslate, targetLanguage);
        handlePromptChange(promptType, translated);
    } catch (e) {
        alert(t('promptEditor.translationFailed'));
    } finally {
        setTranslating(null);
    }
  };
  
  const handleAcceptDiff = (path: string, content: string) => {
      handleSaveFile(path, content);
      if (selectedFilePath === path) {
          setEditorContent(content);
      }
      setDiffData(null);
  };

  const renderContent = () => {
    if (isLoadingSettings) {
       return (
        <div className="flex items-center justify-center h-[60vh]">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-accent dark:border-dark-accent"></div>
        </div>
      );
    }
    if (isProcessing) {
      return (
        <div className="flex items-center justify-center flex-col text-center p-8 h-[60vh]">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-accent dark:border-dark-accent"></div>
          <p className="mt-4 text-lg font-semibold">{processingMessage}</p>
        </div>
      );
    }
    if (appStep === 'editor') {
      return (
        <EditorView
          projectName={projectName}
          setProjectName={setProjectName}
          parsedFiles={parsedFiles}
          setParsedFiles={setParsedFiles}
          selectedFilePath={selectedFilePath}
          onFileSelect={handleFileSelect}
          onStartOver={clearState}
          onRefactorRequest={handleRefactorRequest}
          onSuggestName={handleSuggestName}
          onFindFiles={handleFindFiles}
          onGenerateTests={handleGenerateTests}
          onImproveReadme={handleImproveReadme}
          onAddDocstrings={handleAddDocstrings}
          onGenerateWiki={handleGenerateWiki}
          suggestions={suggestions}
          setSuggestions={setSuggestions}
          isSuggestionModalOpen={isSuggestionModalOpen}
          setIsSuggestionModalOpen={setIsSuggestionModalOpen}
          editorContent={editorContent}
          setEditorContent={setEditorContent}
          isEditorDirty={isEditorDirty}
          setIsEditorDirty={setIsEditorDirty}
          diffData={diffData}
          onAcceptDiff={handleAcceptDiff}
          onRejectDiff={() => setDiffData(null)}
        />
      );
    }
    return (
      <div className="w-full flex flex-col items-center space-y-8">
        <InputView
          onProcessInput={handleProcessInput}
          onStartScaffoldingChat={() => setIsProjectChatOpen(true)}
          onGoToAISettings={() => handleOpenSettings('ai')}
          pastedText={pastedText}
          setPastedText={setPastedText}
          inputMode={inputMode}
          setInputMode={setInputMode}
        />
        {error && (
          <div className="w-full mt-6 p-4 bg-danger-bg border border-danger rounded-lg text-danger-text dark:bg-dark-danger-bg dark:border-dark-danger dark:text-dark-primary-text text-center">
            <p className="font-bold">{t('errorOccurred')}</p>
            <p>{error}</p>
            <button onClick={() => { setError(null); if (appStep !== 'input') clearState(); }} className="mt-4 px-4 py-2 bg-danger hover:opacity-80 text-white rounded-lg transition-opacity">
              {t('tryAgain')}
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-8">
      <SettingsView 
        isOpen={appStep === 'settings'} 
        onClose={() => { setAppStep('input'); setInitialSettingsTab('general'); }}
        initialTab={initialSettingsTab}
        translating={translating}
        onTranslate={handleTranslate}
        onImprovePromptRequest={handleImprovePromptRequest}
      />
      
      <PromptChatModal
        isOpen={isPromptChatOpen}
        onClose={() => setIsPromptChatOpen(false)}
        promptToImprove={promptToImprove}
        onSavePrompt={handleSaveImprovedPrompt}
      />
      
      <ProjectChatModal
          isOpen={isProjectChatOpen}
          onClose={() => setIsProjectChatOpen(false)}
          onComplete={handleConversationComplete}
          messages={projectChatMessages}
          setMessages={setProjectChatMessages}
      />

      <header className="w-full max-w-7xl flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
              <LogoIcon className="h-16 w-16 sm:h-20 sm:w-20" />
              <div className="text-left">
                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary-text dark:text-dark-primary-text">UPZ<span className="text-accent dark:text-dark-accent">AI</span><sup className="font-light text-lg sm:text-xl -top-2">0.2</sup></h1>
                  <p className="mt-1 text-md text-secondary-text dark:text-dark-secondary-text">{t('headerSubtitle')}</p>
              </div>
          </div>
          <div className="flex items-center gap-2">
              {appStep !== 'processing' && appStep !== 'editor' && (
                  <button onClick={() => handleOpenSettings('general')} className="p-2 rounded-full bg-secondary dark:bg-dark-secondary text-secondary-text dark:text-dark-secondary-text hover:bg-tertiary dark:hover:bg-dark-tertiary transition-colors" aria-label={t('openSettings')}>
                      <SettingsIcon />
                  </button>
              )}
              <button onClick={toggleTheme} className="p-2 rounded-full bg-secondary dark:bg-dark-secondary text-secondary-text dark:text-dark-secondary-text hover:bg-tertiary dark:hover:bg-dark-tertiary transition-colors" aria-label={t('toggleTheme')}>
                  {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </button>
          </div>
      </header>

      <main className="w-full max-w-7xl flex flex-col items-center">
        {renderContent()}
      </main>
      
      <footer className="mt-12 text-center text-secondary-text dark:text-dark-secondary-text text-sm">
        <p>{t('footerText')}</p>
      </footer>
    </div>
  );
};

export default App;