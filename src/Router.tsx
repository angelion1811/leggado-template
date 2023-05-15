import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LandingPage } from "./app/modules/home/pages/LandingPage";
import { AvisoLegalPage } from "./app/modules/home/pages/AvisoLegalPage";
const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/aviso-legal" element={<AvisoLegalPage />} />
        <Route path="/privacity" element={<AvisoLegalPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
