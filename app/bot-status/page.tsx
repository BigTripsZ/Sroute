"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Icons } from "@/components/svg-icons"

interface WebhookInfo {
  url: string
  has_custom_certificate: boolean
  pending_update_count: number
  max_connections: number
  allowed_updates: string[]
}

export default function BotStatusPage() {
  const [webhookInfo, setWebhookInfo] = useState<WebhookInfo | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSettingUp, setIsSettingUp] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [botTokenError, setBotTokenError] = useState<string | null>(null)

  const fetchWebhookStatus = async () => {
    try {
      setIsLoading(true)
      const response = await fetch("/api/telegram/setup")
      const data = await response.json()

      if (data.error === "Bot token not configured") {
        setBotTokenError("Bot token not configured. Please add TELEGRAM_BOT_TOKEN to your environment variables.")
        setWebhookInfo(null)
      } else if (data.success && data.webhook) {
        setWebhookInfo(data.webhook)
        setBotTokenError(null)
        setError(null)
      } else {
        setError(data.error || "Failed to fetch webhook status")
        setBotTokenError(null)
      }
    } catch (err) {
      setError("Failed to fetch webhook status")
      setBotTokenError(null)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchWebhookStatus()
  }, [])

  const handleFixWebhook = async () => {
    try {
      setIsSettingUp(true)
      setError(null)
      setSuccess(null)

      const response = await fetch("/api/telegram/setup", {
        method: "POST",
      })

      const data = await response.json()

      if (data.success) {
        setSuccess("Webhook registered successfully!")
        setWebhookInfo(data.webhook)
        setBotTokenError(null)
        setTimeout(() => setSuccess(null), 3000)
      } else if (data.error === "Bot token not configured") {
        setBotTokenError("Bot token not configured. Please add TELEGRAM_BOT_TOKEN to your environment variables.")
      } else {
        setError(data.error || "Failed to register webhook")
      }
    } catch (err) {
      setError("Failed to register webhook")
    } finally {
      setIsSettingUp(false)
    }
  }

  const handleRefreshStatus = async () => {
    await fetchWebhookStatus()
  }

  if (isLoading) {
    return <LoadingSpinner />
  }

  const isWebhookActive = webhookInfo?.url && webhookInfo.url.length > 0

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#030303] to-[#070707] pb-8">
      <div className="max-w-2xl mx-auto px-6 pt-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Sroute Bot Status</h1>
          <p className="text-lg text-[#9ca3af]">Monitor and manage your Telegram bot webhook</p>
        </div>

        {botTokenError && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            {botTokenError}
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</div>
        )}

        {/* Success Alert */}
        {success && (
          <div className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-sm">
            {success}
          </div>
        )}

        {/* Webhook Status Card */}
        <Card className="mb-6 bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[18px] shadow-[14px_14px_44px_rgba(0,0,0,0.95),-8px_-8px_22px_rgba(255,255,255,0.03)]">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Webhook Status</h2>
                <p className="text-[#9ca3af]">Current webhook configuration</p>
              </div>
              {isWebhookActive && (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/30">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm font-medium text-green-400">Active</span>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-[#9ca3af] mb-1">Webhook URL</p>
                <p className="text-white font-mono text-sm break-all bg-[rgba(0,0,0,0.3)] p-3 rounded-lg">
                  {webhookInfo?.url || "Not configured"}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-[#9ca3af] mb-1">Pending Updates</p>
                  <p className="text-2xl font-bold text-white">{webhookInfo?.pending_update_count || 0}</p>
                </div>
                <div>
                  <p className="text-sm text-[#9ca3af] mb-1">Max Connections</p>
                  <p className="text-2xl font-bold text-white">{webhookInfo?.max_connections || 40}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions Card */}
        <Card className="mb-6 bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[18px] shadow-[14px_14px_44px_rgba(0,0,0,0.95),-8px_-8px_22px_rgba(255,255,255,0.03)]">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-white mb-1">Actions</h3>
            <p className="text-[#9ca3af] mb-4">Manage your bot webhook</p>

            <div className="flex gap-3">
              <button
                onClick={handleFixWebhook}
                disabled={isSettingUp || !!botTokenError}
                className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 text-white font-semibold rounded-lg transition-colors disabled:cursor-not-allowed"
              >
                {isSettingUp ? "Setting up..." : "Fix Webhook Now"}
              </button>
              <button
                onClick={handleRefreshStatus}
                disabled={isLoading}
                className="flex-1 px-6 py-3 bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Icons.RefreshCw className="w-4 h-4" />
                Refresh Status
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Test Card */}
        <Card className="bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[18px] shadow-[14px_14px_44px_rgba(0,0,0,0.95),-8px_-8px_22px_rgba(255,255,255,0.03)]">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-white mb-1">Quick Test</h3>
            <p className="text-[#9ca3af] mb-4">Test your bot after fixing the webhook</p>

            <ol className="space-y-3 text-[#9ca3af]">
              <li className="flex gap-3">
                <span className="font-bold text-white flex-shrink-0">1.</span>
                <span>Open Telegram and search for your bot</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-white flex-shrink-0">2.</span>
                <span>
                  Send the command{" "}
                  <code className="bg-[rgba(0,0,0,0.3)] px-2 py-1 rounded text-white font-mono">/start</code>
                </span>
              </li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
