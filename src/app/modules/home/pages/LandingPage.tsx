import { Link } from "react-router-dom";
import { HeaderLandingPage } from "../components/HeaderLandingPage";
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
      <HeaderLandingPage />
      <main className=" overflow-x-hidden overflow-y-auto">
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

      {/* Botón Fijo de Mapa de Navegación */}
      <Link
        to="/rutas"
        className="fixed bottom-20 right-6 gap-2 shadow-lg bg-indigo-600 text-white px-4 py-3 rounded-full flex items-center text-sm font-medium hover:bg-indigo-500 active:bg-indigo-700 transition-all z-50 group"
      >
        <span className="hidden sm:block">Mapa de Navegación</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="h-5 w-5 fill-white">
            <path d="M384 476l192 108V92L384 0 192 108 0 0v484l192 108 192-108 192 108V356l-192-108v228z"/>
          </svg>      </Link>
    </>
  );
};
