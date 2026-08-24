import { MessageSquarePlus } from 'lucide-react';

export function HomeScreen() {
  return (
    <div className="flex h-full items-center justify-center p-6">
      {/* TODO: 다음 단계에서 재판 생성 다이얼로그 연결 */}
      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
      >
        <MessageSquarePlus className="h-4 w-4" />
        채팅 생성하기
      </button>
    </div>
  );
}
