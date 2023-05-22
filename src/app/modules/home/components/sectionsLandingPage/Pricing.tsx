import { PricingData } from "../../../../data/pricing";
import { useSectionPricing } from "../../hooks/useSectionPricing";
import { PricingCard } from "../PricingCard";
import { PricingSelectTime } from "../PricingSelectTime";
import { TitleSection } from "../TitleSection";

export const SectionPricing = () => {
  const { handleChangeSubscription, subscription } = useSectionPricing();
  return (
    <section className="py-28 block bg-white">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-1 -mt-4 justify-center flex flex-col items-center text-center">
              <TitleSection title="100% libre de riesgos" />
              <p className="text-main transition-all duration-300 max-w-[750px] text-base mt-8">
                Tienes 14 días de prueba gratis para que te pongas cuanto antes
                a ordenar todo tu caos patrimonial digital y a pensar en el
                futuro de tu familia. Además, después del período de prueba, te
                ofrecemos 15 días de devolución gratuita sin preguntas
              </p>
              <PricingSelectTime
                handleChangeSubscription={handleChangeSubscription}
                subscription={subscription}
              />
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col lg:col-12">
            <div className="relative text-white pt-8 px-0 pb-12 flex flex-col justify-center items-center">
              <div className="flex justify-center w-full mt-24 mx-auto flex-wrap lg:flex-nowrap">
                {PricingData.map((elem, index) => (
                  <PricingCard key={`${elem.title} ${index}`}  item={elem} subscription={subscription}  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
