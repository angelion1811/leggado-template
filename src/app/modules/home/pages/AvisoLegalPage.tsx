import { HeaderLandingPage } from "../components/HeaderLandingPage"
import { SectionFooter } from "../components/sectionsLandingPage/Footer"

import { LegalWarningContent } from "../components/sectionsLandingPage/LegalWarningContent"
import { TitleSection } from "../components/sectionsLandingPage/TitleSection"
export const AvisoLegalPage = () => {
  return (
    <>
      <HeaderLandingPage />
      
      <TitleSection 
        title="Aviso Legal"
      />
      <LegalWarningContent/>

     
      <SectionFooter />
    </>
  )
}
