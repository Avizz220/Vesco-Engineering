import Film from '@/components/home/Film'
import ServiceModules, { ServicesOverview } from '@/components/home/ServiceModules'
import ElecHubHero from '@/components/home/ElecHubHero'
import ElecHubTour from '@/components/home/ElecHubTour'
import About from '@/components/home/About'
import CallToAction from '@/components/home/CallToAction'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Film />
      <ServicesOverview />
      <ElecHubHero />
      <ElecHubTour />
      <ServiceModules />
      <About />
      <CallToAction />
    </main>
  )
}
