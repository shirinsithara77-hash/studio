'use client';
import { useState } from 'react';
import type { Conversation } from '@/lib/data';
import { conversations, users } from '@/lib/data';
import ConversationList from './conversation-list';
import ChatMessageArea from './chat-message-area';

export default function ChatClientPage() {
    const [selectedConversationId, setSelectedConversationId] = useState<string | null>(conversations[0]?.id || null);

    const activeConversation = conversations.find(c => c.id === selectedConversationId);
    const currentUser = users.find(u => u.id === 'user-1');

    const handleSelectConversation = (conversationId: string) => {
        setSelectedConversationId(conversationId);
    };

    return (
        <main className="grid flex-1 items-start md:grid-cols-[300px_1fr] lg:grid-cols-[350px_1fr] h-[calc(100vh-60px)]">
            <ConversationList 
                conversations={conversations}
                selectedConversationId={selectedConversationId}
                onSelectConversation={handleSelectConversation}
            />
            <ChatMessageArea 
                conversation={activeConversation}
                currentUser={currentUser!}
            />
        </main>
    );
}
