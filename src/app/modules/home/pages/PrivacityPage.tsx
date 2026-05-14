//import { HeaderLandingPage } from "../components/HeaderLandingPage";
import { HeaderLandingPageNew } from "../components/HeaderLandingPageNew";
import { SectionFooter } from "../components/sectionsLandingPage/Footer";

import { PrivacityContent } from "../components/sectionsLandingPage/PrivacityContent";
//import { PrivacityContentNew } from "../components/sectionsLandingPage/PrivacityContentNew";
import { TitleSection } from "../components/sectionsLandingPage/TitleSection";
import { useTranslation } from "react-i18next";
export const PrivacityPage = () => {

  const {t} = useTranslation("Privacity")

  return (
    <>
      <HeaderLandingPageNew />
      <TitleSection title={t('title')} />
      <PrivacityContent />
      <SectionFooter />
  
    </>
  );
};
