import { useNavigate, useLocation } from 'react-router-dom'
import { useCallback } from 'react'
import { cn } from '@/lib/utils'

interface ScrollLinkProps {
  to: string
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export function ScrollLink({ to, children, className, onClick }: ScrollLinkProps) {
  const navigate = useNavigate()
  const location = useLocation()

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault()
      onClick?.()

      if (location.pathname !== '/') {
        navigate('/')
        setTimeout(() => {
          document.querySelector(to)?.scrollIntoView({ behavior: 'smooth' })
        }, 150)
      } else {
        document.querySelector(to)?.scrollIntoView({ behavior: 'smooth' })
      }
    },
    [to, navigate, location.pathname, onClick],
  )

  return (
    <a href={to} onClick={handleClick} className={cn(className)}>
      {children}
    </a>
  )
}
