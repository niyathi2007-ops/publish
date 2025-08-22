"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AppHeader } from "@/components/header";
import { CheckCircle, Clock, User, Phone } from "lucide-react";

export default function TrackingPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(13);
  const [eta, setEta] = useState(0);

  useEffect(() => {
    localStorage.removeItem("scoopSendOrder");
    const randomEta = Math.floor(Math.random() * (25 - 10 + 1)) + 10;
    setEta(randomEta);
    
    const timer = setTimeout(() => setProgress(66), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="container mx-auto p-4 md:p-8 flex flex-col items-center">
        <Card className="w-full max-w-2xl shadow-lg text-center">
          <CardHeader>
            <div className="mx-auto bg-green-100 rounded-full p-3 w-fit">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <CardTitle className="text-3xl font-headline mt-4">Order Confirmed!</CardTitle>
            <CardDescription className="text-lg">Your ice cream is on its way.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
                <p className="text-muted-foreground flex items-center justify-center gap-2"><Clock /> Estimated Arrival</p>
                <p className="text-2xl font-bold">{eta} minutes</p>
                <Progress value={progress} className="w-full mt-2" />
            </div>

            <Card className="text-left bg-card">
              <CardHeader>
                 <CardTitle className="text-xl font-headline">Your Delivery Driver</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center gap-4">
                  <Image
                    src="https://placehold.co/100x100.png"
                    alt="Delivery driver"
                    width={80}
                    height={80}
                    className="rounded-full"
                    data-ai-hint="person portrait"
                  />
                  <div className="space-y-2">
                    <p className="font-bold text-lg flex items-center gap-2"><User /> Alex Ray</p>
                    <p className="text-muted-foreground flex items-center gap-2"><Phone /> (555) 123-4567</p>
                  </div>
              </CardContent>
            </Card>

            <Button onClick={() => router.push('/menu')} className="w-full text-lg py-6">
              Start New Order
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
