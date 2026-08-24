import * as ScrollArea from '@radix-ui/react-scroll-area';
import * as Separator from '@radix-ui/react-separator';
import { useChatStore } from '../../stores/useChatStore';
import { ChatHistoryItem } from './ChatHistoryItem';
import type { ChatSummary } from '../../types/chat';

interface ChatHistoryListProps {
  onNavigate?: () => void;
}

export function ChatHistoryList({ onNavigate }: ChatHistoryListProps) {
  const chats = useChatStore((state) => state.chats);
  const ongoing = chats.filter((chat) => chat.status === 'ongoing');
  const closed = chats.filter((chat) => chat.status === 'closed');

  return (
    <ScrollArea.Root className="min-h-0 flex-1">
      <ScrollArea.Viewport className="h-full w-full px-2">
        <div className="flex flex-col gap-4 py-3">
          <ChatGroup title="진행중" chats={ongoing} onNavigate={onNavigate} />
          <Separator.Root className="h-px bg-border" />
          <ChatGroup
            title="종료된 재판"
            chats={closed}
            onNavigate={onNavigate}
          />
        </div>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar
        orientation="vertical"
        className="flex w-2 touch-none p-0.5 select-none"
      >
        <ScrollArea.Thumb className="flex-1 rounded-full bg-border" />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}

function ChatGroup({
  title,
  chats,
  onNavigate,
}: {
  title: string;
  chats: ChatSummary[];
  onNavigate?: () => void;
}) {
  if (chats.length === 0) return null;

  return (
    <div className="flex flex-col gap-1">
      <span className="px-3 text-xs font-medium text-muted-foreground">
        {title}
      </span>
      {chats.map((chat) => (
        <ChatHistoryItem key={chat.id} chat={chat} onNavigate={onNavigate} />
      ))}
    </div>
  );
}
