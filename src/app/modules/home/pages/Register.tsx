import LogoAzul from "../../../../assets/media/logo/Leggado-logo.png"
import { useNavigate  } from "react-router-dom";
import { RegisterSection } from "../components/sectionsLandingPage/RegisterSection";
export const Register = () => { 
  const navigate = useNavigate();
  const goToIndex = () =>{
    navigate("/");
  }
  return (
    <section className="bg-cover bg-[white] bg-center ">
      <div className="box-content h-screen bg-[white] flex flex-col">
        <div className="container mx-auto h-[30%] grid place-items-center" >
          <img src={LogoAzul} alt="" className='h-[20%] sm:h-[35%]' onClick={()=>goToIndex()}/>
        </div>
        <RegisterSection/>
      </div>
    </section>
  );
};
