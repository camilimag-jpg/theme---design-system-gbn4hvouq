import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  showText?: boolean
}

export function Logo({ className, showText = true }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id="logo-gradient"
            x1="0"
            y1="0"
            x2="36"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="hsl(var(--primary))" />
            <stop offset="1" stopColor="hsl(var(--secondary))" />
          </linearGradient>
        </defs>
        <rect width="36" height="36" rx="10" fill="url(#logo-gradient)" />
        <path
          d="M11 12L18 19L25 12"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M18 19V25" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-lg font-bold tracking-tight text-foreground">YESOD</span>
          <span className="text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground font-medium mt-0.5">
            Automation
          </span>
        </div>
      )}
    </div>
  )
}
