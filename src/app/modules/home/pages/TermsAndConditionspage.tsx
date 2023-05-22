import { HeaderLandingPage } from "../components/HeaderLandingPage";
import { SectionFooter } from "../components/sectionsLandingPage/Footer";

import { TermsConditionsContent } from "../components/sectionsLandingPage/TermsAndConditionsContent";
import { TitleSection } from "../components/sectionsLandingPage/TitleSection";
import { useTranslation } from "react-i18next";
export const TermsandConditionsPage = () => {

  const {t} = useTranslation("TermsAndConditions")

  return (
    <>
      <HeaderLandingPage />
      <TitleSection title={t('title')} />
      <TermsConditionsContent />
      <SectionFooter />
  
    </>
  );
};
