import Logo from "../../../../assets/media/logo/logo-white.webp"
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useNavigate  } from "react-router-dom";
export const Login = () => {
  const {t}= useTranslation("login")
  const users = t("User")
  const password = t("password")
  const navigate = useNavigate();
  const goToDashBoard = () =>{
    console.log("qui")
    navigate("/Dashboard");
  }
  return (
    <section className="bg-cover bg-formContact bg-center ">
      <div className="box-content h-screen bg-[rgb(2,51,91,0.80)]">
        
        <div className="container mx-auto h-48 grid place-items-center" >
          <img src={Logo} alt="" className='max-h-[80px]'/>
        </div>
        
        <div className="container mx-auto h-auto sm:h-[465px] text-center grid place-items-center">
          <div className="w-[80%] h-[370px] sm:w-[40%] sm:h-96 pt-10 bg-white rounded-3xl text-center">
            
            <h3 className="mb-10 sm:mb-12 px-10 text-main font-bold text-xl sm:text-3xl">{t("get into")}</h3>
  

            <div className="container mx-auto p-1 box-border w-[80%] h-56 px-10 sm:px-12 pt-0 pb-0">
                <form>  
                  <div className=" mb-5 grid rows-3 gap-2">
                    <input type="text" placeholder = {users} className="text-base font-normal text-main bg-white border border-main rounded-md outline-none place-items-center"/>

                    <input type="password" placeholder={password}
                      className="text-base font-normal text-main bg-white border border-main rounded-md outline-none place-items-center"/>

                    <Link to=""  className="text-xs text-main font-bold underline text-center sm:text-right">{t("Forgot password")}</Link>
                  </div>

                    <button className="box-border w-full rounded-md py-1 text-sm bg-main text-white" type="button" onClick={()=>goToDashBoard()}>{t("Get in")}</button>
                </form>

                <div className="container mx-auxto h-32 p-9">
                  <div className="">
                    <h1 className="text-main text-sm">{t("account")}</h1>
                    <Link to="" className=" text-main font-bold text-sm">{t("Register")}</Link>
                  </div>
                </div>

            </div>

          </div>
        </div>
      
      </div>
    </section>
  );
};
