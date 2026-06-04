'use client'

import { Flame } from 'lucide-react'

interface StreakDisplayProps {
  streak: number
  isAtRisk: boolean
}

export function StreakDisplay({ streak, isAtRisk }: StreakDisplayProps) {
  const getMotivationalMessage = (streak: number) => {
    if (streak === 0) return 'Start your streak today!'
    if (streak < 7) return `${streak} day(s) - Keep it going!`
    if (streak < 30) return `${streak} day(s) - You&apos;re on fire!`
    if (streak < 100) return `${streak} day(s) - Incredible momentum!`
    return `${streak} day(s) - You&apos;re unstoppable!`
  }

  return (
    <div
      className={`p-6 rounded-lg border-2 transition-all ${
        isAtRisk
          ? 'bg-destructive/10 border-destructive'
          : 'bg-accent/10 border-accent'
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-2">Current Streak</p>
          <div className="flex items-center gap-2">
            <span className="text-4xl font-bold text-foreground">{streak}</span>
            <Flame className={`w-8 h-8 ${isAtRisk ? 'text-destructive' : 'text-accent'}`} />
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            {getMotivationalMessage(streak)}
          </p>
          {isAtRisk && (
            <p className="text-xs text-destructive font-semibold mt-2">
              ⚠ Streak at risk - complete today to maintain!
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
