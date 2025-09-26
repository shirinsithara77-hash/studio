'use client';

import type { Snap } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Eye, Clock } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { Progress } from '@/components/ui/progress';

export default function SnapCard({ snap }: { snap: Snap }) {
  const [isViewing, setIsViewing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isViewed, setIsViewed] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isViewing) {
      setProgress(0);
      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            setIsViewing(false);
            setIsViewed(true);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
    }
    return () => clearInterval(timer);
  }, [isViewing]);

  const handleView = () => {
    if (!isViewed) {
      setIsViewing(true);
    }
  };

  return (
    <Card className="overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-xl hover:border-primary/50">
      <CardHeader className="flex flex-row items-center gap-3 space-y-0">
        <Avatar className="h-10 w-10">
          <AvatarImage src={snap.user.avatar.imageUrl} alt={snap.user.name} data-ai-hint={snap.user.avatar.imageHint} />
          <AvatarFallback>{snap.user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="grid gap-1">
          <p className="font-semibold">{snap.user.name}</p>
          <p className="text-sm text-muted-foreground">{snap.timestamp}</p>
        </div>
      </CardHeader>
      <CardContent className="p-0 relative flex-grow">
        <div className="aspect-[3/4] relative">
          <Image
            src={snap.image.imageUrl}
            alt={snap.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={snap.image.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <CardTitle className="text-xl text-white font-headline">{snap.title}</CardTitle>
          </div>
          {(isViewing || isViewed) && (
            <div className="absolute inset-0 bg-background/80 backdrop-blur-md flex flex-col items-center justify-center p-4">
              {isViewing && (
                <>
                  <p className="text-lg font-semibold mb-4">Viewing Snap...</p>
                  <Progress value={progress} className="w-3/4" />
                </>
              )}
              {isViewed && !isViewing && (
                <div className="text-center">
                  <Clock className="mx-auto h-12 w-12 text-muted-foreground mb-2" />
                  <p className="text-lg font-semibold">Snap Viewed</p>
                  <p className="text-sm text-muted-foreground">This snap has disappeared.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
      {!isViewing && (
        <CardFooter className="p-4">
          <Button
            onClick={handleView}
            disabled={isViewed}
            className="w-full"
            variant={isViewed ? "secondary" : "default"}
          >
            <Eye className="mr-2" />
            {isViewed ? 'Viewed' : 'View Snap'}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
