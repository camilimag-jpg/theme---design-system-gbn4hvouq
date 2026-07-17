import { Workflow, BarChart3, Network, Wrench, Lightbulb, type LucideIcon } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { SectionHeading } from '@/components/section-heading'
import { useScrollReveal } from '@/hooks/use-scroll-reveal'
import { cn } from '@/lib/utils'

interface Service {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

const SERVICES: Service[] = [
  {
    id: 'process-automation',
    title: 'Automação de Processos',
    description:
      'Eliminamos tarefas repetitivas e automatizamos fluxos de trabalho para aumentar eficiência e reduzir erros.',
    icon: Workflow,
  },
  {
    id: 'smart-dashboards',
    title: 'Dashboards Inteligentes',
    description:
      'Visualize dados em tempo real com dashboards customizados que facilitam a tomada de decisão.',
    icon: BarChart3,
  },
  {
    id: 'system-integration',
    title: 'Integração entre Sistemas',
    description:
      'Conectamos seus sistemas e ferramentas para criar um fluxo de dados contínuo e sem falhas.',
    icon: Network,
  },
  {
    id: 'custom-tools',
    title: 'Ferramentas Sob Medida',
    description:
      'Desenvolvemos soluções personalizadas que atendem às necessidades específicas do seu negócio.',
    icon: Wrench,
  },
  {
    id: 'consulting',
    title: 'Consultoria em Automação',
    description:
      'Analisamos seus processos e identificamos as melhores oportunidades de automação e otimização.',
    icon: Lightbulb,
  },
]

export function ServicesSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="services" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Nossos Serviços"
          description="Soluções completas em automação inteligente para transformar a operação do seu negócio."
        />
        <div
          ref={ref}
          className={cn(
            'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 scroll-reveal',
            isVisible && 'revealed',
          )}
        >
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <Card
                key={service.id}
                className="hover-scale border-border shadow-subtle hover:shadow-elevation transition-shadow duration-300"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
