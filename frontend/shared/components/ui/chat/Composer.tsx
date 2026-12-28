'use client';

import { useEffect, useId, type FormEvent, type KeyboardEvent, type RefObject } from 'react';

export const COUNTER_THRESHOLD = 300;
const MAX_FIELD_HEIGHT = 132;

interface Props {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  fieldRef: RefObject<HTMLTextAreaElement | null>;
  maxChars: number;
  fieldLabel: string;
  placeholder: string;
  sendLabel: string;
  charactersLabel: (n: number, max: number) => string;
  hint: string | null;
  disabled: boolean;
  busy: boolean;
}

export function Composer({
  value,
  onChange,
  onSubmit,
  fieldRef,
  maxChars,
  fieldLabel,
  placeholder,
  sendLabel,
  charactersLabel,
  hint,
  disabled,
  busy,
}: Props) {
  const fieldId = useId();
  const hintId = useId();
  const showCounter = value.length > COUNTER_THRESHOLD;
  const hasHint = hint !== null || showCounter;
  const canSend = !disabled && !busy && value.trim().length > 0;

  useEffect(() => {
    const el = fieldRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, MAX_FIELD_HEIGHT)}px`;
  }, [value, fieldRef]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (canSend) onSubmit();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      if (canSend) onSubmit();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="chat-form">
      <div id={hintId} className={hasHint ? 'chat-hint' : 'sr-only'}>
        <p role="status">{hint}</p>
        {showCounter && (
          <p className={`ml-auto ${maxChars - value.length <= 50 ? 'font-semibold text-tinta' : ''}`}>
            <span className="sr-only">{charactersLabel(value.length, maxChars)}</span>
            <span aria-hidden="true">
              {value.length}/{maxChars.toLocaleString('es-EC')}
            </span>
          </p>
        )}
      </div>
      <div className="chat-entry">
        <div className="chat-box">
          <label htmlFor={fieldId} className="sr-only">
            {fieldLabel}
          </label>
          <textarea
            id={fieldId}
            ref={fieldRef}
            rows={1}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            aria-describedby={hasHint ? hintId : undefined}
            maxLength={maxChars}
            disabled={disabled}
            className="chat-field"
          />
        </div>
        <button type="submit" disabled={!canSend} aria-label={sendLabel} className="key chat-send">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
          </svg>
        </button>
      </div>
    </form>
  );
}
