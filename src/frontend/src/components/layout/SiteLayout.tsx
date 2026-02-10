import { ReactNode } from 'react';
import SiteNav from './SiteNav';

type Page = 'home' | 'wall' | 'about';

interface SiteLayoutProps {
  children: ReactNode;
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function SiteLayout({ children, currentPage, onNavigate }: SiteLayoutProps) {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="fixed inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/generated/fakehack-pattern.dim_2048x2048.png)',
          backgroundRepeat: 'repeat',
          backgroundSize: '512px 512px',
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        <SiteNav currentPage={currentPage} onNavigate={onNavigate} />
        <main>{children}</main>
        <footer className="border-t border-border/40 mt-20">
          <div className="container mx-auto px-4 py-8">
            <div className="text-center text-sm text-muted-foreground">
              <p className="flex items-center justify-center gap-2 flex-wrap">
                © 2026. Built with{' '}
                <span className="text-hack-green inline-block animate-pulse">❤️</span> using{' '}
                <a
                  href="https://caffeine.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:text-hack-cyan transition-colors underline"
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
