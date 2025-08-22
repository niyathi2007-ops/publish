"use client"

import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { auth } from '@/lib/firebase'
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth'
import { Loader2 } from 'lucide-react'

export default function AuthPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null)

  useEffect(() => {
    window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
      'size': 'invisible',
      'callback': (response: any) => {
        // reCAPTCHA solved, allow signInWithPhoneNumber.
      }
    });
  }, []);


  const handleProceed = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name && mobile.length >= 10) {
      setLoading(true);
      try {
        const phoneNumber = `+91${mobile}`; // Assuming Indian numbers for now
        const appVerifier = window.recaptchaVerifier;
        const result = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
        setConfirmationResult(result);
        setStep(2);
      } catch (error) {
        console.error("Error sending OTP:", error);
        // Handle error (e.g., show a toast)
      } finally {
        setLoading(false);
      }
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp && confirmationResult) {
      setLoading(true);
      try {
        await confirmationResult.confirm(otp);
        // User signed in successfully.
        router.push('/menu')
      } catch (error) {
        console.error("Error verifying OTP:", error);
         // Handle error (e.g., show a toast for invalid code)
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 font-body">
      <div id="recaptcha-container"></div>
      <div className="flex flex-col items-center justify-center text-center mb-8">
        <Image
          src="https://i.ibb.co/S4DjqLs/ice-cream-1.png"
          alt="ScoopSend hero image"
          width={128}
          height={128}
          className="mb-4"
        />
        <h1 className="text-5xl font-headline font-bold text-primary">ScoopSend</h1>
        <p className="text-muted-foreground mt-2 text-lg">Your favorite ice cream, delivered in a flash.</p>
      </div>
      <Card className="w-full max-w-sm shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">
            {step === 1 ? 'Welcome!' : 'Verify OTP'}
          </CardTitle>
          <CardDescription>
            {step === 1 ? 'Enter your details to login or sign up.' : `We've sent a code to ${mobile}`}
          </CardDescription>
        </CardHeader>
        <form onSubmit={step === 1 ? handleProceed : handleLogin}>
          <CardContent className="grid gap-4">
            {step === 1 ? (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" type="text" placeholder="Jane Doe" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="mobile">Mobile Number</Label>
                  <Input id="mobile" type="tel" placeholder="9876543210" value={mobile} onChange={(e) => setMobile(e.target.value)} required />
                </div>
              </>
            ) : (
              <div className="grid gap-2">
                <Label htmlFor="otp">One-Time Password</Label>
                <Input id="otp" type="text" inputMode="numeric" placeholder="123456" value={otp} onChange={e => setOtp(e.target.value)} required />
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button className="w-full" type="submit" disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : (step === 1 ? 'Send OTP' : 'Login')}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </main>
  )
}
