"use client"

import { useState } from "react"
import { FloatingNavigation } from "@/components/floating-navigation"
import { AppFooter } from "@/components/app-footer"
import { Plane, Hotel, MapPin, TrendingUp, Star, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function DiscoverPage() {
  const [searchType, setSearchType] = useState<"flights" | "hotels">("flights")

  const destinations = [
    {
      name: "Paris",
      country: "France",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
      price: "$450",
      rating: 4.8,
      deals: "15% off",
    },
    {
      name: "Tokyo",
      country: "Japan",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
      price: "$680",
      rating: 4.9,
      deals: "20% off",
    },
    {
      name: "Dubai",
      country: "UAE",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
      price: "$520",
      rating: 4.7,
      deals: "10% off",
    },
    {
      name: "New York",
      country: "USA",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
      price: "$380",
      rating: 4.6,
      deals: "12% off",
    },
  ]

  const travelTips = [
    {
      title: "Best Time to Book Flights",
      description: "Save up to 30% by booking 6-8 weeks in advance",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
      readTime: "5 min read",
      category: "Tips",
    },
    {
      title: "Travel Insurance Guide",
      description: "Everything you need to know about protecting your trip",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
      readTime: "8 min read",
      category: "Guide",
    },
    {
      title: "Budget Travel Hacks",
      description: "Travel more while spending less with these proven strategies",
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
      readTime: "6 min read",
      category: "Tips",
    },
  ]

  const quickActions = [
    { icon: Plane, label: "Flights", color: "bg-blue-500" },
    { icon: Hotel, label: "Hotels", color: "bg-purple-500" },
    { icon: MapPin, label: "Explore", color: "bg-green-500" },
    { icon: TrendingUp, label: "Deals", color: "bg-orange-500" },
  ]

  return (
    <div className="min-h-screen bg-background pb-32 lg:pl-64">
      <div className="px-4 md:px-6 lg:px-8 pt-8 pb-6 max-w-[430px] md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto">
        <div className="relative mb-6 rounded-2xl overflow-hidden h-64 md:h-80 lg:h-96">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80"
            alt="Travel header"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 lg:p-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">Discover</h1>
            <p className="text-white/90 text-lg md:text-xl lg:text-2xl">Your next adventure awaits</p>
          </div>
        </div>

        <div className="mb-6 lg:max-w-4xl lg:mx-auto">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 p-4 md:p-6 lg:p-8">
            {/* Top Section - Booking my vacation */}
            <div className="flex flex-col items-center mb-4">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white text-center mb-4">
                Booking my vacation
              </h2>

              {/* Curved arrow pointing down */}
              <svg className="w-16 h-16 md:w-20 md:h-20 mb-2" viewBox="0 0 100 100" fill="none">
                <path
                  d="M 50 10 Q 80 30, 70 60 L 60 55 M 70 60 L 75 50"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>

              <div className="relative w-24 h-24 md:w-28 md:h-28 mb-4 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 200 200" fill="none">
                  <defs>
                    <linearGradient id="suitcase-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00d9ff" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                  </defs>
                  {/* Suitcase body */}
                  <rect
                    x="50"
                    y="60"
                    width="100"
                    height="80"
                    rx="8"
                    fill="none"
                    stroke="url(#suitcase-gradient)"
                    strokeWidth="3"
                  />
                  {/* Suitcase handle */}
                  <path
                    d="M 70 60 Q 100 30, 130 60"
                    fill="none"
                    stroke="url(#suitcase-gradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  {/* Suitcase lock */}
                  <circle cx="100" cy="100" r="6" fill="url(#suitcase-gradient)" />
                  {/* Sroute logo on suitcase */}
                  <g transform="translate(100, 100)">
                    <path
                      d="M -15 -10 Q 0 -18, 12 -5 Q 18 5, 8 18 Q -5 25, -15 15 Q -20 5, -15 -10"
                      fill="url(#suitcase-gradient)"
                      opacity="0.8"
                    />
                    <circle cx="-15" cy="-10" r="2" fill="url(#suitcase-gradient)" />
                    <circle cx="8" cy="18" r="2" fill="url(#suitcase-gradient)" />
                  </g>
                </svg>
              </div>

              {/* Curved arrow pointing down-left */}
              <svg className="w-16 h-16 md:w-20 md:h-20 mb-2" viewBox="0 0 100 100" fill="none">
                <path
                  d="M 50 10 Q 20 30, 30 60 L 40 55 M 30 60 L 25 50"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>

            {/* Bottom Section - Perfect bonding activity */}
            <div className="flex flex-col items-center">
              <h2 className="text-lg md:text-xl lg:text-2xl font-bold text-white text-center mb-4 max-w-2xl">
                the perfect bonding activity with my card
              </h2>

              {/* Curved arrow pointing down */}
              <svg className="w-16 h-16 md:w-20 md:h-20 mb-2" viewBox="0 0 100 100" fill="none">
                <path
                  d="M 30 10 Q 40 40, 50 60 L 45 55 M 50 60 L 55 55"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>

              {/* Card Image */}
              <div className="relative w-40 h-24 md:w-48 md:h-32">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl shadow-2xl p-3 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="w-8 h-6 bg-yellow-400 rounded"></div>
                    <span className="text-white text-xs font-semibold">Sroute</span>
                  </div>
                  <div className="flex justify-end items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-red-500 opacity-80"></div>
                    <div className="w-6 h-6 rounded-full bg-orange-500 opacity-80 -ml-3"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-8 gap-3 mb-6 lg:max-w-4xl lg:mx-auto">
          {quickActions.map((action, index) => (
            <button
              key={index}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card hover:bg-accent transition-colors"
            >
              <div className={`w-12 h-12 rounded-full ${action.color} flex items-center justify-center`}>
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs font-medium text-foreground">{action.label}</span>
            </button>
          ))}
        </div>

        {/* Popular Destinations */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground">Popular Destinations</h2>
            <button className="text-sm font-semibold text-primary hover:underline">View all</button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {destinations.map((destination, index) => (
              <Card key={index} className="border-0 rounded-2xl overflow-hidden group cursor-pointer">
                <div className="relative h-40 md:h-56">
                  <img
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {destination.deals}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-white font-bold text-lg mb-0.5">{destination.name}</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-white/80 text-xs">{destination.country}</p>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        <span className="text-white text-xs font-semibold">{destination.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">From</span>
                    <span className="text-lg font-bold text-foreground">{destination.price}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Travel Tips & Guides */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground">Travel Tips & Guides</h2>
            <button className="text-sm font-semibold text-primary hover:underline">Read more</button>
          </div>

          <div className="space-y-3">
            {travelTips.map((tip, index) => (
              <Card
                key={index}
                className="border-0 rounded-2xl overflow-hidden hover:bg-accent transition-colors cursor-pointer"
              >
                <CardContent className="p-0">
                  <div className="flex md:flex-col gap-3">
                    <div className="w-24 h-24 md:w-full md:h-48 flex-shrink-0">
                      <img
                        src={tip.image || "/placeholder.svg"}
                        alt={tip.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 py-3 pr-3 md:p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          {tip.category}
                        </span>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span className="text-xs">{tip.readTime}</span>
                        </div>
                      </div>
                      <h3 className="text-sm font-bold text-foreground mb-1 line-clamp-1">{tip.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">{tip.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Travel Rewards */}
        <Card className="mb-6 border-0 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 overflow-hidden lg:max-w-4xl lg:mx-auto">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-2">Earn Travel Rewards</h3>
                <p className="text-white/90 text-sm mb-4">
                  Get 5% cashback on all travel bookings and earn points for free flights
                </p>
                <Button className="bg-white text-foreground hover:bg-white/90 font-semibold">Learn More</Button>
              </div>
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AppFooter />
      <FloatingNavigation activeTab="discover" />
    </div>
  )
}
