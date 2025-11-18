'use client';

import { useEffect, useState } from 'react';
import { Wand2, Loader2, ServerCrash } from 'lucide-react';
import {
  suggestRelevantContent,
  type SuggestRelevantContentOutput,
} from '@/ai/flows/suggest-relevant-content';
import {
  announcements,
  currentUser,
  events,
  resources,
  users,
} from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

export default function AiSuggestions() {
  const [suggestions, setSuggestions] =
    useState<SuggestRelevantContentOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        setLoading(true);
        const userProfile = JSON.stringify(currentUser);
        const userActivity =
          'Viewed "Intro to React Hooks", RSVP\'d to "Weekend Coding Workshop"';
        const availableResources = JSON.stringify(
          resources.map((r) => r.title)
        );
        const availableEvents = JSON.stringify(events.map((e) => e.title));
        // There are no discussions in mock data, so we'll pass an empty array
        const availableDiscussions = JSON.stringify([]);

        const result = await suggestRelevantContent({
          userProfile,
          userActivity,
          availableResources,
          availableEvents,
          availableDiscussions,
        });
        setSuggestions(result);
      } catch (e) {
        console.error(e);
        setError('Failed to load personalized suggestions. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchSuggestions();
  }, []);

  const parseSuggestions = (suggestionString: string) => {
    try {
      // The AI might return a string like "[item1, item2]" or just "item1, item2"
      if (suggestionString.startsWith('[') && suggestionString.endsWith(']')) {
         return JSON.parse(suggestionString);
      }
      return suggestionString.split(',').map(s => s.trim()).filter(Boolean);
    } catch {
      return suggestionString.split(',').map(s => s.trim()).filter(Boolean);
    }
  };


  if (loading) {
    return (
      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <Wand2 />
            <span>For You</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-center py-10">
          <Loader2 className="mr-2 h-8 w-8 animate-spin text-primary" />
          <p className="text-primary">Generating personalized suggestions...</p>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <ServerCrash className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  const suggestedResources = suggestions?.suggestedResources ? parseSuggestions(suggestions.suggestedResources) : [];
  const suggestedEvents = suggestions?.suggestedEvents ? parseSuggestions(suggestions.suggestedEvents) : [];


  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary font-headline">
          <Wand2 />
          <span>Just For You, {currentUser.name.split(' ')[0]}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {suggestedResources.length > 0 && (
            <div>
                <h3 className="font-semibold mb-2">Recommended Resources</h3>
                <div className="flex flex-wrap gap-2">
                    {suggestedResources.map((item: string, index: number) => (
                        <Badge key={`res-${index}`} variant="secondary" className="text-base px-3 py-1 cursor-pointer hover:bg-primary/20 transition-colors">{item}</Badge>
                    ))}
                </div>
            </div>
        )}
        {suggestedEvents.length > 0 && (
            <div>
                <h3 className="font-semibold mb-2">Upcoming Events You Might Like</h3>
                 <div className="flex flex-wrap gap-2">
                    {suggestedEvents.map((item: string, index: number) => (
                        <Badge key={`evt-${index}`} variant="secondary" className="text-base px-3 py-1 cursor-pointer hover:bg-primary/20 transition-colors">{item}</Badge>
                    ))}
                </div>
            </div>
        )}
        {(suggestedResources.length === 0 && suggestedEvents.length === 0) && (
            <p className="text-muted-foreground">No specific suggestions for you at the moment. Explore the community to get personalized recommendations!</p>
        )}
      </CardContent>
    </Card>
  );
}
