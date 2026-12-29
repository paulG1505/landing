interface Props {
  label: string;
  suggestions: readonly string[];
  disabled: boolean;
  onPick: (text: string) => void;
}

export function SuggestionChips({ label, suggestions, disabled, onPick }: Props) {
  return (
    <ul aria-label={label} className="chat-chips">
      {suggestions.map((suggestion) => (
        <li key={suggestion}>
          <button type="button" onClick={() => onPick(suggestion)} disabled={disabled} className="chat-chip">
            {suggestion}
          </button>
        </li>
      ))}
    </ul>
  );
}
