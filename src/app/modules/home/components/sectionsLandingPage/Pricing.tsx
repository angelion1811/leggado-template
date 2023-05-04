import { PricingData } from "../../../../data/pricing";
import { PricingCard } from "../PricingCard";

export const SectionPricing = () => {
  return (
    <section className="py-28 block bg-section">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 justify-center flex flex-col items-center text-center">
              <h2 className="text-5xl font-bold transition-all duration-300 text-main">
                100% libre de riesgos
              </h2>
              <p className="text-main transition-all duration-300 max-w-[750px] text-base mt-8">
                Tienes 14 días de prueba gratis para que te pongas cuanto antes a ordenar todo tu caos patrimonial digital y a
                pensar en el futuro de tu familia. Además, después del período de prueba, te ofrecemos 15 días de devolución
                gratuita sin preguntas
              </p>
            </div>
          </div>
        </div>
        <div className="row justify-center text-center my-0 md:my-14">
          {
            PricingData.map(({ title, top, price }) => (
              <PricingCard title={title} top={top} price={price} />
            ))
          }
        </div>
      </div>
    </section>
  );
};
