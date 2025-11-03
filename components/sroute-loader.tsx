"use client"

import { useEffect, useState } from "react"

export function SrouteLoader() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 3000) // Reduced from 5000ms to 3000ms for faster loading

    return () => {
      clearTimeout(timer)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div
      className="fixed inset-0 bg-black flex justify-center items-center z-[9999] transition-opacity duration-600"
      style={{
        opacity: isVisible ? 1 : 0,
      }}
    >
      <div className="relative font-kaushan-script text-[2.6rem] tracking-[-0.03em] flex gap-0 text-white animate-glow">
        {["S", "r", "o", "u", "t", "e"].map((letter, index) => (
          <span
            key={index}
            className="inline-block opacity-30 translate-y-5 animate-loop-fade"
            style={{
              animationDelay: `${index * 0.2}s`,
            }}
          >
            {letter}
          </span>
        ))}
      </div>

      <style jsx>{`
        @keyframes loopFade {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          40% {
            opacity: 1;
            transform: translateY(0);
          }
          60% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(-20px);
          }
        }

        @keyframes gradientGlow {
          0% {
            text-shadow: 0 0 4px rgba(0, 255, 255, 0.4), 0 0 8px rgba(0, 123, 255, 0.2);
          }
          100% {
            text-shadow: 0 0 10px rgba(0, 255, 255, 0.8), 0 0 24px rgba(0, 123, 255, 0.4);
          }
        }

        .animate-loop-fade {
          animation: loopFade 2.8s infinite cubic-bezier(0.19, 1, 0.22, 1);
        }

        .animate-glow {
          animation: gradientGlow 2s ease-in-out infinite alternate;
        }
      `}</style>
    </div>
  )
}
