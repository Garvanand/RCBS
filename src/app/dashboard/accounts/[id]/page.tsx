import { BalanceDisplay } from "@/components/balance-display"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDownLeft,
  Search,
  SlidersHorizontal,
  Download,
  Printer,
  Info,
  ChevronRight,
  Calendar as CalendarIcon,
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const mockTransactions = [
  {
    id: "tx_1",
    date: "Jan 23, 2026",
    description: "SWIGGY / LUNCH ORDER",
    category: "Food & Drink",
    amount: -450.00,
    status: "PENDING",
    type: "DEBIT_CARD",
    reference: "RBI-TX-90210-A",
  },
  {
    id: "tx_2",
    date: "Jan 22, 2026",
    description: "SALARY / TECH SOLUTIONS INDIA",
    category: "Income",
    amount: 85000.00,
    status: "POSTED",
    type: "NEFT_CREDIT",
    reference: "RBI-TX-88211-B",
  },
  {
    id: "tx_3",
    date: "Jan 21, 2026",
    description: "RELIANCE JIO INFOPMT",
    category: "Utilities",
    amount: -799.00,
    status: "POSTED",
    type: "UPI_DEBIT",
    reference: "RBI-TX-77322-C",
  },
  {
    id: "tx_4",
    date: "Jan 20, 2026",
    description: "ATM WITHDRAWAL / HDFC BANK",
    category: "Cash",
    amount: -5000.00,
    status: "POSTED",
    type: "CASH_WITHDRAWAL",
    reference: "RBI-TX-66433-D",
  },
  {
    id: "tx_5",
    date: "Jan 18, 2026",
    description: "BIG BASKET / GROCERIES",
    category: "Groceries",
    amount: -2142.30,
    status: "POSTED",
    type: "DEBIT_CARD",
    reference: "RBI-TX-55544-E",
  },
]

export default function AccountDetailPage({ params }: { params: { id: string } }) {
  const isChecking = params.id === "acc_1"
  const accountName = isChecking ? "Savings Account" : "Current Account"
  const accountNumber = isChecking ? "****9021" : "****4432"
  const availableBalance = isChecking ? 124500.50 : 450000.00
  const ledgerBalance = isChecking ? 131000.00 : 450000.00

  return (
    <div className="flex-1 space-y-8 p-8 pt-6">
      {/* Navigation & Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild className="-ml-2 h-8 gap-1 text-muted-foreground hover:text-foreground">
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" />
              Back to Overview
            </Link>
          </Button>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="text-muted-foreground">Accounts</span>
            <ChevronRight className="h-4 w-4 text-muted-foreground/40" />
            <span>{accountName}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-8 gap-2">
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
          <Button variant="outline" size="sm" className="h-8 gap-2">
            <Printer className="h-3.5 w-3.5" />
            Print
          </Button>
        </div>
      </div>

      {/* Account Header Card */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight">{accountName}</h1>
                <Badge variant="secondary" className="text-[10px] font-bold tracking-wider">
                  {isChecking ? "CHECKING" : "SAVINGS"}
                </Badge>
              </div>
                <p className="text-xs font-mono text-muted-foreground tracking-widest">{accountNumber} • RBI-CORE-v1</p>
              </div>
              <div className="flex gap-8 border-t pt-6 md:border-t-0 md:pt-0">
                <BalanceDisplay 
                  amount={availableBalance} 
                  label="Available Balance" 
                  size="lg"
                  className="text-primary"
                />
                <BalanceDisplay 
                  amount={ledgerBalance} 
                  label="Ledger Balance" 
                  size="md" 
                  className="opacity-70"
                />
              </div>
            </div>
            
            {/* Funds Availability Message */}
            {ledgerBalance > availableBalance && (
              <div className="mt-6 flex items-start gap-3 rounded-lg bg-blue-50/50 border border-blue-100 p-3 text-xs text-blue-800">
                <Info className="h-4 w-4 text-blue-600 shrink-0" />
                <div className="space-y-1">
                  <p className="font-semibold">Important: You have pending holds totaling {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(ledgerBalance - availableBalance)}.</p>
                  <p className="opacity-80">Funds from pending debit card transactions and recent deposits are not yet available for withdrawal or transfer. This balance will update once the merchants post the final amounts.</p>
                </div>
              </div>
            )}
          </div>
  
          {/* Quick Insights / Info */}
          <div className="rounded-xl border bg-zinc-50/50 p-6 space-y-4">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <CalendarIcon className="h-4 w-4 text-muted-foreground" />
              Reporting Period
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Interest Rate (APY)</span>
                <span className="font-bold">{isChecking ? "3.50%" : "5.25%"}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Interest Earned YTD</span>
                <span className="font-bold text-emerald-600">+{new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(1425.50)}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Statements Available</span>
                <span className="font-bold underline cursor-pointer">12 months</span>
              </div>
            </div>
          <div className="pt-4 border-t">
            <Button variant="ghost" className="w-full justify-between h-8 text-xs font-medium px-2 group">
              Account Management
              <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Transaction Search & Ledger */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="text-lg font-bold tracking-tight">Transaction Ledger</h2>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search transactions..."
                className="h-9 w-[250px] pl-9 text-xs"
              />
            </div>
            <Button variant="outline" size="sm" className="h-9">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Filters
            </Button>
          </div>
        </div>

        <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-zinc-50/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[120px] text-[10px] font-bold uppercase tracking-wider">Date</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Description & Type</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Status</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Reference ID</TableHead>
                <TableHead className="text-right text-[10px] font-bold uppercase tracking-wider">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockTransactions.map((tx) => (
                <TableRow key={tx.id} className="group cursor-pointer hover:bg-zinc-50/50 transition-colors">
                  <TableCell className="text-xs font-medium text-muted-foreground">{tx.date}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "flex h-8 w-8 items-center justify-center rounded border shadow-sm",
                        tx.amount > 0 ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-zinc-50 text-zinc-600 border-zinc-100"
                      )}>
                        {tx.amount > 0 ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold tracking-tight">{tx.description}</span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{tx.type.replace("_", " ")}</span>
                      </div>
                    </div>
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
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-[10px] text-muted-foreground">
                    {tx.reference}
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
          
          {/* Empty State Simulation */}
          {mockTransactions.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 bg-zinc-50/20">
              <div className="rounded-full bg-zinc-100 p-4 mb-4">
                <Search className="h-6 w-6 text-muted-foreground/40" />
              </div>
              <h3 className="text-sm font-semibold">No transactions found</h3>
              <p className="text-xs text-muted-foreground">Adjust your search or filters to find what you're looking for.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
