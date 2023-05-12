import { HeaderLandingPage } from "../components/HeaderLandingPage"
import { SectionAbout } from "../components/sectionsLandingPage/About"
import { SectionAffiliate } from "../components/sectionsLandingPage/Affiliate"
import { SectionContacUs } from "../components/sectionsLandingPage/ContacUs"
import { SectionFeatures } from "../components/sectionsLandingPage/Features"
import { SectionFooter } from "../components/sectionsLandingPage/Footer"
import { SectionFreeTrials } from "../components/sectionsLandingPage/FreeTrials"
import { SectionFrequentQuestions } from "../components/sectionsLandingPage/FrequentQuestions"
import { SectionHome } from "../components/sectionsLandingPage/Home"
import { SectionInformative } from "../components/sectionsLandingPage/Informative"
import { InformativeThree } from "../components/sectionsLandingPage/InformativeThree"
import { SectionInformativeTwo } from "../components/sectionsLandingPage/InformativeTwo"
import { SectionPricing } from "../components/sectionsLandingPage/Pricing"

export const LandingPage = () => {
  return (
    <>
      <HeaderLandingPage />
      <SectionHome />
      <SectionFreeTrials />
      <SectionInformative />
      <SectionInformativeTwo />
      <SectionFeatures />
      <SectionAbout />
      <InformativeThree />
      <SectionPricing />
      <SectionFrequentQuestions />
      <SectionAffiliate />
      <SectionContacUs />
      <SectionFooter />
    </>
  )
}
