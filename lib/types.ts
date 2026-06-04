export interface Task {
  id: string
  title: string
  category: 'Software Engineering' | 'Python' | 'Ethical Hacking' | 'AWS' | 'Fitness'
  duration: number // minutes
  isRequired: boolean
  completed?: boolean
}

export interface Reflection {
  learned: string
  blocked: string
}

export interface DailyRecord {
  date: string // YYYY-MM-DD
  completedTasks: string[] // task IDs
  minimumMode: boolean
  streak: number
  reflection?: Reflection
}

export interface DisciplineLoopState {
  tasks: Task[]
  dailyRecords: Record<string, DailyRecord>
  currentStreak: number
  isDarkMode: boolean
  lastCompletionDate: string
}

export const categoryColors: Record<Task['category'], string> = {
  'Software Engineering': 'bg-blue-500 text-white',
  'Python': 'bg-yellow-500 text-black',
  'Ethical Hacking': 'bg-red-500 text-white',
  'AWS': 'bg-orange-500 text-white',
  'Fitness': 'bg-green-500 text-white',
}
