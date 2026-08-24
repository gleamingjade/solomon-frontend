import { Menu } from 'lucide-react';
import { useUiStore } from '../../stores/useUiStore';
import { IconButton } from '../ui/IconButton';

export function MobileTopBar() {
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);

  return (
    <div className="flex items-center gap-2 border-b border-border px-3 py-2 md:hidden">
      <IconButton
        icon={<Menu className="h-5 w-5" />}
        label="사이드바 열기"
        onClick={toggleSidebar}
      />
      <span className="text-sm font-semibold text-foreground">Solomon</span>
    </div>
  );
}
