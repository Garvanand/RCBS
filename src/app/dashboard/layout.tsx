"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { SystemStatusBanner } from "@/components/system-status-banner"
import { useSystemStatus } from "@/hooks/use-system-status"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { ShieldCheck, Clock } from "lucide-react"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { state, message } = useSystemStatus()

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-zinc-50/50">
        <SystemStatusBanner state={state} message={message || undefined} />
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b bg-white px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <div className="flex items-center gap-2 text-sm font-medium">
              <span className="text-muted-foreground">Dashboard</span>
              <span className="text-muted-foreground/40">/</span>
              <span>Overview</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden items-center gap-2 text-xs font-medium text-emerald-600 sm:flex">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Secure Session</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              <span>Last login: 2 min ago</span>
            </div>
          </div>
        </header>
        <div className="flex flex-1 flex-col overflow-y-auto">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
