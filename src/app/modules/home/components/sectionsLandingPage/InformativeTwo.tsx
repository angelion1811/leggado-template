import { InformativeTwoData } from "../../../../data/informative";
import { TitleSection } from "../TitleSection";
import { useTranslation } from "react-i18next";

export const SectionInformativeTwo = () => {

  const {t} = useTranslation("InformativeTwo")

  return (
    <section className="pb-14 pt-16 block bg-main">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 text-center">
              <TitleSection
                title={t("title")}
                primary
                secondary
              />
              <TitleSection title={t("title2")} primary secondary />
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col md:col-12">
            <h2 className="text-white font-bold text-xl md:text-2xl mb-4">
              {t("subTitle")}
            </h2>
            <ul>
              {InformativeTwoData.map((elem) => (
                <li
                  key={elem.text}
                  className="text-white font-medium text-lg mb-2 flex items-center justify-start relative text-justify"
                >
                  <span className="h-3 w-3 bg-homeExt block mr-2 absolute md:-left-4 top-2" />
                  <span className="ml-5">{t(elem.text)}</span>
                </li>
              ))}
            </ul>
            <p className="text-white text-lg font-medium mt-8 ml-5 text-justify">
            {t("paragraph.1")}
            </p>
          </div>
        </div>
        <div className="row justify-center">
          <div className="col lg:col-11 mt-6">
            <div className="text-justify ml-5 lg:ml-0 lg:text-center">
              <p className="text-lg font-medium transition-all duration-300 text-white">
                {t("paragraph.2")}
              </p>
              <p className="text-lg font-medium transition-all duration-300 text-white">
              {t("paragraph.3")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
