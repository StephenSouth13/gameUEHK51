"use client"

import { useState, useEffect } from "react"
import { useSound } from "@/hooks/useSound"

interface QuizOverlayProps {
  onComplete: (correct: boolean) => void
}

const quizQuestions = [
  {
    id: 1,
    question: "What should you do if you receive a suspicious email asking for your password?",
    options: [
      "Reply with your password",
      "Delete it and report it",
      "Click all links to verify",
      "Forward it to friends",
    ],
    correct: 1,
  },
  {
    id: 2,
    question: "Which is a sign of a phishing website?",
    options: ["HTTPS in the URL", "Misspelled domain name", "Professional design", "Company logo"],
    correct: 1,
  },
  {
    id: 3,
    question: "What is two-factor authentication?",
    options: [
      "Using two passwords",
      "A second layer of security beyond password",
      "Two email addresses",
      "Two devices",
    ],
    correct: 1,
  },
  {
    id: 4,
    question: "How should you create a strong password?",
    options: [
      "Use your birthday",
      "Use simple words",
      "Mix uppercase, lowercase, numbers, and symbols",
      "Use the same password everywhere",
    ],
    correct: 2,
  },
  {
    id: 5,
    question: "What is malware?",
    options: [
      "Bad email",
      "Malicious software designed to harm your computer",
      "A type of password",
      "A social media platform",
    ],
    correct: 1,
  },
  {
    id: 6,
    question: "What should you do before clicking a link in an email?",
    options: ["Just click it", "Hover over it to see the actual URL", "Forward it to IT", "Delete the email"],
    correct: 1,
  },
  {
    id: 7,
    question: "Which password is strongest?",
    options: ["password123", "P@ssw0rd!2024", "qwerty", "123456"],
    correct: 1,
  },
  {
    id: 8,
    question: "What is a VPN used for?",
    options: [
      "To make internet faster",
      "To encrypt your connection and hide your IP",
      "To block ads",
      "To download files",
    ],
    correct: 1,
  },
]

export default function QuizOverlay({ onComplete }: QuizOverlayProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const [timeLeft, setTimeLeft] = useState(15)

  const correctSound = useSound("/sounds/correct.mp3", { volume: 0.7 })
  const wrongSound = useSound("/sounds/wrong.mp3", { volume: 0.7 })

  useEffect(() => {
    if (!answered && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    }
    if (timeLeft === 0 && !answered) {
      handleNext(false)
    }
  }, [timeLeft, answered])

  const question = quizQuestions[currentQuestion % quizQuestions.length]
  const isCorrect = selectedAnswer === question.correct

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index)
    setAnswered(true)
    if (index === question.correct) {
      correctSound.play()
    } else {
      wrongSound.play()
    }
  }

  const handleNext = (correct?: boolean) => {
    onComplete(correct !== undefined ? correct : isCorrect)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 scanlines">
      <div
        className="bg-black border-4 border-glow-cyan p-8 max-w-2xl w-full mx-4 shadow-lg"
        style={{ boxShadow: "0 0 20px rgba(0, 255, 255, 0.5)" }}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold glow-cyan">SECURITY CHALLENGE</h2>
          <div className={`text-2xl font-bold ${timeLeft < 5 ? "glow-pink animate-flicker" : "glow-green"}`}>
            {timeLeft}s
          </div>
        </div>

        <p className="text-lg glow-green mb-6">{question.question}</p>

        <div className="space-y-3 mb-8">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={answered}
              className={`w-full p-4 text-left border-2 transition-all ${
                selectedAnswer === index
                  ? isCorrect
                    ? "border-glow-green glow-green"
                    : "border-glow-pink glow-pink"
                  : "border-glow-cyan glow-cyan hover:bg-cyan-900 hover:bg-opacity-10"
              } ${answered ? "cursor-not-allowed" : "cursor-pointer"}`}
            >
              {option}
            </button>
          ))}
        </div>

        {answered && (
          <div className="mb-6">
            <p className={`text-lg font-bold ${isCorrect ? "glow-green" : "glow-pink"}`}>
              {isCorrect ? "CORRECT! +10 Points" : "WRONG! -120 Seconds"}
            </p>
          </div>
        )}

        {answered && (
          <button
            onClick={() => handleNext()}
            className="w-full px-6 py-3 bg-black border-2 border-glow-green glow-green font-bold hover:bg-green-900 hover:bg-opacity-20 transition-all"
          >
            CONTINUE
          </button>
        )}
      </div>
    </div>
  )
}
