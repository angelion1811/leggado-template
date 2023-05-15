import { HeaderLandingPage } from "../components/HeaderLandingPage";
import { SectionFooter } from "../components/sectionsLandingPage/Footer";

import { PrivacityContent } from "../components/sectionsLandingPage/PrivacityContent";
import { TitleSection } from "../components/sectionsLandingPage/TitleSection";
import { useTranslation } from "react-i18next";
export const PrivacityPage = () => {

  const {t} = useTranslation("Privacity")

  return (
    <>
      <HeaderLandingPage />
      <TitleSection title={t('title')} />
      <PrivacityContent />
      <SectionFooter />
  
    </>
  );
};
