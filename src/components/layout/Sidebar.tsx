import {useUiStore} from '../../stores/useUiStore'
import {cn} from '../../lib/utils'
import {SidebarHeader} from './SidebarHeader'
import {ChatHistoryList} from './ChatHistoryList'
import {ThemeToggle} from '../ui/ThemeToggle'

export function Sidebar() {
    const sidebarOpen = useUiStore((state) => state.sidebarOpen)
    const closeSidebar = useUiStore((state) => state.closeSidebar)

    return (
        <>
            {/* md 이상이면 오버레이가 없음. 왜냐면 md 이상부터는 사이드바가 상시로 열려 있잖아. */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/40 md:hidden"
                    onClick={closeSidebar}
                    aria-hidden="true"
                />
            )}
            <aside
                className={
                    cn(
                        'fixed inset-y-0 left-0 z-40 flex w-72 flex-col ' +
                        'border-r border-border bg-sidebar ' +
                        'transition-transform duration-200 ',
                        'md:static md:z-0 md:translate-x-0 ',
                        sidebarOpen ? 'translate-x-0' : '-translate-x-full ',
                    )}
            >
                <SidebarHeader onNavigate={closeSidebar}/>
                <ChatHistoryList onNavigate={closeSidebar}/>
                <div className="flex items-center justify-between border-t border-border px-3 py-3">
                    <span className="text-xs text-muted-foreground">Solomon</span>
                    <ThemeToggle/>
                </div>
            </aside>
        </>
    )
}

/*
 1. 사이드바는 md 이상이면 상시로 열림. 테블릿이나, 모바일일 때는 사이드바 내부에 채팅 히스토리 아이템을 누르거나,
 오버레이를 눌러서 토글할 수 있음.
*/
