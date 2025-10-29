"use client"

import { useGame } from "@/context/GameContext"
import LoginScreen from "@/components/screens/LoginScreen"
import IntroScreen from "@/components/screens/IntroScreen"
import GameViewport from "@/components/game/GameViewport"
import GameOverScreen from "@/components/screens/GameOverScreen"
import VictoryScreen from "@/components/screens/VictoryScreen"

export default function Home() {
  const { stage } = useGame()

  return (
    <main className="w-full h-screen bg-black overflow-hidden">
      {stage === "login" && <LoginScreen />}
      {stage === "intro" && <IntroScreen />}
      {stage === "playing" && <GameViewport />}
      {stage === "game-over" && <GameOverScreen />}
      {stage === "victory" && <VictoryScreen />}
    </main>
  )
}
