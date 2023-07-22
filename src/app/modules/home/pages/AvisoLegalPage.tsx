//import { HeaderLandingPage } from "../components/HeaderLandingPage";
import { HeaderLandingPageNew } from "../components/HeaderLandingPageNew";
import { SectionFooter } from "../components/sectionsLandingPage/Footer";

import { LegalWarningContent } from "../components/sectionsLandingPage/LegalWarningContent";
import { TitleSection } from "../components/sectionsLandingPage/TitleSection";
import { useTranslation } from "react-i18next";

export const AvisoLegalPage = () => {

  const {t} = useTranslation("LegalWarningContent")

  return (
    <>
      <HeaderLandingPageNew />
      <TitleSection title={t("title")} />
      <LegalWarningContent />
      <SectionFooter />
    </>
  );
};
