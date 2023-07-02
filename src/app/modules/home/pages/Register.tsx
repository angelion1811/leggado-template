import LogoAzul from "../../../../assets/media/logo/Leggado-logo.png"
import { useNavigate  } from "react-router-dom";
import { RegisterSection } from "../components/sectionsLandingPage/RegisterSection";
import { InfoTableRegister } from "../../../data/infoTabeRegister";
import { TableRegister } from "../components/tablaRegister";

export const Register = () => { 
  const navigate = useNavigate();
  const goToIndex = () =>{
    navigate("/");
  }
  return (
    
      <div className="bg-gray-100 min-h-[100vh] pt-5 xl:pt-[4rem]">
        <div className="row  px-3 justify-center" >
          <div className="col-10 py-0">
            <img src={LogoAzul} alt="" className=' sm:h-[100px] lg:h-[120px] xl:h-[100px] ' onClick={()=>goToIndex()}/>
          </div>
        </div>
        <div className="row px-3 justify-center">
          <div className="col-10 md:col-6 bg-[green]">
            <RegisterSection/>
          </div>
        </div>

        <div className="row mt-10 px-3 justify-center ">
          <div className="col-10 xl:col-5">
            <h1 className="text-[7vw] md:text-[2.5vw] text-center font-bold text-main">Preguntas frecuentes</h1>
          </div>
        </div>

        <div className="row mt-10 px-3 justify-center">
          <div className="col-10 xl:col-8 mb-10 ">
            { InfoTableRegister.map(elem => (
              <TableRegister title = {elem.title} details = {elem.details}/>
            ))}
          </div>
        </div>
      </div>
    
  );
};
