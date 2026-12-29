export function TypingIndicator({ label }: { label: string }) {
  return (
    <div className="chat-row">
      <div className="bubble bubble-assistant chat-typing chat-new" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}
