import { ComplianceNotice } from "@/components/compliance-notice"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  History,
  Smartphone,
  KeyRound,
  FileCheck,
  ChevronRight,
  AlertTriangle,
} from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function SecurityPage() {
  return (
    <div className="flex-1 space-y-8 p-8 pt-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">Security & Compliance</h2>
          <p className="text-sm text-muted-foreground">
            Manage your identity verification, account restrictions, and security protocols.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Verification Status */}
        <Card className="border-zinc-200/60 shadow-sm">
          <CardHeader className="bg-zinc-50/50 border-b pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Identity Status</CardTitle>
              <Badge className="bg-emerald-50 text-emerald-700 border-emerald-100 font-bold text-[10px]">VERIFIED</Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-emerald-50 flex items-center justify-center">
                <FileCheck className="h-6 w-6 text-emerald-600" />
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-bold">Fully Verified (Tier 3)</p>
                <p className="text-xs text-muted-foreground">KYC completed on Jan 12, 2026</p>
              </div>
            </div>
            <div className="pt-4 border-t flex flex-col gap-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Document Expiry</span>
                <span className="font-bold">Jan 2030</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Risk Rating</span>
                <span className="font-bold text-emerald-600 uppercase tracking-tight">LOW</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Restriction Card */}
        <Card className="border-amber-100 shadow-sm bg-amber-50/10">
          <CardHeader className="bg-amber-50/50 border-b border-amber-100 pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-amber-900/60">Operational Limits</CardTitle>
              <Badge variant="outline" className="border-amber-200 text-amber-700 bg-white font-bold text-[10px]">PARTIAL BLOCK</Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                <ShieldAlert className="h-6 w-6 text-amber-600" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-amber-900">International Wire Hold</p>
                <p className="text-xs text-amber-800/80 leading-relaxed">
                  Your ability to send international wires is temporarily suspended pending regulatory disclosure review.
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full border-amber-200 bg-white hover:bg-amber-50 text-amber-900 text-xs font-bold h-9">
              Resolve Disclosure <ChevronRight className="ml-2 h-3.5 w-3.5" />
            </Button>
          </CardContent>
        </Card>

        {/* Multi-Factor Auth */}
        <Card className="border-zinc-200/60 shadow-sm">
          <CardHeader className="bg-zinc-50/50 border-b pb-4">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Access Protection</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Smartphone className="h-5 w-5 text-muted-foreground" />
                <div className="space-y-0.5">
                  <p className="text-xs font-bold">Authenticator App</p>
                  <p className="text-[10px] text-emerald-600 font-medium tracking-tight">ACTIVE & SECURED</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold">MANAGE</Button>
            </div>
            <div className="flex items-center justify-between pt-2 border-t">
              <div className="flex items-center gap-3">
                <KeyRound className="h-5 w-5 text-muted-foreground" />
                <div className="space-y-0.5">
                  <p className="text-xs font-bold">Biometric Unlock</p>
                  <p className="text-[10px] text-muted-foreground font-medium">AVAILABLE ON MOBILE</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold">SETUP</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold tracking-tight italic text-muted-foreground/80">Security Audit Trail</h3>
        <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-zinc-50/50">
              <TableRow>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Event Time</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Security Event</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider">Device / IP Address</TableHead>
                <TableHead className="text-[10px] font-bold uppercase tracking-wider text-right">Verification</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { time: "Jan 23, 14:02:01", event: "Standard Account Login", device: "Chrome / Windows (192.168.1.45)", status: "PASSED" },
                { time: "Jan 23, 13:55:12", event: "Transfers Page Access", device: "Chrome / Windows (192.168.1.45)", status: "AUTHORIZED" },
                { time: "Jan 22, 09:15:33", event: "Password Change Attempt", device: "Safari / iOS (172.16.0.12)", status: "BLOCKED - MFA FAIL" },
                { time: "Jan 21, 18:30:00", event: "New Device Recognized", device: "Safari / iOS (172.16.0.12)", status: "PASSED - MFA" },
              ].map((log, i) => (
                <TableRow key={i} className="text-xs font-medium">
                  <TableCell className="text-muted-foreground">{log.time}</TableCell>
                  <TableCell className="font-bold">{log.event}</TableCell>
                  <TableCell className="font-mono text-[10px]">{log.device}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className={cn(
                      "text-[9px] font-bold px-1.5 h-5",
                      log.status.includes("PASSED") || log.status.includes("AUTHORIZED") 
                        ? "text-emerald-700 bg-emerald-50 border-emerald-100" 
                        : "text-rose-700 bg-rose-50 border-rose-100"
                    )}>
                      {log.status}
                    </Badge>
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
