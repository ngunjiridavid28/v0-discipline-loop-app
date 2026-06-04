'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { Reflection } from '@/lib/types'

interface ReflectionFormProps {
  initialReflection?: Reflection
  onSave: (reflection: Reflection) => void
}

export function ReflectionForm({
  initialReflection,
  onSave,
}: ReflectionFormProps) {
  const [learned, setLearned] = useState(initialReflection?.learned || '')
  const [blocked, setBlocked] = useState(initialReflection?.blocked || '')
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    try {
      onSave({ learned, blocked })
      setLearned('')
      setBlocked('')
    } finally {
      setIsSaving(false)
    }
  }

  const hasContent = learned.trim() || blocked.trim()

  return (
    <div className="p-6 rounded-lg bg-card border border-border">
      <h3 className="text-lg font-semibold text-foreground mb-4">Daily Reflection</h3>

      <div className="space-y-4">
        <div>
          <label htmlFor="learned" className="block text-sm font-medium text-foreground mb-2">
            What did you learn today?
          </label>
          <textarea
            id="learned"
            value={learned}
            onChange={(e) => setLearned(e.target.value)}
            placeholder="Share your key learnings..."
            className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            rows={3}
          />
        </div>

        <div>
          <label htmlFor="blocked" className="block text-sm font-medium text-foreground mb-2">
            What blocked you today?
          </label>
          <textarea
            id="blocked"
            value={blocked}
            onChange={(e) => setBlocked(e.target.value)}
            placeholder="Share challenges you faced..."
            className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            rows={3}
          />
        </div>

        <Button
          onClick={handleSave}
          disabled={!hasContent || isSaving}
          className="w-full"
        >
          {isSaving ? 'Saving...' : 'Save Reflection'}
        </Button>
      </div>
    </div>
  )
}
