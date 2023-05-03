import { HeaderLandingPage } from "../components/HeaderLandingPage"
import { SectionFreeTrials } from "../components/sectionsLandingPage/FreeTrials"
import { SectionHome } from "../components/sectionsLandingPage/Home"
import { SectionInformative } from "../components/sectionsLandingPage/Informative"
import { SectionInformativeTwo } from "../components/sectionsLandingPage/InformativeTwo"

export const LandingPage = () => {
  return (
    <>
      <HeaderLandingPage />
      <SectionHome />
      <SectionFreeTrials />
      <SectionInformative />
      <SectionInformativeTwo />
    </>
  )
}
