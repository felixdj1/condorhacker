import React, { useState, useRef, useEffect } from 'react';
import type { Chat } from '@google/genai';
import { ChatWindow } from './components/ChatWindow';
import { MessageInput } from './components/MessageInput';
import { startChatSession, sendMessageToAssistant, generateSpeech } from './services/geminiService';
import { playAudio } from './utils/audioUtils';
import type { ChatMessage } from './types';
import { StopIcon, SpeakerOnIcon } from './components/Icons';
import { Avatar } from './components/Avatar';
import { ThemeProvider } from './contexts/ThemeContext';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { SubscriptionModal } from './components/SubscriptionModal';
import { SuggestedPrompts } from './components/SuggestedPrompts';

const AppContent: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState<string>('');
  
  // New state for CondorHacker logic
  const [credits, setCredits] = useState(10);
  const [countdown, setCountdown] = useState(10);
  const [isCountingDown, setIsCountingDown] = useState(false);
  const [vipUnlocked, setVipUnlocked] = useState(() => localStorage.getItem('condorVipUnlocked') === 'true');
  const [vipPassword, setVipPassword] = useState('');
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);

  const chatRef = useRef<Chat | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const countdownTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const initializeChat = async () => {
      try {
        if (!audioContextRef.current) {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        }
        chatRef.current = startChatSession();
        setMessages([
          {
            id: crypto.randomUUID(),
            role: 'model',
            text: "Benvenuto nel tuo assistente tecnico personale. Hai 10 crediti demo. Ogni domanda consuma 1 credito dopo un conto alla rovescia di 10 secondi.",
          },
        ]);
      } catch (e) {
        setError('Impossibile initializzare la chat. Controlla la API Key.');
        console.error(e);
      }
    };
    initializeChat();

    return () => {
        if (countdownTimerRef.current) {
            clearInterval(countdownTimerRef.current);
        }
    };
  }, []);
  
  const stopCurrentAudio = () => {
    if (audioSourceRef.current) {
      audioSourceRef.current.onended = null;
      audioSourceRef.current.stop();
      audioSourceRef.current = null;
    }
    setIsSpeaking(false);
    setSpeakingMessageId(null);
  };

  const handlePlayPauseAudio = async (message: ChatMessage) => {
    if (speakingMessageId === message.id) {
      stopCurrentAudio();
      return;
    }
    if (isSpeaking) {
      stopCurrentAudio();
    }
    
    try {
      setIsSpeaking(true);
      setSpeakingMessageId(message.id);
      const base64Audio = await generateSpeech(message.text);
      
      if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
          await audioContextRef.current.resume();
      }

      if (audioContextRef.current) {
          const source = await playAudio(base64Audio, audioContextRef.current, () => {
              setIsSpeaking(false);
              setSpeakingMessageId(null);
              audioSourceRef.current = null;
          });
          audioSourceRef.current = source;
      }
    } catch (err) {
      console.error("Error playing audio:", err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Impossibile riprodurre l'audio: ${errorMessage}`);
      stopCurrentAudio();
    }
  };

  const handlePlayLastResponse = () => {
    const lastModelMessage = [...messages].reverse().find(m => m.role === 'model' && m.text);
    if (lastModelMessage) {
        handlePlayPauseAudio(lastModelMessage);
    }
  };
  
  const handleTestTTS = async () => {
    if (isSpeaking) {
      stopCurrentAudio();
    }

    const testText = "Ciao, sono CondorHacker. Questa è una prova della mia voce sintetica.";
    
    try {
      setIsSpeaking(true);
      setSpeakingMessageId('tts-test'); // Special ID for the test
      setError(null);
      
      const base64Audio = await generateSpeech(testText);
      
      if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
          await audioContextRef.current.resume();
      }

      if (audioContextRef.current) {
          const source = await playAudio(base64Audio, audioContextRef.current, () => {
              setIsSpeaking(false);
              setSpeakingMessageId(null);
              audioSourceRef.current = null;
          });
          audioSourceRef.current = source;
      }
    } catch (err) {
      console.error("Error playing test audio:", err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Impossibile riprodurre l'audio di test: ${errorMessage}`);
      stopCurrentAudio(); // Clean up on error
    }
  };


  const handleActualSendMessage = async (messageText: string) => {
    if (!messageText.trim()) return;

    const newUserMessage: ChatMessage = { id: crypto.randomUUID(), role: 'user', text: messageText };
    setMessages(prevMessages => [...prevMessages, newUserMessage]);
    setIsLoading(true);
    setError(null);
    setInputValue('');

    try {
      if (!chatRef.current) throw new Error("Chat session not initialized.");
      const assistantResponse = await sendMessageToAssistant(chatRef.current, messageText);
      const newAssistantMessage: ChatMessage = { 
        id: crypto.randomUUID(),
        role: 'model', 
        text: assistantResponse.text,
        toolCalls: assistantResponse.toolCalls,
        groundingChunks: assistantResponse.groundingChunks
      };
      setMessages(prevMessages => [...prevMessages, newAssistantMessage]);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Errore: ${errorMessage}`);
      const errorAssistantMessage: ChatMessage = { id: crypto.randomUUID(), role: 'model', text: `Mi dispiace, si è verificato un errore. ${errorMessage}` };
      setMessages(prevMessages => [...prevMessages, errorAssistantMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const showSubscriptionOffer = () => {
    setIsSubscriptionModalOpen(true);
  };

  const handleStartCountdown = () => {
    if (!inputValue.trim() || isLoading || isCountingDown) return;
    
    const messageToSend = inputValue;

    if (vipUnlocked) {
        handleActualSendMessage(messageToSend);
        return;
    }
    if (credits <= 0) {
        showSubscriptionOffer();
        return;
    }

    setIsCountingDown(true);
    let count = 10;
    setCountdown(count);
    
    countdownTimerRef.current = window.setInterval(() => {
        count--;
        setCountdown(count);
        if (count <= 0) {
            if(countdownTimerRef.current) clearInterval(countdownTimerRef.current);
            setIsCountingDown(false);
            setCredits(prev => prev - 1);
            handleActualSendMessage(messageToSend);
        }
    }, 1000);
  };
  
  const handleUnlockVip = () => {
    if (vipPassword === 'CONDORVIP2025') {
        setVipUnlocked(true);
        localStorage.setItem('condorVipUnlocked', 'true');
        setCredits(999);
        alert('Accesso VIP sbloccato ✅ Benvenuto nel livello SuperPlus!');
        setVipPassword('');
    } else {
        alert('Password errata ❌');
    }
  };

  const handleSelectPrompt = (prompt: string) => {
    setInputValue(prompt);
  };

  const hasPlayableMessage = messages.some(m => m.role === 'model' && m.text);

  return (
    <div className="flex flex-col h-screen bg-background text-text-primary font-sans">
      <header className="bg-foreground/50 backdrop-blur-sm p-4 border-b border-border-color/30 flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-3">
            <Avatar isSpeaking={isSpeaking} />
            <div>
                <h1 className="text-xl font-bold text-text-primary">💻 CondorHacker Assistant</h1>
            </div>
        </div>
        <div className="flex items-center gap-4">
            {vipUnlocked && (
                <span className="hidden sm:flex items-center gap-1.5 bg-accent/20 text-accent text-xs font-bold px-2.5 py-1 rounded-full border border-accent/50" style={{
                    backgroundColor: 'hsla(var(--accent-hsl), 0.2)',
                    color: 'var(--accent)',
                    borderColor: 'hsla(var(--accent-hsl), 0.5)'
                }}>
                    VIP 🔓
                </span>
            )}
            <div className="text-sm text-text-secondary">
                Crediti: <span className="font-mono font-bold text-text-primary">{vipUnlocked ? '∞' : credits}</span>
            </div>
            <ThemeSwitcher />
        </div>
      </header>
      <main className="flex-1 overflow-y-auto p-4">
        <ChatWindow messages={messages} isLoading={isLoading} />
      </main>
      <footer className="p-4 bg-background/80 backdrop-blur-sm border-t border-border-color/30">
        {error && <p className="text-red-400 text-center text-sm mb-2">{error}</p>}
        
        <div className="flex justify-end items-center mb-2 text-sm text-text-muted px-2">
            <div className="flex items-center gap-4">
               <button 
                  onClick={isSpeaking ? stopCurrentAudio : handlePlayLastResponse} 
                  disabled={!isSpeaking && !hasPlayableMessage}
                  className="flex items-center gap-1.5 hover:text-accent disabled:opacity-50 transition-colors" 
                  style={{color: isSpeaking ? 'var(--accent)' : ''}}>
                   {isSpeaking ? <StopIcon className="w-5 h-5"/> : <SpeakerOnIcon className="w-5 h-5"/>}
                   {isSpeaking ? 'Stop' : 'Ascolta risposta'}
               </button>
            </div>
        </div>

        <div className="h-8 mb-2 flex justify-center items-center">
            {isCountingDown ? (
                <div className="bg-red-500/20 border border-red-500/50 text-red-400 text-sm font-mono px-4 py-1 rounded-full animate-pulse">
                    <span>Invio in {countdown}s... (Ricarica per annullare)</span>
                </div>
            ) : !vipUnlocked && credits > 0 && credits <= 3 && (
                <div className="text-center text-yellow-500 text-sm font-semibold animate-fade-in">
                    <p>⚠️ Attenzione: Ti rimangono solo {credits} crediti!</p>
                </div>
            )}
        </div>

        <MessageInput 
            onSendMessage={handleStartCountdown} 
            isLoading={isLoading || isCountingDown} 
            value={inputValue} 
            onChange={setInputValue}
            placeholder="Scrivi qui la tua domanda tecnica..."
            buttonText={<span>Invia 🚀</span>}
        />

        {!isLoading && !isCountingDown && <SuggestedPrompts onSelectPrompt={handleSelectPrompt} />}
        
        {!vipUnlocked && (
          <>
            <div className="w-full h-[1px] bg-foreground my-4"></div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-sm">
                <form onSubmit={(e) => { e.preventDefault(); handleUnlockVip(); }} className="flex items-center gap-2">
                    <input 
                    type="password"
                    value={vipPassword}
                    onChange={(e) => setVipPassword(e.target.value)}
                    placeholder="Password VIP (facoltativo)..." 
                    className="bg-foreground border border-gray-700 rounded-lg px-3 py-1.5 focus:ring-1 focus:ring-border-color focus:outline-none transition-shadow w-40"
                    />
                    <button type="submit" className="px-3 py-1.5 bg-foreground border border-gray-700 rounded-lg hover:border-accent hover:text-accent transition-colors">Sblocca Accesso 🔓</button>
                </form>
                <span className="hidden sm:inline text-text-muted">|</span>
                <button onClick={showSubscriptionOffer} className="px-3 py-1.5 bg-foreground border border-gray-700 rounded-lg hover:border-accent hover:text-accent transition-colors">💎 Piani Abbonamento</button>
                <button onClick={handleTestTTS} disabled={isSpeaking} className="px-3 py-1.5 bg-foreground border border-gray-700 rounded-lg hover:border-accent hover:text-accent transition-colors disabled:opacity-50">Testa Voce 🔊</button>
            </div>
          </>
        )}
        <p className="text-center text-xs text-text-muted mt-4">Grazie per aver scelto CondorHacker!</p>
      </footer>
      <SubscriptionModal isOpen={isSubscriptionModalOpen} onClose={() => setIsSubscriptionModalOpen(false)} />
    </div>
  );
};


const App: React.FC = () => (
  <ThemeProvider>
    <AppContent />
  </ThemeProvider>
);

export default App;