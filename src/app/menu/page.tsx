"use client";

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { flavors, toppings, sizes } from "@/lib/data";
import type { MenuItem } from '@/lib/data';
import type { Order } from '@/lib/types';
import { AppHeader } from '@/components/header';
import { FlavorSuggester } from '@/components/menu/flavor-suggester';
import { ShoppingCart, IceCream, PlusSquare, GlassWater } from 'lucide-react';
import { CurrencyConverter } from '@/components/currency-converter';

export default function MenuPage() {
  const router = useRouter();
  const [order, setOrder] = useState<Order>({
    flavor: null,
    toppings: [],
    size: sizes[0],
    total: 0,
  });

  const handleFlavorChange = (id: string) => {
    const selectedFlavor = flavors.find(f => f.id === id) || null;
    setOrder(prev => ({ ...prev, flavor: selectedFlavor }));
  };

  const handleToppingChange = (id: string) => {
    const selectedTopping = toppings.find(t => t.id === id);
    if (!selectedTopping) return;

    setOrder(prev => {
      const newToppings = prev.toppings.some(t => t.id === id)
        ? prev.toppings.filter(t => t.id !== id)
        : [...prev.toppings, selectedTopping];
      return { ...prev, toppings: newToppings };
    });
  };

  const handleSizeChange = (id: string) => {
    const selectedSize = sizes.find(s => s.id === id) || null;
    setOrder(prev => ({ ...prev, size: selectedSize }));
  };
  
  const total = useMemo(() => {
    const flavorPrice = order.flavor?.price || 0;
    const toppingsPrice = order.toppings.reduce((sum, t) => sum + t.price, 0);
    const sizePrice = order.size?.price || 0;
    return flavorPrice + toppingsPrice + sizePrice;
  }, [order]);

  useEffect(() => {
    setOrder(prev => ({ ...prev, total }));
  }, [total]);
  
  const proceedToCheckout = () => {
    if (order.flavor && order.size) {
      localStorage.setItem('scoopSendOrder', JSON.stringify(order));
      router.push('/checkout');
    } else {
      // Maybe show a toast notification
      alert("Please select a flavor and size.");
    }
  };

  const renderIcon = (IconComponent: React.ElementType, className?: string) => {
    return <IconComponent className={className || "h-6 w-6 text-primary"} />;
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Flavors */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl font-headline"><IceCream /> Flavors</CardTitle>
                <CardDescription>Choose your favorite base flavor.</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={order.flavor?.id} onValueChange={handleFlavorChange} className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {flavors.map(flavor => (
                    <Label key={flavor.id} htmlFor={flavor.id} className="cursor-pointer rounded-lg border-2 border-muted bg-popover p-4 has-[:checked]:border-primary has-[:checked]:bg-accent transition-all">
                      <RadioGroupItem value={flavor.id} id={flavor.id} className="sr-only" />
                      <span className="text-lg font-semibold block">{flavor.name}</span>
                      <span className="text-muted-foreground">${flavor.price.toFixed(2)}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Toppings */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl font-headline"><PlusSquare /> Toppings</CardTitle>
                <CardDescription>Add some extra deliciousness.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {toppings.map(topping => (
                  <div key={topping.id} className="flex items-center space-x-2">
                     <Checkbox id={topping.id} onCheckedChange={() => handleToppingChange(topping.id)} checked={order.toppings.some(t => t.id === topping.id)} />
                    <Label htmlFor={topping.id} className="flex-grow text-md cursor-pointer">{topping.name} (+${topping.price.toFixed(2)})</Label>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Sizes */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl font-headline"><GlassWater /> Size</CardTitle>
                <CardDescription>Pick the perfect portion.</CardDescription>
              </CardHeader>
              <CardContent>
                 <RadioGroup value={order.size?.id} onValueChange={handleSizeChange} className="flex flex-col md:flex-row gap-4">
                  {sizes.map(size => (
                    <Label key={size.id} htmlFor={size.id} className="flex-1 cursor-pointer rounded-lg border-2 border-muted bg-popover p-4 has-[:checked]:border-primary has-[:checked]:bg-accent transition-all">
                      <RadioGroupItem value={size.id} id={size.id} className="sr-only" />
                      <span className="text-lg font-semibold block">{size.name}</span>
                      <span className="text-muted-foreground">{size.price > 0 ? `+$${size.price.toFixed(2)}` : 'Standard'}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <Card className="sticky top-24 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl font-headline"><ShoppingCart /> Your Order</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {order.flavor ? (
                  <>
                    <div className="flex justify-between">
                      <span className="font-semibold">Flavor:</span>
                      <span>{order.flavor.name}</span>
                    </div>
                     <div className="flex justify-between">
                      <span className="font-semibold">Size:</span>
                      <span>{order.size?.name}</span>
                    </div>
                    {order.toppings.length > 0 && (
                      <div>
                        <span className="font-semibold">Toppings:</span>
                        <ul className="list-disc pl-5">
                          {order.toppings.map(t => <li key={t.id}>{t.name}</li>)}
                        </ul>
                      </div>
                    )}
                    <Separator />
                    <div className="flex justify-between text-2xl font-bold">
                      <span>Total:</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                    {total > 0 && <CurrencyConverter amount={total} />}
                  </>
                ) : (
                  <p className="text-muted-foreground text-center">Start by picking a flavor!</p>
                )}
                
                <Button onClick={proceedToCheckout} disabled={!order.flavor || !order.size} className="w-full text-lg py-6">
                  Proceed to Checkout
                </Button>
                <FlavorSuggester />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
