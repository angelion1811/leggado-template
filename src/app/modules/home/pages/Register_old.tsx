import LogoAzul from "../../../../assets/media/logo/Leggado-logo.png"
import { useNavigate  } from "react-router-dom";
import { RegisterSection } from "../components/sectionsLandingPage/RegisterSection";
export const Register = () => { 
  const navigate = useNavigate();
  const goToIndex = () =>{
    navigate("/");
  }
  return (
    <section className="bg-cover bg-center ">
      <div className="box-content h-screen flex flex-col  bg-[green]">
        <div className="container mx-auto mt-5 h-[30%] bg-[red]" >
          <img src={LogoAzul} alt="" className='h-[30%] sm:h-[100%]' onClick={()=>goToIndex()}/>
        </div>
        <RegisterSection/>
      </div>
    </section>
  );
};
