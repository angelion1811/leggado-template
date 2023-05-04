import { useState } from "react";

export const useFrequentQuestionsCard = () => {
  const [collapsed, setCollapsed] = useState(true);

  const hanldeCollapsed = () => setCollapsed(prev => !prev)
  return {
    collapsed,
    hanldeCollapsed
  };
};
