'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { loadState, saveState, getDefaultState, getTodaysDate } from '@/lib/storage'
import { DisciplineLoopState, Task } from '@/lib/types'
import { Settings, RotateCw, Trash2 } from 'lucide-react'

export default function SettingsPage() {
  const defaultState = getDefaultState()
  const [state, setState] = useState<DisciplineLoopState>(defaultState)
  const [isLoading, setIsLoading] = useState(true)
  const [editingTasks, setEditingTasks] = useState<Task[]>([...defaultState.tasks])

  useEffect(() => {
    const initialState = loadState()
    setState(initialState)
    setEditingTasks([...initialState.tasks])
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  const handleResetData = () => {
    if (confirm('Are you sure? This will reset all your data and streak!')) {
      const defaultState = getDefaultState()
      setState(defaultState)
      saveState(defaultState)
      setEditingTasks([...defaultState.tasks])
    }
  }

  const handleClearReflections = () => {
    if (confirm('Are you sure? This will delete all reflections!')) {
      const newState = {
        ...state,
        dailyRecords: Object.entries(state.dailyRecords).reduce(
          (acc, [date, record]) => {
            acc[date] = { ...record, reflection: undefined }
            return acc
          },
          {} as Record<string, any>
        ),
      }
      setState(newState)
      saveState(newState)
    }
  }

  const handleTaskChange = (index: number, field: keyof Task, value: any) => {
    const newTasks = [...editingTasks]
    newTasks[index] = { ...newTasks[index], [field]: value }
    setEditingTasks(newTasks)
  }

  const handleSaveTasks = () => {
    const newState = { ...state, tasks: editingTasks }
    setState(newState)
    saveState(newState)
  }

  const handleRemoveTask = (index: number) => {
    const newTasks = editingTasks.filter((_, i) => i !== index)
    setEditingTasks(newTasks)
  }

  const handleAddTask = () => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: 'New Task',
      category: 'Software Engineering',
      duration: 60,
      isRequired: true,
    }
    setEditingTasks([...editingTasks, newTask])
  }

  const hasUnsavedChanges = JSON.stringify(editingTasks) !== JSON.stringify(state.tasks)

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Settings className="w-8 h-8" />
          Settings
        </h1>
        <p className="text-muted-foreground mt-1">Customize your daily tasks and preferences</p>
      </div>

      {/* Tasks Management */}
      <div className="p-6 rounded-lg bg-card border border-border space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Daily Tasks</h2>

        <div className="space-y-4">
          {editingTasks.map((task, index) => (
            <div key={task.id} className="p-4 rounded-lg bg-muted/30 border border-border space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Task Title
                    </label>
                    <input
                      type="text"
                      value={task.title}
                      onChange={(e) => handleTaskChange(index, 'title', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">
                        Category
                      </label>
                      <select
                        value={task.category}
                        onChange={(e) =>
                          handleTaskChange(
                            index,
                            'category',
                            e.target.value as Task['category']
                          )
                        }
                        className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground"
                      >
                        <option>Software Engineering</option>
                        <option>Python</option>
                        <option>Ethical Hacking</option>
                        <option>AWS</option>
                        <option>Fitness</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">
                        Duration (minutes)
                      </label>
                      <input
                        type="number"
                        value={task.duration}
                        onChange={(e) => handleTaskChange(index, 'duration', parseInt(e.target.value))}
                        className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={task.isRequired}
                      onChange={(e) => handleTaskChange(index, 'isRequired', e.target.checked)}
                      className="w-4 h-4 rounded border border-input"
                    />
                    <span className="text-sm text-foreground">Mark as required for streak</span>
                  </label>
                </div>

                <button
                  onClick={() => handleRemoveTask(index)}
                  className="ml-4 p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <Button onClick={handleAddTask} variant="outline" className="w-full">
          + Add Task
        </Button>

        {hasUnsavedChanges && (
          <Button onClick={handleSaveTasks} className="w-full">
            Save Changes
          </Button>
        )}
      </div>

      {/* Data Management */}
      <div className="p-6 rounded-lg bg-card border border-border space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Data Management</h2>

        <div className="space-y-3">
          <Button
            onClick={handleClearReflections}
            variant="outline"
            className="w-full justify-center"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear All Reflections
          </Button>

          <Button
            onClick={handleResetData}
            variant="outline"
            className="w-full justify-center text-destructive hover:text-destructive"
          >
            <RotateCw className="w-4 h-4 mr-2" />
            Reset All Data
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          Warning: These actions cannot be undone. Please back up your data if needed.
        </p>
      </div>

      {/* App Info */}
      <div className="p-6 rounded-lg bg-muted/30 border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-3">About</h2>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>Discipline Loop v1.0</p>
          <p>Total Tasks: {editingTasks.length}</p>
          <p>Total Reflections: {Object.values(state.dailyRecords).filter((r) => r.reflection).length}</p>
          <p>All data is stored locally in your browser</p>
        </div>
      </div>
    </div>
  )
}
