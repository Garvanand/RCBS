"use client"

import * as React from "react"
import {
  LayoutDashboard,
  CreditCard,
  History,
  ArrowLeftRight,
  FileText,
  Bell,
  UserCircle,
  LifeBuoy,
  ShieldCheck,
  Building2,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  {
    title: "Overview",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Accounts",
    url: "/dashboard/accounts",
    icon: CreditCard,
  },
  {
    title: "Activity",
    url: "/dashboard/activity",
    icon: History,
  },
  {
    title: "Transfers",
    url: "/dashboard/transfers",
    icon: ArrowLeftRight,
  },
]

const supportItems = [
  {
    title: "Statements",
    url: "/dashboard/statements",
    icon: FileText,
  },
  {
    title: "Notices",
    url: "/dashboard/notices",
    icon: Bell,
  },
  {
    title: "Security",
    url: "/dashboard/security",
    icon: ShieldCheck,
  },
  {
    title: "Support",
    url: "/dashboard/support",
    icon: LifeBuoy,
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground">
            <Building2 className="h-5 w-5" />
          </div>
          <div className="flex flex-col truncate group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-semibold tracking-tight">Resident Bank</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Institutional Core</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu className="px-2 py-4">
          {navItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.url}
                tooltip={item.title}
                className="h-10"
              >
                <Link href={item.url}>
                  <item.icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarSeparator />
        <SidebarMenu className="px-2 py-4">
          {supportItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.url}
                tooltip={item.title}
                className="h-10"
              >
                <Link href={item.url}>
                  <item.icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="border-t p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="h-12">
              <UserCircle className="h-5 w-5" />
                <div className="flex flex-col truncate group-data-[collapsible=icon]:hidden">
                  <span className="text-sm font-medium">Resident User</span>
                  <span className="text-xs text-muted-foreground">ID: RBI-90210</span>
                </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
