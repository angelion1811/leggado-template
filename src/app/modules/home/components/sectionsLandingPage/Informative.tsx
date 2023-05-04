import { InformativeData } from "../../../../data/informative";
import { CardInformative } from "../CardInformative";

export const SectionInformative = () => {
  return (
    <section className="py-32 block bg-section">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 text-center">
              <h2 className="text-5xl font-bold transition-all duration-300 text-main">
                Hay 3 certezas absolutas en esta vida
              </h2>
              <p className="mt-5 text-base text-main opacity-80">
                Naces en pelotas, te van a acribillar a impuestos y la vas a
                palmar.
              </p>
            </div>
          </div>
        </div>
        <div className="row -mb-7">
          {InformativeData.map((elem, index) => (
            <CardInformative key={index} paragraph={elem.paragraph} />
          ))}
        </div>
      </div>
    </section>
  );
};
