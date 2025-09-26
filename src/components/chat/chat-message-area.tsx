import type { Conversation, User } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Paperclip, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatMessageAreaProps {
  conversation: Conversation | undefined;
  currentUser: User;
}

export default function ChatMessageArea({ conversation, currentUser }: ChatMessageAreaProps) {
  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center h-full text-muted-foreground">
        <div className="text-center">
            <MessageCircle className="mx-auto h-12 w-12" />
            <p className="mt-2">Select a conversation to start chatting</p>
        </div>
      </div>
    );
  }

  const otherParticipant = conversation.participants.find(p => p.id !== currentUser.id);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center p-4 border-b">
        {otherParticipant && (
            <>
                <Avatar className="h-10 w-10 mr-4">
                    <AvatarImage src={otherParticipant.avatar.imageUrl} alt={otherParticipant.name} data-ai-hint={otherParticipant.avatar.imageHint}/>
                    <AvatarFallback>{otherParticipant.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-bold">{otherParticipant.name}</h2>
            </>
        )}
      </div>
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {conversation.messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex items-end gap-2",
                message.sender.id === currentUser.id ? "justify-end" : "justify-start"
              )}
            >
              {message.sender.id !== currentUser.id && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={message.sender.avatar.imageUrl} alt={message.sender.name} data-ai-hint={message.sender.avatar.imageHint} />
                  <AvatarFallback>{message.sender.name.charAt(0)}</AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "max-w-xs rounded-lg p-3 text-sm md:max-w-md",
                  message.sender.id === currentUser.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                )}
              >
                <p>{message.text}</p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <form className="flex items-center gap-2">
          <Button size="icon" variant="ghost">
            <Paperclip className="h-5 w-5" />
            <span className="sr-only">Attach file</span>
          </Button>
          <Input placeholder="Type a message..." className="flex-1" />
          <Button type="submit" size="icon">
            <Send className="h-5 w-5" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
