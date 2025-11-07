import { Logo } from '@/components/icons/logo';

export function Header() {
  return (
    <header className="p-4 border-b flex items-center gap-3 bg-card shadow-sm">
      <div className="bg-primary/10 p-2 rounded-lg">
        <Logo className="h-6 w-6 text-primary" />
      </div>
      <h1 className="text-lg font-bold text-foreground font-headline">MachMate: Your MachDatum Assistant</h1>
    </header>
  );
}
