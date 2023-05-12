import { useState } from "react";

export type SubscriptionTypes = "monthly" | "yearly"
export const useSectionPricing = () => {
  const [subscription, setSubscription] = useState<SubscriptionTypes>("monthly");

  const handleChangeSubscription = (evt: SubscriptionTypes) => {
    setSubscription(evt);
  };
  return {
    handleChangeSubscription,
    subscription,
  };
};
