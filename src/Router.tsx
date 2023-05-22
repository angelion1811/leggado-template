import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LandingPage } from "./app/modules/home/pages/LandingPage";
import { AvisoLegalPage } from "./app/modules/home/pages/AvisoLegalPage";
import { Layout } from "./_core/layout/core";
import { PrivacityPage } from "./app/modules/home/pages/PrivacityPage";
import { PoliticaCookiesPage } from "./app/modules/home/pages/PoliticasCookiesPage";
import { TermsandConditionsPage } from "./app/modules/home/pages/TermsAndConditionspage";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/aviso-legal" element={<AvisoLegalPage />} />
        <Route
          path="/resumen"
          element={
            <Layout>
              <h1>resumen</h1>
            </Layout>
          }
        />
        <Route
          path="/fe-de-vida"
          element={
            <Layout>
              <h1>fe-de-vida</h1>
            </Layout>
          }
        />
        <Route
          path="/bienes"
          element={
            <Layout>
              <h1>bienes</h1>
            </Layout>
          }
        />
        <Route
          path="/beneficiarios"
          element={
            <Layout>
              <h1>beneficiarios</h1>
            </Layout>
          }
        />
        <Route path="/legal-warning" element={<AvisoLegalPage />} />
        <Route path="/privacy" element={<PrivacityPage />} />
        <Route path="/cookies-policy" element={<PoliticaCookiesPage />} />
        <Route path="/terms-and-conditions" element={<TermsandConditionsPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
