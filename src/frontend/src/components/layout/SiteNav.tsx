import { Button } from '@/components/ui/button';
import { Home, MessageCircle, Info } from 'lucide-react';

type Page = 'home' | 'wall' | 'about';

interface SiteNavProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function SiteNav({ currentPage, onNavigate }: SiteNavProps) {
  const navItems = [
    { id: 'home' as Page, label: 'Home', icon: Home },
    { id: 'wall' as Page, label: 'Guestbook', icon: MessageCircle },
    { id: 'about' as Page, label: 'About', icon: Info },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-hack-green via-hack-cyan to-hack-purple flex items-center justify-center font-bold text-white text-lg shadow-warm">
              TP
            </div>
            <span className="font-bold text-xl hidden sm:inline tracking-tight text-foreground">
              TenderPro Solutions
            </span>
          </div>

          <nav className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <Button
                  key={item.id}
                  variant={isActive ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => onNavigate(item.id)}
                  className={
                    isActive
                      ? 'bg-gradient-to-r from-hack-green to-hack-cyan text-white hover:from-hack-green/90 hover:to-hack-cyan/90'
                      : ''
                  }
                >
                  <Icon className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">{item.label}</span>
                  <span className="sm:hidden">{item.label.split(' ')[0]}</span>
                </Button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
