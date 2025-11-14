import { GoogleGenAI, Chat, Modality } from '@google/genai';
import { SYSTEM_INSTRUCTION } from '../constants';
import { securityTools, executeToolCall } from './musicTools';
import type { ToolCallResult, ChatMessage, GroundingChunk } from '../types';


if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export function startChatSession(): Chat {
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      tools: [{ functionDeclarations: securityTools }, { googleSearch: {} }],
    },
  });
  return chat;
}

// Fix: Update the return type to reflect that 'id' is not part of the response from this service.
// The component layer is responsible for generating a unique ID for UI state management.
export async function sendMessageToAssistant(chat: Chat, message: string): Promise<Omit<ChatMessage, 'role' | 'id'>> {
  try {
    const result = await chat.sendMessage({ message });

    const toolCallResults: ToolCallResult[] = [];
    
    if (result.functionCalls && result.functionCalls.length > 0) {
        for (const fc of result.functionCalls) {
            const toolResult = executeToolCall(fc);
            if(toolResult) {
                toolCallResults.push(toolResult);
            }
        }
    }

    const groundingChunks: GroundingChunk[] | undefined = result.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    return {
        text: result.text,
        toolCalls: toolCallResults.length > 0 ? toolCallResults : undefined,
        groundingChunks: groundingChunks,
    };

  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw new Error("Failed to get response from the assistant.");
  }
}

export async function generateSpeech(text: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Fenrir' },
            },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

    if (!base64Audio) {
      throw new Error("No audio data received from TTS API.");
    }
    
    return base64Audio;
  } catch(error) {
    console.error("Error generating speech:", error);
    throw new Error("Failed to generate speech.");
  }
}