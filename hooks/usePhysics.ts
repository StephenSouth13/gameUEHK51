"use client"

import { useState, useCallback } from "react"

export interface PhysicsObject {
  x: number
  y: number
  vx: number
  vy: number
  width: number
  height: number
}

export function usePhysics() {
  const [objects, setObjects] = useState<PhysicsObject[]>([])

  const updatePhysics = useCallback((deltaTime: number, gravity = 0) => {
    setObjects((prevObjects) =>
      prevObjects.map((obj) => ({
        ...obj,
        vy: obj.vy + gravity * deltaTime,
        y: obj.y + obj.vy * deltaTime,
        x: obj.x + obj.vx * deltaTime,
      })),
    )
  }, [])

  const checkCollision = useCallback((obj1: PhysicsObject, obj2: PhysicsObject): boolean => {
    return (
      obj1.x < obj2.x + obj2.width &&
      obj1.x + obj1.width > obj2.x &&
      obj1.y < obj2.y + obj2.height &&
      obj1.y + obj1.height > obj2.y
    )
  }, [])

  return {
    objects,
    setObjects,
    updatePhysics,
    checkCollision,
  }
}
