import { FrequentQuestionsData } from "../../../../data/frequentQuestions";
import { FrequentQuestionsCard } from "../FrequentQuestionsCard";

export const SectionFrequentQuestions = () => {
  return (
    <section className="py-28 block bg-section">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-12 text-center mb-12">
            <p className="text-main text-xl mb-8 font-medium">
              Preguntas frecuentes
            </p>
            <h2 className="text-5xl font-bold transition-all duration-300 text-main">
              Pregunta mientras sigas vivo
            </h2>
          </div>
          {FrequentQuestionsData.map(({ details, title }) => (
            <div className="col col-10 py-1">
              <FrequentQuestionsCard details={details} title={title} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
