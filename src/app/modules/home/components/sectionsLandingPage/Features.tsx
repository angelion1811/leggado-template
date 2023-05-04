import { FeatureData } from "../../../../data/feature";
import { CardFeature } from "../CardFeature";

export const SectionFeatures = () => {
  return (
    <section className="py-32 block bg-section">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 text-center">
              <h2 className="text-5xl font-bold transition-all duration-300 text-main">
                Tu patrimonio digital será inmortal(tú no)
              </h2>
              <h2 className="text-5xl font-bold transition-all duration-300 text-main">
                con Leggado.Digital
              </h2>
            </div>
          </div>
        </div>
        <div className="row justify-center">
          {FeatureData.first.map((elem, index) => (
            <CardFeature
              key={index}
              details={elem.details}
              title={elem.title}
              Icon={elem.Icon}
            />
          ))}
        </div>
        <div className="row justify-center">
          {FeatureData.second.map((elem, index) => (
            <CardFeature
              key={index}
              details={elem.details}
              title={elem.title}
              Icon={elem.Icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
