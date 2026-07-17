import { Outlet, Link } from 'react-router-dom'
import { Menu, Moon, Sun } from 'lucide-react'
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
import { NavLinks } from '@/components/nav-links'
import { Footer } from '@/components/footer'

export default function Layout() {
  const { theme, setTheme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header
        className={cn(
          'fixed top-0 left-0 right-0 h-16 z-50 flex items-center justify-between px-4 md:px-6 transition-all duration-200 border-b',
          isScrolled
            ? 'bg-background/80 backdrop-blur-md shadow-sm'
            : 'bg-background border-border',
        )}
      >
        <div className="flex items-center gap-4">
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="w-5 h-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] p-0 border-r flex flex-col">
              <div className="h-16 flex items-center px-6 border-b">
                <SheetTitle className="flex flex-col items-start leading-none m-0">
                  <span className="text-2xl font-bold tracking-tight text-primary">YESOD</span>
                  <span className="text-[0.6rem] uppercase tracking-[0.3em] text-foreground font-light mt-0.5">
                    Automation
                  </span>
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Menu de navegação principal do sistema
                </SheetDescription>
              </div>
              <div className="flex-1 overflow-y-auto py-6 px-4">
                <NavLinks variant="vertical" onClick={() => setSheetOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>

          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="flex flex-col items-start leading-none">
              <span className="text-2xl font-bold tracking-tight text-primary">YESOD</span>
              <span className="text-[0.6rem] uppercase tracking-[0.3em] text-foreground font-light mt-0.5">
                Automation
              </span>
            </div>
          </Link>
        </div>

        <NavLinks variant="horizontal" />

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

      <aside className="hidden lg:flex w-[280px] fixed top-16 bottom-0 left-0 border-r bg-card/50 flex-col py-6 px-4 overflow-y-auto">
        <NavLinks variant="vertical" />
      </aside>

      <main className="flex-1 flex flex-col mt-16 lg:ml-[280px]">
        <div className="flex-1 w-full max-w-[1400px] mx-auto p-6 md:p-8 animate-slide-in-up">
          <Outlet />
        </div>
        <Footer />
      </main>
    </div>
  )
}
