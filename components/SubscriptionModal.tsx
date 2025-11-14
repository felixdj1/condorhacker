import React from 'react';
import { CloseIcon } from './Icons';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const Plan: React.FC<{ icon: string; title: string; price: string; credits: string; featured?: boolean, onSelect: () => void; }> = ({ icon, title, price, credits, featured, onSelect }) => (
    <div className={`p-6 rounded-xl border-2 transition-all duration-300 ${featured ? 'border-accent bg-foreground/50 scale-105 shadow-lg shadow-accent/20' : 'border-gray-700 bg-foreground'}`} style={{borderColor: featured ? 'var(--accent)' : ''}}>
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className={`text-xl font-bold ${featured ? 'text-accent' : 'text-text-primary'}`} style={{color: featured ? 'var(--accent)' : ''}}>{title}</h3>
        <p className="text-text-secondary mt-1">{price}</p>
        <p className="text-3xl font-bold text-text-primary mt-4">{credits}</p>
        <button 
            onClick={onSelect}
            className={`w-full mt-6 py-2.5 rounded-lg font-semibold transition-colors ${featured ? 'bg-accent text-accent-text hover:bg-accent-hover' : 'bg-background border border-gray-600 hover:border-accent hover:text-accent'}`}>
            Scegli Piano
        </button>
    </div>
);


export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePlanSelection = () => {
    alert('Grazie per il tuo interesse! Questa è una demo e la funzionalità di pagamento non è implementata.');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-background border border-border-color/30 rounded-xl shadow-2xl w-full max-w-4xl p-8 relative animate-fade-in" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-text-muted hover:text-text-primary transition-colors z-10 p-2 rounded-full hover:bg-foreground">
            <CloseIcon className="w-6 h-6" />
        </button>
        <h2 className="text-3xl font-bold text-center text-text-primary mb-2">Crediti Demo Esauriti</h2>
        <p className="text-center text-text-secondary mb-8 max-w-2xl mx-auto">Scegli un piano per continuare a utilizzare CondorHacker Assistant, oppure sblocca l'accesso completo con una password VIP.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <Plan icon="⭐" title="STAR" price="€20/mese" credits="60 Crediti" onSelect={handlePlanSelection} />
            <Plan icon="💎" title="PREMIUM" price="€50/mese" credits="180 Crediti" featured onSelect={handlePlanSelection} />
            <Plan icon="🔥" title="SUPERPLUS" price="€100/mese" credits="500 Crediti" onSelect={handlePlanSelection} />
        </div>
        
        <p className="text-center text-sm text-text-muted mt-8">
            Possiedi una password VIP? Inseriscila nel campo apposito nella schermata principale. (es. <code className="bg-foreground px-1.5 py-0.5 rounded text-accent-soft" style={{color: 'var(--accent-soft)'}}>CONDORVIP2025</code>)
        </p>
      </div>
    </div>
  );
};