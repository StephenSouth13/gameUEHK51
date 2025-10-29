"use client"

import type React from "react"

import { useState } from "react"
import { useGame } from "@/context/GameContext"

export default function LoginScreen() {
  const { dispatch } = useGame()
  const [name, setName] = useState("")
  const [studentId, setStudentId] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim() && studentId.trim()) {
      dispatch({
        type: "SET_PLAYER_INFO",
        payload: { name, studentId },
      })
      dispatch({ type: "SET_STAGE", payload: "intro" })
    }
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-black grid-bg scanlines">
      <div className="text-center max-w-md w-full px-4">
        <h1 className="text-4xl font-bold mb-2 glow-green">ESCAPE THE SCAM</h1>
        <p className="text-sm glow-cyan mb-8">2.0</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-2 glow-pink">Student Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 bg-black border-2 border-glow-green text-white placeholder-gray-500 focus:outline-none"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 glow-pink">Student ID</label>
            <input
              type="text"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="w-full px-4 py-2 bg-black border-2 border-glow-cyan text-white placeholder-gray-500 focus:outline-none"
              placeholder="Enter your student ID"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-6 px-6 py-3 bg-black border-2 border-glow-green glow-green font-bold hover:bg-green-900 hover:bg-opacity-20 transition-all"
          >
            START GAME
          </button>
        </form>
      </div>
    </div>
  )
}
