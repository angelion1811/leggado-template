import LogoAzul from "../../../../assets/media/logo/Leggado-logoasul.png"
import { useNavigate  } from "react-router-dom";
import { RegisterSection } from "../components/sectionsLandingPage/RegisterSection";
import { InfoTableRegister } from "../../../data/infoTabeRegister";
import { TableRegister } from "../components/tablaRegister";
import { useTranslation } from "react-i18next";

export const Register = () => { 
  const {t} = useTranslation("Register")
  
  const navigate = useNavigate();
  const goToIndex = () =>{
    navigate("/");
  }
  return (
    
      <div className="bg-gray-100 min-h-[100vh] pt-5 xl:pt-[1rem]">
        <div className="row  px-3 justify-center" >
          <div className="col-4 md:col-10 py-0">
            <img src={LogoAzul} alt="" className='h-[40px] sm:h-[50px] lg:h-[50px] xl:h-[50px] ' onClick={()=>goToIndex()}/>
          </div>
        </div>
        <div className="row px-3 justify-center">
          <div className="col-10 md:col-6">
            <RegisterSection/>
          </div>
        </div>

        <div className="row px-3 justify-center ">
          <div className="col-10 xl:col-5">
            <h1 className="text-[7vw] md:text-[1.7vw] text-center font-bold text-main">{t('questions')}</h1>
          </div>
        </div>

        <div className="row mt-4 px-3 justify-center">
          <div className="col-10 xl:col-8 mb-10 ">
            { InfoTableRegister.map(elem => (
              <TableRegister title = {t(elem.title)} details = {t(elem.details)}/>
            ))}
          </div>
        </div>
      </div>
    
  );
};
