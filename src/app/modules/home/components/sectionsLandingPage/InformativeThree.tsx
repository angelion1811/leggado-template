import { InformativeThreeData } from "../../../../data/informative"
import { TitleSection } from "../TitleSection"
import { useTranslation } from "react-i18next"

export const InformativeThree = () => {

  const {t} = useTranslation("InformativeThree")

  return (
    <section className="pb-14 pt-16 block bg-main">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 text-center">
              <TitleSection title={t("title1")} primary secondary />
              <TitleSection title={t("title2")} primary secondary />
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col md:col-12">
            <h2 className="text-white font-bold text-xl md:text-2xl mb-4">{t("subtitle")}</h2>
            <ul>
              {InformativeThreeData.map((elem) => (
                <li key={elem.text} className="text-white font-medium text-lg mb-2 flex items-center justify-start text-justify relative">
                  <span className="h-3 w-3 bg-homeExt block mr-2 absolute md:-left-4 top-2" />
                  <span className="ml-5">{t(elem.text)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
