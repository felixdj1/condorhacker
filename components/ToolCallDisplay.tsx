import React from 'react';
import type { ToolCallResult, NmapResult, CveDetails, Payload } from '../types';
import { TerminalIcon, BugIcon, ShieldIcon } from './Icons';

interface ToolCallDisplayProps {
  toolCall: ToolCallResult;
}

const ToolHeader: React.FC<{ icon: React.ReactNode; title: string }> = ({ icon, title }) => (
  <div className="flex items-center gap-2 px-4 py-2 border-b border-border-color/30" style={{borderBottomColor: 'hsla(var(--border-color-hsl), 0.3)'}}>
    {icon}
    <h3 className="font-bold text-accent-soft" style={{color: 'var(--accent-soft)'}}>{title}</h3>
  </div>
);

const NmapDisplay: React.FC<{ result: NmapResult }> = ({ result }) => (
  <>
    <ToolHeader icon={<TerminalIcon className="w-5 h-5 text-accent" style={{color: 'var(--accent)'}} />} title="Nmap Scan" />
    <div className="p-4 space-y-2">
      <p className="text-sm text-text-muted">
        Target: <span className="font-semibold text-text-secondary">{result.target}</span>, Tipo: <span className="font-semibold text-text-secondary">{result.scanType}</span>
      </p>
      <p className="text-sm text-text-muted">Comando Eseguito:</p>
      <pre className="bg-background/50 p-3 rounded-md text-cyan-300 text-sm whitespace-pre-wrap font-mono" style={{backgroundColor: 'rgba(0,0,0,0.2)'}}>
        {result.command}
      </pre>
      <p className="text-sm text-text-muted">Risultato:</p>
      <p className="text-sm text-text-secondary">{result.summary}</p>
    </div>
  </>
);

const CveDisplay: React.FC<{ result: CveDetails }> = ({ result }) => (
  <>
    <ToolHeader icon={<BugIcon className="w-5 h-5 text-accent" style={{color: 'var(--accent)'}} />} title="Dettagli CVE" />
    <div className="p-4 space-y-2">
       <p className="text-sm text-text-muted">
        ID: <span className="font-semibold text-text-secondary">{result.cveId}</span>
        {result.cvssScore && (
          <>, CVSS: <span className="font-semibold text-red-400">{result.cvssScore}</span></>
        )}
      </p>
      <p className="text-sm text-text-secondary">{result.summary}</p>
      <a href={result.reference} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline text-xs" style={{color: 'var(--accent)'}}>
          Approfondisci...
      </a>
    </div>
  </>
);

const PayloadDisplay: React.FC<{ result: Payload }> = ({ result }) => (
  <>
    <ToolHeader icon={<ShieldIcon className="w-5 h-5 text-accent" style={{color: 'var(--accent)'}} />} title="Generatore Payload" />
    <div className="p-4 space-y-2">
        <p className="text-sm text-text-muted">
            Tipo: <span className="font-semibold text-text-secondary">{result.type}</span>, Linguaggio: <span className="font-semibold text-text-secondary">{result.language}</span>
        </p>
        <p className="text-sm text-text-muted">Codice Payload:</p>
         <pre className="bg-background/50 p-3 rounded-md text-purple-300 text-sm whitespace-pre-wrap font-mono" style={{backgroundColor: 'rgba(0,0,0,0.2)'}}>
            {result.code}
        </pre>
         <p className="text-sm text-text-muted">Utilizzo:</p>
         <pre className="bg-background/50 p-3 rounded-md text-green-300 text-sm whitespace-pre-wrap font-mono" style={{backgroundColor: 'rgba(0,0,0,0.2)'}}>
            {result.usage}
        </pre>
    </div>
  </>
);

export const ToolCallDisplay: React.FC<ToolCallDisplayProps> = ({ toolCall }) => {
  const renderContent = () => {
    switch (toolCall.toolName) {
      case 'nmapScan':
        return <NmapDisplay result={toolCall.result as NmapResult} />;
      case 'getCveDetails':
        return <CveDisplay result={toolCall.result as CveDetails} />;
      case 'generatePayload':
        return <PayloadDisplay result={toolCall.result as Payload} />;
      default:
        return <p>Unsupported tool result</p>;
    }
  };

  return (
    <div className="bg-foreground/70 border border-gray-700 rounded-lg overflow-hidden shadow-lg">
      {renderContent()}
    </div>
  );
};