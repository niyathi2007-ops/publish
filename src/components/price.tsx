"use client"
import { useState, useEffect } from 'react';
import { convertCurrency } from '@/ai/flows/currency-converter';
import { Loader2 } from 'lucide-react';

interface PriceProps extends React.HTMLAttributes<HTMLSpanElement> {
    amount: number;
    prefix?: string;
}

export function Price({ amount, prefix = '', className, ...props }: PriceProps) {
  const [inr, setInr] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (amount > 0) {
      setLoading(true);
      convertCurrency({ amount })
        .then(result => {
          setInr(result.inr);
        })
        .catch(e => {
          console.error(e);
        })
        .finally(() => {
          setLoading(false);
        });
    } else if (amount === 0) {
        setInr(0);
    }
  }, [amount]);
  
  if (loading) {
    return (
      <span className={className} {...props}>
        <Loader2 className="h-4 w-4 animate-spin inline-block" />
      </span>
    );
  }

  if (inr !== null) {
    return (
      <span className={className} {...props}>
        {inr === 0 ? 'Standard' : `${prefix}₹${inr.toFixed(2)}`}
      </span>
    );
  }

  return null;
}
