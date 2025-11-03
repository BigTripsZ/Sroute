import type React from "react"
import type { Metadata, Viewport } from "next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"
import { Suspense } from "react"
import { Rozha_One as Raobla_One, Eagle_Lake, Arimo as Asimov, Kaushan_Script } from "next/font/google"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { PWAInstallPrompt } from "@/components/pwa-install-prompt"
import { NavigationLoaderWrapper } from "@/components/navigation-loader-wrapper"
import { NotificationsProviderWrapper } from "@/components/notifications-provider"
import { CurrencyProvider } from "@/components/currency-context"

const raobla = Raobla_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-raobla",
})

const eagleLake = Eagle_Lake({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-eagle-lake",
})

const asimov = Asimov({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-asimov",
})

const kaushanScript = Kaushan_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-kaushan-script",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
  themeColor: "#06b6d4",
}

export const metadata: Metadata = {
  title: "Sroute Wallet - Modern Digital Banking",
  description: "Your Money, Simplified - Smart Route For Your Cash Flow",
  generator: "v0.app",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Sroute Wallet",
  },
  formatDetection: {
    telephone: false,
  },
  icons: [
    { rel: "icon", url: "/sroute-logo.png", type: "image/png" },
    { rel: "apple-touch-icon", url: "/sroute-logo.png" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/sroute-logo.png" />
        <link rel="apple-touch-icon" href="/sroute-logo.png" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Sroute" />
        <meta name="theme-color" content="#06b6d4" />
        <meta name="msapplication-TileColor" content="#06b6d4" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
      </head>
      <body
        className={`font-sans antialiased ${raobla.variable} ${eagleLake.variable} ${asimov.variable} ${kaushanScript.variable}`}
      >
        <div className="block lg:hidden">
          <Suspense fallback={<LoadingSpinner />}>
            <ThemeProvider>
              <CurrencyProvider>
                <NotificationsProviderWrapper>
                  <NavigationLoaderWrapper>{children}</NavigationLoaderWrapper>
                </NotificationsProviderWrapper>
              </CurrencyProvider>
            </ThemeProvider>
          </Suspense>
          <PWAInstallPrompt />
        </div>

        <div className="hidden lg:flex items-center justify-center min-h-screen bg-gradient-to-b from-[#030303] to-[#070707]">
          <div className="text-center px-6">
            <h1 className="text-4xl font-bold text-white mb-4">Mobile Only</h1>
            <p className="text-lg text-gray-400 mb-2">Sroute is optimized for mobile and tablet devices.</p>
            <p className="text-gray-500">Please access this app from a mobile device or tablet.</p>
          </div>
        </div>
      </body>
    </html>
  )
}
