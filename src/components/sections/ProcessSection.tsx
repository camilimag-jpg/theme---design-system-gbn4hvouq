import { ChevronRight, ChevronDown } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { useScrollReveal } from '@/hooks/use-scroll-reveal'
import { cn } from '@/lib/utils'

interface ProcessStep {
  id: string
  step: number
  title: string
  description: string
}

const STEPS: ProcessStep[] = [
  {
    id: 'diagnosis',
    step: 1,
    title: 'Diagnóstico',
    description: 'Análise completa dos processos atuais e identificação de oportunidades.',
  },
  {
    id: 'planning',
    step: 2,
    title: 'Planejamento',
    description: 'Definição de escopo, prioridades e cronograma de implementação.',
  },
  {
    id: 'development',
    step: 3,
    title: 'Desenvolvimento',
    description: 'Construção das soluções com tecnologias modernas e testes contínuos.',
  },
  {
    id: 'deployment',
    step: 4,
    title: 'Implantação',
    description: 'Integração com sistemas existentes e treinamento da equipe.',
  },
  {
    id: 'evolution',
    step: 5,
    title: 'Evolução',
    description: 'Monitoramento, ajustes e melhorias contínuas para maximizar resultados.',
  },
]

export function ProcessSection() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="process" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Nosso Processo"
          description="Um guia estruturado em 5 etapas para implementar automação na sua empresa."
        />
        <div
          ref={ref}
          className={cn(
            'flex flex-col lg:flex-row items-stretch justify-between gap-4 scroll-reveal',
            isVisible && 'revealed',
          )}
        >
          {STEPS.map((step, index) => (
            <div key={step.id} className="flex flex-col lg:flex-row items-center flex-1">
              <div className="flex flex-col items-center text-center w-full lg:flex-1">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg mb-3 shrink-0">
                  {step.step}
                </div>
                <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground max-w-[200px]">{step.description}</p>
              </div>
              {index < STEPS.length - 1 && (
                <>
                  <ChevronRight className="hidden lg:block w-6 h-6 text-muted-foreground mx-2 shrink-0" />
                  <ChevronDown className="lg:hidden w-5 h-5 text-muted-foreground my-2" />
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
