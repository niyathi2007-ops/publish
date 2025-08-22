"use client"
import { useState, useEffect } from 'react';
import { convertCurrency } from '@/ai/flows/currency-converter';
import { Loader2 } from 'lucide-react';

export function CurrencyConverter({ amount }: { amount: number }) {
  const [inr, setInr] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (amount > 0) {
      setLoading(true);
      setError(null);
      convertCurrency({ amount })
        .then(result => {
          setInr(result.inr);
        })
        .catch(e => {
          setError('Could not fetch conversion.');
          console.error(e);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [amount]);
  
  if (loading) {
    return (
      <div className="flex items-center justify-end text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span className="ml-2">Converting...</span>
      </div>
    );
  }

  if (error) {
    return <p className="text-sm text-destructive text-right">{error}</p>;
  }

  if (inr !== null) {
    return (
      <div className="flex justify-between text-lg font-semibold text-muted-foreground">
        <span></span>
        <span>(Approx. ₹{inr.toFixed(2)})</span>
      </div>
    );
  }

  return null;
}
