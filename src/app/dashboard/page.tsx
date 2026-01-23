import Link from "next/link"
import { BalanceDisplay } from "@/components/balance-display"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Search, 
  Filter, 
  ShieldAlert,
  ChevronRight,
  Info
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const mockAccounts = [
  {
    id: "acc_1",
    name: "Savings Account",
    number: "****9021",
    available: 124500.50,
    ledger: 131000.00,
    type: "SAVINGS",
  },
  {
    id: "acc_2",
    name: "Current Account",
    number: "****4432",
    available: 450000.00,
    ledger: 450000.00,
    type: "CURRENT",
  },
]

const mockTransactions = [
  {
    id: "tx_1",
    date: "Jan 23, 2026",
    description: "SWIGGY / LUNCH ORDER",
    category: "Food & Drink",
    amount: -450.00,
    status: "PENDING",
  },
  {
    id: "tx_2",
    date: "Jan 22, 2026",
    description: "SALARY / TECH SOLUTIONS INDIA",
    category: "Income",
    amount: 85000.00,
    status: "POSTED",
  },
  {
    id: "tx_3",
    date: "Jan 21, 2026",
    description: "RELIANCE JIO INFOPMT",
    category: "Utilities",
    amount: -799.00,
    status: "POSTED",
  },
  {
    id: "tx_4",
    date: "Jan 20, 2026",
    description: "ATM WITHDRAWAL / HDFC BANK",
    category: "Cash",
    amount: -5000.00,
    status: "POSTED",
  },
]

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-8 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Financial Overview</h2>
          <p className="text-sm text-muted-foreground">
            Summary of your resident consumer accounts as of today.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button size="sm">
            <Search className="mr-2 h-4 w-4" />
            Search
          </Button>
        </div>
      </div>

      {/* Institutional Compliance Notice */}
      <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 text-amber-600" />
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-amber-900">RBI Annual Regulatory Disclosure</h4>
            <p className="text-xs text-amber-800 leading-relaxed">
              To remain in compliance with RBI-2026 guidelines, please review and acknowledge your updated Terms of Service and Privacy Policy. Your access to international transfers (LRS) may be limited until completed.
            </p>
            <Button variant="link" className="h-auto p-0 text-xs font-semibold text-amber-900 underline underline-offset-4">
              Review Disclosures
            </Button>
          </div>
        </div>
      </div>

      {/* Account Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockAccounts.map((account) => (
          <Link key={account.id} href={`/dashboard/accounts/${account.id}`} className="block">
            <Card className="overflow-hidden border-zinc-200/60 shadow-sm transition-shadow hover:shadow-md h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-zinc-50/50 border-b">
                <div className="space-y-0.5">
                  <CardTitle className="text-sm font-semibold">{account.name}</CardTitle>
                  <p className="text-[10px] text-muted-foreground tracking-widest">{account.number}</p>
                </div>
                <Badge variant="secondary" className="text-[10px] font-bold tracking-wider">
                  {account.type}
                </Badge>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="flex justify-between items-end">
                  <BalanceDisplay 
                    amount={account.available} 
                    label="Available Balance" 
                    size="lg"
                  />
                  <div className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-zinc-100 transition-colors">
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <BalanceDisplay 
                    amount={account.ledger} 
                    label="Ledger Balance" 
                    size="sm" 
                    className="opacity-60"
                  />
                    <div className="flex flex-col gap-0.5 items-end">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Pending Holds</span>
                    <span className="text-sm font-bold tabular-nums">
                      {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(account.ledger - account.available)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
        
        {/* Total Assets Summary Card */}
        <Card className="border-primary/10 bg-primary/[0.02] shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-primary/80">Net Worth Snapshot</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <BalanceDisplay 
              amount={mockAccounts.reduce((acc, curr) => acc + curr.available, 0)} 
              label="Total Net Liquidity" 
              size="lg"
              className="text-primary"
            />
            <div className="rounded bg-white border p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-medium">All accounts reconciled</span>
              </div>
              <span className="text-[10px] text-muted-foreground font-mono">T-0 14:02:01</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight italic text-muted-foreground/80">Recent Ledger Activity</h3>
          <Button variant="ghost" size="sm" className="text-xs">
            View Statement <ChevronRight className="ml-1 h-3 w-3" />
          </Button>
        </div>
        <div className="rounded-md border bg-white shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-zinc-50/50">
              <TableRow>
                <TableHead className="w-[120px] text-[10px] font-bold uppercase tracking-wider">Date</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Description</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Category</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Status</TableHead>
                <TableHead className="text-right text-[10px] font-bold uppercase tracking-wider">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockTransactions.map((tx) => (
                <TableRow key={tx.id} className="group cursor-pointer hover:bg-zinc-50/50 transition-colors">
                  <TableCell className="text-xs font-medium text-muted-foreground">{tx.date}</TableCell>
                  <TableCell className="max-w-[300px]">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "flex h-8 w-8 items-center justify-center rounded border shadow-sm",
                        tx.amount > 0 ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-zinc-50 text-zinc-600 border-zinc-100"
                      )}>
                        {tx.amount > 0 ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                      </div>
                      <span className="text-xs font-semibold tracking-tight truncate">{tx.description}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[10px] font-medium h-5 bg-white">
                      {tx.category}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <div className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        tx.status === "POSTED" ? "bg-emerald-500" : "bg-amber-400 animate-pulse"
                      )} />
                      <span className={cn(
                        "text-[10px] font-bold tracking-wider",
                        tx.status === "POSTED" ? "text-emerald-700" : "text-amber-700"
                      )}>{tx.status}</span>
                      {tx.status === "PENDING" && (
                        <Info className="h-3 w-3 text-muted-foreground/60 cursor-help" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className={cn(
                    "text-right text-xs font-bold tabular-nums",
                    tx.amount > 0 ? "text-emerald-600" : "text-zinc-900"
                  )}>
                    {tx.amount > 0 ? "+" : ""}{new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(tx.amount)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
