"use client"

import { useSpriteAnimation } from "@/hooks/useSpriteAnimation"

interface ObstacleProps {
  obstacle: {
    id: string
    x: number
    y: number
    width: number
    height: number
    type: "scammer" | "malware" | "phishing"
  }
}

export default function Obstacle({ obstacle }: ObstacleProps) {
  const colorMap = {
    scammer: "border-glow-pink glow-pink",
    malware: "border-glow-cyan glow-cyan",
    phishing: "border-glow-green glow-green",
  }

  const spriteColorMap = {
    scammer: "%23ff00ff",
    malware: "%2300ffff",
    phishing: "%2300ff00",
  }

  const shadowMap = {
    scammer: "0 0 15px rgba(255, 0, 255, 0.6)",
    malware: "0 0 15px rgba(0, 255, 255, 0.6)",
    phishing: "0 0 15px rgba(0, 255, 0, 0.6)",
  }

  const { backgroundPosition } = useSpriteAnimation({
    frameCount: 4,
    fps: 8,
    isAnimating: true,
    frameWidth: 80,
    frameHeight: 80,
  })

  return (
    <div
      className={`absolute border-2 flex items-center justify-center font-bold text-xs ${colorMap[obstacle.type]}`}
      style={{
        left: `${obstacle.x}px`,
        top: `${obstacle.y}px`,
        width: `${obstacle.width}px`,
        height: `${obstacle.height}px`,
        zIndex: 5,
        boxShadow: shadowMap[obstacle.type],
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80"><rect x="0" y="0" width="80" height="80" fill="${spriteColorMap[obstacle.type]}" opacity="0.8"/><rect x="80" y="0" width="80" height="80" fill="${spriteColorMap[obstacle.type]}" opacity="0.7"/><rect x="160" y="0" width="80" height="80" fill="${spriteColorMap[obstacle.type]}" opacity="0.8"/><rect x="240" y="0" width="80" height="80" fill="${spriteColorMap[obstacle.type]}" opacity="0.7"/></svg>')`,
          backgroundPosition,
          backgroundSize: "320px 80px",
          backgroundRepeat: "no-repeat",
          imageRendering: "pixelated",
        }}
      />
    </div>
  )
}
