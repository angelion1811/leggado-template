import { FrequentQuestionsData } from "../../../../data/frequentQuestions";
import { FrequentQuestionsCard } from "../FrequentQuestionsCard";
import { TitleSection } from "../TitleSection";
import { useTranslation } from "react-i18next";

export const SectionFrequentQuestions = () => {

  const {t} = useTranslation("FrequentQuestions")

  return (
    <section className="py-28 block bg-section">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-12 text-center mb-12">
            <p className="text-main text-lg md:text-xl mb-8 font-medium">
              {t("paragraph")}
            </p>
            <TitleSection title={t("title")} />
          </div>
          {FrequentQuestionsData.map(({ details, title }, index) => (
            <div className="col md:col-10 py-1">
              <FrequentQuestionsCard key={index} details={details} title={title} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
