import React from 'react';
import type { ChatMessage } from '../types';
import { RobotIcon, UserIcon } from './Icons';
import { ToolCallDisplay } from './ToolCallDisplay';
import { GroundingSources } from './GroundingSources';

interface MessageProps {
  message: ChatMessage;
}

export const Message: React.FC<MessageProps> = ({ message }) => {
  const isModel = message.role === 'model';

  const messageContent = (
      <div className="flex flex-col gap-3 max-w-xl lg:max-w-3xl">
          {message.text && (
              <div
                  className={`px-5 py-3 rounded-2xl shadow-md ${
                  isModel
                      ? 'bg-foreground text-text-secondary rounded-tl-none'
                      : 'bg-accent text-accent-text rounded-br-none'
                  }`}
                  style={{ 
                    backgroundColor: isModel ? 'var(--foreground)' : 'var(--accent)',
                    color: isModel ? 'var(--text-secondary)' : 'var(--accent-text)',
                   }}
              >
                  <div className="prose prose-invert prose-p:my-2 prose-p:leading-relaxed whitespace-pre-wrap font-sans text-base" style={{color: 'inherit'}}>
                    {message.text}
                  </div>
              </div>
          )}
          {message.toolCalls && message.toolCalls.map((toolCall, index) => (
              <ToolCallDisplay key={index} toolCall={toolCall} />
          ))}
           {message.groundingChunks && message.groundingChunks.length > 0 && (
              <GroundingSources chunks={message.groundingChunks} />
          )}
      </div>
  );

  const modelAvatar = (
    <div className="flex-shrink-0 w-10 h-10 bg-foreground rounded-full flex items-center justify-center border-2 border-border-color">
        <RobotIcon className="w-5 h-5 text-accent-soft" style={{color: 'var(--accent-soft)'}}/>
    </div>
  );

  const userAvatar = (
    <div className="flex-shrink-0 w-10 h-10 bg-foreground rounded-full flex items-center justify-center border-2 border-gray-600">
        <UserIcon className="w-5 h-5 text-text-secondary"/>
    </div>
  );

  if (isModel) {
      return (
          <div className="flex items-start gap-4 justify-start">
              {modelAvatar}
              {messageContent}
          </div>
      );
  }

  return (
      <div className="flex items-start gap-4 justify-end">
          {messageContent}
          {userAvatar}
      </div>
  );
};