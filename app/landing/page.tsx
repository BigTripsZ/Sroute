"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Sun, Moon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Script from "next/script"

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setThemeState] = useState<"light" | "dark">("dark")
  const [mounted, setMounted] = useState(false)
  const [gsapLoaded, setGsapLoaded] = useState(false)
  const [showJoinButton, setShowJoinButton] = useState(true)

  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const heroRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLHeadingElement>(null)
  const typingCardRef = useRef<HTMLDivElement>(null)
  const fadeCardRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const slideCardRef = useRef<HTMLDivElement>(null) // Declared slideCardRef

  const logoUrls = {
    light:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Light%20mode%20Sroute%20logo-Gi8tCjG77pFiKLVeSa8sPOXFjIc4gg.png",
    dark: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Dark%20mode%20Sroute%20logo-3zkw9QoVWTf1iFJXZCDynq7HlPOW5Q.png",
  }

  useEffect(() => {
    setMounted(true)
    setThemeState("dark")
    document.documentElement.classList.add("dark")

    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
      setShowJoinButton(window.scrollY < 100)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!gsapLoaded || typeof window === "undefined") return

    const gsap = (window as any).gsap
    const ScrollTrigger = (window as any).ScrollTrigger

    if (!gsap || !ScrollTrigger) return

    if (!gsap.plugins.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger)
    }

    ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill())

    if (typingCardRef.current) {
      const typingText = typingCardRef.current.querySelector(".typing-text") as HTMLElement
      if (typingText) {
        const fullText = typingText.dataset.text || ""
        const totalChars = fullText.length

        gsap.to(typingCardRef.current, {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: typingCardRef.current,
            start: "top 90%",
            end: "top 50%",
            scrub: 0.5,
            // markers: true,
          },
        })

        ScrollTrigger.create({
          trigger: typingCardRef.current,
          start: "top 90%",
          end: "bottom 30%",
          scrub: 0.5,
          onUpdate: (self: any) => {
            const progress = self.progress
            typingText.textContent = fullText.slice(0, Math.floor(totalChars * progress))
          },
        })
      }
    }

    if (fadeCardRef.current) {
      const fadeText = fadeCardRef.current.querySelector(".fade-text") as HTMLElement
      if (fadeText) {
        const words = fadeText.textContent?.trim().split(" ") || []
        fadeText.innerHTML = words.map((w) => `<span class="word">${w}</span>`).join(" ")
        const wordEls = fadeText.querySelectorAll(".word")

        gsap.to(fadeCardRef.current, {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: fadeCardRef.current,
            start: "top 90%",
            end: "top 50%",
            scrub: 0.5,
          },
        })

        gsap.to(wordEls, {
          opacity: 1,
          stagger: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: fadeCardRef.current,
            start: "top 85%",
            end: "top 30%",
            scrub: 0.5,
          },
        })
      }
    }

    if (featuresRef.current) {
      const featureTitle = featuresRef.current.querySelector(".feature-title") as HTMLElement
      if (featureTitle) {
        const words = featureTitle.textContent?.trim().split(" ") || []
        featureTitle.innerHTML = words.map((w) => `<span class="word">${w}</span>`).join(" ")
        const wordEls = featureTitle.querySelectorAll(".word")

        gsap.to(wordEls, {
          opacity: 1,
          stagger: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: featureTitle,
            start: "top 85%",
            end: "top 30%",
            scrub: 0.5,
          },
        })
      }

      const featureCards = featuresRef.current.querySelectorAll(".feature-card")
      featureCards.forEach((card) => {
        gsap.to(card, {
          opacity: 1,
          y: 0,
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            end: "top 50%",
            scrub: 0.5,
          },
        })
      })
    }

    if (slideCardRef.current) {
      const leftText = slideCardRef.current.querySelector(".left-text")
      const rightText = slideCardRef.current.querySelector(".right-text")

      if (leftText) {
        gsap.from(leftText, {
          x: "60%",
          opacity: 0,
          scrollTrigger: {
            trigger: slideCardRef.current,
            start: "top center",
            end: "+=500",
            scrub: 0.5,
          },
        })
      }

      if (rightText) {
        gsap.from(rightText, {
          x: "-60%",
          opacity: 0,
          scrollTrigger: {
            trigger: slideCardRef.current,
            start: "top center",
            end: "+=500",
            scrub: 0.5,
          },
        })
      }
    }

    if (heroRef.current) {
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.5,
        onUpdate: (self: any) => {
          const progress = self.progress
          gsap.to(heroRef.current, {
            opacity: 1 - progress * 0.8,
            y: -50 * progress,
            duration: 0.1,
          })
        },
      })
    }

    if (headerRef.current) {
      ScrollTrigger.create({
        trigger: headerRef.current,
        start: "top 112px",
        end: "+=500",
        scrub: 0.5,
        onUpdate: (self: any) => {
          const progress = self.progress
          gsap.to(headerRef.current, {
            opacity: 1 - progress * 0.7,
            duration: 0.1,
          })
        },
      })
    }

    cardsRef.current.forEach((card, i) => {
      if (!card) return

      const isLastCard = i === cardsRef.current.length - 1
      const stickyPosition = 112 + i * 16

      const textElements = card.querySelectorAll("h3, p")

      ScrollTrigger.create({
        trigger: card,
        start: `top ${stickyPosition}px`,
        end: `bottom ${stickyPosition}px`,
        scrub: 0.5,
        onUpdate: (self: any) => {
          const progress = self.progress

          if (isLastCard) {
            gsap.to(card, {
              opacity: 1,
              scale: 1,
              duration: 0.1,
            })
            textElements.forEach((el: any) => {
              gsap.to(el, {
                opacity: 1,
                duration: 0.1,
              })
            })
          } else {
            gsap.to(card, {
              opacity: 1 - progress * 0.6,
              scale: 1 - progress * 0.08,
              y: -20 * progress,
              duration: 0.1,
            })
            textElements.forEach((el: any) => {
              gsap.to(el, {
                opacity: 1 - progress * 0.9,
                duration: 0.1,
              })
            })
          }
        },
        onLeaveBack: () => {
          gsap.to(card, {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.3,
          })
          textElements.forEach((el: any) => {
            gsap.to(el, {
              opacity: 1,
              duration: 0.3,
            })
          })
        },
      })
    })

    ScrollTrigger.refresh()

    return () => {
      ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill())
    }
  }, [gsapLoaded])

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark"
    setThemeState(newTheme)
    localStorage.setItem("theme", newTheme)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
  }

  return (
    <>
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"
        strategy="afterInteractive"
        onLoad={() => setGsapLoaded(true)}
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"
        strategy="afterInteractive"
      />

      <style jsx global>{`
        .scroll-card {
          opacity: 0;
          transform: translateY(100px) scale(0.95);
        }
        .typing-text {
          border-right: 3px solid #06b6d4; /* Changed from green (#00d084) to cyan (#06b6d4) */
          white-space: pre-wrap;
          overflow: hidden;
          min-height: 1.5em;
        }
        .fade-text .word {
          display: inline-block;
          opacity: 0.05;
        }
        .feature-title .word {
          display: inline-block;
          opacity: 0.05;
        }
        .feature-card {
          opacity: 0;
          transform: translateY(40px) scale(0.95);
        }
      `}</style>

      <div className="min-h-screen bg-background text-foreground">
        <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <Link href="/landing" className="flex items-center gap-3 overflow-visible">
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <Image
                    src={theme === "dark" ? logoUrls.dark : logoUrls.light}
                    alt="Sroute"
                    width={48}
                    height={48}
                    className={`absolute transition-all duration-500 object-contain ${scrolled ? "opacity-0 scale-50" : "opacity-100 scale-100"}`}
                  />
                </div>
                <span
                  className={`text-2xl font-eagle-lake font-bold transition-all duration-500 ${scrolled ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
                >
                  Sroute
                </span>
              </Link>

              <div className="flex items-center gap-4">
                <div
                  className={`transition-all duration-500 ${showJoinButton ? "opacity-100 scale-100" : "opacity-0 scale-90 pointer-events-none"}`}
                >
                  <Link href="/signup">
                    <Button className="bg-foreground text-background hover:bg-foreground/90 font-semibold px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                      Join <span className="font-bold">Sroute</span>
                    </Button>
                  </Link>
                </div>

                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                  aria-label="Toggle menu"
                >
                  {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>

          <div
            className={`absolute top-full left-0 right-0 bg-background dark:bg-card border-b border-border shadow-[0_4px_20px_rgba(0,217,255,0.15),0_8px_40px_rgba(16,185,129,0.1)] transition-all duration-300 ${isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"}`}
          >
            <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
              <Link
                href="/landing"
                className="block py-2 px-4 hover:bg-muted rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/help"
                className="block py-2 px-4 hover:bg-muted rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Help Center
              </Link>
              <Link
                href="/login"
                className="block py-2 px-4 hover:bg-muted rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign In
              </Link>

              {mounted && (
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-3 w-full py-2 px-4 hover:bg-muted rounded-lg transition-colors"
                >
                  {theme === "dark" ? (
                    <>
                      <Sun className="w-5 h-5" />
                      <span>Light Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-5 h-5" />
                      <span>Dark Mode</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Announcement Banner */}
        <div className="mt-20 bg-cyan-500/20 border-y border-cyan-500/30 py-3 relative z-10">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-sm font-medium">
              <span className="font-bold">New:</span> With <span className="font-bold">Sroute</span> Cash+, switch
              between 3% cash back at Walmart or on gas, on up to $150 spent/mo.
              <sup className="text-xs">1</sup>
            </p>
          </div>
        </div>

        <section ref={heroRef} className="pt-24 pb-12 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight">
              Better banking made to help you save
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Early pay<sup>1</sup>, <span className="font-bold">Sroute</span> Rewards, no monthly fees, and more.
            </p>

            <div className="flex justify-center my-12">
              <div
                className="relative w-full max-w-md h-64 perspective-1000"
                onMouseMove={(e) => {
                  const card = e.currentTarget.querySelector(".card-3d") as HTMLElement
                  if (!card) return

                  const rect = e.currentTarget.getBoundingClientRect()
                  const x = e.clientX - rect.left
                  const y = e.clientY - rect.top

                  const centerX = rect.width / 2
                  const centerY = rect.height / 2

                  const rotateX = (y - centerY) / 5
                  const rotateY = (centerX - x) / 5

                  card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`
                }}
                onMouseLeave={(e) => {
                  const card = e.currentTarget.querySelector(".card-3d") as HTMLElement
                  if (!card) return
                  card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
                }}
              >
                <Image
                  src="/sroute-card-black.png"
                  alt="Sroute Debit Card"
                  width={500}
                  height={300}
                  className="card-3d object-contain drop-shadow-2xl transition-transform duration-200 ease-out"
                  style={{ transformStyle: "preserve-3d" }}
                />
              </div>
            </div>

            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              <span className="font-bold">Sroute</span>™ is a financial technology company, not a bank. Banking services
              provided by Coastal Community Bank or Lead Bank, Members FDIC.
            </p>
          </div>
        </section>

        <section ref={fadeCardRef} className="py-16 px-4 flex justify-center items-center min-h-[60vh]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-center mb-8">
              Send money abroad instantly
            </h2>
            <p className="fade-text text-base sm:text-lg md:text-xl font-normal text-muted-foreground text-center leading-relaxed">
              Say goodbye to long lines at the bank branch and outlandish processing times. Our currency transfer
              feature is integrated right into your banking app, so you can send money to 42 countries and 42 currencies
              in just a few taps. Transfers in some currencies, such as British pounds or Singaporean dollars, typically
              arrive within seconds. And if you're transferring from USD, you can send money to 132 countries!
            </p>
          </div>
        </section>

        <section
          ref={featuresRef}
          className="py-20 px-4 flex flex-col items-center min-h-[70vh] bg-[#0d1117] text-white"
        >
          <h1 className="feature-title text-3xl sm:text-4xl md:text-5xl font-semibold text-center mb-16 max-w-3xl">
            Why users love sending money with Sroute
          </h1>

          <div className="max-w-lg w-full flex flex-col gap-10">
            {/* Feature 1 */}
            <div className="feature-card flex items-start gap-5 bg-[rgba(255,255,255,0.02)] p-5 rounded-2xl shadow-[0_0_15px_rgba(0,255,255,0.08)] hover:shadow-[0_0_20px_rgba(0,255,255,0.15)] transition-all duration-300 hover:-translate-y-0.5">
              <div className="min-w-[48px] h-12 rounded-full bg-[rgba(0,255,255,0.08)] flex items-center justify-center shadow-[0_0_10px_rgba(0,255,255,0.12)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 stroke-cyan-300 stroke-2"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v4l2 2" />
                </svg>
              </div>
              <div>
                <h2 className="text-white text-lg font-semibold mb-2">Trust your funds are secure</h2>
                <p className="text-[#a7b4c0] text-[15px] leading-relaxed">
                  Our exchange partner is regulated worldwide, ensuring your money moves safely from A to B.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="feature-card flex items-start gap-5 bg-[rgba(255,255,255,0.02)] p-5 rounded-2xl shadow-[0_0_15px_rgba(0,255,255,0.08)] hover:shadow-[0_0_20px_rgba(0,255,255,0.15)] transition-all duration-300 hover:-translate-y-0.5">
              <div className="min-w-[48px] h-12 rounded-full bg-[rgba(0,255,255,0.08)] flex items-center justify-center shadow-[0_0_10px_rgba(0,255,255,0.12)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 stroke-cyan-300 stroke-2"
                >
                  <path d="M4 12h16M12 4v16" />
                </svg>
              </div>
              <div>
                <h2 className="text-white text-lg font-semibold mb-2">Save on international transfers</h2>
                <p className="text-[#a7b4c0] text-[15px] leading-relaxed">
                  Enjoy low transfer costs compared to traditional banks and exchange services.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="feature-card flex items-start gap-5 bg-[rgba(255,255,255,0.02)] p-5 rounded-2xl shadow-[0_0_15px_rgba(0,255,255,0.08)] hover:shadow-[0_0_20px_rgba(0,255,255,0.15)] transition-all duration-300 hover:-translate-y-0.5">
              <div className="min-w-[48px] h-12 rounded-full bg-[rgba(0,255,255,0.08)] flex items-center justify-center shadow-[0_0_10px_rgba(0,255,255,0.12)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 stroke-cyan-300 stroke-2"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9 9l6 6M15 9l-6 6" />
                </svg>
              </div>
              <div>
                <h2 className="text-white text-lg font-semibold mb-2">Avoid nasty surprises</h2>
                <p className="text-[#a7b4c0] text-[15px] leading-relaxed">
                  Get the mid-market exchange rate and review transfer details before confirming payment.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="feature-card flex items-start gap-5 bg-[rgba(255,255,255,0.02)] p-5 rounded-2xl shadow-[0_0_15px_rgba(0,255,255,0.08)] hover:shadow-[0_0_20px_rgba(0,255,255,0.15)] transition-all duration-300 hover:-translate-y-0.5">
              <div className="min-w-[48px] h-12 rounded-full bg-[rgba(0,255,255,0.08)] flex items-center justify-center shadow-[0_0_10px_rgba(0,255,255,0.12)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 stroke-cyan-300 stroke-2"
                >
                  <rect x="7" y="2" width="10" height="20" rx="2" />
                  <path d="M12 18h.01" />
                </svg>
              </div>
              <div>
                <h2 className="text-white text-lg font-semibold mb-2">Send money fast — right from your smartphone</h2>
                <p className="text-[#a7b4c0] text-[15px] leading-relaxed">
                  Our transfer feature is integrated into your Sroute app, keeping everything quick, simple, and secure.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Feature Cards */}
        <section className="py-8 px-4 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-4xl mx-auto text-center mb-16 px-4">
              <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-8 leading-tight">
                Join the millions of customers banking through <span className="font-bold">Sroute</span>
              </h2>
              <Button
                asChild
                className="bg-foreground text-background hover:bg-foreground/90 font-semibold px-12 py-8 text-xl rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 mb-8"
              >
                <Link href="/login">Get Started</Link>
              </Button>
              <p className="text-sm text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                <span className="font-bold">Sroute</span> is a financial technology company, not a bank. Banking
                services provided by Coastal Community Bank or Lead Bank, Members FDIC.
              </p>
            </div>

            <div className="max-w-4xl mx-auto text-center mb-16 px-4">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Watch your savings grow on their own. Make payday even better — up to 2 days early.<sup>1</sup>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Keep more of your money by skipping monthly fees. Shop popular brands and get rewarded for it.
                <sup>2</sup> This is mobile banking made better with <span className="font-bold">Sroute</span> Cash.
              </p>
            </div>

            <h2
              ref={headerRef}
              className="text-4xl sm:text-5xl font-bold text-center mb-16 sticky top-28 bg-muted/30 py-4 z-0"
            >
              Here's how you get more for your money
            </h2>

            <div className="relative">
              <div
                ref={(el) => {
                  cardsRef.current[0] = el
                }}
                className="sticky top-28 mt-20 max-w-2xl mx-auto bg-card backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-border overflow-hidden min-h-[420px] flex flex-col z-10"
                style={{
                  boxShadow:
                    "0 0 40px rgba(6, 182, 212, 0.3), 0 30px 80px rgba(0, 0, 0, 0.4), 0 10px 30px rgba(0, 0, 0, 0.2)",
                  backgroundColor: "hsl(var(--card))",
                  transform: "translateZ(0)",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent opacity-50 pointer-events-none" />
                <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  3% cash back at Walmart or on gas
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  On up to $150 spent per month with <span className="font-bold">Sroute</span> Cash+.<sup>3</sup> Cash
                  back earned as points.
                </p>
                <div className="flex justify-center mt-auto">
                  <Image
                    src="/card-icon-dollar.png"
                    alt="Cash Back Icon"
                    width={288}
                    height={288}
                    className="object-contain drop-shadow-[0_5px_15px_rgba(0,255,170,0.25)]"
                  />
                </div>
              </div>

              <div
                ref={(el) => {
                  cardsRef.current[1] = el
                }}
                className="sticky top-32 mt-20 max-w-2xl mx-auto bg-card backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-border overflow-hidden min-h-[420px] flex flex-col z-10"
                style={{
                  boxShadow:
                    "0 0 40px rgba(6, 182, 212, 0.3), 0 30px 80px rgba(0, 0, 0, 0.4), 0 10px 30px rgba(0, 0, 0, 0.2)",
                  backgroundColor: "hsl(var(--card))",
                  transform: "translateZ(0)",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent opacity-50 pointer-events-none" />
                <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  No monthly fees
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  And no overdraft fees or minimum balances, either.
                </p>
                <div className="flex justify-center mt-auto">
                  <Image
                    src="/card-icon-dollar.png"
                    alt="No Fees Icon"
                    width={288}
                    height={288}
                    className="object-contain drop-shadow-[0_5px_15px_rgba(0,255,170,0.25)]"
                  />
                </div>
              </div>

              <div
                ref={(el) => {
                  cardsRef.current[2] = el
                }}
                className="sticky top-36 mt-20 max-w-2xl mx-auto bg-card backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-border overflow-hidden min-h-[420px] flex flex-col z-10"
                style={{
                  boxShadow:
                    "0 0 40px rgba(6, 182, 212, 0.3), 0 30px 80px rgba(0, 0, 0, 0.4), 0 10px 30px rgba(0, 0, 0, 0.2)",
                  backgroundColor: "hsl(var(--card))",
                  transform: "translateZ(0)",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent opacity-50 pointer-events-none" />
                <h3 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  3.35% APY on Savings
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  With <span className="font-bold">Sroute</span> Cash+, earn in your sleep with 3.35% APY on Savings
                  balances up to $250,000.<sup>4</sup>
                </p>
                <div className="flex justify-center mt-auto">
                  <Image
                    src="/card-icon-percent.png"
                    alt="APY Icon"
                    width={288}
                    height={288}
                    className="object-contain drop-shadow-[0_5px_15px_rgba(0,255,170,0.25)]"
                  />
                </div>
              </div>

              <div
                ref={(el) => {
                  cardsRef.current[3] = el
                }}
                className="sticky top-40 mt-20 max-w-2xl mx-auto bg-card backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-border overflow-hidden min-h-[420px] flex flex-col z-10"
                style={{
                  boxShadow:
                    "0 0 40px rgba(6, 182, 212, 0.3), 0 30px 80px rgba(0, 0, 0, 0.4), 0 10px 30px rgba(0, 0, 0, 0.2)",
                  backgroundColor: "hsl(var(--card))",
                  transform: "translateZ(0)",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent opacity-50 pointer-events-none" />
                <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  Early pay
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Payday's better when it's early. Get your money up to 2 days faster with direct deposit.<sup>1</sup>
                </p>
                <div className="flex justify-center mt-auto">
                  <Image
                    src="/card-icon-hand.png"
                    alt="Early Pay Icon"
                    width={288}
                    height={288}
                    className="object-contain drop-shadow-[0_5px_15px_rgba(0,255,170,0.25)]"
                  />
                </div>
              </div>

              <div
                ref={(el) => {
                  cardsRef.current[4] = el
                }}
                className="sticky top-44 mt-20 max-w-2xl mx-auto bg-card backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-border overflow-hidden min-h-[420px] flex flex-col z-10"
                style={{
                  boxShadow:
                    "0 0 40px rgba(6, 182, 212, 0.3), 0 30px 80px rgba(0, 0, 0, 0.4), 0 10px 30px rgba(0, 0, 0, 0.2)",
                  backgroundColor: "hsl(var(--card))",
                  transform: "translateZ(0)",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent opacity-50 pointer-events-none" />
                <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  Up to $200 of Fee-Free Overdraft
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Get up to $200 in Fee-Free Overdraft with <span className="font-bold">Sroute</span> Cash+.<sup>5</sup>{" "}
                  Plus, get Savings Backup.
                </p>
                <div className="flex justify-center mt-auto">
                  <Image
                    src="/card-icon-dollar.png"
                    alt="Overdraft Icon"
                    width={288}
                    height={288}
                    className="object-contain drop-shadow-[0_5px_15px_rgba(0,255,170,0.25)]"
                  />
                </div>
              </div>

              <div
                ref={(el) => {
                  cardsRef.current[5] = el
                }}
                className="sticky top-48 mt-20 max-w-2xl mx-auto bg-card backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-border overflow-hidden min-h-[420px] flex flex-col z-10"
                style={{
                  boxShadow:
                    "0 0 40px rgba(6, 182, 212, 0.3), 0 30px 80px rgba(0, 0, 0, 0.4), 0 10px 30px rgba(0, 0, 0, 0.2)",
                  backgroundColor: "hsl(var(--card))",
                  transform: "translateZ(0)",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent opacity-50 pointer-events-none" />
                <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  <span className="font-bold">Sroute</span> Rewards
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Earn <span className="font-bold">Sroute</span> Points for shopping select brands.<sup>2</sup>
                </p>
                <div className="flex justify-center mt-auto">
                  <Image
                    src="/card-icon-hand.png"
                    alt="Rewards Icon"
                    width={288}
                    height={288}
                    className="object-contain drop-shadow-[0_5px_15px_rgba(0,255,170,0.25)]"
                  />
                </div>
              </div>

              <div className="h-48" />
            </div>
          </div>
        </section>

        {/* Section 2: Rewards Details */}
        <section className="py-12 px-4 bg-foreground text-background">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold mb-8">
              Save when you spend with <span className="font-bold">Sroute</span> Rewards
            </h2>
            <p className="text-xl mb-12 opacity-90">
              Whether you're buying big-ticket items or daily essentials, online banking through{" "}
              <span className="font-bold">Sroute</span> lets you score rewards without a credit card.
            </p>
            <p className="text-xl mb-12 opacity-90">
              Earn points when you shop, then redeem them for cash back in your{" "}
              <span className="font-bold">Sroute</span> Cash account.<sup>6</sup>
            </p>

            <Button
              asChild
              className="bg-background text-foreground hover:bg-background/90 font-semibold px-8 py-6 text-lg rounded-full mb-16"
            >
              <Link href="/signup">Learn more about rewards</Link>
            </Button>

            {/* Rewards Breakdown */}
            <div className="space-y-8 border-t border-background/20 pt-12">
              <div>
                <h3 className="text-2xl font-bold mb-2">Earn on select brands</h3>
                <p className="opacity-90">
                  Save while you shop brands you love.<sup>2</sup>
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-2">3% cash back at Walmart</h3>
                <p className="opacity-90">
                  On up to $150 spent per month with <span className="font-bold">Sroute</span> Cash+.<sup>3</sup>
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-2">10¢/gal back on gas</h3>
                <p className="opacity-90">
                  On average, at participating local gas stations.<sup>7</sup>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-muted border-t border-border py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-center mb-8">
              <div className="relative w-12 h-12">
                <Image
                  src={theme === "dark" ? logoUrls.dark : logoUrls.light}
                  alt="Sroute"
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <span className="text-2xl font-eagle-lake font-bold mb-1">Sroute</span>
              <p className="text-sm text-muted-foreground italic">Smart Route For Your Cash Flow</p>
            </div>

            {/* Footer Links Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              {/* Product Column */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-4">Product</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      CashRewards Card
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Cash
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Cash+
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Wallet
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Credit Score
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Credit Builder
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Pay Later
                    </a>
                  </li>
                </ul>
              </div>

              {/* Company Column */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-4">Company</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Careers
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Press
                    </a>
                  </li>
                </ul>
              </div>

              {/* Support Column */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-4">Support</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Help Center
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Security
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Status
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      support@sroute.com
                    </a>
                  </li>
                </ul>
              </div>

              {/* For Shoppers Column */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-4">For Shoppers</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      <span className="font-bold">Sroute</span> Rewards
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Walmart benefits
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Additional Footer Sections */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              {/* For Employers */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-4">For Employers</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      ONE@Work
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Spark Drivers
                    </a>
                  </li>
                </ul>
              </div>

              {/* Legal */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-4">Legal</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Terms of Service
                    </a>
                  </li>
                  <li>
                    <Link href="/privacy" className="hover:text-primary transition-colors">
                      Privacy Policies
                    </Link>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Your privacy choices
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Licenses
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Other legal resources
                    </a>
                  </li>
                </ul>
              </div>

              {/* Social */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-4">Social</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Facebook
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      X
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      YouTube
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-4">Contact</h3>
                <ul className="space-y-3">
                  <li>(855) 830-6200</li>
                  <li className="text-muted-foreground text-sm">9AM - 9PM ET, 7 days a week</li>
                  <li className="text-muted-foreground text-sm">Chat available in app 24/7</li>
                </ul>
              </div>
            </div>

            {/* Legal Disclaimer */}
            <div className="border-t border-border pt-8">
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                <span className="font-bold">Sroute</span> is a financial technology company, not a bank. Loans through
                OneProgress Services LLC (NMLS ID 2460509) and banking services through{" "}
                <span className="font-bold">Sroute</span> Cash are provided by Coastal Community Bank or Lead Bank,
                Members FDIC. Approved deposit accounts are FDIC-insured up to $250,000 per depositor, per account
                ownership category, through insurance at Coastal Community Bank or Lead Bank, Members FDIC, if certain
                conditions have been met. FDIC insurance applies to the failure of an FDIC-insured bank, not{" "}
                <span className="font-bold">Sroute</span>.<span className="font-bold">Sroute</span> Debit Card is issued
                by banking partners Coastal Community Bank or Lead Bank, Members FDIC, pursuant to a license from
                Mastercard® International Incorporated.
              </p>
              <ol className="text-xs text-muted-foreground leading-relaxed space-y-2 list-decimal list-inside mb-4">
                <li>
                  Available to <span className="font-bold">Sroute</span> Cash accounts that have either (i) received
                  Direct Deposits totaling $500+ in the current or previous month, or (ii) have a balance of $5,000+ at
                  the end of the previous month.
                </li>
                <li>
                  3.35% annual percentage yield (APY) applies to the Savings balance of a{" "}
                  <span className="font-bold">Sroute</span> Cash account that has received $500+ of Direct Deposits in
                  the current or previous month or (ii) have a balance of $5,000+ at the end of the previous month.
                  3.35% APY is also applicable to Autosave balances of up to $250,000. All other Savings balances will
                  earn 1.00% APY. APYs are as of 10/07/2025, but may change at any time before or after account opening.
                </li>
                <li>
                  Cash back via <span className="font-bold">Sroute</span> Rewards Points, redeemable for cash via{" "}
                  <span className="font-bold">Sroute</span> Cash account or other available options. Only available to
                  customers who unlock <span className="font-bold">Sroute</span> Cash+ with eligible deposits. Spend cap
                  applies to your card spend during the cash back period you selected during the month. See{" "}
                  <span className="font-bold">Sroute</span> Rewards Term.
                </li>
                <li>
                  Available to <span className="font-bold">Sroute</span> Cash accounts that have either (i) received
                  Direct Deposits totaling $500+ in the current or previous month, or (ii) have a balance of $5,000+ at
                  the end of the previous month. You must be 18 or older to receive Overdraft Protection. When on,
                  Savings Backup will cover Overdraft when your Cash balance is due right away. Transactions eligible
                  for Overdraft Protection are at the discretion of
                  <span className="font-bold">Sroute</span> and may exclude certain transactions (e.g. bill pay and
                  external transfers). See details.
                </li>
                <li>
                  Only applies to <span className="font-bold">Sroute</span> Cash accounts that have either (i) received
                  Direct Deposits totaling $500+ in the current or previous month, or (ii) have a balance of $5,000+ at
                  the end of the previous month. For all other ATM transactions the{" "}
                  <span className="font-bold">Sroute</span> ATM Fee will apply and third-party fees may be incurred.
                </li>
                <li>
                  Barcode withdrawals are free with <span className="font-bold">Sroute</span> Cash accounts that have
                  either (i) received Direct Deposits totaling $500+ in the current or previous month, or (ii) have a
                  balance of $5,000+ at the end of the previous month. For all other accounts, the $3 Barcode Cash Fee
                  applies.
                </li>
                <li>
                  Mobile check deposit is only available to <span className="font-bold">Sroute</span> Cash accounts that
                  have either (i) received Direct Deposits totaling $500+ in the current or previous month, or (ii) have
                  a balance of $5,000+ at the end of the previous month.
                </li>
              </ol>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                For Vermont loan applicants: THIS IS A LOAN SOLICITATION ONLY. ONEPROGRESS SERVICES LLC MAY NOT BE THE
                LENDER. INFORMATION RECEIVED WILL BE SHARED WITH COASTAL COMMUNITY BANK OR LEAD BANK IN CONNECTION WITH
                YOUR LOAN INQUIRY. THE LENDER MAY NOT BE SUBJECT TO ALL VERMONT OR OTHER STATE LENDING LAWS. THE LENDER
                MAY BE SUBJECT TO FEDERAL LENDING LAWS.
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                One Finance Inc., Nationwide Multistate Licensing System ("NMLS") ID 2273210 OneProgress Services LLC.,
                Nationwide Multistate Licensing System ("NMLS") ID 2460509
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                App Store® is a registered trademark of Apple Inc. Google Play is a trademark of Google LLC.
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                © Copyright 2025 One Finance, Inc. All third-party names, logos, and brands are trademarks or registered
                trademarks of their respective owners. Their use herein does not imply ownership, affiliation, or
                endorsement.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
