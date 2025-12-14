'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Cpu } from 'lucide-react';
import Link from 'next/link';

const getTitleFromPathname = (pathname: string): string => {
  if (pathname.startsWith('/lessons/')) return 'Detalji Lekcije';
  if (pathname === '/lessons') return 'Sve Lekcije';
  if (pathname === '/progress') return 'Vaš Napredak';
  return 'CNC Mastery';
};

export default function Header() {
  const pathname = usePathname();
  const title = getTitleFromPathname(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur-sm sm:px-6">
      <SidebarTrigger className="md:hidden" />
      
      <div className="flex w-full items-center justify-between">
        <h1 className="font-headline text-xl font-semibold">{title}</h1>
        <Link href="/lessons" className="flex items-center gap-2 text-foreground/80 hover:text-foreground md:hidden">
          <Cpu className="h-6 w-6" />
          <span className="font-headline text-lg font-bold">CNC Mastery</span>
        </Link>
      </div>
    </header>
  );
}
