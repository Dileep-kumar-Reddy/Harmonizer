import { Files } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
      <nav className="flex w-full items-center gap-4 text-lg font-medium md:text-sm">
        <div
          className="flex items-center gap-2 text-lg font-semibold text-primary"
        >
          <Files className="h-6 w-6" />
          <span className="font-headline">Conflict Navigator</span>
        </div>
      </nav>
    </header>
  );
}
