import { HeaderLandingPage } from "../components/HeaderLandingPage";
import { SectionFooter } from "../components/sectionsLandingPage/Footer";

import { PoliticaCookiesContent } from "../components/sectionsLandingPage/PoliticaCookiesContent";
import { TitleSection } from "../components/sectionsLandingPage/TitleSection";
import { useTranslation } from "react-i18next";

export const PoliticaCookiesPage = () => {
  
  
  const {t} = useTranslation("PoliticaCookies")

  return (

    <>
      <HeaderLandingPage />
      <TitleSection title={t("title")} />
      <PoliticaCookiesContent />
      <SectionFooter />
    </>
  );
};
