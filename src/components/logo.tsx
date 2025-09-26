import { Ghost } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Logo() {
  return (
    <div className="flex items-center gap-2 font-headline font-bold text-lg">
      <div className="p-2 bg-primary rounded-lg text-primary-foreground">
        <Ghost className="size-5" />
      </div>
      <span className={cn(
        "duration-200",
        "group-data-[collapsible=icon]:opacity-0 group-data-[collapsible=icon]:w-0"
      )}>
        FlashFeed
      </span>
    </div>
  );
}
