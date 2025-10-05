"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"

export default function NewsletterPage() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    setSubscribed(true)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="text-center mb-8">
          <Mail className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl font-extrabold text-foreground mb-4">Newsletter</h1>
          <p className="text-xl text-muted-foreground">
            Stay updated with the latest insights, research, and features from Project Profound
          </p>
        </div>

        {!subscribed ? (
          <form onSubmit={handleSubscribe} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full"
              />
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white">
              Subscribe
            </Button>
          </form>
        ) : (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">✓</div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Thank you for subscribing!</h2>
            <p className="text-muted-foreground">You'll receive our next newsletter in your inbox soon.</p>
          </div>
        )}
      </div>
    </div>
  )
}
