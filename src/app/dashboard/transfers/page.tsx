"use client"

import * as React from "react"
import { BalanceDisplay } from "@/components/balance-display"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  Info,
  Clock,
  CheckCircle2,
  Building2,
  ChevronLeft,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Step = "FORM" | "REVIEW" | "SUCCESS"

const mockAccounts = [
  {
    id: "acc_1",
    name: "Savings Account",
    number: "****9021",
    available: 124500.50,
  },
  {
    id: "acc_2",
    name: "Current Account",
    number: "****4432",
    available: 450000.00,
  },
]

export default function TransfersPage() {
  const [step, setStep] = React.useState<Step>("FORM")
  const [amount, setAmount] = React.useState("")
  const [fromAccount, setFromAccount] = React.useState("acc_1")
  const [toAccount, setToAccount] = React.useState("")
  const [ifsc, setIfsc] = React.useState("")
  const [memo, setMemo] = React.useState("")

  const selectedAccount = mockAccounts.find(a => a.id === fromAccount)
  const isInternal = toAccount === "acc_1" || toAccount === "acc_2"
  
  const handleTransfer = () => {
    // Simulate API call
    setStep("SUCCESS")
  }

  return (
    <div className="flex-1 space-y-8 p-8 pt-6 max-w-4xl mx-auto">
      <div className="space-y-2 text-center md:text-left">
        <h2 className="text-2xl font-bold tracking-tight">Transfers & Payments</h2>
        <p className="text-sm text-muted-foreground">
          Securely move funds between your accounts or to any bank via IMPS/NEFT/RTGS.
        </p>
      </div>

      {step === "FORM" && (
        <div className="grid gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2 border-zinc-200/60 shadow-sm">
            <CardHeader className="border-b bg-zinc-50/50">
              <CardTitle className="text-sm font-semibold tracking-tight">Transfer Initiation</CardTitle>
              <CardDescription className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Standard Processing (IMPS Enabled)</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid gap-6">
                <div className="space-y-2">
                  <Label htmlFor="from" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">From Account</Label>
                  <Select value={fromAccount} onValueChange={setFromAccount}>
                    <SelectTrigger id="from" className="h-12">
                      <SelectValue placeholder="Select source account" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockAccounts.map(acc => (
                        <SelectItem key={acc.id} value={acc.id}>
                          <div className="flex items-center gap-3">
                            <span className="font-semibold">{acc.name}</span>
                            <span className="text-muted-foreground font-mono text-[10px]">{acc.number}</span>
                            <span className="text-muted-foreground font-medium text-xs ml-auto">
                              {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(acc.available)}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="to" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">To Recipient</Label>
                  <Select value={toAccount} onValueChange={setToAccount}>
                    <SelectTrigger id="to" className="h-12">
                      <SelectValue placeholder="Select destination" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="acc_2" disabled={fromAccount === "acc_2"}>
                        <div className="flex items-center gap-3">
                          <span className="font-semibold">Current Account</span>
                          <span className="text-muted-foreground font-mono text-[10px]">****4432</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="external">
                        <div className="flex items-center gap-3">
                          <Building2 className="h-4 w-4 text-muted-foreground" />
                          <span className="font-semibold text-primary underline decoration-dotted">Add New Beneficiary (IFSC Required)...</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {toAccount === "external" && (
                  <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                    <Label htmlFor="ifsc" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">IFSC Code</Label>
                    <Input
                      id="ifsc"
                      placeholder="HDFC0001234"
                      className="h-12 font-mono uppercase"
                      value={ifsc}
                      onChange={(e) => setIfsc(e.target.value)}
                    />
                  </div>
                )}

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="amount" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Amount</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">₹</span>
                      <Input
                        id="amount"
                        type="number"
                        placeholder="0.00"
                        className="h-12 pl-7 font-bold text-lg tabular-nums"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="memo" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Remarks (Optional)</Label>
                    <Input
                      id="memo"
                      placeholder="e.g., Monthly Rent"
                      className="h-12 text-sm"
                      value={memo}
                      onChange={(e) => setMemo(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Security Signal */}
              <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-3 flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <div className="space-y-0.5">
                  <p className="text-[10px] font-bold text-emerald-800 uppercase tracking-tight">Verified Transaction</p>
                  <p className="text-[10px] text-emerald-700 leading-none">Your session is protected by 256-bit institutional encryption.</p>
                </div>
              </div>

              <div className="pt-4 border-t flex justify-end">
                <Button 
                  disabled={!amount || !toAccount}
                  onClick={() => setStep("REVIEW")}
                  className="h-12 px-8 font-bold gap-2"
                >
                  Review Transfer
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

            <div className="space-y-6">
              {/* Limit Indicator */}
              <Card className="border-zinc-200/60 shadow-sm bg-zinc-50/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Daily Transfer Limits</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-medium">
                      <span>Internal Transfers</span>
                      <span className="text-muted-foreground">₹2,00,000 / ₹2,00,000</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-full" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-medium">
                      <span>External (IMPS/NEFT)</span>
                      <span className="text-muted-foreground">₹0 / ₹50,000</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-0" />
                    </div>
                  </div>
                  <p className="text-[10px] text-muted-foreground leading-relaxed">
                    Limits are based on your KYC verification status and account history. Contact support to request an increase.
                  </p>
                </CardContent>
              </Card>
  
              {/* Delay Warning */}
              <Card className="border-amber-100 bg-amber-50/30">
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-center gap-2 text-amber-800">
                    <Clock className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-tight">Processing Times</span>
                  </div>
                  <ul className="space-y-2 text-[10px] text-amber-900/80 leading-relaxed font-medium">
                    <li className="flex items-start gap-2">
                      <div className="mt-1 h-1 w-1 rounded-full bg-amber-600 shrink-0" />
                      Internal transfers are posted instantly.
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 h-1 w-1 rounded-full bg-amber-600 shrink-0" />
                      IMPS transfers are available 24x7 and arrive instantly.
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 h-1 w-1 rounded-full bg-amber-600 shrink-0" />
                      NEFT transfers submitted before 6:30 PM IST arrive in 2-4 hours.
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
  
        {step === "REVIEW" && (
          <Card className="border-primary/10 shadow-lg max-w-2xl mx-auto">
            <CardHeader className="bg-zinc-50/50 border-b text-center py-8">
              <CardDescription className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Final Verification</CardDescription>
              <CardTitle className="text-2xl font-bold tracking-tight mt-2">Review Your Transfer</CardTitle>
            </CardHeader>
            <CardContent className="pt-8 space-y-8">
              <div className="grid gap-8 md:grid-cols-3 items-center">
                <div className="text-center md:text-left space-y-1">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">From</p>
                  <p className="font-bold">{selectedAccount?.name}</p>
                  <p className="text-[10px] font-mono text-muted-foreground">{selectedAccount?.number}</p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="h-px w-full bg-zinc-200 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3">
                      <ArrowRight className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px] font-bold tracking-wider uppercase">
                    {isInternal ? "Internal" : "External"}
                  </Badge>
                </div>
                <div className="text-center md:text-right space-y-1">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">To</p>
                  <p className="font-bold">{toAccount === "external" ? "External Beneficiary" : "Current Account"}</p>
                  <p className="text-[10px] font-mono text-muted-foreground">{toAccount === "external" ? ifsc : "****4432"}</p>
                </div>
              </div>

            <div className="rounded-xl border bg-zinc-50/50 p-6 flex flex-col items-center justify-center gap-1">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Amount to Transfer</p>
              <BalanceDisplay amount={parseFloat(amount)} size="lg" className="text-primary" />
              {memo && <p className="mt-2 text-xs italic text-muted-foreground">"{memo}"</p>}
            </div>

            <div className="space-y-4 rounded-lg border border-amber-100 bg-amber-50/20 p-4">
              <div className="flex items-start gap-3 text-amber-900">
                <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs font-bold">RBI Mandated Confirmation</p>
                  <p className="text-xs leading-relaxed opacity-80">
                    By clicking "Complete Transfer", you authorize Resident Bank to debit your account. Transfers are final and cannot be reversed once initiated as per RBI guidelines.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-3 pt-6 border-t">
              <Button variant="ghost" className="flex-1 h-12 font-bold gap-2" onClick={() => setStep("FORM")}>
                <ChevronLeft className="h-4 w-4" />
                Edit Details
              </Button>
              <Button className="flex-1 h-12 font-bold gap-2" onClick={handleTransfer}>
                Complete Transfer
                <CheckCircle2 className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === "SUCCESS" && (
        <Card className="border-emerald-100 shadow-xl max-w-xl mx-auto overflow-hidden">
          <div className="bg-emerald-500 h-2 w-full" />
          <CardContent className="pt-12 pb-10 flex flex-col items-center text-center space-y-6">
            <div className="h-20 w-20 rounded-full bg-emerald-50 flex items-center justify-center border-4 border-emerald-100">
              <CheckCircle2 className="h-10 w-10 text-emerald-500" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold tracking-tight text-emerald-900">Transfer Successful</h3>
              <p className="text-sm text-zinc-600 font-medium">Funds have been moved to your destination account.</p>
            </div>
            
            <div className="w-full space-y-4 pt-6">
              <div className="rounded-xl border border-zinc-100 bg-white p-6 space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-muted-foreground font-bold uppercase tracking-wider">Reference ID</span>
                  <span className="font-mono font-bold">RBI-TX-2026-X88Y</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-muted-foreground font-bold uppercase tracking-wider">Date & Time</span>
                  <span className="font-medium">Jan 23, 2026 • 14:05:22 IST</span>
                </div>
                <div className="flex justify-between items-center text-xs border-t pt-4">
                  <span className="text-muted-foreground font-bold uppercase tracking-wider">Amount</span>
                  <span className="text-lg font-bold tabular-nums">
                    {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(parseFloat(amount))}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col w-full gap-3 pt-6">
              <Button variant="outline" className="h-11 font-bold">
                Download Receipt (PDF)
              </Button>
              <Button className="h-11 font-bold" asChild>
                <a href="/dashboard">Return to Overview</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
