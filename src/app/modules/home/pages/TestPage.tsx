import { HeaderLandingPage } from "../components/HeaderLandingPage"
import { SectionFooter } from "../components/sectionsLandingPage/Footer"

import { LegalWarningContent } from "../components/sectionsLandingPage/LegalWarningContent"
import { TitleSection } from "../components/sectionsLandingPage/TitleSection"
import { useTranslation } from 'react-i18next';

export const TestPage = () => {
  const {t} = useTranslation();
  return (
    <>
      <HeaderLandingPage />
      
      <TitleSection 
        title={t('test')}
      />
      <LegalWarningContent/>

     
      <SectionFooter />
    </>
  )
}
