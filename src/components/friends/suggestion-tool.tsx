'use client';
import { useState } from 'react';
import { suggestFriends } from '@/ai/flows/suggest-friends';
import { Button } from '@/components/ui/button';
import { Loader2, UserPlus, Zap } from 'lucide-react';
import { users } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AnimatePresence, motion } from 'framer-motion';

// Mock user data for suggestions
const potentialFriends = [
  { name: 'Casey Lee', bio: 'Loves hiking and coffee', avatar: users[2].avatar },
  { name: 'Jordan Rivera', bio: 'Musician and artist', avatar: users[3].avatar },
  { name: 'Taylor Morgan', bio: 'Tech enthusiast & gamer', avatar: users[4].avatar },
  { name: 'Riley Quinn', bio: 'Travel blogger', avatar: users[5].avatar },
  { name: 'Alex Smith', bio: 'Mutual connection', avatar: users[1].avatar },
  { name: 'Samantha Bee', bio: 'Also a mutual connection', avatar: users[2].avatar },
];

export default function SuggestionTool() {
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSuggestFriends = async () => {
        setIsLoading(true);
        setError(null);
        setSuggestions([]);

        const input = {
            userContacts: ["john@example.com", "jane doe's number", "555-1234", "tech_guru@email.com"],
            mutualConnections: ["Alex Smith", "Samantha Bee", "Casey's Cafe"],
        };

        try {
            const result = await suggestFriends(input);
            setSuggestions(result.suggestedFriends);
        } catch (e) {
            console.error(e);
            setError('Failed to get suggestions. Please try again later.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center space-y-6">
            <Button 
                onClick={handleSuggestFriends} 
                disabled={isLoading} 
                size="lg"
                className="bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg transition-transform duration-200 hover:scale-105"
            >
                {isLoading ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                    <Zap className="mr-2 h-5 w-5" />
                )}
                Generate Suggestions
            </Button>
            
            {error && (
                <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {suggestions.length > 0 && (
                <div className="w-full max-w-lg space-y-4">
                     <h3 className="text-lg font-semibold text-center">Here are some people you might know!</h3>
                    <ul className="space-y-3">
                        <AnimatePresence>
                        {suggestions.map((name, index) => {
                            const friendData = potentialFriends.find(p => name.includes(p.name)) || { name, bio: 'A potential new friend', avatar: { imageUrl: `https://picsum.photos/seed/${name}/100/100`, imageHint: 'person random' } };
                            return (
                                <motion.li
                                    key={name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-center space-x-4 p-3 bg-card rounded-lg border hover:border-primary/50 transition-colors"
                                >
                                    <Avatar className="h-12 w-12">
                                        <AvatarImage src={friendData.avatar.imageUrl} data-ai-hint={friendData.avatar.imageHint} />
                                        <AvatarFallback>{friendData.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <p className="font-semibold">{friendData.name}</p>
                                        <p className="text-sm text-muted-foreground">{friendData.bio}</p>
                                    </div>
                                    <Button size="sm" variant="outline">
                                        <UserPlus className="mr-2 h-4 w-4" />
                                        Add
                                    </Button>
                                </motion.li>
                            );
                        })}
                        </AnimatePresence>
                    </ul>
                </div>
            )}
        </div>
    );
}
