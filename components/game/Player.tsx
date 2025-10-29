"use client"

import { useSpriteAnimation } from "@/hooks/useSpriteAnimation"
import { useState, useEffect } from "react"

interface PlayerProps {
  x: number
  y: number
  direction?: "LEFT" | "RIGHT"
}

export default function Player({ x, y, direction = "RIGHT" }: PlayerProps) {
  const [isMoving, setIsMoving] = useState(false)
  const { backgroundPosition } = useSpriteAnimation({
    frameCount: 4,
    fps: 10,
    isAnimating: isMoving,
    frameWidth: 40,
    frameHeight: 40,
  })

  useEffect(() => {
    // Detect if player is moving based on position changes
    setIsMoving(true)
    const timer = setTimeout(() => setIsMoving(false), 100)
    return () => clearTimeout(timer)
  }, [x, y])

  return (
    <div
      className="absolute w-10 h-10 flex items-center justify-center"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        zIndex: 10,
        transform: direction === "LEFT" ? "scaleX(-1)" : "scaleX(1)",
        transition: "transform 0.1s ease-out",
      }}
    >
      <div
        className="w-10 h-10 border-2 border-glow-green glow-green"
        style={{
          backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 40"><rect x="0" y="0" width="40" height="40" fill="%2300ff00" opacity="0.8"/><rect x="40" y="0" width="40" height="40" fill="%2300ff00" opacity="0.7"/><rect x="80" y="0" width="40" height="40" fill="%2300ff00" opacity="0.8"/><rect x="120" y="0" width="40" height="40" fill="%2300ff00" opacity="0.7"/></svg>')`,
          backgroundPosition,
          backgroundSize: "160px 40px",
          backgroundRepeat: "no-repeat",
          imageRendering: "pixelated",
        }}
      />
    </div>
  )
}
