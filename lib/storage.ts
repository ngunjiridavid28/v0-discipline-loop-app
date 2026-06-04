import { Task, DailyRecord, DisciplineLoopState } from './types'

const STORAGE_KEY = 'discipline_loop_state'

// Default tasks
const DEFAULT_TASKS: Task[] = [
  {
    id: '1',
    title: 'Software Engineering',
    category: 'Software Engineering',
    duration: 60,
    isRequired: true,
  },
  {
    id: '2',
    title: 'Python Practice',
    category: 'Python',
    duration: 60,
    isRequired: true,
  },
  {
    id: '3',
    title: 'Ethical Hacking / Cisco',
    category: 'Ethical Hacking',
    duration: 60,
    isRequired: true,
  },
  {
    id: '4',
    title: 'AWS',
    category: 'AWS',
    duration: 0,
    isRequired: false,
  },
  {
    id: '5',
    title: 'Walking / Exercise',
    category: 'Fitness',
    duration: 30,
    isRequired: true,
  },
]

export function loadState(): DisciplineLoopState {
  if (typeof window === 'undefined') {
    return getDefaultState()
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error('Failed to load state from localStorage:', error)
  }

  return getDefaultState()
}

export function getDefaultState(): DisciplineLoopState {
  return {
    tasks: DEFAULT_TASKS,
    dailyRecords: {},
    currentStreak: 0,
    isDarkMode: true,
    lastCompletionDate: '',
  }
}

export function saveState(state: DisciplineLoopState): void {
  if (typeof window === 'undefined') return

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (error) {
    console.error('Failed to save state to localStorage:', error)
  }
}

export function getTodaysDate(): string {
  const today = new Date()
  return today.toISOString().split('T')[0]
}

export function getTodaysRecord(state: DisciplineLoopState): DailyRecord {
  const today = getTodaysDate()
  return (
    state.dailyRecords[today] || {
      date: today,
      completedTasks: [],
      minimumMode: false,
      streak: state.currentStreak,
      reflection: undefined,
    }
  )
}

export function saveTodaysRecord(
  state: DisciplineLoopState,
  record: DailyRecord
): DisciplineLoopState {
  const today = getTodaysDate()
  return {
    ...state,
    dailyRecords: {
      ...state.dailyRecords,
      [today]: record,
    },
  }
}

export function calculateStreak(state: DisciplineLoopState): number {
  let streak = 0
  const today = new Date()
  let checkDate = new Date(today)

  for (let i = 0; i < 365; i++) {
    const dateStr = checkDate.toISOString().split('T')[0]
    const record = state.dailyRecords[dateStr]

    if (!record) {
      break
    }

    if (record.completedTasks.length === 0 && !record.minimumMode) {
      break
    }

    streak++
    checkDate.setDate(checkDate.getDate() - 1)
  }

  return streak
}

export function isTaskCompleted(
  state: DisciplineLoopState,
  taskId: string
): boolean {
  const today = getTodaysRecord(state)
  return today.completedTasks.includes(taskId)
}

export function toggleTaskCompletion(
  state: DisciplineLoopState,
  taskId: string
): DisciplineLoopState {
  const today = getTodaysDate()
  const record = getTodaysRecord(state)
  const isCompleted = record.completedTasks.includes(taskId)

  if (isCompleted) {
    record.completedTasks = record.completedTasks.filter((id) => id !== taskId)
  } else {
    record.completedTasks.push(taskId)
  }

  return saveTodaysRecord(state, record)
}

export function getAllCompletedToday(state: DisciplineLoopState): boolean {
  const record = getTodaysRecord(state)
  const requiredTasks = state.tasks.filter((t) => t.isRequired)

  if (record.minimumMode) {
    return true
  }

  return requiredTasks.every((task) => record.completedTasks.includes(task.id))
}

export function activateMinimumMode(
  state: DisciplineLoopState
): DisciplineLoopState {
  const today = getTodaysDate()
  const record = getTodaysRecord(state)
  record.minimumMode = true
  // Clear all tasks except the first one (study 20 minutes)
  record.completedTasks = []
  return saveTodaysRecord(state, record)
}

export function getWeeklyStats(
  state: DisciplineLoopState
): { date: string; status: 'completed' | 'minimum' | 'missed' }[] {
  const stats = []
  const today = new Date()

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]
    const record = state.dailyRecords[dateStr]

    if (!record) {
      stats.push({ date: dateStr, status: 'missed' })
    } else if (record.minimumMode) {
      stats.push({ date: dateStr, status: 'minimum' })
    } else {
      stats.push({ date: dateStr, status: 'completed' })
    }
  }

  return stats
}

export function getReflectionHistory(
  state: DisciplineLoopState
): { date: string; learned: string; blocked: string }[] {
  return Object.entries(state.dailyRecords)
    .filter(([, record]) => record.reflection)
    .map(([date, record]) => ({
      date,
      learned: record.reflection?.learned || '',
      blocked: record.reflection?.blocked || '',
    }))
    .sort((a, b) => b.date.localeCompare(a.date))
}
