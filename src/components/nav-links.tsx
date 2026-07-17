import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { ScrollLink } from '@/components/scroll-link'

interface NavLinkItem {
  label: string
  to: string
  type: 'anchor' | 'route'
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Início', to: '#hero', type: 'anchor' },
  { label: 'Sobre', to: '#about', type: 'anchor' },
  { label: 'Serviços', to: '#services', type: 'anchor' },
  { label: 'Benefícios', to: '#benefits', type: 'anchor' },
  { label: 'Processo', to: '#process', type: 'anchor' },
  { label: 'Soluções', to: '#solutions', type: 'anchor' },
  { label: 'Contato', to: '/contact', type: 'route' },
  { label: 'Entrar', to: '/login', type: 'route' },
]

export function NavLinks({
  variant = 'vertical',
  onClick,
}: {
  variant?: 'vertical' | 'horizontal'
  onClick?: () => void
}) {
  const location = useLocation()

  return (
    <nav
      className={
        variant === 'vertical' ? 'flex flex-col gap-2 w-full' : 'hidden lg:flex items-center gap-1'
      }
    >
      {NAV_LINKS.map((link) => {
        const isActive = link.type === 'route' && location.pathname === link.to
        const baseClass =
          variant === 'vertical'
            ? 'flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors duration-200 w-full font-medium'
            : 'px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200'
        const stateClass = isActive
          ? 'bg-primary/10 text-primary font-bold'
          : 'text-muted-foreground hover:bg-muted hover:text-foreground'

        if (link.type === 'anchor') {
          return (
            <ScrollLink
              key={link.to}
              to={link.to}
              onClick={onClick}
              className={cn(baseClass, stateClass)}
            >
              {link.label}
            </ScrollLink>
          )
        }

        return (
          <Link key={link.to} to={link.to} onClick={onClick} className={cn(baseClass, stateClass)}>
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}
