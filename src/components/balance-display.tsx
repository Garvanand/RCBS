import { cn } from "@/lib/utils"

interface BalanceDisplayProps {
  amount: number
  label?: string
  subLabel?: string
  size?: "sm" | "md" | "lg"
  className?: string
  currency?: string
}

export function BalanceDisplay({
  amount,
  label,
  subLabel,
  size = "md",
  className,
    currency = "INR",
  }: BalanceDisplayProps) {
    const formatted = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
    }).format(amount)

  const [symbol, ...rest] = formatted.split(/(?=\d)/)
  const integerPart = rest.join("").split(".")[0]
  const decimalPart = rest.join("").split(".")[1]

  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
  }

  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      {label && <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>}
      <div className={cn("font-bold tracking-tight flex items-baseline tabular-nums", sizeClasses[size])}>
        <span className="text-muted-foreground/60 mr-0.5 font-medium">{symbol}</span>
        <span>{integerPart}</span>
        <span className="text-[0.6em] font-medium">.{decimalPart}</span>
      </div>
      {subLabel && <span className="text-[10px] font-medium text-muted-foreground/80">{subLabel}</span>}
    </div>
  )
}
