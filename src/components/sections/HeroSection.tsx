import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollLink } from '@/components/scroll-link'

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-[90vh] py-20 px-4 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-start text-left animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Engenharia de Automação • Dashboards • IA
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            Automação Inteligente para Empresas que Querem Crescer
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed">
            Eliminamos processos manuais, conectamos sistemas, criamos dashboards inteligentes e
            desenvolvemos ferramentas sob medida para transformar a operação do seu negócio.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-12">
            <ScrollLink to="#cta" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full hover-scale gap-2 shadow-elevation bg-[#0A2540] hover:bg-[#0A2540]/90 text-white"
              >
                Solicitar Diagnóstico
                <ArrowRight className="w-4 h-4" />
              </Button>
            </ScrollLink>
            <ScrollLink to="#solutions" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full hover-scale">
                Conhecer Soluções
              </Button>
            </ScrollLink>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full pt-8 border-t border-border/50">
            <div>
              <p className="text-3xl font-bold text-foreground mb-1">+80%</p>
              <p className="text-sm text-muted-foreground">tempo economizado</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground mb-1">24/7</p>
              <p className="text-sm text-muted-foreground">processos rodando</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground mb-1">100%</p>
              <p className="text-sm text-muted-foreground">soluções sob medida</p>
            </div>
          </div>
        </div>

        <div
          className="relative hidden lg:block animate-fade-in"
          style={{ animationDelay: '200ms' }}
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-[#0A1929] aspect-[4/3] flex items-center justify-center p-8">
            <img
              src="https://img.usecurling.com/p/800/600?q=high-tech%20nodes%20dashboard&color=blue"
              alt="Tech Dashboard Nodes"
              className="w-full h-full object-cover rounded-xl opacity-80 mix-blend-screen"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-accent/20 rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
