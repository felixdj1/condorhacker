export interface NmapResult {
  target: string;
  scanType: string;
  command: string;
  summary: string;
}

export interface CveDetails {
    cveId: string;
    summary:string;
    cvssScore?: number;
    reference: string;
}

export interface Payload {
    type: string;
    language: string;
    code: string;
    usage: string;
}

export interface ToolCallResult {
  toolName: 'nmapScan' | 'getCveDetails' | 'generatePayload';
  result: NmapResult | CveDetails | Payload;
}

// Represents a single grounding chunk from a web search
export interface GroundingChunk {
  web?: {
    // Fix: Make uri and title optional to match the type from @google/genai
    uri?: string;
    title?: string;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  toolCalls?: ToolCallResult[];
  groundingChunks?: GroundingChunk[];
}

export type ThemeMode = 'light' | 'dark';
export type AccentColor = 'blue' | 'green' | 'purple' | 'orange' | 'hacker-green';

export interface ThemeContextType {
    themeMode: ThemeMode;
    accentColor: AccentColor;
    setThemeMode: (mode: ThemeMode) => void;
    setAccentColor: (color: AccentColor) => void;
}