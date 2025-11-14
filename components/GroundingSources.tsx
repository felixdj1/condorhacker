import React from 'react';
import type { GroundingChunk } from '../types';
import { GlobeIcon } from './Icons';

interface GroundingSourcesProps {
  chunks: GroundingChunk[];
}

export const GroundingSources: React.FC<GroundingSourcesProps> = ({ chunks }) => {
  const validChunks = chunks.filter(chunk => chunk.web && chunk.web.uri && chunk.web.title);

  if (validChunks.length === 0) {
    return null;
  }

  return (
    <div className="bg-foreground/70 border border-gray-700 rounded-lg overflow-hidden shadow-lg mt-3">
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border-color/30" style={{borderBottomColor: 'hsla(var(--border-color-hsl), 0.3)'}}>
        <GlobeIcon className="w-5 h-5 text-accent" style={{color: 'var(--accent)'}} />
        <h3 className="font-bold text-sm text-accent-soft" style={{color: 'var(--accent-soft)'}}>Fonti Web</h3>
      </div>
      <div className="p-4">
        <ul className="space-y-2">
          {validChunks.map((chunk, index) => (
            <li key={index} className="text-sm">
              <a
                href={chunk.web!.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-accent hover:underline truncate block"
                title={chunk.web!.title}
              >
                {index + 1}. {chunk.web!.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};