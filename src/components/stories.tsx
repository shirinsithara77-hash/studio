import type { Story } from '@/lib/data';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function Stories({ stories }: { stories: Story[] }) {
  return (
    <div className="relative">
      <Carousel
        opts={{
          align: 'start',
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {stories.map((story) => (
            <CarouselItem key={story.id} className="basis-1/4 sm:basis-1/5 md:basis-1/6 lg:basis-1/8 xl:basis-1/10">
              <div className="p-1">
                <div className="flex flex-col items-center gap-2">
                  <button className="relative">
                    <Avatar className="h-16 w-16 border-2 border-transparent">
                        <div className={cn(
                            "absolute inset-0 rounded-full bg-gradient-to-tr from-accent to-primary transition-transform",
                            story.viewed ? "opacity-30" : "animate-pulse"
                        )} />
                        <AvatarImage 
                            src={story.user.avatar.imageUrl} 
                            alt={story.user.name} 
                            data-ai-hint={story.user.avatar.imageHint}
                            className="h-16 w-16 scale-[.9] rounded-full" />
                        <AvatarFallback className="h-16 w-16 scale-[.9] rounded-full">{story.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </button>
                  <p className="text-xs font-medium truncate w-16 text-center">{story.user.name}</p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 hidden sm:flex" />
        <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 hidden sm:flex" />
      </Carousel>
    </div>
  );
}
