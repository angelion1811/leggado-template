import { Link } from "react-router-dom";
import { TitleSection } from "../TitleSection";
import { useTranslation } from "react-i18next";

export const SectionAffiliate = () => {

  const {t} = useTranslation("Affiliate")
  
  return (
    <section id="affil" className="py-28 block bg-section">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-12">
            <div className="text-center bg-main py-24 px-4 flex justify-center flex-col items-center shadow-lg">
              <TitleSection title={t("title")} primary />
              <h3 className="textxl md:text-3xl font-bold transition-all duration-300 text-white opacity-90 max-w-[850px] mt-8">
                {t("paragraph")}
              </h3>
              <Link to='' className="py-4 px-12 mt-16 bg-homeExt rounded-full text-xl md:text-3xl text-white font-semibold
              hover:shadow-lg hover:shadow-homeExt transition-all duration-300">{t("buttom")}</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
