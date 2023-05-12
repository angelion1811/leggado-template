import { AboutData } from "../../../../data/about";
import { AboutCard } from "../AboutCard";

export const SectionAbout = () => {
  return (
    <section className="py-32 block bg-white">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 text-center">
              <h2 className="text-5xl font-bold transition-all duration-300 text-main">
                Pero Leggado.Digital, ¿de qué va?
              </h2>
              <p className="mt-5 text-base text-main opacity-80">
                Es un software fácil, intuitivo y sencillo que te facilita la
                planificación futura de tu
              </p>
              <p className="text-base text-main opacity-80">
                patrimonio digital en unos pocos pasos.{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="row px-0 my-16">
        <div className="col lg:col-12 flex flex-wrap justify-center">
          {
            AboutData.map(elem => (
              <AboutCard key={elem.title} item={elem} />
            ))
          }

        </div>
      </div>
    </section>
  );
};
