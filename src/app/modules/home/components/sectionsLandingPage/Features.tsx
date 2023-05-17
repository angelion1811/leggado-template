import { FeatureData } from "../../../../data/feature";
import { CardFeature } from "../CardFeature";
import { TitleSection } from "../TitleSection";
import { useTranslation } from "react-i18next";

export const SectionFeatures = () => {
  
  const {t} = useTranslation("Features")
  
  return (
    <section className="py-32 block bg-section">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 text-center">
              <TitleSection secondary title={t("title1")} />
              <TitleSection secondary title={t("title2")} />
            </div>
          </div>
        </div>
        <div className="row justify-center">
          {FeatureData.first.map((elem, index) => (
            <CardFeature
              key={index}
              details={t(elem.details)}
              title={t(elem.title)}
              Icon={elem.Icon}
            />
          ))}
        </div>
        <div className="row justify-center">
          {FeatureData.second.map((elem, index) => (
            <CardFeature
              key={index}
              details={t(elem.details)}
              title={t(elem.title)}
              Icon={elem.Icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
