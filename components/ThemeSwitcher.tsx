import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { CogIcon } from './Icons';
import type { ThemeMode, AccentColor } from '../types';

export const ThemeSwitcher: React.FC = () => {
  const { themeMode, setThemeMode, accentColor, setAccentColor } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const accentColors: { name: AccentColor, className: string }[] = [
    { name: 'hacker-green', className: 'bg-[#00ffaa]' },
    { name: 'blue', className: 'bg-blue-500' },
    { name: 'green', className: 'bg-green-500' },
    { name: 'purple', className: 'bg-purple-500' },
    { name: 'orange', className: 'bg-orange-500' },
  ];

  const handleAccentChange = (color: AccentColor) => {
    setAccentColor(color);
  };
  
  const handleModeChange = (mode: ThemeMode) => {
    setThemeMode(mode);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 rounded-full text-text-muted hover:bg-foreground hover:text-text-primary transition-colors"
        aria-label="Open theme settings"
      >
        <CogIcon className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setIsOpen(false)}>
      <div className="bg-foreground rounded-lg shadow-2xl p-6 w-full max-w-sm border border-border-color/30" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-lg font-bold text-text-primary mb-4">Personalizza Tema</h3>

        {/* Theme Mode Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-text-secondary mb-2">Modalità</label>
          <div className="flex gap-2 rounded-lg bg-background p-1">
            <button
              onClick={() => handleModeChange('light')}
              className={`w-full py-2 text-sm rounded-md transition-colors ${themeMode === 'light' ? 'bg-accent text-accent-text' : 'hover:bg-background/50'}`}
              style={themeMode === 'light' ? { backgroundColor: 'var(--accent)', color: 'var(--accent-text)' } : {}}
            >
              Chiaro
            </button>
            <button
              onClick={() => handleModeChange('dark')}
              className={`w-full py-2 text-sm rounded-md transition-colors ${themeMode === 'dark' ? 'bg-accent text-accent-text' : 'hover:bg-background/50'}`}
               style={themeMode === 'dark' ? { backgroundColor: 'var(--accent)', color: 'var(--accent-text)' } : {}}
            >
              Scuro
            </button>
          </div>
        </div>

        {/* Accent Color Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-text-secondary mb-2">Colore Primario</label>
          <div className="flex justify-around gap-2">
            {accentColors.map((color) => (
              <button
                key={color.name}
                onClick={() => handleAccentChange(color.name)}
                className={`w-10 h-10 rounded-full transition-all duration-200 ${color.className} ${accentColor === color.name ? 'ring-2 ring-offset-2 ring-offset-foreground ring-white' : ''}`}
                aria-label={`Set accent color to ${color.name}`}
              />
            ))}
          </div>
        </div>
        
        <button
          onClick={() => setIsOpen(false)}
          className="w-full bg-accent text-accent-text py-2 px-4 rounded-lg hover:bg-accent-hover transition-colors"
          style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
        >
          Fatto
        </button>
      </div>
    </div>
  );
};