"use client"

import { Button } from "@/components/ui/button"
import { Phone, X } from "lucide-react"
import { useState } from "react"

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-t from-background to-background/80 backdrop-blur-sm border-t border-border p-4 md:bottom-6 md:right-6 md:left-auto md:w-auto md:bg-primary md:border-0 md:rounded-lg">
      <div className="flex items-center justify-between gap-4 md:flex-col">
        <div className="flex-1 md:flex-none">
          <Button
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 md:w-full flex items-center gap-2"
            size="lg"
          >
            <Phone className="w-5 h-5" />
            Book Now
          </Button>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="p-1 md:hidden text-foreground hover:text-primary"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
