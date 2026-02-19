import { Hero } from '@/components/sections/Hero'
import { WhatIsDataAnalytics } from '@/components/sections/WhatIsDataAnalytics'
import { WhyDifferent } from '@/components/sections/WhyDifferent'
import { CourseStructure } from '@/components/sections/CourseStructure'
import { TypesOfAnalytics } from '@/components/sections/TypesOfAnalytics'
import { CoreSqlDomains } from '@/components/sections/CoreSqlDomains'
import { PortfolioProjects } from '@/components/sections/PortfolioProjects'
import { BusinessMethodology } from '@/components/sections/BusinessMethodology'
import { ToolsYoullUse } from '@/components/sections/ToolsYoullUse'
import { LearningExperience } from '@/components/sections/LearningExperience'
import { CareerOutcomes } from '@/components/sections/CareerOutcomes'
import { CourseFormat } from '@/components/sections/CourseFormat'
import { FinalSection } from '@/components/sections/FinalSection'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <WhatIsDataAnalytics />
      <WhyDifferent />
      <CourseStructure />
      <TypesOfAnalytics />
      <CoreSqlDomains />
      <PortfolioProjects />
      <BusinessMethodology />
      <ToolsYoullUse />
      <LearningExperience />
      <CareerOutcomes />
      <CourseFormat />
      <FinalSection />
    </main>
  )
}
