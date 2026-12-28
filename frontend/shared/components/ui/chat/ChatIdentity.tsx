import { AssistantMark } from './AssistantMark';

interface Props {
  name: string;
  statusLabel: string;
  nameId?: string;
}

export function ChatIdentity({ name, statusLabel, nameId }: Props) {
  return (
    <div className="chat-identity">
      <AssistantMark />
      <div className="min-w-0">
        <p id={nameId} className="chat-name">
          {name}
        </p>
        <p className="chat-status">{statusLabel}</p>
      </div>
    </div>
  );
}
