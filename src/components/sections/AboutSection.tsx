import { useScrollReveal } from '@/hooks/use-scroll-reveal'
import { cn } from '@/lib/utils'

export function AboutSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="about" className="py-20 px-4">
      <div
        ref={ref}
        className={cn('max-w-[800px] mx-auto text-center scroll-reveal', isVisible && 'revealed')}
      >
        <span className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-6">
          Sobre Nós
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
          Engenharia aplicada à Automação de Negócios
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
          Na Yesod Automation, combinamos engenharia de software, análise de dados e compreensão
          profunda de processos de negócios para criar soluções de automação que geram resultados
          reais. Analisamos cada etapa do seu fluxo operacional, identificamos gargalos e
          oportunidades, e desenvolvemos ferramentas sob medida que eliminam trabalho repetitivo.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Trabalhamos com tecnologias modernas e práticas comprovadas para garantir que cada
          automação seja robusta, escalável e fácil de manter. Do diagnóstico à evolução contínua,
          somos parceiros da sua transformação digital.
        </p>
      </div>
    </section>
  )
}
