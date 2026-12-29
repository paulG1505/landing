import type { FormEvent } from 'react';
import { CONTACT_INFO } from '@/shared/constants';
import type { Translation } from '@/shared/lib/i18n/translations';
import { whatsappTextLink } from '@/shared/lib/whatsapp';

const MAX_IDEA_CHARS = 300;

export function IdeaForm({ copy }: { copy: Translation['products']['idea'] }) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const field = event.currentTarget.elements.namedItem('text') as HTMLInputElement;
    const idea = field.value.trim();
    if (!idea) {
      field.focus();
      return;
    }
    window.open(whatsappTextLink(copy.message.replace('{idea}', () => idea)), '_blank', 'noopener,noreferrer');
  };

  // The address and the field name also work without JavaScript.
  return (
    <form
      className="idea-form"
      action={`https://wa.me/${CONTACT_INFO.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      onSubmit={handleSubmit}
    >
      <input
        name="text"
        type="text"
        required
        maxLength={MAX_IDEA_CHARS}
        aria-label={copy.label}
        placeholder={copy.placeholder}
        autoComplete="off"
        enterKeyHint="send"
      />
      <button type="submit" aria-label={`${copy.send}, ${copy.sendNotice}`}>
        {copy.send}
      </button>
    </form>
  );
}
