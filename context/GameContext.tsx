"use client"

import type React from "react"
import { createContext, useContext, useReducer, type ReactNode } from "react"

export type GameStage = "login" | "intro" | "playing" | "game-over" | "victory"

export interface GameState {
  stage: GameStage
  playerName: string
  studentId: string
  lives: number
  timeRemaining: number
  score: number
  currentLevel: number
  penalties: number
  gameStartTime: number | null
  levelQuestionsAnswered: Record<number, number>
}

export type GameAction =
  | { type: "SET_STAGE"; payload: GameStage }
  | { type: "SET_PLAYER_INFO"; payload: { name: string; studentId: string } }
  | { type: "DECREMENT_TIME"; payload: number }
  | { type: "APPLY_PENALTY"; payload: number }
  | { type: "HURT"; payload: number }
  | { type: "ADD_SCORE"; payload: number }
  | { type: "NEXT_LEVEL" }
  | { type: "START_GAME" }
  | { type: "RESET_GAME" }
  | { type: "INCREMENT_LEVEL_QUESTIONS"; payload: number }

const initialState: GameState = {
  stage: "login",
  playerName: "",
  studentId: "",
  lives: 3,
  timeRemaining: 600,
  score: 0,
  currentLevel: 1,
  penalties: 0,
  gameStartTime: null,
  levelQuestionsAnswered: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "SET_STAGE":
      return { ...state, stage: action.payload }
    case "SET_PLAYER_INFO":
      return {
        ...state,
        playerName: action.payload.name,
        studentId: action.payload.studentId,
      }
    case "DECREMENT_TIME":
      return {
        ...state,
        timeRemaining: Math.max(0, state.timeRemaining - action.payload),
      }
    case "APPLY_PENALTY":
      return {
        ...state,
        timeRemaining: Math.max(0, state.timeRemaining - action.payload),
        penalties: state.penalties + 1,
      }
    case "HURT":
      return {
        ...state,
        lives: Math.max(0, state.lives - action.payload),
      }
    case "ADD_SCORE":
      return {
        ...state,
        score: state.score + action.payload,
      }
    case "NEXT_LEVEL":
      return {
        ...state,
        currentLevel: state.currentLevel + 1,
      }
    case "INCREMENT_LEVEL_QUESTIONS":
      return {
        ...state,
        levelQuestionsAnswered: {
          ...state.levelQuestionsAnswered,
          [state.currentLevel]: (state.levelQuestionsAnswered[state.currentLevel] || 0) + action.payload,
        },
      }
    case "START_GAME":
      return {
        ...state,
        stage: "playing",
        gameStartTime: Date.now(),
      }
    case "RESET_GAME":
      return initialState
    default:
      return state
  }
}

interface GameContextType {
  state: GameState
  dispatch: React.Dispatch<GameAction>
}

const GameContext = createContext<GameContextType | undefined>(undefined)

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState)
  return <GameContext.Provider value={{ state, dispatch }}>{children}</GameContext.Provider>
}

export function useGame() {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error("useGame must be used within GameProvider")
  }
  return context
}
