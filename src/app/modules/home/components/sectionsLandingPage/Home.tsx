import { Link } from "react-router-dom";
import { TitleSection } from "../TitleSection";
import { useTranslation } from "react-i18next";

export const SectionHome = () => {

  const {t} = useTranslation("Home")

  return (
    <section className="relative overflow-hidden block bg-section">
      <div className="pt-[178px] pb-[110px] block">
        <div className="container mx-auto px-[15px]">
          <div className="row">
            <div className="col lg:col-6">
              <div className="block">
                <TitleSection title={t("title")}/>
                <p className="mt-[25px] leading-9 text-main">
                  {t("paragraph")}
                </p>
                <Link to="" className="mt-9 bg-external text-white py-2 px-7 font-medium rounded-r-full rounded-bl-full
                transition-all duration-300 inline-block no-underline cursor-pointer text-4xl">{t("Let us begin")}</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
