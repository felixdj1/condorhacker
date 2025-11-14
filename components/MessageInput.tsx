import React from 'react';
import { SendIcon } from './Icons';

interface MessageInputProps {
  onSendMessage: () => void;
  isLoading: boolean;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  buttonText?: React.ReactNode;
}

export const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, isLoading, value, onChange, placeholder, buttonText }) => {

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (value.trim()) {
      onSendMessage();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit(event);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center space-x-3 bg-foreground border border-gray-700 rounded-xl p-2 focus-within:ring-2 focus-within:ring-border-color transition-shadow duration-200" style={{borderColor: 'var(--border-color)'}}>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder || "Scrivi il tuo messaggio a Condorprof Assistant..."}
        className="flex-1 bg-transparent border-none focus:ring-0 resize-none p-2 text-text-secondary placeholder-text-muted disabled:opacity-50"
        rows={1}
        disabled={isLoading}
        style={{maxHeight: '150px'}}
      />
      <button
        type="submit"
        disabled={isLoading || !value.trim()}
        className="bg-accent text-accent-text rounded-lg px-4 py-3 h-12 flex items-center justify-center hover:bg-accent-hover disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200 font-semibold"
        style={{ 
            backgroundColor: (isLoading || !value.trim()) ? '' : 'var(--accent)',
            color: (isLoading || !value.trim()) ? '' : 'var(--accent-text)',
         }}
      >
        {buttonText || <SendIcon className="w-6 h-6" />}
      </button>
    </form>
  );
};