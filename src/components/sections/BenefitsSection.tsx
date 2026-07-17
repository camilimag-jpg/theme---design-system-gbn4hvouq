import {
  DollarSign,
  Hand,
  TrendingUp,
  Clock,
  Layers,
  CheckCircle,
  ShieldCheck,
  Brain,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { useScrollReveal } from '@/hooks/use-scroll-reveal'
import { cn } from '@/lib/utils'

interface Benefit {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

const BENEFITS: Benefit[] = [
  {
    id: 'cost',
    title: 'Redução de custos',
    description: 'Otimize recursos e diminua gastos operacionais.',
    icon: DollarSign,
  },
  {
    id: 'manual',
    title: 'Menos trabalho manual',
    description: 'Libere sua equipe de tarefas repetitivas.',
    icon: Hand,
  },
  {
    id: 'productivity',
    title: 'Mais produtividade',
    description: 'Aumente a eficiência com processos automatizados.',
    icon: TrendingUp,
  },
  {
    id: 'realtime',
    title: 'Dados em tempo real',
    description: 'Acompanhe métricas e indicadores instantaneamente.',
    icon: Clock,
  },
  {
    id: 'scale',
    title: 'Escalabilidade',
    description: 'Cresça sem aumentar proporcionalmente a equipe.',
    icon: Layers,
  },
  {
    id: 'standard',
    title: 'Processos padronizados',
    description: 'Garanta consistência em todas as operações.',
    icon: CheckCircle,
  },
  {
    id: 'errors',
    title: 'Menos erros',
    description: 'Reduza falhas humanas com automação inteligente.',
    icon: ShieldCheck,
  },
  {
    id: 'decision',
    title: 'Melhor tomada de decisão',
    description: 'Decisões baseadas em dados confiáveis.',
    icon: Brain,
  },
]

export function BenefitsSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="benefits" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Benefícios & Diferenciais"
          description="Vantagens que sua empresa obtém ao investir em automação inteligente."
        />
        <div
          ref={ref}
          className={cn(
            'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 scroll-reveal',
            isVisible && 'revealed',
          )}
        >
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon
            return (
              <div
                key={benefit.id}
                className="flex flex-col items-center text-center p-6 rounded-lg bg-card border border-border hover:border-primary/30 transition-colors duration-200"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">{benefit.title}</h3>
                <p className="text-xs text-muted-foreground">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
