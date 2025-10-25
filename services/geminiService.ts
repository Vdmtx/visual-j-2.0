
import { GoogleGenAI, Modality, Type, FunctionDeclaration, GenerateContentResponse, GenerateContentParameters } from "@google/genai";
import { VISUAL_JA_COLORS } from '../constants';
// O import { Coordinates } from '../types'; foi removido pois geolocalização não é mais necessária

/**
 * FUNÇÕES MOCK PARA INTERAÇÃO COM A API GEMINI
 *
 * Este arquivo foi modificado para desativar as chamadas reais à API do Google GenAI
 * e substituí-las por respostas simuladas (mocked). Isso permite
 * focar no desenvolvimento da UI/UX sem a necessidade de uma chave de API
 * ou interação com a API em tempo real.
 *
 * Todo o código relacionado à API foi comentado ou substituído por lógica de mock.
 * A funcionalidade de geolocalização também foi removida.
 */

// Imagem placeholder (quadrado azul pequeno) para simular gerações e edições de imagem
const MOCK_BLUE_SQUARE_BASE64 = 'iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P8//8/w38GIAXDIBKE0EAwABCDAwGwIf4QZAAAADFJREFUGJVj/M+ADzBAAQAWoAAk8q7WrgAAAABJRU5ErkJggg==';

// Comentado: Verificação original da chave da API e criação da instância GoogleGenAI
/*
const getGeminiInstance = () => {
  if (!process.env.API_KEY) {
    console.error("API_KEY is not defined. Please ensure it's set in your environment.");
    throw new Error("API_KEY is not defined.");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};
*/

// Função mock para a instância da API - nenhuma chamada real à API é feita
const getGeminiInstance = () => {
  console.warn("MOCK MODE: Nenhuma chamada real à API Gemini está sendo feita. As respostas são simuladas.");
  // Retorna um objeto dummy para satisfazer o tipo, embora seus métodos não sejam usados para chamadas reais abaixo
  return {
    models: {
      generateContent: async (_params: GenerateContentParameters) => {
        return { text: "Mocked text response.", candidates: [] };
      },
      generateImages: async (_params: any) => {
        return { generatedImages: [{ image: { imageBytes: MOCK_BLUE_SQUARE_BASE64 } }] };
      }
    },
    operations: { // Mock de operações para vídeo, se necessário
      getVideosOperation: async (_params: any) => ({ done: true, response: { generatedVideos: [{ video: { uri: 'mock_video_uri' } }] } }),
    },
    live: { // Mock de API Live, se necessário
      connect: async (_params: any) => ({
        sendRealtimeInput: (_input: any) => {},
        sendToolResponse: (_response: any) => {},
        close: () => {},
      }),
    },
    chats: { // Mock de API de chat, se necessário
      create: (_params: any) => ({
        sendMessage: async (_message: any) => ({ text: "Mocked chat message." }),
        sendMessageStream: async function* (_message: any) {
          yield { text: "Mocked chat stream chunk." };
        },
      }),
    }
  } as unknown as GoogleGenAI; // Converte para GoogleGenAI para satisfazer a tipagem
};


export const generateTextContent = async (
  prompt: string,
  model: 'gemini-2.5-flash' | 'gemini-2.5-pro' = 'gemini-2.5-flash',
  systemInstruction?: string,
  // O parâmetro userLocation foi removido, pois a geolocalização não é mais usada ou passada.
): Promise<{ text: string; groundingUrls: Array<{ uri: string; title?: string }> }> => {
  // const ai = getGeminiInstance(); // Não usado para chamadas reais da API, mas mantido para consistência se alguma lógica de mock precisar

  // --- Início: Lógica de interação com a API original comentada ---
  /*
  const isSearchQuery = /(quem|qual|o que|como|onde|notícias|informações sobre)/i.test(prompt) ||
                        /(recente|últimos|novidades|atualizado)/i.test(prompt);

  // A lógica de isMapsQuery e toda a lógica relacionada ao Google Maps/geolocalização foi removida.

  const config: GenerateContentParameters['config'] = {
    systemInstruction,
    temperature: 0.8,
    topK: 40,
    topP: 0.95,
  };

  const tools: GenerateContentParameters['config']['tools'] = [];

  if (isSearchQuery) {
    tools.push({ googleSearch: {} });
  }

  if (tools.length > 0) {
    config.tools = tools;
  }

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: model,
    contents: prompt,
    config,
  });

  const groundingUrls: Array<{ uri: string; title?: string }> = [];
  if (response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
    for (const chunk of response.candidates[0].groundingMetadata.groundingChunks) {
      if (chunk.web?.uri) {
        groundingUrls.push({ uri: chunk.web.uri, title: chunk.web.title });
      }
      // As URLs de grounding do Maps foram removidas.
    }
  }
  return { text: response.text, groundingUrls };
  */
  // --- Fim: Lógica de interação com a API original comentada ---

  try {
    // --- Início: Lógica de resposta mockada ---
    const mockTextResponse: GenerateContentResponse = {
      text: `[CONTEÚDO DE TEXTO SIMULADO] Esta é uma resposta simulada para o prompt: "${prompt}".\n\n**Observação**: As chamadas da API do Google GenAI estão desativadas para focar no visual. O modelo usado seria '${model}'.`,
      candidates: [], // Candidatos vazios, pois não estamos simulando profundamente a estrutura
    };

    const groundingUrls: Array<{ uri: string; title?: string }> = [];
    // Simula um pequeno atraso para a geração de texto
    await new Promise(resolve => setTimeout(resolve, 1500));
    return { text: mockTextResponse.text, groundingUrls };
    // --- Fim: Lógica de resposta mockada ---

  } catch (error) {
    console.error("Erro na geração de conteúdo de texto (SIMULADO):", error);
    // Lança um erro mockado para consistência
    throw new Error("Falha ao gerar conteúdo de texto (erro da API simulado).");
  }
};

