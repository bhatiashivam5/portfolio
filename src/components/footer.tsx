"use client"

import { Heart } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>© 2026 Shivam Bhatia. Made with</span>
            <Heart className="h-4 w-4 text-red-500 fill-current" />
            <span>using Next.js 15</span>
          </div>
          
          <div className="mt-4 md:mt-0">
            <p className="text-sm text-muted-foreground">
              Built with Next.js, TypeScript & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}