import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';
import type { ChatSummary } from '../../types/chat';

interface ChatHistoryItemProps {
  chat: ChatSummary;
  onNavigate?: () => void;
}

export function ChatHistoryItem({ chat, onNavigate }: ChatHistoryItemProps) {
  return (
    <NavLink
      to={`/chat/${chat.id}`}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'block truncate rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted',
          isActive ? 'bg-muted text-foreground' : 'text-muted-foreground',
        )
      }
    >
      {chat.title}
    </NavLink>
  );
}
