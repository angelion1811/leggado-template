//import { HeaderLandingPage } from "../components/HeaderLandingPage";
import { HeaderLandingPageNew } from "../components/HeaderLandingPageNew";
import { SectionAboutDetails } from "../components/sectionsLandingPage/AboutDetails";
//import { SectionAffiliate } from "../components/sectionsLandingPage/Affiliate";
import { SectionCarousel } from "../components/sectionsLandingPage/Carousel";
import { SectionContacUs } from "../components/sectionsLandingPage/ContacUs";
import { SectionFeatures } from "../components/sectionsLandingPage/Features";
import { SectionFooter } from "../components/sectionsLandingPage/Footer";
//import { SectionFreeTrials } from "../components/sectionsLandingPage/FreeTrials";
import { SectionFrequentQuestions } from "../components/sectionsLandingPage/FrequentQuestions";
import { SectionHome } from "../components/sectionsLandingPage/Home";
import { SectionInformative } from "../components/sectionsLandingPage/Informative";
import { InformativeThree } from "../components/sectionsLandingPage/InformativeThree";
import { SectionInformativeTwo } from "../components/sectionsLandingPage/InformativeTwo";
import { SectionInformativeVideo } from "../components/sectionsLandingPage/InformativeVideo";
import { SectionPricing } from "../components/sectionsLandingPage/Pricing";

export const LandingPage = () => {
  return (
    <>
      <HeaderLandingPageNew />
      <main className="overflow-x-hidden">
        <SectionHome />
        {/*<SectionFreeTrials />*/}
        <SectionInformative />
        <SectionInformativeTwo />
        <SectionFeatures />
        <SectionInformativeVideo />
        <SectionAboutDetails />
        <SectionCarousel />
        <InformativeThree />
        <SectionPricing />
        <SectionFrequentQuestions />
        {/*<SectionAffiliate />*/}
        <SectionContacUs />
        <SectionFooter />
      </main>
    </>
  );
};
