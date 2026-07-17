import { Quote } from 'lucide-react'
import { useScrollReveal } from '@/hooks/use-scroll-reveal'
import { cn } from '@/lib/utils'

export function ClosingStatement() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section className="py-24 px-4 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://img.usecurling.com/p/800/600?q=abstract%20texture&color=blue')] opacity-5 mix-blend-overlay pointer-events-none" />
      <div
        ref={ref}
        className={cn(
          'max-w-4xl mx-auto text-center relative z-10 scroll-reveal',
          isVisible && 'revealed',
        )}
      >
        <Quote className="w-16 h-16 mx-auto mb-8 text-primary-foreground/20 rotate-180" />
        <p className="text-xl md:text-3xl font-medium leading-relaxed mb-6">
          "Na Yesod Automation, acreditamos que toda grande transformação começa com um alicerce
          sólido. Nossa missão é construir essa base ao lado dos nossos clientes, unindo tecnologia,
          estratégia e execução para gerar resultados que fazem a diferença no dia a dia."
        </p>
      </div>
    </section>
  )
}
