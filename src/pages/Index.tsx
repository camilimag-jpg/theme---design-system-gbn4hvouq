import { Suspense, lazy } from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { BenefitsSection } from '@/components/sections/BenefitsSection'
import { CtaSection } from '@/components/sections/CtaSection'
import { ClosingStatement } from '@/components/sections/ClosingStatement'

const ProcessSection = lazy(() =>
  import('@/components/sections/ProcessSection').then((m) => ({ default: m.ProcessSection })),
)
const SolutionsSection = lazy(() =>
  import('@/components/sections/SolutionsSection').then((m) => ({ default: m.SolutionsSection })),
)

function SectionSkeleton() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <Skeleton className="h-10 w-64 mx-auto mb-4" />
        <Skeleton className="h-6 w-96 mx-auto mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-48 w-full rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Index() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <BenefitsSection />
      <Suspense fallback={<SectionSkeleton />}>
        <ProcessSection />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <SolutionsSection />
      </Suspense>
      <ClosingStatement />
      <CtaSection />
    </div>
  )
}
