import { useParams } from 'react-router-dom';
import { useChatStore } from '../stores/useChatStore';

export function ChatScreen() {
  const { chatId } = useParams();
  const chat = useChatStore((state) =>
    state.chats.find((c) => c.id === chatId),
  );

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border px-4 py-3">
        <h1 className="truncate text-sm font-semibold text-foreground">
          {chat?.title ?? '채팅을 찾을 수 없어요'}
        </h1>
      </div>
      <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
        채팅 UI는 다음 단계에서 만들 예정이에요.
      </div>
    </div>
  );
}
