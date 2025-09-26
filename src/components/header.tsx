import Link from 'next/link';

export function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm border-b sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="h-20 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold font-headline tracking-wider text-primary-foreground hover:text-accent transition-colors">
            Pinoy Kusina
          </Link>
          <nav>
            {/* Future nav links can go here */}
          </nav>
        </div>
      </div>
    </header>
  );
}
