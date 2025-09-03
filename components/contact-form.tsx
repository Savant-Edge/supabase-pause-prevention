'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { submitContactForm } from '@/app/actions/contact'
import { CheckCircle, AlertCircle } from 'lucide-react'

const initialState = {
  success: false,
  error: null,
  message: null
}

export function ContactForm() {
  const [state, action, isPending] = useActionState(submitContactForm, initialState)

  return (
    <Card className="bg-[#1A2A3F] border-[#2A7F9E]/30">
      <CardHeader>
        <CardTitle className="font-raleway text-3xl text-[#F4F6F8]">Send us a message</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={action} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="font-lato text-[#7B8A99] text-base mb-2 block">
                First Name *
              </label>
              <Input 
                id="firstName"
                name="firstName"
                required
                className="bg-[#1F2F46] border-[#2A7F9E]/30 text-[#F4F6F8] focus:border-[#5EC7C6] text-lg" 
                placeholder="John"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="font-lato text-[#7B8A99] text-base mb-2 block">
                Last Name *
              </label>
              <Input 
                id="lastName"
                name="lastName"
                required
                className="bg-[#1F2F46] border-[#2A7F9E]/30 text-[#F4F6F8] focus:border-[#5EC7C6] text-lg" 
                placeholder="Doe"
              />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="font-lato text-[#7B8A99] text-base mb-2 block">
              Email *
            </label>
            <Input 
              id="email"
              name="email"
              type="email" 
              required
              className="bg-[#1F2F46] border-[#2A7F9E]/30 text-[#F4F6F8] focus:border-[#5EC7C6] text-lg" 
              placeholder="john@company.com"
            />
          </div>
          <div>
            <label htmlFor="company" className="font-lato text-[#7B8A99] text-base mb-2 block">
              Company
            </label>
            <Input 
              id="company"
              name="company"
              className="bg-[#1F2F46] border-[#2A7F9E]/30 text-[#F4F6F8] focus:border-[#5EC7C6] text-lg" 
              placeholder="Your Company"
            />
          </div>
          <div>
            <label htmlFor="message" className="font-lato text-[#7B8A99] text-base mb-2 block">
              Message *
            </label>
            <Textarea 
              id="message"
              name="message"
              required
              className="bg-[#1F2F46] border-[#2A7F9E]/30 text-[#F4F6F8] focus:border-[#5EC7C6] min-h-[120px] text-lg" 
              placeholder="Tell us about your business needs..."
            />
          </div>
          
          {/* Success/Error Messages */}
          {state?.success && (
            <div className="flex items-center space-x-2 text-green-400 bg-green-400/10 p-3 rounded-lg">
              <CheckCircle className="w-5 h-5" />
              <span className="font-lato text-base">{state.message}</span>
            </div>
          )}
          
          {state?.error && (
            <div className="flex items-center space-x-2 text-red-400 bg-red-400/10 p-3 rounded-lg">
              <AlertCircle className="w-5 h-5" />
              <span className="font-lato text-base">{state.error}</span>
            </div>
          )}
          
          <Button 
            type="submit"
            disabled={isPending}
            className="w-full bg-gradient-to-r from-[#2A7F9E] to-[#5EC7C6] hover:from-[#5EC7C6] hover:to-[#2A7F9E] text-white font-raleway text-xl disabled:opacity-50"
          >
            {isPending ? 'Sending...' : 'Send Message'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
