'use client';
import { usePathname } from 'next/navigation';
import { Search } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Input } from '@/components/ui/input';
import UserNav from '@/components/user-nav';

export default function AppHeader() {
  const pathname = usePathname();

  const getTitle = () => {
    switch (pathname) {
      case '/':
        return 'Feed';
      case '/chat':
        return 'Chat';
      case '/friends':
        return 'Find Friends';
      default:
        return 'FlashFeed';
    }
  };

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 lg:h-[60px] lg:px-6 sticky top-0 z-10">
      <SidebarTrigger className="md:hidden" />
      <h1 className="text-lg font-semibold">{getTitle()}</h1>
      <div className="flex-1">
        <div className="relative ml-auto flex-1 md:grow-0">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search..."
            className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
          />
        </div>
      </div>
      <UserNav />
    </header>
  );
}
