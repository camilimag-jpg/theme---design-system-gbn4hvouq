import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollLink } from '@/components/scroll-link'

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-[80vh] py-20 px-4"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      <div className="relative max-w-4xl mx-auto text-center animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4" />
          Automação Inteligente para Empresas
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
          Automação Inteligente para Empresas que Querem Crescer
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
          Eliminamos processos manuais, conectamos sistemas, criamos dashboards inteligentes e
          desenvolvemos ferramentas sob medida para transformar a operação do seu negócio.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <ScrollLink to="#cta">
            <Button size="lg" className="w-full sm:w-auto hover-scale gap-2">
              Solicitar Diagnóstico
              <ArrowRight className="w-4 h-4" />
            </Button>
          </ScrollLink>
          <ScrollLink to="#solutions">
            <Button size="lg" variant="outline" className="w-full sm:w-auto hover-scale">
              Conhecer Soluções
            </Button>
          </ScrollLink>
        </div>
      </div>
    </section>
  )
}
