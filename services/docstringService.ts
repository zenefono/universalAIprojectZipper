import { performAiGeneration } from './aiClient';
import { AppSettings, EditablePrompt } from '../types';

/**
 * @file Contiene la logica per richiedere l'aggiunta di docstring al codice a un provider AI.
 * @module docstringService
 */

/**
 * Pulisce la risposta dell'AI per estrarre solo il codice.
 * Rimuove i blocchi di codice markdown (es. ```javascript) e taglia gli spazi bianchi.
 * @param {string} rawText - La risposta testuale grezza dall'AI.
 * @returns {string} La stringa di codice pulita.
 */
const cleanAiCodeResponse = (rawText: string): string => {
    const trimmed = rawText.trim();
    const codeBlockRegex = /^```(?:\w+\n)?([\s\S]+)```$/;
    const match = trimmed.match(codeBlockRegex);
    if (match && match[1]) {
        return match[1].trim();
    }
    return trimmed;
};

/**
 * Aggiunge docstring a un pezzo di codice utilizzando il provider AI selezionato.
 * @param {AppSettings} settings - Le impostazioni globali dell'applicazione.
 * @param {EditablePrompt} promptConfig - La configurazione per questo specifico task AI.
 * @param {string} code - Il codice sorgente a cui aggiungere le docstring.
 * @returns {Promise<string>} Una promessa che si risolve nel codice con le docstring aggiunte.
 * @throws Un errore se la chiamata API fallisce o la chiave API è mancante.
 */
export const addDocstringsToFile = async (settings: AppSettings, promptConfig: EditablePrompt, code: string): Promise<string> => {
  if (!code.trim()) {
    return code; // Restituisce il contenuto originale se non c'è nulla da documentare.
  }
  
  const prompt = promptConfig.content.replace('CODE_PLACEHOLDER', code);
  
  try {
    const response = await performAiGeneration({
        provider: promptConfig.provider,
        settings,
        model: promptConfig.model,
        prompt
    });
    return cleanAiCodeResponse(response.text);

  } catch (error) {
    console.error(`Errore durante l'aggiunta di docstring con ${promptConfig.provider}:`, error);
    const errorMessage = error instanceof Error ? error.message : 'Si è verificato un errore API sconosciuto.';
    throw new Error(`Impossibile aggiungere le docstring. Motivo: ${errorMessage}`);
  }
};