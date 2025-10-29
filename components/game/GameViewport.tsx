"use client"

import { useRef, useEffect, useState } from "react"
import { useGame } from "@/context/GameContext"
import { useTimer } from "@/hooks/useTimer"
import { useGameLoop } from "@/hooks/useGameLoop"
import { useSound } from "@/hooks/useSound"
import GameHUD from "./GameHUD"
import Player from "./Player"
import Obstacle from "./Obstacle"
import QuizOverlay from "./QuizOverlay"

interface GameObstacle {
  id: string
  x: number
  y: number
  width: number
  height: number
  type: "scammer" | "malware" | "phishing"
}

export default function GameViewport() {
  const { state, dispatch } = useGame()
  const { timeRemaining, formatTime } = useTimer()
  const { deltaTime } = useGameLoop()
  const viewportRef = useRef<HTMLDivElement>(null)
  const [playerX, setPlayerX] = useState(100)
  const [playerY, setPlayerY] = useState(300)
  const [scrollX, setScrollX] = useState(0)
  const [obstacles, setObstacles] = useState<GameObstacle[]>([])
  const [showQuiz, setShowQuiz] = useState(false)
  const [currentQuizId, setCurrentQuizId] = useState<string | null>(null)
  const [collisionCooldown, setCollisionCooldown] = useState(0)
  const [playerDirection, setPlayerDirection] = useState<"LEFT" | "RIGHT">("RIGHT")
  const keysPressed = useRef<Record<string, boolean>>({})

  const bgMusic = useSound("/sounds/background.mp3", { volume: 0.3, loop: true })

  useEffect(() => {
    // Start background music when component mounts
    bgMusic.play()
    return () => bgMusic.stop()
  }, [])

  useEffect(() => {
    const initialObstacles: GameObstacle[] = [
      { id: "obs1", x: 600, y: 250, width: 80, height: 80, type: "scammer" },
      { id: "obs2", x: 1200, y: 200, width: 80, height: 80, type: "malware" },
      { id: "obs3", x: 1800, y: 300, width: 80, height: 80, type: "phishing" },
      { id: "obs4", x: 2400, y: 250, width: 80, height: 80, type: "scammer" },
      { id: "obs5", x: 3000, y: 200, width: 80, height: 80, type: "malware" },
      { id: "obs6", x: 3600, y: 300, width: 80, height: 80, type: "phishing" },
      { id: "obs7", x: 4200, y: 250, width: 80, height: 80, type: "scammer" },
    ]
    setObstacles(initialObstacles)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = true
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false
    }

    const moveInterval = setInterval(() => {
      setPlayerX((prev) => {
        let newX = prev
        if (keysPressed.current["arrowright"] || keysPressed.current["d"]) {
          newX = Math.min(prev + 8, 5000)
          setPlayerDirection("RIGHT")
        }
        if (keysPressed.current["arrowleft"] || keysPressed.current["a"]) {
          newX = Math.max(prev - 8, 0)
          setPlayerDirection("LEFT")
        }
        return newX
      })

      setPlayerY((prev) => {
        let newY = prev
        if (keysPressed.current["arrowup"] || keysPressed.current["w"]) {
          newY = Math.max(prev - 8, 0)
        }
        if (keysPressed.current["arrowdown"] || keysPressed.current["s"]) {
          newY = Math.min(prev + 8, 500)
        }
        return newY
      })
    }, 30)

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)

    return () => {
      clearInterval(moveInterval)
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
    }
  }, [])

  useEffect(() => {
    const targetScroll = Math.max(0, playerX - 200)
    setScrollX((prev) => prev + (targetScroll - prev) * 0.1)
  }, [playerX])

  useEffect(() => {
    if (collisionCooldown > 0) {
      setCollisionCooldown((prev) => prev - 1)
      return
    }

    obstacles.forEach((obstacle) => {
      const playerWidth = 40
      const playerHeight = 40

      if (
        playerX < obstacle.x + obstacle.width &&
        playerX + playerWidth > obstacle.x &&
        playerY < obstacle.y + obstacle.height &&
        playerY + playerHeight > obstacle.y
      ) {
        setShowQuiz(true)
        setCurrentQuizId(obstacle.id)
        setCollisionCooldown(60)
      }
    })
  }, [playerX, playerY, obstacles, collisionCooldown])

  const handleQuizComplete = (correct: boolean) => {
    if (correct) {
      dispatch({ type: "ADD_SCORE", payload: 10 })
      setObstacles((prev) => prev.filter((obs) => obs.id !== currentQuizId))
      dispatch({ type: "INCREMENT_LEVEL_QUESTIONS", payload: 1 })
    } else {
      dispatch({ type: "APPLY_PENALTY", payload: 120 })
    }
    setShowQuiz(false)
    setCurrentQuizId(null)
  }

  const canExit = state.levelQuestionsAnswered[state.currentLevel] >= 4

  useEffect(() => {
    if (playerX > 4900 && canExit) {
      if (state.currentLevel < 5) {
        dispatch({ type: "NEXT_LEVEL" })
        setPlayerX(100)
        setScrollX(0)
        setObstacles([
          { id: "obs1", x: 600, y: 250, width: 80, height: 80, type: "scammer" },
          { id: "obs2", x: 1200, y: 200, width: 80, height: 80, type: "malware" },
          { id: "obs3", x: 1800, y: 300, width: 80, height: 80, type: "phishing" },
          { id: "obs4", x: 2400, y: 250, width: 80, height: 80, type: "scammer" },
        ])
      } else {
        dispatch({ type: "SET_STAGE", payload: "victory" })
      }
    }
  }, [playerX, canExit, state.currentLevel, dispatch])

  useEffect(() => {
    if (state.lives <= 0) {
      dispatch({ type: "SET_STAGE", payload: "game-over" })
    }
  }, [state.lives, dispatch])

  return (
    <div className="w-full h-full flex flex-col bg-black overflow-hidden">
      <GameHUD
        lives={state.lives}
        score={state.score}
        level={state.currentLevel}
        timeRemaining={timeRemaining}
        formatTime={formatTime}
      />

      <div
        ref={viewportRef}
        className="flex-1 overflow-hidden grid-bg scanlines relative"
        style={{ perspective: "1000px" }}
      >
        <div className="relative w-full h-full" style={{ transform: `translateX(-${scrollX}px)` }}>
          {/* Grid Background Layer */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="w-full h-full grid-bg"></div>
          </div>

          {/* Game World */}
          <div className="relative w-max h-full">
            {/* Start Area */}
            <div
              className="w-screen h-full flex items-center justify-center border-r-2 border-glow-green relative"
              style={{ boxShadow: "inset 0 0 20px rgba(0, 255, 0, 0.2)" }}
            >
              <div className="text-center">
                <p className="text-3xl glow-green font-bold mb-4">START</p>
                <p className="text-sm glow-cyan">Use Arrow Keys or WASD to move</p>
              </div>
            </div>

            {/* Game Areas with Obstacles */}
            {[1, 2, 3, 4, 5].map((area) => (
              <div
                key={area}
                className="w-screen h-full flex items-center justify-center border-r-2 border-glow-cyan relative"
                style={{ boxShadow: "inset 0 0 15px rgba(0, 255, 255, 0.1)" }}
              >
                <p className="text-xl glow-pink">Zone {area}</p>
              </div>
            ))}

            {/* Exit Area */}
            <div
              className="w-screen h-full flex items-center justify-center border-l-2 border-glow-green relative"
              style={{ boxShadow: "inset 0 0 20px rgba(0, 255, 0, 0.2)" }}
            >
              <div className="text-center">
                <p className="text-3xl glow-green font-bold mb-4 animate-pulse-glow">EXIT</p>
                {!canExit && (
                  <p className="text-sm glow-pink">
                    Answer all 4 questions ({state.levelQuestionsAnswered[state.currentLevel]}/4) to escape!
                  </p>
                )}
                {canExit && <p className="text-sm glow-cyan">Ready to escape!</p>}
              </div>
            </div>

            {/* Player Character */}
            <Player x={playerX} y={playerY} direction={playerDirection} />

            {/* Obstacles */}
            {obstacles.map((obstacle) => (
              <Obstacle key={obstacle.id} obstacle={obstacle} />
            ))}
          </div>
        </div>

        {/* Mini Map */}
        <div
          className="absolute bottom-4 right-4 w-32 h-20 bg-black border-2 border-glow-cyan p-2"
          style={{ boxShadow: "0 0 10px rgba(0, 255, 255, 0.5)" }}
        >
          <div className="w-full h-full bg-black relative border border-glow-cyan opacity-50">
            <div
              className="absolute w-1 h-1 bg-green-500"
              style={{
                left: `${(playerX / 5000) * 100}%`,
                top: `${(playerY / 500) * 100}%`,
              }}
            ></div>
            {obstacles.map((obs) => (
              <div
                key={obs.id}
                className="absolute w-0.5 h-0.5 bg-red-500"
                style={{
                  left: `${(obs.x / 5000) * 100}%`,
                  top: `${(obs.y / 500) * 100}%`,
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* Quiz Overlay */}
      {showQuiz && <QuizOverlay onComplete={handleQuizComplete} />}
    </div>
  )
}
