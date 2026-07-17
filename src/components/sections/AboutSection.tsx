import { useScrollReveal } from '@/hooks/use-scroll-reveal'
import { cn } from '@/lib/utils'
import { Target, Eye, Shield, Zap, TrendingUp, HeartHandshake, CheckCircle2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function AboutSection() {
  const { ref: headerRef, isVisible: isHeaderVisible } = useScrollReveal()
  const { ref: cardsRef, isVisible: areCardsVisible } = useScrollReveal()
  const { ref: valuesRef, isVisible: areValuesVisible } = useScrollReveal()

  return (
    <section id="about" className="py-24 px-4 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div
          ref={headerRef}
          className={cn('max-w-3xl mb-16 scroll-reveal', isHeaderVisible && 'revealed')}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            Sobre a Yesod
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Toda transformação precisa de uma base sólida.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-4">
            Na Yesod Automation, acreditamos que a tecnologia deve ser mais do que ferramentas
            soltas — ela deve ser a base estrutural que sustenta o crescimento.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A palavra <strong className="text-foreground">Yesod</strong>, de origem hebraica,
            significa "fundamento, base ou alicerce". É com essa filosofia que analisamos,
            otimizamos e automatizamos processos: criando bases robustas para que sua empresa possa
            escalar sem limites.
          </p>
        </div>

        <div
          ref={cardsRef}
          className={cn(
            'grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 scroll-reveal delay-100',
            areCardsVisible && 'revealed',
          )}
        >
          <Card className="bg-card/50 border-border/50 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Target className="w-6 h-6" />
              </div>
              <CardTitle className="text-2xl">Missão</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Transformar ideias em resultados por meio da tecnologia. Atuamos como o alicerce que
                conecta estratégia e execução, entregando soluções inteligentes e eficientes.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-border/50 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                <Eye className="w-6 h-6" />
              </div>
              <CardTitle className="text-2xl">Visão</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Ser a base tecnológica para empresas que desejam crescer de forma sustentável, sendo
                reconhecidos pela excelência técnica e parceria duradoura.
              </p>
            </CardContent>
          </Card>
        </div>

        <div
          ref={valuesRef}
          className={cn('scroll-reveal delay-200', areValuesVisible && 'revealed')}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Nossos Valores</h3>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-xl border shadow-subtle w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <Shield className="w-8 h-8 text-primary mb-4" />
              <h4 className="font-semibold text-lg mb-2">Solidez e Confiança</h4>
              <p className="text-sm text-muted-foreground">
                Construímos bases seguras e confiáveis para o seu negócio operar com tranquilidade.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-xl border shadow-subtle w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <Zap className="w-8 h-8 text-primary mb-4" />
              <h4 className="font-semibold text-lg mb-2">Fazer Acontecer</h4>
              <p className="text-sm text-muted-foreground">
                Foco absoluto em execução ágil e entrega de resultados reais e mensuráveis.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-xl border shadow-subtle w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <TrendingUp className="w-8 h-8 text-primary mb-4" />
              <h4 className="font-semibold text-lg mb-2">Crescimento Sustentável</h4>
              <p className="text-sm text-muted-foreground">
                Soluções arquitetadas para escalar lado a lado com a expansão da sua empresa.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-xl border shadow-subtle w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <CheckCircle2 className="w-8 h-8 text-primary mb-4" />
              <h4 className="font-semibold text-lg mb-2">Ética como Alicerce</h4>
              <p className="text-sm text-muted-foreground">
                Transparência, integridade e respeito guiando cada decisão e linha de código.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-xl border shadow-subtle w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <HeartHandshake className="w-8 h-8 text-primary mb-4" />
              <h4 className="font-semibold text-lg mb-2">Conexão e Parceria</h4>
              <p className="text-sm text-muted-foreground">
                Trabalhamos lado a lado com você, como verdadeiros parceiros estratégicos do seu
                sucesso.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
