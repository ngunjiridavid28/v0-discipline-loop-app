'use client'

import { Task, categoryColors } from '@/lib/types'
import { Checkbox } from './ui/checkbox'

interface DailyChecklistProps {
  tasks: Task[]
  completedTasks: string[]
  minimumMode: boolean
  onTaskToggle: (taskId: string) => void
}

export function DailyChecklist({
  tasks,
  completedTasks,
  minimumMode,
  onTaskToggle,
}: DailyChecklistProps) {
  const displayTasks = minimumMode ? [tasks[0]] : tasks

  return (
    <div className="space-y-3">
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-3">Today&apos;s Tasks</h2>
        {minimumMode && (
          <p className="text-sm text-muted-foreground mb-3 p-2 bg-accent/10 rounded border border-accent/20">
            Minimum Mode Active - Study for 20 minutes to protect your streak
          </p>
        )}
      </div>

      <div className="space-y-2">
        {displayTasks.map((task) => {
          const isCompleted = completedTasks.includes(task.id)
          const categoryColor = categoryColors[task.category]

          return (
            <div
              key={task.id}
              className={`flex items-start gap-3 p-4 rounded-lg border transition-all ${
                isCompleted
                  ? 'bg-card/50 border-accent/30'
                  : 'bg-card border-border hover:border-accent/50'
              }`}
            >
              <Checkbox
                id={task.id}
                checked={isCompleted}
                onCheckedChange={() => onTaskToggle(task.id)}
                className="mt-1"
              />
              <div className="flex-1">
                <label
                  htmlFor={task.id}
                  className={`block font-medium cursor-pointer ${
                    isCompleted ? 'line-through text-muted-foreground' : 'text-foreground'
                  }`}
                >
                  {task.title}
                </label>
                <div className="flex gap-2 mt-2 flex-wrap">
                  <span className={`text-xs px-2 py-1 rounded ${categoryColor}`}>
                    {task.category}
                  </span>
                  {task.duration > 0 && (
                    <span className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground">
                      {task.duration} min
                    </span>
                  )}
                  {task.isRequired && (
                    <span className="text-xs px-2 py-1 rounded bg-accent text-accent-foreground font-medium">
                      Required
                    </span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
