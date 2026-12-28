import type { ReactNode, Ref } from 'react';

interface Props {
  text: string;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export function EndedNotice({ text, children, ref }: Props) {
  return (
    <div ref={ref} tabIndex={-1} className="chat-ended chat-new">
      <p className="whitespace-pre-line">{text}</p>
      {children}
    </div>
  );
}
