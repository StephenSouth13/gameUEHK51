"use client"

import { useState, useEffect } from "react"

interface UseSpriteAnimationProps {
  frameCount: number
  fps: number
  isAnimating?: boolean
  frameWidth?: number
  frameHeight?: number
  rows?: number
}

export function useSpriteAnimation({
  frameCount,
  fps,
  isAnimating = true,
  frameWidth = 40,
  frameHeight = 40,
  rows = 1,
}: UseSpriteAnimationProps) {
  const [currentFrame, setCurrentFrame] = useState(0)

  useEffect(() => {
    if (!isAnimating) return

    const frameDuration = 1000 / fps
    const interval = setInterval(() => {
      setCurrentFrame((prev) => (prev + 1) % frameCount)
    }, frameDuration)

    return () => clearInterval(interval)
  }, [frameCount, fps, isAnimating])

  // Calculate X and Y position for sprite sheet
  const frameX = (currentFrame % Math.ceil(frameCount / rows)) * frameWidth
  const frameY = Math.floor(currentFrame / Math.ceil(frameCount / rows)) * frameHeight

  return {
    currentFrame,
    backgroundPosition: `${-frameX}px ${-frameY}px`,
  }
}
