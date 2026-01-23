"use client"

import * as React from "react"

export type SystemState = "OPERATIONAL" | "MAINTENANCE" | "DEGRADED" | "READ_ONLY"

interface SystemStatus {
  state: SystemState
  message: string | null
  isInteractive: boolean
}

export function useSystemStatus(): SystemStatus {
  // In a real app, this would be wired to a real-time subscription or a global store
  const [state] = React.useState<SystemState>("OPERATIONAL")
  
  const isInteractive = state !== "READ_ONLY" && state !== "MAINTENANCE"

  const messages: Record<SystemState, string | null> = {
    OPERATIONAL: null,
    MAINTENANCE: "System is down for scheduled maintenance. Estimated completion: 04:00 AM EST.",
    DEGRADED: "Settlement systems are experiencing higher than normal volume. Processing delays of 1-4 hours expected.",
    READ_ONLY: "System is currently in read-only mode for nightly ledger reconciliation. Money movement is paused.",
  }

  return {
    state,
    message: messages[state],
    isInteractive,
  }
}
