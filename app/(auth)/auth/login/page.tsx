"use client"

import * as React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  PhoneIcon, 
  MessageSquareDiffIcon as OtpIcon, 
  ShieldCheckIcon as DevIcon, 
  HeadsetIcon as SupportIcon,
  Loader2Icon as SpinnerIcon,
  ChevronRightIcon as ArrowIcon,
  LogOutIcon as BackIcon,
  SearchIcon,
  CheckIcon,
  ChevronDownIcon
} from 'lucide-react'

import { cn } from '@/lib/utils'
import { createClient } from '@/supabase/client'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { ScrollArea } from '@/components/ui/scroll-area'
import { countries, type Country } from './country-data'

export default function LoginPage() {
  const router = useRouter()
  const supabase = createClient()
  
  const [step, setStep] = React.useState<'phone' | 'otp'>('phone')
  const [selectedCountry, setSelectedCountry] = React.useState<Country>(
    countries.find(c => c.code === 'JO') || countries[0]
  )
  const [phoneNumber, setPhoneNumber] = React.useState('')
  const [otp, setOtp] = React.useState('')
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [openSelector, setOpenSelector] = React.useState(false)

  // Format phone number: remove leading zero if present and prepend dial code
  const formattedPhoneNumber = phoneNumber.startsWith('0') ? phoneNumber.slice(1) : phoneNumber
  const fullPhoneNumber = `${selectedCountry.dialCode}${formattedPhoneNumber}`

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.signInWithOtp({
        phone: fullPhoneNumber,
      })
      if (error) throw error
      setStep('otp')
    } catch (err: any) {
      setError(err.message || 'Failed to send OTP')
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyOtp = async (token?: string) => {
    setIsLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.verifyOtp({
        phone: fullPhoneNumber,
        token: token || otp,
        type: 'sms',
      })
      if (error) throw error
      // Redirect to root "/" where the dashboard now resides
      router.push('/')
    } catch (err: any) {
      setError(err.message || 'Invalid OTP code')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDevBypass = async () => {
    setIsLoading(true)
    setError(null)
    
    // User-configured Jordan test number and OTP (123456)
    const devPhone = '+962786558654'
    const devOtp = '123456'
    
    const joCountry = countries.find(c => c.code === 'JO')
    if (joCountry) setSelectedCountry(joCountry)
    setPhoneNumber('786558654')
    setStep('otp')
    setOtp(devOtp)

    try {
      const { error } = await supabase.auth.verifyOtp({
        phone: devPhone,
        token: devOtp,
        type: 'sms',
      })
      if (error) throw error
      // Redirect to root "/"
      router.push('/')
    } catch (err: any) {
      console.warn('Dev bypass failed:', err)
      setError('Dev bypass failed. Please ensure +962786558654 is configured with 123456 in Supabase.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md">
      <Card className="border-zinc-200/50 shadow-xl dark:border-zinc-800/50 backdrop-blur-sm bg-white/80 dark:bg-zinc-900/80">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto bg-primary/10 p-3 rounded-2xl w-fit mb-4">
            <DevIcon className="size-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">Darcom Manager</CardTitle>
          <CardDescription>
            Access your agent management dashboard
          </CardDescription>
        </CardHeader>
        
        <CardContent className="grid gap-4">
          <AnimatePresence mode="wait">
            {step === 'phone' ? (
              <motion.form
                key="phone-step"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleSendOtp}
                className="grid gap-4"
              >
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="flex gap-2">
                    <Popover open={openSelector} onOpenChange={setOpenSelector}>
                    <PopoverTrigger>
                        <Button
                          variant="outline"
                          role="combobox"
                          aria-expanded={openSelector}
                          className="w-[100px] justify-between h-11 px-3 border-zinc-200 dark:border-zinc-800"
                        >
                          <span className="text-sm font-semibold">{selectedCountry.dialCode}</span>
                          <ChevronDownIcon className="size-4 opacity-50 shrink-0" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-[240px] p-0" align="start">
                        <Command>
                          <CommandInput placeholder="Search country..." className="h-9" />
                          <CommandList>
                            <CommandEmpty>No country found.</CommandEmpty>
                            <CommandGroup>
                              <ScrollArea className="h-[200px]">
                                {countries.map((country) => (
                                  <CommandItem
                                    key={country.code}
                                    value={country.name}
                                    onSelect={() => {
                                      setSelectedCountry(country)
                                      setOpenSelector(false)
                                    }}
                                    className="flex items-center justify-between py-2.5"
                                  >
                                    <div className="flex items-center gap-2">
                                      <span className="text-xs font-bold w-6 text-muted-foreground">{country.code}</span>
                                      <span className="text-sm">{country.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span className="text-xs text-muted-foreground">{country.dialCode}</span>
                                      {selectedCountry.code === country.code && (
                                        <CheckIcon className="size-4 text-primary" />
                                      )}
                                    </div>
                                  </CommandItem>
                                ))}
                              </ScrollArea>
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>

                    <div className="relative flex-1">
                      <PhoneIcon className="absolute left-3 top-3 size-4 text-muted-foreground" />
                      <Input 
                        id="phone" 
                        type="tel" 
                        placeholder="7 8655 8654" 
                        className="pl-10 h-11"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>
                <Button type="submit" className="w-full h-11 group" disabled={isLoading}>
                  {isLoading ? (
                    <SpinnerIcon className="size-4 animate-spin" />
                  ) : (
                    <>
                      Send OTP Code
                      <ArrowIcon className="size-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </motion.form>
            ) : (
              <motion.div
                key="otp-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid gap-6 justify-items-center"
              >
                <div className="text-center space-y-2">
                  <Label className="text-sm font-medium">Verify OTP</Label>
                  <p className="text-xs text-muted-foreground">
                    Sent to {fullPhoneNumber}
                  </p>
                </div>
                
                <InputOTP
                  maxLength={6}
                  value={otp}
                  onChange={setOtp}
                  onComplete={() => handleVerifyOtp()}
                  disabled={isLoading}
                >
                  <InputOTPGroup>
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <InputOTPSlot key={i} index={i} className="size-11" />
                    ))}
                  </InputOTPGroup>
                </InputOTP>

                <div className="flex w-full gap-2">
                  <Button 
                    variant="outline" 
                    className="flex-1" 
                    onClick={() => setStep('phone')}
                    disabled={isLoading}
                  >
                    <BackIcon className="size-4 mr-2" />
                    Back
                  </Button>
                  <Button 
                    className="flex-1" 
                    onClick={() => handleVerifyOtp()}
                    disabled={isLoading || otp.length < 5}
                  >
                    {isLoading ? <SpinnerIcon className="size-4 animate-spin" /> : 'Verify'}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <div className="text-sm text-destructive font-medium text-center p-2 rounded-md bg-destructive/10 animate-in fade-in zoom-in duration-200">
              {error}
            </div>
          )}
        </CardContent>
        
        <CardFooter className="flex flex-col gap-3 pt-2">
          <div className="relative w-full">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-zinc-200 dark:border-zinc-800" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white dark:bg-zinc-900 px-2 text-muted-foreground">Support & Dev</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3 w-full">
            <Link 
              href="/auth/helpdesk" 
              className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), "text-xs text-muted-foreground hover:text-primary transition-colors")}
            >
              <SupportIcon className="size-3.5 mr-2" />
              Helpdesk
            </Link>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-xs text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20"
              onClick={handleDevBypass}
              disabled={isLoading}
            >
              <DevIcon className="size-3.5 mr-2" />
              Dev Bypass
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
