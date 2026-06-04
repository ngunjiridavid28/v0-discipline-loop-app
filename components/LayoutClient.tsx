'use client'

import { ThemeProvider } from './ThemeProvider'
import { Navigation } from './Navigation'

export function LayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <div className="flex h-screen overflow-hidden">
        <Navigation />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </ThemeProvider>
  )
}
