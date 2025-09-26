import type { Conversation } from '@/lib/data';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { users } from '@/lib/data';

interface ConversationListProps {
  conversations: Conversation[];
  selectedConversationId: string | null;
  onSelectConversation: (conversationId: string) => void;
}

export default function ConversationList({ conversations, selectedConversationId, onSelectConversation }: ConversationListProps) {
    const currentUser = users[0];
    return (
        <div className={cn("hidden md:flex flex-col border-r bg-background", selectedConversationId && "md:hidden")}>
            <div className="p-4 border-b">
                <h2 className="text-xl font-bold">Chats</h2>
            </div>
            <ScrollArea className="flex-1">
                <div className="flex flex-col gap-1 p-2">
                    {conversations.map((convo) => {
                        const otherParticipant = convo.participants.find(p => p.id !== currentUser.id);
                        if (!otherParticipant) return null;

                        return (
                            <button
                                key={convo.id}
                                onClick={() => onSelectConversation(convo.id)}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-all hover:bg-accent",
                                    selectedConversationId === convo.id && "bg-accent"
                                )}
                            >
                                <Avatar className="h-10 w-10">
                                    <AvatarImage src={otherParticipant.avatar.imageUrl} alt={otherParticipant.name} data-ai-hint={otherParticipant.avatar.imageHint} />
                                    <AvatarFallback>{otherParticipant.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 truncate">
                                    <p className="font-semibold">{otherParticipant.name}</p>
                                    <p className="text-xs text-muted-foreground truncate">
                                        {convo.lastMessage.text}
                                    </p>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    {convo.lastMessage.timestamp}
                                </div>
                            </button>
                        );
                    })}
                </div>
            </ScrollArea>
        </div>
    );
}
