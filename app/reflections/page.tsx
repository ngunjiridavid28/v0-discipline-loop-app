'use client'

import { useState, useEffect } from 'react'
import { loadState, getReflectionHistory, getDefaultState } from '@/lib/storage'
import { DisciplineLoopState } from '@/lib/types'
import { BookOpen } from 'lucide-react'

export default function ReflectionsPage() {
  const [state, setState] = useState<DisciplineLoopState>(getDefaultState())
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initialState = loadState()
    setState(initialState)
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  const reflectionHistory = getReflectionHistory(state)

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00')
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <BookOpen className="w-8 h-8" />
          Reflection History
        </h1>
        <p className="text-muted-foreground mt-1">Review your daily insights and learnings</p>
      </div>

      {/* Reflections List */}
      {reflectionHistory.length === 0 ? (
        <div className="p-8 rounded-lg bg-card border border-border text-center">
          <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-3 opacity-50" />
          <p className="text-lg font-semibold text-foreground mb-1">No reflections yet</p>
          <p className="text-sm text-muted-foreground">
            Start capturing your daily learnings and blockers to see them here
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reflectionHistory.map((reflection) => (
            <div
              key={reflection.date}
              className="p-6 rounded-lg bg-card border border-border hover:border-border/80 transition-colors"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {formatDate(reflection.date)}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Learned */}
                <div>
                  <h4 className="text-sm font-medium text-accent mb-2">What you learned:</h4>
                  <p className="text-foreground whitespace-pre-wrap">
                    {reflection.learned || '(No entry)'}
                  </p>
                </div>

                {/* Blocked */}
                <div>
                  <h4 className="text-sm font-medium text-destructive mb-2">What blocked you:</h4>
                  <p className="text-foreground whitespace-pre-wrap">
                    {reflection.blocked || '(No entry)'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
