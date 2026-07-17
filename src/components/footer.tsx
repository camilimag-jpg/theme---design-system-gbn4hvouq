import { Link } from 'react-router-dom'
import { MessageCircle, Mail, Linkedin, Github } from 'lucide-react'

const SOCIAL_LINKS = [
  { icon: MessageCircle, label: 'WhatsApp', href: '#' },
  { icon: Mail, label: 'Email', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Github, label: 'GitHub', href: '#' },
]

export function Footer() {
  return (
    <footer className="w-full border-t border-border py-8 px-4 md:px-8 mt-auto">
      <div className="max-w-[1400px] mx-auto flex flex-col items-center gap-4">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-primary-foreground font-bold">
            Y
          </div>
          <span className="text-lg font-bold">Yesod Automation</span>
        </Link>
        <p className="text-sm text-muted-foreground text-center">
          Engenharia de Automação • Dashboards • Integrações • Ferramentas Inteligentes
        </p>
        <div className="flex items-center gap-4">
          {SOCIAL_LINKS.map((social) => {
            const Icon = social.icon
            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200"
              >
                <Icon className="w-4 h-4" />
              </a>
            )
          })}
        </div>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Yesod Automation. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
