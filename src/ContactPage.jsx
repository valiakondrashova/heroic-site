import { SiteFooter } from './SiteChrome.jsx'
import { ApplyFormVariantOne } from './VacancyVariants.jsx'
import { TeamVariantThree, TimeZones } from './ContactVariants.jsx'

export default function ContactPage() {
  return (
    <div className="page page--inner page--contact">
      <ApplyFormVariantOne title="Start your journey with Heroic" heading="h1" lede={false} clipStart={65} clipEnd={66} fields="contact" />
      <TeamVariantThree />
      <TimeZones />
      <SiteFooter variant="brand" />
    </div>
  )
}
