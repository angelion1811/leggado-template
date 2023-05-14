import { Link } from "react-router-dom";
import { TitleSection } from "../TitleSection";

export const SectionAffiliate = () => {
  return (
    <section className="py-28 block bg-section">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-12">
            <div className="text-center bg-main py-24 px-4 flex justify-center flex-col items-center shadow-lg">
              <TitleSection title="Programa de afiliados de Leggado" primary />
              <h3 className="textxl md:text-3xl font-bold transition-all duration-300 text-white opacity-90 max-w-[850px] mt-8">
                Gana mínimo el 20% de cada venta. Promociona un servicio
                confiable usado por millones de personas. Inscríbete en un
                programa de afiliados que te valora como socio.
              </h3>
              <Link to='' className="py-4 px-12 mt-16 bg-homeExt rounded-full text-xl md:text-3xl text-white font-semibold
              hover:shadow-lg hover:shadow-homeExt transition-all duration-300">Afíliate aquí</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
