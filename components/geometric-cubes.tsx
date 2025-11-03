"use client"

import { useEffect, useState } from "react"

export function GeometricCubes() {
  const [isAnimated, setIsAnimated] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimated(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  const cubes = [
    { color: "chart-1", delay: "0ms", rotation: "rotate-3" },
    { color: "chart-5", delay: "100ms", rotation: "-rotate-2" },
    { color: "chart-1", delay: "200ms", rotation: "rotate-1" },
    { color: "chart-1", delay: "300ms", rotation: "-rotate-1" },
    { color: "chart-2", delay: "400ms", rotation: "rotate-2" },
    { color: "chart-3", delay: "500ms", rotation: "-rotate-3" },
    { color: "chart-3", delay: "600ms", rotation: "rotate-1" },
    { color: "chart-1", delay: "700ms", rotation: "-rotate-2" },
    { color: "chart-2", delay: "800ms", rotation: "rotate-3" },
  ]

  return (
    <div className="relative w-64 h-64 mx-auto mb-8">
      {/* 3x3 Grid of cubes with 3D shadows */}
      <div className="grid grid-cols-3 gap-2 w-full h-full">
        {cubes.map((cube, index) => (
          <div key={index} className="relative group">
            <div
              className={`w-full h-full bg-${cube.color} rounded-lg shadow-lg transform ${cube.rotation} hover:rotate-6 transition-all duration-500 hover:scale-110 cursor-pointer ${isAnimated ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              style={{
                transitionDelay: cube.delay,
                boxShadow: `0 8px 25px rgba(0, 0, 0, 0.15), 0 4px 10px rgba(0, 0, 0, 0.1)`,
              }}
            ></div>
            <div className="absolute inset-0 w-full h-full bg-black/20 rounded-lg transform translate-x-1 translate-y-1 -z-10 transition-all duration-300 group-hover:translate-x-2 group-hover:translate-y-2"></div>
          </div>
        ))}
      </div>

      {/* Decorative sparkle */}
      <div className="absolute -top-4 -right-4 w-6 h-6 text-white">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full animate-pulse">
          <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z" />
        </svg>
      </div>

      {/* Additional floating sparkles */}
      <div className="absolute top-8 left-2 w-3 h-3 text-white/60 animate-bounce" style={{ animationDelay: "1s" }}>
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
          <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z" />
        </svg>
      </div>
      <div className="absolute bottom-4 right-8 w-2 h-2 text-white/40 animate-ping" style={{ animationDelay: "2s" }}>
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
          <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z" />
        </svg>
      </div>
    </div>
  )
}
