'use client'

import { useState, useEffect } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'
import { Button } from './ui/button'

interface FocusTimerProps {
  workDuration?: number
  breakDuration?: number
}

type TimerState = 'idle' | 'working' | 'break'

export function FocusTimer({
  workDuration = 25,
  breakDuration = 5,
}: FocusTimerProps) {
  const [timeLeft, setTimeLeft] = useState(workDuration * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [timerState, setTimerState] = useState<TimerState>('working')

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0 && isRunning) {
      // Timer finished
      if (timerState === 'working') {
        setTimerState('break')
        setTimeLeft(breakDuration * 60)
      } else {
        setTimerState('working')
        setTimeLeft(workDuration * 60)
      }
      // Play notification sound (optional)
      playNotification()
    }

    return () => clearInterval(interval)
  }, [isRunning, timeLeft, timerState, workDuration, breakDuration])

  const playNotification = () => {
    try {
      // Create a simple beep sound
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      oscillator.frequency.value = 800
      oscillator.type = 'sine'
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.5)
    } catch (error) {
      // Silently fail if audio context is not supported
    }
  }

  const toggleTimer = () => setIsRunning(!isRunning)

  const resetTimer = () => {
    setIsRunning(false)
    setTimerState('working')
    setTimeLeft(workDuration * 60)
  }

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const displayTime = `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}`

  return (
    <div className="p-6 rounded-lg bg-card border border-border">
      <h3 className="text-lg font-semibold text-foreground mb-4">Focus Timer</h3>

      <div className="mb-6">
        <div className="inline-block px-4 py-2 rounded-lg bg-muted">
          <p className="text-sm text-muted-foreground mb-1">
            {timerState === 'working' ? 'Focus Time' : 'Break Time'}
          </p>
          <p className="text-4xl font-mono font-bold text-foreground">{displayTime}</p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          size="sm"
          variant={isRunning ? 'secondary' : 'default'}
          onClick={toggleTimer}
          className="flex items-center gap-2"
        >
          {isRunning ? (
            <>
              <Pause className="w-4 h-4" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Start
            </>
          )}
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={resetTimer}
          className="flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
      </div>
    </div>
  )
}
