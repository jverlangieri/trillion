import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { 
  Moon,
  Sun
} from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export function Header({ darkMode, toggleDarkMode }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="w-full flex h-16 items-center justify-between px-6">
        <div className="flex items-center space-x-4">
          <SidebarTrigger />
          
          <div className="flex items-center space-x-3">
            <span className="font-light text-mt-blue"><b>m</b>Trade Design System</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center justify-center w-8 h-8">
              <img 
                src="/Asset 10.svg" 
                alt="mTrade Logo" 
                className="scale-[1.7]"
                style={{ filter: darkMode ? 'brightness(0) invert(1)' : 'none' }}
              />
            </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleDarkMode}
            className="h-9 w-9"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </header>
  );
}