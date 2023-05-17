import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LandingPage } from "./app/modules/home/pages/LandingPage";
import { AvisoLegalPage } from "./app/modules/home/pages/AvisoLegalPage";
import { PrivacityPage } from "./app/modules/home/pages/PrivacityPage";
import { PoliticaCookiesPage } from "./app/modules/home/pages/PoliticasCookiesPage";
import { TermsandConditionsPage } from "./app/modules/home/pages/TermsAndConditionspage";
const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/aviso-legal" element={<AvisoLegalPage />} />
        <Route path="/privacity" element={<PrivacityPage />} />
        <Route path="/politica-cookies" element={<PoliticaCookiesPage />} />
        <Route path="/terminos-condiciones" element={<TermsandConditionsPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
