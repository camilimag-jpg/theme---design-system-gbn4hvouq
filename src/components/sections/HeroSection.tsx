import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollLink } from '@/components/scroll-link'

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-[88vh] py-32 px-4"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] to-transparent pointer-events-none" />
      <div className="relative max-w-3xl mx-auto text-center animate-fade-in">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-semibold mb-8 tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Engenharia de Automação • Dashboards • IA
        </div>
        <h1 className="hero-heading text-foreground mb-8">
          Automação Inteligente para Empresas que Querem Crescer
        </h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-[65ch] mx-auto leading-relaxed font-normal">
          Eliminamos processos manuais, conectamos sistemas, criamos dashboards inteligentes e
          desenvolvemos ferramentas sob medida para transformar a operação do seu negócio.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <ScrollLink to="#cta" className="w-full sm:w-auto">
            <Button size="lg" className="premium-button font-semibold tracking-tight w-full gap-2">
              Solicitar Diagnóstico
              <ArrowRight className="w-4 h-4" />
            </Button>
          </ScrollLink>
          <ScrollLink to="#solutions" className="w-full sm:w-auto">
            <Button
              size="lg"
              variant="outline"
              className="premium-button font-semibold tracking-tight w-full"
            >
              Conhecer Soluções
            </Button>
          </ScrollLink>
        </div>
      </div>
    </section>
  )
}
