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
    <section className="bg-cover bg-center ">
      <div className="box-content bg-gray-100 h-screen flex flex-col">
        <div className="row mt-5 xl:mt-[4rem] px-3 justify-center " >
          <div className="col-10">
            <img src={LogoAzul} alt="" className='h-[80%] sm:h-[40%] lg:h-[30%] xl:h-[50%]' onClick={()=>goToIndex()}/>
          </div>
        </div>
        <div className="row px-3 justify-center">
          <div className="col-10 md:col-6 ">
            <RegisterSection/>
            
          </div>
        </div>

        <div className="row mt-10 px-3 justify-center ">
          <div className="col-10 xl:col-5">
            <h1 className="text-[7vw] md:text-[2.5vw] text-center font-bold text-main">Preguntas frecuentes</h1>
            
          </div>
        </div>

        <div className="row mt-10 px-3 justify-center">
          <div className="col-10 xl:col-8 ">
            { InfoTableRegister.map(elem => (
              <TableRegister title = {elem.title} details = {elem.details}/>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
