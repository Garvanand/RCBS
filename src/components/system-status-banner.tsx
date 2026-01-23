"use client"

import { AlertCircle, CheckCircle2, Info, Timer } from "lucide-react"
import { cn } from "@/lib/utils"

export type SystemState = "OPERATIONAL" | "MAINTENANCE" | "DEGRADED" | "READ_ONLY"

interface SystemStatusBannerProps {
  state?: SystemState
  message?: string
}

export function SystemStatusBanner({ 
  state = "OPERATIONAL", 
  message 
}: SystemStatusBannerProps) {
  if (state === "OPERATIONAL" && !message) return null

  const config = {
    OPERATIONAL: {
      bg: "bg-emerald-50 border-emerald-100 text-emerald-800",
      icon: CheckCircle2,
      defaultMessage: "System operational. All transfers processing normally.",
    },
    MAINTENANCE: {
      bg: "bg-amber-50 border-amber-100 text-amber-800",
      icon: Timer,
      defaultMessage: "Scheduled maintenance in progress. Some services may be slow.",
    },
    DEGRADED: {
      bg: "bg-rose-50 border-rose-100 text-rose-800",
      icon: AlertCircle,
      defaultMessage: "External transfer settlement delays expected due to network congestion.",
    },
    READ_ONLY: {
      bg: "bg-blue-50 border-blue-100 text-blue-800",
      icon: Info,
      defaultMessage: "System is in read-only mode for reconciliation. Money movement is temporarily paused.",
    },
  }

  const { bg, icon: Icon, defaultMessage } = config[state]

  return (
    <div className={cn("border-b px-6 py-2 flex items-center gap-3 text-xs font-medium", bg)}>
      <Icon className="h-3.5 w-3.5" />
      <span>{message || defaultMessage}</span>
    </div>
  )
}
