'use client'

import { useState, useEffect } from 'react'
import { loadState, getWeeklyStats, calculateStreak, getDefaultState } from '@/lib/storage'
import { DisciplineLoopState } from '@/lib/types'
import { Calendar, Flame } from 'lucide-react'

export default function WeeklyPage() {
  const [state, setState] = useState<DisciplineLoopState>(getDefaultState())
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initialState = loadState()
    const updatedStreak = calculateStreak(initialState)
    initialState.currentStreak = updatedStreak
    setState(initialState)
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  const weeklyStats = getWeeklyStats(state)
  const completedDays = weeklyStats.filter((s) => s.status === 'completed').length
  const minimumDays = weeklyStats.filter((s) => s.status === 'minimum').length
  const completionPercentage = Math.round(((completedDays + minimumDays) / 7) * 100)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-accent'
      case 'minimum':
        return 'bg-yellow-500'
      case 'missed':
        return 'bg-destructive'
      default:
        return 'bg-muted'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed'
      case 'minimum':
        return 'Minimum Mode'
      case 'missed':
        return 'Missed'
      default:
        return 'Unknown'
    }
  }

  const getDayName = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00')
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Calendar className="w-8 h-8" />
          Weekly Progress
        </h1>
        <p className="text-muted-foreground mt-1">Last 7 days overview</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-lg bg-card border border-border">
          <p className="text-sm text-muted-foreground mb-1">Completion Rate</p>
          <p className="text-2xl font-bold text-foreground">{completionPercentage}%</p>
        </div>
        <div className="p-4 rounded-lg bg-card border border-border">
          <p className="text-sm text-muted-foreground mb-1">Full Days</p>
          <p className="text-2xl font-bold text-accent">{completedDays}</p>
        </div>
        <div className="p-4 rounded-lg bg-card border border-border">
          <p className="text-sm text-muted-foreground mb-1">Minimum Mode</p>
          <p className="text-2xl font-bold text-yellow-500">{minimumDays}</p>
        </div>
        <div className="p-4 rounded-lg bg-card border border-border">
          <p className="text-sm text-muted-foreground mb-1">Current Streak</p>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-bold text-foreground">{state.currentStreak}</p>
            <Flame className="w-5 h-5 text-accent" />
          </div>
        </div>
      </div>

      {/* Weekly Calendar */}
      <div className="p-6 rounded-lg bg-card border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-6">This Week</h2>
        <div className="space-y-3">
          {weeklyStats.map((stat) => (
            <div
              key={stat.date}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border/50 hover:border-border transition-colors"
            >
              <span className="font-medium text-foreground">{getDayName(stat.date)}</span>
              <div className="flex items-center gap-3">
                <div
                  className={`w-3 h-3 rounded-full ${getStatusColor(stat.status)}`}
                ></div>
                <span className="text-sm text-muted-foreground">{getStatusLabel(stat.status)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
        <p className="text-sm font-semibold text-foreground mb-3">Status Legend:</p>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent"></div>
            <span className="text-muted-foreground">All tasks completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-muted-foreground">Minimum mode</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive"></div>
            <span className="text-muted-foreground">Day missed</span>
          </div>
        </div>
      </div>
    </div>
  )
}
