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
    navigate("/Dashboard/usuario/summary");
  }
  return (
    <section className="bg-cover bg-formContact bg-center ">
      <div className="box-content h-screen bg-[rgb(2,51,91,0.80)] flex flex-col">
        
        <div className="container mx-auto h-[30%] grid place-items-center" >
          <img src={Logo} alt="" className='h-auto sm:h-[35%]'/>
        </div>
        
        <div className=" container  mx-auto h-[70%] text-center grid place-items-center items-start">
          <div className="rounded-3xl bg-white w-[90%] h-[20%] sm:max-w-[30vw] min-h-[400px] xl:max-w-[25vw] ">
            <h3 className="m-5 2xl:m-24 px-10 text-main font-bold text-2xl 2xl:text-5xl">{t("get into")}</h3>
            <div className="container  mx-auto p-1 box-border w-[80%] h-68 2xl:h-56 px-0 2xl:px-12 pt-0 pb-0">
                <form className="mb-12">  
                  <div className=" mb-5 grid rows-3 gap-2">
                    <input type="text" 
                      placeholder = {users} 
                      className="h-10 px-2 2xl:h-12 text-base font-normal text-main bg-white border border-main rounded-md outline-none place-items-center"/>

                    <input type="password" placeholder={password}
                      className="h-10 px-2  2xl:h-12 text-base font-normal text-main bg-white border border-main rounded-md outline-none place-items-center"/>

                      <Link to=""  className="m-0 2xl:mb-5 text-base 2xl:text-lg text-main font-bold underline text-center 2xl:text-right">{t("Forgot password")}</Link>
                  </div>

                    <button className="box-border w-full h-10 2xl:h-12 rounded-md py-1 text-lg bg-main text-white" type="button" onClick={()=>goToDashBoard()}>{t("Get in")}</button>
                </form>

                <div className="container mx-auxto h-5 2xl:h-32 flex justify-center items-center">
                  <div className=" flex flex-col ">
                    <h1 className="text-main text-base 2xl:text-xl">{t("account")}</h1>
                    <Link to="" className=" text-main font-bold text-base 2xl:text-xl">{t("Register")}</Link>
                  </div>
                </div>

            </div>

          </div>
        </div>
      
      </div>
    </section>
  );
};
