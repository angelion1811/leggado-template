import { Link } from "react-router-dom";
import { TitleSection } from "../TitleSection";
import { useTranslation } from "react-i18next";
import ImgHome from "../../../../../assets/media/images/legg-01.webp"
export const SectionHome = () => {

  const {t} = useTranslation("Home")

  return (
    <section className="relative overflow-hidden block bg-section">
      <div className="pt-[178px] pb-[110px] block">
        <div className="container mx-auto px-[15px]">
          <div className="row flex flex-wrap-reverse">
            <div className="col lg:col-6">
              <div className="block">
                <TitleSection title={t("title")}/>
                <p className="mt-[25px] leading-9 text-main">
                  {t("paragraph")} 
                </p>
                <Link to="" className="ml-16 mt-9 bg-external text-white py-2 px-7 font-medium rounded-r-full rounded-bl-full
                transition-all duration-300 inline-block no-underline cursor-pointer text-4xl">{t("Free Trial")}</Link>
                
                <p className=" w-[70%] mt-[30px] text-main text-center text-sm italic">
                  {t("paragraph2")} 
                </p>
              </div>
            </div>
            <div className="col lg:col-6">
              <div className="block h-[100%] justify-center items-center my-5">
                <div>
                  <img src={ImgHome} alt="" className=' sm:h-[300px] sm:my-5 md:my-5 md:h-[100%]  lg:h-[100%] xl:h-[100%]'/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
