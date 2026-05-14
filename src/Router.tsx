import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LandingPage } from "./app/modules/home/pages/LandingPage";
import { AvisoLegalPage } from "./app/modules/home/pages/AvisoLegalPage";
import { Layout } from "./_core/layout/core";
import { PrivacityPage } from "./app/modules/home/pages/PrivacityPage";
import { PoliticaCookiesPage } from "./app/modules/home/pages/PoliticasCookiesPage";
import { TermsandConditionsPage } from "./app/modules/home/pages/TermsAndConditionspage";
//import DashboadUser from "./app/modules/DashBoardUser/pages/Index";
import Properties from "./app/modules/DashBoardUser/pages/Properties";
import { Suggestions } from "./app/modules/home/components/Suggestions";
import { Payments } from "./app/modules/home/components/Payments";
import { LayoutAdmin } from "./_core/layout/core/index2";
import { LayoutSuperAdmin } from "./_core/layout/core/index3";
import { Users } from "./app/modules/home/components/Users"
import { Affiliates } from "./app/modules/home/components/Affiliates";
import { Start } from "./app/modules/home/components/Start";
import { Login } from "./app/modules/home/pages/Login";
//import { Beneficiaries } from "./app/modules/home/components/Beneficiaries";
import { FaithOfLife } from "./app/modules/home/components/FaithOfLife";
import { Summary } from "./app/modules/home/components/summary";
import { EditProfile } from "./app/modules/home/components/EditProfile";
import { Plans } from "./app/modules/home/components/plans";
import { Settings } from "./app/modules/home/components/Settings";
import { StartSuperAdmin } from "./app/modules/home/components/StartSuperAdmin";
import { Layoutdashboard } from "./_core/layout/core/index4";
//import { Dashboad } from "./app/modules/home/components/Dashboard";
import { Beneficiariesguia } from "./app/modules/home/components/Beneficiaries copy";
import Propertiesguia from "./app/modules/DashBoardUser/pages/Propertiesguia";
import { FaithOfLifeguia } from "./app/modules/home/components/FaithOfLife copy";
import { Summaryguia } from "./app/modules/home/components/summaryguia";
import { Register } from "./app/modules/home/pages/Register";
import { LoginEmail } from "./app/modules/home/pages/LoginEmail";
import { BeneficiariesNew } from "./app/modules/home/components/Beneficiaries copy 2";
import { LandingPageDespacho } from "./app/modules/home/pages/LandingPageDespacho";
import { Dashboad_Scroll } from "./app/modules/home/components/Dashboard_Scroll";
import RouteMapPage from "./app/modules/home/pages/RouteMapPage";

const Router = () => {
  return (
    <BrowserRouter>
    
    
      <Routes>
        <Route path="/" element={<LandingPage />} 
        />
        <Route path="/rutas" element={<RouteMapPage />}
        />
        <Route path="/despacho" element={<LandingPageDespacho />} 
        />
        <Route path="/aviso-legal" element={<AvisoLegalPage />} 
        />
        <Route path="/legal-warning" element={<AvisoLegalPage />} 
        />
        <Route path="/privacy" element={<PrivacityPage />} 
        />
        <Route path="/cookies-policy" element={<PoliticaCookiesPage />} 
        />
        <Route path="/terms-and-conditions" element={<TermsandConditionsPage />} 
        />
        <Route path="/prueba" element={<EditProfile />} 
        />
        <Route path="/login-Email" element={<LoginEmail/>} 
        />
        <Route path="/login" element={<Login />} 
        />
        <Route path="/Register" element={<Register />} />

        

        <Route path="/dashboard/usuario/summary" element={<Layout><Summary /></Layout>} 
        />
        <Route path="/dashboard/usuario/summary." element={<Layout><Summaryguia/></Layout>} 
        />
        <Route path="/dashboard/usuario/faith-of-life" element={ <Layout><FaithOfLife/></Layout> } 
        />
        <Route path="/dashboard/usuario/faith-of-life." element={ <Layout><FaithOfLifeguia/></Layout> } 
        />
        <Route path="/dashboard/usuario/properties" element={<Properties/>} 
        />
        <Route path="/dashboard/usuario/properties." element={<Propertiesguia/>} 
        />
        <Route path="/dashboard/usuario/beneficiaries" element={ <Layout> <BeneficiariesNew/> </Layout>}
        />
        <Route path="/dashboard/usuario/beneficiaries." element={ <Layout> <Beneficiariesguia/> </Layout>}
        />
        <Route path="/dashboard/admin" element={ <LayoutAdmin><></></LayoutAdmin> } 
        />



        <Route path="/dashboard/admin/start" element={ <LayoutAdmin> <Start/> </LayoutAdmin> } 
        />
        <Route path="/dashboard/admin/affiliates" element={ <LayoutAdmin><Affiliates /></LayoutAdmin>} 
        />
        <Route path="/dashboard/admin/users" element={ <LayoutAdmin><Users/></LayoutAdmin> } 
        />
        <Route path="/dashboard/admin/Payments" element={ <LayoutAdmin><Payments /></LayoutAdmin>} 
        />
        <Route path="/dashboard/admin/suggestions" element={<LayoutAdmin><Suggestions/></LayoutAdmin>} 
        />
        <Route path="/dashboard/admin/settings" element={ <LayoutAdmin><Settings /></LayoutAdmin>}
        />
        <Route path="/dashboard/admin/plans" element={ <LayoutAdmin> <Plans /> </LayoutAdmin> } 
        />


        
        <Route path="/dashboard/superadmin/start" element={ <LayoutSuperAdmin> <StartSuperAdmin/> </LayoutSuperAdmin> } 
        />
        <Route path="/dashboard/superadmin/users" element={ <LayoutSuperAdmin><Users/></LayoutSuperAdmin> } 
        />
        <Route path="/dashboard/superadmin/Payments" element={ <LayoutSuperAdmin><Payments /></LayoutSuperAdmin>} 
        />
        <Route path="/dashboard/superadmin/settings" element={ <LayoutSuperAdmin><Settings /></LayoutSuperAdmin>}
        />
        <Route path="/dashboard/superadmin/plans" element={ <LayoutSuperAdmin> <Plans /> </LayoutSuperAdmin> } 
        />  


        
        <Route path="/dashboard/affiliates" element={<Layoutdashboard> <Dashboad_Scroll/> </Layoutdashboard>}
        />
      
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
