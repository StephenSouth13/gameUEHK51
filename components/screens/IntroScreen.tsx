"use client"

import { useGame } from "@/context/GameContext"

export default function IntroScreen() {
  const { dispatch } = useGame()

  const handleStart = () => {
    dispatch({ type: "START_GAME" })
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-black grid-bg scanlines overflow-y-auto">
      <div className="text-center max-w-2xl w-full px-4 py-8">
        <h1 className="text-5xl font-bold mb-6 glow-green">ESCAPE THE SCAM</h1>
        <p className="text-xl glow-cyan mb-8">Educational Cybersecurity Challenge</p>

        <div className="space-y-4 text-left bg-black border-2 border-glow-pink p-6 mb-8">
          <h2 className="text-2xl font-bold glow-pink mb-4">MISSION BRIEFING</h2>
          <p className="text-gray-300 mb-3">
            You have been trapped in a digital scam network. Navigate through the cyberpunk landscape, answer security
            questions correctly, and escape before time runs out.
          </p>
          <p className="text-gray-300 mb-3">
            Each wrong answer costs you 120 seconds. You have 3 lives. Lose them all and it's game over.
          </p>

          <h3 className="text-lg font-bold glow-cyan mt-6 mb-2">RULES:</h3>
          <ul className="text-gray-300 space-y-2 ml-4">
            <li>• Total Time: 600 seconds (10 minutes)</li>
            <li>• Lives: 3</li>
            <li>• Wrong Answer Penalty: 120 seconds</li>
            <li>• Correct Answer: +10 points</li>
            <li>• Reach the exit to win</li>
          </ul>
        </div>

        <button
          onClick={handleStart}
          className="px-8 py-4 bg-black border-2 border-glow-green glow-green font-bold text-lg hover:bg-green-900 hover:bg-opacity-20 transition-all"
        >
          ENTER THE GAME
        </button>
      </div>
    </div>
  )
}
