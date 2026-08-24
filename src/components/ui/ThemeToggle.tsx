import { Moon, Sun } from 'lucide-react';
import { useUiStore } from '../../stores/useUiStore';
import { IconButton } from './IconButton';

export function ThemeToggle() {
  const theme = useUiStore((state) => state.theme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);

  return (
    <IconButton
      icon={
        theme === 'dark' ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        )
      }
      label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
      onClick={toggleTheme}
    />
  );
}
