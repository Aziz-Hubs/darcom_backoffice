'use client'

import * as React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  PhoneIcon, 
  MailIcon, 
  MessageCircleIcon as ChatIcon, 
  ChevronLeftIcon as BackIcon,
  HelpCircleIcon as FaqIcon,
  ExternalLinkIcon as LinkIcon
} from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion'

export default function HelpdeskPage() {
  const contactChannels = [
    {
      title: 'Phone Support',
      description: 'Available Mon-Fri, 9am - 6pm',
      value: '+966 50 000 0000',
      icon: PhoneIcon,
      href: 'tel:+966500000000'
    },
    {
      title: 'Email Support',
      description: 'Response within 24 hours',
      value: 'support@darcom.com',
      icon: MailIcon,
      href: 'mailto:support@darcom.com'
    },
    {
      title: 'WhatsApp Business',
      description: 'Instant messages for agents',
      value: 'Chat with us',
      icon: ChatIcon,
      href: '#'
    }
  ]

  const faqs = [
    {
      question: 'How do I reset my credentials?',
      answer: 'Currently, credentials are tied to your phone number and managed via OTP. If you change your number, please contact your manager to update your profile in the system.'
    },
    {
      question: 'I am not receiving the OTP code.',
      answer: 'Please ensure you have a stable network connection and that the number entered is correct including the country code. If the problem persists, wait 2 minutes before requesting a new code.'
    },
    {
      question: 'Access Denied error on login.',
      answer: 'This might happen if your account is not yet activated or if your contract has expired. Contact your regional manager or the helpdesk for reactivation.'
    },
    {
      question: 'Can I log in from multiple devices?',
      answer: 'Yes, but for security reasons, each session requires a fresh OTP verification. Your previous session might be logged out automatically.'
    }
  ]

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-6"
      >
        <div className="flex items-center">
          <Link 
            href="/auth/login" 
            className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), "text-muted-foreground hover:text-foreground")}
          >
            <BackIcon className="size-4 mr-2" />
            Back to Login
          </Link>
        </div>

        <Card className="border-zinc-200/50 shadow-xl dark:border-zinc-800/50 backdrop-blur-sm bg-white/80 dark:bg-zinc-900/80 overflow-hidden">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto bg-primary/10 p-3 rounded-2xl w-fit mb-4">
              <FaqIcon className="size-6 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight">Helpdesk Support</CardTitle>
            <CardDescription>
              Find answers and contact our support team
            </CardDescription>
          </CardHeader>

          <CardContent className="p-6 md:p-8 space-y-8">
            <div className="grid md:grid-cols-3 gap-4">
              {contactChannels.map((channel, i) => (
                <a 
                  key={i} 
                  href={channel.href}
                  className={cn(
                    "flex flex-col items-center justify-center p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 hover:bg-white dark:hover:bg-zinc-800 hover:shadow-md transition-all group gap-3"
                  )}
                >
                  <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <channel.icon className="size-5 text-primary" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold">{channel.title}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">{channel.description}</p>
                  </div>
                  <div className="text-xs font-medium text-primary flex items-center mt-auto pt-2">
                    {channel.value}
                    <LinkIcon className="size-3 ml-2" />
                  </div>
                </a>
              ))}
            </div>

            <Separator className="bg-zinc-200/50 dark:bg-zinc-800/50" />

            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">Frequently Asked Questions</h3>
              <Accordion className="w-full">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-zinc-200/50 dark:border-zinc-800/50 px-1">
                    <AccordionTrigger className="text-sm font-semibold hover:no-underline hover:text-primary transition-colors py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-xs text-muted-foreground leading-relaxed pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground">
          © 2026 Darcom Agent Manager. Powered by Supabase & ShadCN.
        </p>
      </motion.div>
    </div>
  )
}
