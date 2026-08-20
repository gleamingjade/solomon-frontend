import {Outlet} from 'react-router-dom'
import {Sidebar} from '../components/layout/Sidebar'
import {MobileTopBar} from '../components/layout/MobileTopBar'

export function RootLayout() {
    return (
        <div className="flex h-svh bg-background text-foreground">
            {/* 사이드바 일단 가로로 차지. */}
            <Sidebar/>
            {/* 나머지 채팅 영역. min-w-0으로 줄어듦 허용. */}
            <div className="flex min-w-0 flex-1 flex-col">
                <MobileTopBar/>
                <main className="min-h-0 flex-1">
                    <Outlet/>
                </main>
            </div>
        </div>
    )
}

/*
 1. RootLayout은 간단함. h-svh로 부모 높이 따라가는데 부모가 index.css에 #root고,
 min-height: 100svh를 따라감. 모바일 고려한 거라고 보면 됨.

 2. flex로 사이드바(<Sidebar/>)랑 채팅 영역 가로로 배치함,
 원래 min-width 속성이 auto면 자식 요소보다 부모 최소 너비가 작아지지 않음.
 채팅 영역에 긴 글이 와서 가로가 부모보다 커지면 부모를 뚫어 버림. 그래서 auto가 아니라 0으로 부모 넘지 말라고 해준 거임.
*/