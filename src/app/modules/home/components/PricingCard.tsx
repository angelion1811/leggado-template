import { Pricing } from "../../../data/pricing";
import { SubscriptionTypes } from "../hooks/useSectionPricing";
import { LiPricingCard } from "./LiPricingCard";

interface Props {
  item: Pricing;
  subscription: SubscriptionTypes;
}
export const PricingCard = ({ item, subscription }: Props) => {
  const { price, title, top, opt, ribbon } = item;
  return (
    <div
      className={`group m-4 text-main cursor-default bg-white rounded-2xl transition-colors duration-300 overflow-hidden
                    relative text-center flex-grow-0 flex-shrink basis-full sm:basis-3/4 lg:basis-[355px] shadow-header hover:bg-main hover:text-white
                     hover:shadow-main group ${top ? "lg:-my-14" : ""
        }`}
    >
      {ribbon && (
        <div className="overflow-hidden absolute -top-1 w-24 h-24 -right-1 block">
          <div className="bg-main group-hover:bg-white group-hover:text-main -left-1 top-3 rotate-45 text-xl font-semibold text-white text-center relative pt-2 px-0 w-32">
            {ribbon}
          </div>
        </div>
      )}

      <h3
        className={`text-xl font-bold my-2 mx-0 p-4 relative text-main ${top ? "md:pt-[5.4rem]" : ""
          } group-hover:text-white`}
      >
        {title}
      </h3>
      <div className="text-5xl pt-2 pl-o pb-0 pr-0 font-semibold relative z-[100]">
        <span className="text-xl align-super mr-1 font-bold">$</span>
        {price[subscription]}
        <span className="text-base p-4">
          / {subscription === "monthly" ? "mes" : "anual"}
        </span>
      </div>
      <ul className="text-xl pt-8 px-0 text-center mb-4 group-hover:text-white">
        {opt.map((opt, index) => (
          <LiPricingCard key={index} title={opt.title} notPermited={opt.notPermited} />
        ))}
      </ul>
      <button
        type="button"
        className="py-3 px-10 text-main border border-main rounded-3xl transition-all duration-300 cursor-pointer
                      mb-8 overflow-visible group-hover:text-white group-hover:border-white"
      >
        Comprar ahora
      </button>
    </div>
  );
};
