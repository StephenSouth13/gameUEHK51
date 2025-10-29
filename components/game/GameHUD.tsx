"use client"

interface GameHUDProps {
  lives: number
  score: number
  level: number
  timeRemaining: number
  formatTime: (seconds: number) => string
}

export default function GameHUD({ lives, score, level, timeRemaining, formatTime }: GameHUDProps) {
  return (
    <div className="w-full bg-black border-b-2 border-glow-green p-4 flex justify-between items-center">
      <div className="flex gap-8">
        <div className="glow-green">
          <span className="text-sm opacity-70">LIVES</span>
          <p className="text-2xl font-bold">{lives}</p>
        </div>
        <div className="glow-cyan">
          <span className="text-sm opacity-70">LEVEL</span>
          <p className="text-2xl font-bold">{level}</p>
        </div>
        <div className="glow-pink">
          <span className="text-sm opacity-70">SCORE</span>
          <p className="text-2xl font-bold">{score}</p>
        </div>
      </div>

      <div className="text-center">
        <p className="text-sm opacity-70 glow-cyan">TIME REMAINING</p>
        <p
          className={`text-3xl font-bold font-mono ${timeRemaining < 60 ? "glow-pink animate-flicker" : "glow-green"}`}
        >
          {formatTime(timeRemaining)}
        </p>
      </div>
    </div>
  )
}
