import { NavLink } from 'react-router-dom';
import { Home, Scale } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SidebarHeaderProps {
  onNavigate?: () => void;
}

export function SidebarHeader({ onNavigate }: SidebarHeaderProps) {
  return (
    <div className="flex flex-col gap-3 px-3 pt-4">
      <div className="flex items-center gap-2 px-1 text-sm font-semibold text-foreground">
        <Scale className="h-5 w-5 text-accent" />
        Solomon
      </div>
      <NavLink
        to="/"
        end
        onClick={onNavigate}
        className={({ isActive }) =>
          cn(
            'flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted',
            isActive ? 'bg-muted text-foreground' : 'text-foreground',
          )
        }
      >
        <Home className="h-4 w-4" />
        Home
      </NavLink>
    </div>
  );
}
