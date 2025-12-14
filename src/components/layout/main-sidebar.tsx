'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BarChart, BookOpen, Cpu, Settings } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '../ui/button';

export default function MainSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      className="border-r bg-sidebar text-sidebar-foreground"
      collapsible="icon"
    >
      <SidebarHeader className="h-14 items-center justify-center border-b">
        <Link href="/lessons" className="flex items-center gap-2">
          <Cpu className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-bold group-data-[collapsible=icon]:hidden">
            CNC Mastery
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="flex-1 overflow-y-auto">
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/lessons" passHref legacyBehavior>
              <SidebarMenuButton
                asChild
                tooltip={{ children: 'Lekcije', side:'right' }}
                isActive={pathname.startsWith('/lessons')}
              >
                <a>
                  <BookOpen />
                  <span>Lekcije</span>
                </a>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/progress" passHref legacyBehavior>
              <SidebarMenuButton asChild tooltip={{ children: 'Napredak', side:'right' }} isActive={pathname === '/progress'}>
                <a>
                  <BarChart />
                  <span>Napredak</span>
                </a>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="border-t">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-auto w-full justify-start gap-3 p-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://picsum.photos/seed/user/40/40" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start group-data-[collapsible=icon]:hidden">
                <span className="text-sm font-medium">Učenik</span>
                <span className="text-xs text-muted-foreground">
                  Mašinska Škola
                </span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="right" align="start">
            <DropdownMenuLabel>Moj Nalog</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Podešavanja</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Odjavi se</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
