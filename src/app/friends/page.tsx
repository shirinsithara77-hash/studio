import SuggestionTool from '@/components/friends/suggestion-tool';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function FriendsPage() {
    return (
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
            <div className="flex items-center">
                <h1 className="text-lg font-semibold md:text-2xl">Find New Friends</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>AI Friend Suggestions</CardTitle>
                    <CardDescription>
                        Let our AI help you find new friends based on your contacts and mutual connections.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <SuggestionTool />
                </CardContent>
            </Card>
        </main>
    );
}
