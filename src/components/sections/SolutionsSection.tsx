import {
  LayoutDashboard,
  ShoppingCart,
  Wallet,
  Settings,
  Gauge,
  type LucideIcon,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { SectionHeading } from '@/components/section-heading'
import { useScrollReveal } from '@/hooks/use-scroll-reveal'
import { cn } from '@/lib/utils'

interface Solution {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

const SOLUTIONS: Solution[] = [
  {
    id: 'exec-dashboard',
    title: 'Dashboard Executivo',
    description: 'Visão geral dos indicadores estratégicos em tempo real para a liderança.',
    icon: LayoutDashboard,
  },
  {
    id: 'commercial',
    title: 'Automação Comercial',
    description: 'Automatize vendas, propostas e follow-ups para acelerar resultados.',
    icon: ShoppingCart,
  },
  {
    id: 'financial',
    title: 'Controle Financeiro',
    description: 'Gestão automatizada de fluxo de caixa, contas e relatórios financeiros.',
    icon: Wallet,
  },
  {
    id: 'operational',
    title: 'Gestão Operacional',
    description: 'Controle de processos com monitoramento e alertas automáticos.',
    icon: Settings,
  },
  {
    id: 'indicators',
    title: 'Central de Indicadores',
    description: 'Todos os KPIs da empresa em um único painel interativo e customizável.',
    icon: Gauge,
  },
]

export function SolutionsSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="solutions" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Soluções"
          description="Ferramentas e sistemas prontos para implementar na sua empresa."
        />
        <div
          ref={ref}
          className={cn(
            'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 scroll-reveal',
            isVisible && 'revealed',
          )}
        >
          {SOLUTIONS.map((solution) => {
            const Icon = solution.icon
            return (
              <Card
                key={solution.id}
                className="hover-scale border-border shadow-subtle hover:shadow-elevation transition-shadow duration-300"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">{solution.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{solution.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
