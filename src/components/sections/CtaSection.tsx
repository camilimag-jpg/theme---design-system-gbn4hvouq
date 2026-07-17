import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useScrollReveal } from '@/hooks/use-scroll-reveal'
import { cn } from '@/lib/utils'

export function CtaSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="cta" className="py-20 px-4">
      <div
        ref={ref}
        className={cn(
          'max-w-4xl mx-auto rounded-2xl bg-gradient-to-br from-primary to-primary/85 p-12 md:p-16 text-center scroll-reveal',
          isVisible && 'revealed',
        )}
      >
        <h2 className="text-primary-foreground mb-6">Vamos automatizar seu negócio?</h2>
        <p className="text-primary-foreground/80 text-lg mb-8 max-w-[65ch] mx-auto leading-relaxed">
          Solicite um diagnóstico gratuito e descubra como a automação pode transformar sua
          operação.
        </p>
        <Button
          size="lg"
          className="premium-button font-semibold tracking-tight bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
        >
          Solicitar Diagnóstico Gratuito
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </section>
  )
}
