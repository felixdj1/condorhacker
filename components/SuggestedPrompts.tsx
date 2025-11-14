import React from 'react';

interface SuggestedPromptsProps {
  onSelectPrompt: (prompt: string) => void;
}

const prompts = [
  "Spiega CVE-2021-44228",
  "Payload reverse shell Python",
  "Scansione SYN su 192.168.1.1",
  "Introduzione a SQL Injection",
  "Come usare Maltego",
  "Analisi traffico con Wireshark",
  "Trading con l'IA",
];

export const SuggestedPrompts: React.FC<SuggestedPromptsProps> = ({ onSelectPrompt }) => {
  return (
    <div className="mt-4 px-1">
      <div className="flex flex-wrap justify-center gap-2">
        {prompts.map((prompt, index) => (
          <button
            key={index}
            onClick={() => onSelectPrompt(prompt)}
            className="prompt-button px-3 py-1.5 text-xs bg-foreground text-text-secondary rounded-full border border-gray-700 transition-colors duration-200"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
};