export const generateImage = async (
  prompt: string,
  positivePrompt: string = '',
  negativePrompt: string = '',
  aspectRatio: '1:1' | '3:4' | '4:3' | '9:16' | '16:9' = '1:1',
): Promise<string> => {
  // const ai = getGeminiInstance(); // Não usado para chamadas reais da API

  try {
    // --- Início: Chamada real da API comentada ---
    /*
    const fullPrompt = `${prompt}, ${VISUAL_JA_COLORS.primary} primary, ${VISUAL_JA_COLORS.secondary} secondary, ${VISUAL_JA_COLORS.textPrimary} accent, ${positivePrompt}`;
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: fullPrompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: aspectRatio,
        // Imagen 4 does not directly support negative prompts in the same way as some other models.
        // The negative prompt guidance needs to be integrated into the prompt or handled by model safety filters.
      },
    });

    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
    */
    // --- Fim: Chamada real da API comentada ---

    // --- Início: Lógica de resposta mockada ---
    console.warn(`[GERAÇÃO DE IMAGEM SIMULADA] Simulação de imagem para o prompt: "${prompt}" com proporção: ${aspectRatio}.`);
    // Simula tempo de geração de imagem
    await new Promise(resolve => setTimeout(resolve, 2500));
    // Retorna uma imagem placeholder
    return `data:image/png;base64,${MOCK_BLUE_SQUARE_BASE64}`;
    // --- Fim: Lógica de resposta mockada ---

  } catch (error) {
    console.error("Erro na geração de imagem (SIMULADO):", error);
    throw new Error("Falha ao gerar imagem (erro da API simulado).");
  }
};

export const analyzeImage = async (
  base64Image: string,
  mimeType: string,
  prompt: string = 'Descreva a imagem em detalhes.',
): Promise<string> => {
  // const ai = getGeminiInstance(); // Não usado para chamadas reais da API

  try {
    // --- Início: Chamada real da API comentada ---
    /*
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        temperature: 0.4,
      },
    });
    return response.text;
    */
    // --- Fim: Chamada real da API comentada ---

    // --- Início: Lógica de resposta mockada ---
    console.warn(`[ANÁLISE DE IMAGEM SIMULADA] Simulação de análise para a imagem com prompt: "${prompt}".`);
    // Simula tempo de análise
    await new Promise(resolve => setTimeout(resolve, 1000));
    return `[ANÁLISE DE IMAGEM SIMULADA] Esta é uma descrição simulada da imagem fornecida em resposta ao prompt: "${prompt}". A imagem é um placeholder simples.`;
    // --- Fim: Lógica de resposta mockada ---

  } catch (error) {
    console.error("Erro na análise de imagem (SIMULADO):", error);
    throw new Error("Falha ao analisar imagem (erro da API simulado).");
  }
};

export const editImage = async (
  base64Image: string,
  mimeType: string,
  editPrompt: string,
): Promise<string> => {
  // const ai = getGeminiInstance(); // Não usado para chamadas reais da API

  try {
    // --- Início: Chamada real da API comentada ---
    /*
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', // Gemini 2.5 Flash Image para edição
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: `${editPrompt}. Use a modern palette: ${VISUAL_JA_COLORS.primary}, ${VISUAL_JA_COLORS.secondary}, ${VISUAL_JA_COLORS.textPrimary}.`,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
      }
    }
    throw new Error("No image data found in the response.");
    */
    // --- Fim: Chamada real da API comentada ---

    // --- Início: Lógica de resposta mockada ---
    console.warn(`[EDIÇÃO DE IMAGEM SIMULADA] Simulação de edição para a imagem com prompt: "${editPrompt}".`);
    // Simula tempo de edição
    await new Promise(resolve => setTimeout(resolve, 3000));
    // Para edição, retornamos uma imagem placeholder (ou a original, se desejado)
    return `data:image/png;base64,${MOCK_BLUE_SQUARE_BASE64}`; // Retorna uma imagem placeholder
    // --- Fim: Lógica de resposta mockada ---

  } catch (error) {
    console.error("Erro na edição de imagem (SIMULADO):", error);
    throw new Error("Falha ao editar imagem (erro da API simulado).");
  }
};