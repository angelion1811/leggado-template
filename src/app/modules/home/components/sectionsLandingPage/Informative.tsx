import { InformativeData } from "../../../../data/informative";
import { CardInformative } from "../CardInformative";
import { TitleSection } from "../TitleSection";
import { useTranslation } from "react-i18next";

export const SectionInformative = () => {
  
  const {t} = useTranslation("Informative")
  
  return (
    <section className="py-32 block bg-section">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 text-center">
              <TitleSection title= {t("title")}/>
              <p className="mt-5 text-base text-main opacity-80">
                {t("paragraph")}
              </p>
            </div>
          </div>
        </div>
        <div className="row -mb-7">
          {InformativeData.map((elem, index) => (
            <CardInformative key={index} paragraph={[t(elem.paragraph)]} />
          ))}
        </div>
      </div>
    </section>
  );
};
