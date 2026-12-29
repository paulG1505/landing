import type { ReactNode } from 'react';

interface Props {
  href: string;
  ariaLabel: string;
  children: ReactNode;
}

export function ActionLink({ href, ariaLabel, children }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel} className="key chat-action">
      {children}
    </a>
  );
}
