//import { HeaderLandingPage } from "../components/HeaderLandingPage";
import { HeaderLandingPageNew } from "../components/HeaderLandingPageNew";
import { SectionFooter } from "../components/sectionsLandingPage/Footer";

import { TermsConditionsContent } from "../components/sectionsLandingPage/TermsAndConditionsContent";
import { TitleSection } from "../components/sectionsLandingPage/TitleSection";
import { useTranslation } from "react-i18next";
export const TermsandConditionsPage = () => {

  const {t} = useTranslation("TermsAndConditions")

  return (
    <>
      <HeaderLandingPageNew />
      <TitleSection title={t('title')} />
      <TermsConditionsContent />
      <SectionFooter />
  
    </>
  );
};
