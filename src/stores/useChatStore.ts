import { create } from 'zustand';
import type { ChatSummary } from '../types/chat';

interface ChatState {
  chats: ChatSummary[];
}

// TODO: 백엔드 재판(trial) 목록 API가 준비되면 목업 데이터를 API 연동으로 교체
const mockChats: ChatSummary[] = [
  {
    id: '1',
    title: '옆집 소음 문제로 인한 갈등',
    status: 'ongoing',
    updatedAt: '2026-08-19T09:12:00Z',
  },
  {
    id: '2',
    title: '공동 프로젝트 정산 분쟁',
    status: 'ongoing',
    updatedAt: '2026-08-18T21:40:00Z',
  },
  {
    id: '3',
    title: '반려동물 산책 매너 갈등',
    status: 'closed',
    updatedAt: '2026-08-15T14:05:00Z',
  },
  {
    id: '4',
    title: '전세 보증금 반환 지연',
    status: 'closed',
    updatedAt: '2026-08-10T11:30:00Z',
  },
];

export const useChatStore = create<ChatState>(() => ({
  chats: mockChats,
}));
