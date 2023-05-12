import { SubscriptionTypes } from "../hooks/useSectionPricing";

interface Props {
  handleChangeSubscription: (evt: SubscriptionTypes) => void
  subscription: string
}
export const PricingSelectTime = ({ handleChangeSubscription, subscription }: Props) => {
  return (
    <div
      className="switch-wrapper relative inline-flex p-[10px]
    shadow-header rounded-[30px] bg-white  mt-12"
    >
      <input
        id="monthly"
        type="radio"
        name="switch"
        checked={subscription === "monthly"}
        className="absolute -left-[9999px]"
        onChange={() => handleChangeSubscription("monthly")}
      />
      <input
        id="yearly"
        type="radio"
        name="switch"
        checked={subscription === "yearly"}
        className="absolute -left-[9999px]"
        onChange={() => handleChangeSubscription("yearly")}

      />
      <label className="font-semibold" htmlFor="monthly">Mensual</label>
      <label className="font-semibold" htmlFor="yearly">Anual</label>
      <span className="highlighter absolute top-1 left-1 w-[calc(50%-4px)] h-[calc(100%-8px)] rounded-[30px] bg-main transition-transform duration-300 ease-in-out"></span>
    </div>
  );
};
