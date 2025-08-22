"use client"
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { suggestFlavor } from '@/ai/flows/flavor-suggestion';
import { Sparkles, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '../ui/badge';

export function FlavorSuggester() {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleGetSuggestions = async () => {
    setLoading(true);
    setError(null);
    setSuggestions([]);

    const mockOrderHistory = {
      orderHistory: JSON.stringify([
        { flavor: 'Classic Vanilla', toppings: ['Hot Fudge'] },
        { flavor: 'Rich Chocolate', toppings: ['Chopped Nuts', 'Whipped Cream'] },
      ]),
    };

    try {
      const result = await suggestFlavor(mockOrderHistory);
      setSuggestions(result.suggestions);
    } catch (e) {
      setError('Could not fetch suggestions. Please try again later.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary" className="w-full mt-4 text-base py-6">
          <Sparkles className="mr-2 h-5 w-5" />
          Feeling Adventurous?
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>AI Flavor Recommendations</DialogTitle>
          <DialogDescription>
            Based on your (mock) order history, here are some flavors you might love!
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 min-h-[120px] flex items-center justify-center">
          {loading ? (
            <div className="flex flex-col items-center justify-center text-center gap-2">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="ml-2 text-muted-foreground">Thinking of yummy flavors...</p>
            </div>
          ) : error ? (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : suggestions.length > 0 ? (
            <div className="flex flex-wrap gap-2 justify-center">
              {suggestions.map((flavor, index) => (
                <Badge key={index} variant="outline" className="text-lg font-medium p-2 bg-accent/50">
                  {flavor}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">Click the button to get your personalized suggestions.</p>
          )}
        </div>
        <DialogFooter>
          <Button onClick={handleGetSuggestions} disabled={loading} className="w-full">
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Generate New Ideas
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
