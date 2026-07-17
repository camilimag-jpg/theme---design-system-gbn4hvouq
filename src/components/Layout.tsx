import { Outlet, Link, useLocation } from 'react-router-dom'
import {
  Menu,
  Moon,
  Sun,
  Home,
  Package,
  DollarSign,
  Info,
  Mail,
  FileText,
  LogIn,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { useTheme } from '@/components/theme-provider'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'

const NAV_LINKS = [
  { to: '/', label: 'Início', icon: Home },
  { to: '/features', label: 'Recursos', icon: Package },
  { to: '/pricing', label: 'Planos', icon: DollarSign },
  { to: '/about', label: 'Sobre', icon: Info },
  { to: '/contact', label: 'Contato', icon: Mail },
  { to: '/blog', label: 'Blog', icon: FileText },
  { to: '/login', label: 'Entrar', icon: LogIn },
]

function NavItems({ onClick }: { onClick?: () => void }) {
  const location = useLocation()

  return (
    <nav className="flex flex-col gap-2 w-full">
      {NAV_LINKS.map((link) => {
        const isActive = location.pathname === link.to
        const Icon = link.icon

        return (
          <Link
            key={link.to}
            to={link.to}
            onClick={onClick}
            className={cn(
              'flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors duration-200 w-full',
              isActive
                ? 'bg-primary/10 text-primary font-bold'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground font-medium',
            )}
          >
            <Icon className={cn('w-5 h-5', isActive ? 'text-primary' : 'text-muted-foreground')} />
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}

export default function Layout() {
  const { theme, setTheme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header
        className={cn(
          'fixed top-0 left-0 right-0 h-16 z-50 flex items-center justify-between px-4 md:px-6 transition-all duration-200 border-b',
          isScrolled
            ? 'bg-background/80 backdrop-blur-md shadow-sm'
            : 'bg-background border-border',
        )}
      >
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="w-5 h-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] p-0 border-r flex flex-col">
              <div className="h-16 flex items-center px-6 border-b">
                <SheetTitle className="text-xl font-bold text-primary m-0">Yesod</SheetTitle>
                <SheetDescription className="sr-only">
                  Menu de navegação principal do sistema
                </SheetDescription>
              </div>
              <div className="flex-1 overflow-y-auto py-6 px-4">
                <NavItems />
              </div>
            </SheetContent>
          </Sheet>

          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-primary-foreground font-bold">
              Y
            </div>
            <span className="text-xl font-bold hidden sm:inline-block">Yesod Automation</span>
          </Link>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="rounded-full w-10 h-10 hover:bg-muted"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5 transition-all" />
          ) : (
            <Moon className="w-5 h-5 transition-all" />
          )}
          <span className="sr-only">Toggle Theme</span>
        </Button>
      </header>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-[280px] fixed top-16 bottom-0 left-0 border-r bg-card/50 flex-col py-6 px-4 overflow-y-auto">
        <NavItems />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col mt-16 md:ml-[280px]">
        <div className="flex-1 w-full max-w-[1400px] mx-auto p-6 md:p-8 w-full animate-slide-in-up">
          <Outlet />
        </div>

        {/* Footer */}
        <footer className="w-full border-t border-border py-6 px-4 md:px-8 mt-auto">
          <div className="max-w-[1400px] mx-auto text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Yesod Automation. Todos os direitos reservados.
          </div>
        </footer>
      </main>
    </div>
  )
}
