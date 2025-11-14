
import React, { useEffect, useRef } from 'react';
import type { ChatMessage } from '../types';
import { Message } from './Message';

interface ChatWindowProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isLoading]);

  return (
    <div className="space-y-6">
      {messages.map((msg) => (
        <Message key={msg.id} message={msg} />
      ))}
      {isLoading && (
        <div className="flex justify-start">
            <div className="flex items-center space-x-2 bg-foreground px-4 py-3 rounded-lg max-w-xl">
                <div className="animate-pulse bg-accent rounded-full w-2 h-2" style={{backgroundColor: 'var(--accent)'}}></div>
                <div className="animate-pulse bg-accent rounded-full w-2 h-2" style={{animationDelay: '0.2s', backgroundColor: 'var(--accent)'}}></div>
                <div className="animate-pulse bg-accent rounded-full w-2 h-2" style={{animationDelay: '0.4s', backgroundColor: 'var(--accent)'}}></div>
            </div>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};