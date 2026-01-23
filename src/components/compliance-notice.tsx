"use client"

import { ShieldAlert, ChevronRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import * as React from "react"

export type ComplianceSeverity = "INFO" | "WARNING" | "CRITICAL"

interface ComplianceNoticeProps {
  severity?: ComplianceSeverity
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export function ComplianceNotice({
  severity = "WARNING",
  title,
  description,
  actionLabel,
  onAction,
}: ComplianceNoticeProps) {
  const [isVisible, setIsVisible] = React.useState(true)

  if (!isVisible) return null

  const config = {
    INFO: {
      bg: "bg-blue-50 border-blue-100",
      icon: ShieldAlert,
      text: "text-blue-900",
      iconColor: "text-blue-600",
      button: "text-blue-900 hover:bg-blue-100",
    },
    WARNING: {
      bg: "bg-amber-50 border-amber-100",
      icon: ShieldAlert,
      text: "text-amber-900",
      iconColor: "text-amber-600",
      button: "text-amber-900 hover:bg-amber-100",
    },
    CRITICAL: {
      bg: "bg-rose-50 border-rose-100",
      icon: ShieldAlert,
      text: "text-rose-900",
      iconColor: "text-rose-600",
      button: "text-rose-900 hover:bg-rose-100",
    },
  }

  const { bg, icon: Icon, text, iconColor, button } = config[severity]

  return (
    <div className={cn("rounded-lg border p-4 relative overflow-hidden transition-all animate-in fade-in slide-in-from-top-2", bg)}>
      <div className="flex items-start gap-3">
        <Icon className={cn("mt-0.5 h-5 w-5", iconColor)} />
        <div className="space-y-1 pr-8">
          <h4 className={cn("text-sm font-bold tracking-tight", text)}>{title}</h4>
          <p className={cn("text-xs leading-relaxed opacity-80", text)}>
            {description}
          </p>
          {actionLabel && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onAction}
              className={cn("h-auto p-0 text-xs font-bold underline underline-offset-4 mt-2 gap-1 bg-transparent hover:bg-transparent", button)}
            >
              {actionLabel}
              <ChevronRight className="h-3 w-3" />
            </Button>
          )}
        </div>
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
