import Link from 'next/link';
import { IceCream } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-card/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <Link href="/menu" className="flex items-center space-x-2">
          <IceCream className="h-8 w-8 text-primary" />
          <span className="text-3xl font-headline font-bold text-primary">ScoopSend</span>
        </Link>
      </div>
    </header>
  );
}
