"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { AppHeader } from "@/components/header";
import type { Order } from "@/lib/types";
import { Home, Phone } from "lucide-react";
import { CurrencyConverter } from "@/components/currency-converter";

const addressSchema = z.object({
  address: z.string().min(10, "Please enter a valid address"),
  apartment: z.string().optional(),
  phone: z.string().min(10, "Please enter a valid phone number"),
});

export default function CheckoutPage() {
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const savedOrder = localStorage.getItem("scoopSendOrder");
    if (savedOrder) {
      setOrder(JSON.parse(savedOrder));
    } else {
      router.push('/menu');
    }
  }, [router]);

  const form = useForm<z.infer<typeof addressSchema>>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      address: "",
      apartment: "",
      phone: "",
    },
  });

  function onSubmit(values: z.infer<typeof addressSchema>) {
    console.log(values);
    router.push("/tracking");
  }

  if (!order) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading your order...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="container mx-auto p-4 md:p-8">
        <h1 className="text-3xl font-bold font-headline mb-8">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-headline">Delivery Details</CardTitle>
                <CardDescription>Where should we send your delicious ice cream?</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2"><Home /> Street Address</FormLabel>
                          <FormControl>
                            <Textarea placeholder="123 Ice Cream Lane" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="apartment"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Apartment, suite, etc. (optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Apt. 4B" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2"><Phone /> Contact Number</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="(123) 456-7890" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full text-lg py-6">Confirm Order</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <Card className="sticky top-24 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-headline">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="font-semibold">Flavor:</span>
                  <span>{order.flavor?.name}</span>
                </div>
                 <div className="flex justify-between">
                  <span className="font-semibold">Size:</span>
                  <span>{order.size?.name}</span>
                </div>
                {order.toppings.length > 0 && (
                  <div>
                    <span className="font-semibold">Toppings:</span>
                    <ul className="list-inside list-disc text-right">
                      {order.toppings.map(t => <li key={t.id}>{t.name}</li>)}
                    </ul>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between text-2xl font-bold">
                  <span>Total:</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
                <CurrencyConverter amount={order.total} />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
