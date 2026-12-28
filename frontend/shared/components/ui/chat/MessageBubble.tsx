import type { ReactNode } from 'react';

interface Props {
  role: 'user' | 'assistant';
  speaker: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function MessageBubble({ role, speaker, children, footer }: Props) {
  return (
    <div className={`bubble chat-new ${role === 'user' ? 'bubble-customer' : 'bubble-assistant'}`}>
      <p className="whitespace-pre-line">
        <span className="sr-only">{speaker}: </span>
        {children}
      </p>
      {footer}
    </div>
  );
}
