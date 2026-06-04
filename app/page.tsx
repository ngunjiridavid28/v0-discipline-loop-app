'use client'

import { useState, useEffect } from 'react'
import { DailyChecklist } from '@/components/DailyChecklist'
import { StreakDisplay } from '@/components/StreakDisplay'
import { FocusTimer } from '@/components/FocusTimer'
import { ReflectionForm } from '@/components/ReflectionForm'
import { Button } from '@/components/ui/button'
import {
  loadState,
  saveState,
  getTodaysDate,
  getTodaysRecord,
  toggleTaskCompletion,
  calculateStreak,
  getAllCompletedToday,
  activateMinimumMode,
  getDefaultState,
} from '@/lib/storage'
import { DisciplineLoopState, Reflection } from '@/lib/types'

export default function HomePage() {
  const [state, setState] = useState<DisciplineLoopState>(getDefaultState())
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load state from localStorage
    const initialState = loadState()
    const updatedStreak = calculateStreak(initialState)
    initialState.currentStreak = updatedStreak
    setState(initialState)
    setIsLoading(false)
  }, [])

  if (isLoading || !state) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  const todayRecord = getTodaysRecord(state)
  const allCompleted = getAllCompletedToday(state)
  const isAtRisk = todayRecord.completedTasks.length === 0 && !todayRecord.minimumMode

  const handleTaskToggle = (taskId: string) => {
    const newState = toggleTaskCompletion(state, taskId)
    const updatedStreak = calculateStreak(newState)
    newState.currentStreak = updatedStreak
    setState(newState)
    saveState(newState)
  }

  const handleMinimumMode = () => {
    const newState = activateMinimumMode(state)
    setState(newState)
    saveState(newState)
  }

  const handleReflectionSave = (reflection: Reflection) => {
    const today = getTodaysDate()
    const newState = {
      ...state,
      dailyRecords: {
        ...state.dailyRecords,
        [today]: {
          ...todayRecord,
          reflection,
        },
      },
    }
    setState(newState)
    saveState(newState)
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Today&apos;s Discipline</h1>
        <p className="text-muted-foreground mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Checklist */}
          <DailyChecklist
            tasks={state.tasks}
            completedTasks={todayRecord.completedTasks}
            minimumMode={todayRecord.minimumMode}
            onTaskToggle={handleTaskToggle}
          />

          {/* Buttons */}
          {!todayRecord.minimumMode && !allCompleted && (
            <Button
              onClick={handleMinimumMode}
              variant="outline"
              className="w-full"
            >
              Activate Minimum Mode (20-minute study)
            </Button>
          )}

          {/* Timer */}
          <FocusTimer />

          {/* Reflection */}
          <ReflectionForm
            initialReflection={todayRecord.reflection}
            onSave={handleReflectionSave}
          />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <StreakDisplay
            streak={state.currentStreak}
            isAtRisk={isAtRisk}
          />

          {allCompleted && (
            <div className="p-4 rounded-lg bg-accent/10 border border-accent/30 text-center">
              <p className="text-sm font-semibold text-accent">
                Excellent! All tasks completed today!
              </p>
            </div>
          )}

          {todayRecord.minimumMode && (
            <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-center">
              <p className="text-sm font-semibold text-yellow-600 dark:text-yellow-400">
                Minimum Mode active - Study for 20 minutes to protect your streak
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
