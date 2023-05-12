
import {
  BrowserRouter,
  Route,
  Routes
} from "react-router-dom";
import { LandingPage } from "./app/modules/home/pages/LandingPage";
import { AvisoLegalPage } from "./app/modules/home/pages/AvisoLegalPage";
import { TestPage } from "./app/modules/home/pages/TestPage";
const Router = ()=>{
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"             element={<LandingPage/>}    />
        <Route path="/aviso-legal"  element={<AvisoLegalPage/>} />
        <Route path="/test"  element={<TestPage/>} />
      </Routes>
  </BrowserRouter>
  )
  
}

export default Router;
