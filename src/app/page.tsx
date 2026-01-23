import Link from "next/link";
import { ShieldCheck, Lock, Landmark, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-zinc-900">
      {/* Institutional Header */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-zinc-900 text-white">
                <Landmark className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight">Resident Bank</span>
            </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-600 md:flex">
            <Link href="#personal" className="transition-colors hover:text-zinc-900">Personal</Link>
            <Link href="#business" className="transition-colors hover:text-zinc-900">Business</Link>
            <Link href="#wealth" className="transition-colors hover:text-zinc-900">Wealth</Link>
            <Link href="#about" className="transition-colors hover:text-zinc-900">About Us</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="outline" className="hidden sm:flex">
                Secure Login
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button className="bg-zinc-900 text-white hover:bg-zinc-800">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
                <div>
                  <div className="mb-8 flex items-center gap-2 text-sm font-semibold text-emerald-600">
                    <ShieldCheck className="h-4 w-4" />
                    <span>DICGC Insured up to ₹5,00,000</span>
                  </div>
                  <h1 className="text-5xl font-bold tracking-tight text-zinc-900 sm:text-7xl">
                    Institutional Banking for Modern Indians.
                  </h1>
                <p className="mt-8 text-xl leading-relaxed text-zinc-600">
                  Experience a core banking system built on safety, traceability, and operational excellence. 
                  Designed for those who demand institutional-grade reliability.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Link href="/dashboard">
                    <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-zinc-900 text-white hover:bg-zinc-800">
                      Open an Account <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold">
                    View Our Rates
                  </Button>
                </div>
              </div>
                <div className="relative lg:ml-auto">
                  <div className="relative rounded-2xl border bg-white p-8 shadow-2xl">
                    <div className="mb-6 flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-zinc-500">Available Balance</p>
                        <p className="text-3xl font-bold">₹1,42,502.12</p>
                      </div>
                      <div className="h-12 w-12 rounded-full bg-zinc-100 flex items-center justify-center">
                        <Lock className="h-6 w-6 text-zinc-400" />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between rounded-lg border bg-zinc-50 p-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded bg-emerald-100 flex items-center justify-center">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">NEFT Credit</p>
                            <p className="text-xs text-zinc-500">Posted Jan 22, 2026</p>
                          </div>
                        </div>
                        <p className="font-semibold text-emerald-600">+₹85,000.00</p>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border bg-zinc-50 p-4 opacity-50">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded bg-zinc-200 flex items-center justify-center">
                            <Clock className="h-4 w-4 text-zinc-500" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">UPI Transfer</p>
                            <p className="text-xs text-zinc-500">Pending Authorization</p>
                          </div>
                        </div>
                        <p className="font-semibold">-₹5,200.00</p>
                      </div>
                    </div>
                  <div className="mt-6 border-t pt-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                      <ShieldCheck className="h-3 w-3" />
                      <span>Encrypted with 256-bit AES</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-zinc-50 py-24">
          <div className="mx-auto max-w-7xl px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Built on Trust, Not Trends.</h2>
            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Immutable Ledger",
                  desc: "Every transaction is recorded in a double-entry ledger system with permanent audit trails.",
                  icon: Landmark
                },
                {
                  title: "Advanced Compliance",
                  desc: "Integrated KYC and real-time fraud detection to protect your assets 24/7.",
                  icon: ShieldCheck
                },
                {
                  title: "Operational Clarity",
                  desc: "Zero ambiguity. Clearly see available funds, pending holds, and posting schedules.",
                  icon: Lock
                }
              ].map((feature, i) => (
                <div key={i} className="rounded-2xl border bg-white p-8 text-left transition-shadow hover:shadow-lg">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-900 text-white">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="mt-4 text-zinc-600 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Institutional Footer */}
      <footer className="border-t bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Landmark className="h-5 w-5" />
                  <span className="text-lg font-bold">Resident Bank</span>
                </div>
                <p className="text-sm text-zinc-500">
                  The Resident Banking India System is a simulation of institutional-grade financial infrastructure.
                </p>
              </div>
              {["Services", "Company", "Legal"].map((title, i) => (
                <div key={i} className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-900">{title}</h4>
                  <ul className="space-y-2 text-sm text-zinc-500">
                    <li><Link href="#" className="hover:text-zinc-900 transition-colors">Savings Accounts</Link></li>
                    <li><Link href="#" className="hover:text-zinc-900 transition-colors">Corporate Banking</Link></li>
                    <li><Link href="#" className="hover:text-zinc-900 transition-colors">Privacy Policy</Link></li>
                    <li><Link href="#" className="hover:text-zinc-900 transition-colors">RBI Guidelines</Link></li>
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-12 border-t pt-8 text-center text-xs text-zinc-400">
              <p>© 2026 Resident Bank India. All rights reserved. Member DICGC. Equal Housing Lender.</p>
            </div>
        </div>
      </footer>
    </div>
  );
}

function Clock(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
