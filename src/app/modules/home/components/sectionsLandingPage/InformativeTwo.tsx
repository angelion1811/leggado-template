import { InformativeTwoData } from "../../../../data/informative";

export const SectionInformativeTwo = () => {
  return (
    <section className="pb-14 pt-16 block bg-main">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 text-center">
              <h2 className="text-5xl font-bold transition-all duration-300 text-white">
                La muerte se está haciendo rica a tu costa
              </h2>
              <h2 className="text-5xl font-bold transition-all duration-300 text-white">
                (también Hacienda)
              </h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col md:col-12">
            <h2 className="text-white font-bold text-2xl mb-4">Si tienes...</h2>
            <ul>
              {InformativeTwoData.map((elem) => (
                <li key={elem.text} className="text-white font-medium text-lg mb-2 flex items-center justify-start">
                  <span className="h-3 w-3 bg-homeExt block mr-2 absolute -left-4" />
                  {elem.text}
                </li>
              ))}
            </ul>
            <p className="text-white text-lg font-medium mt-8">
              A una persona de confianza con una memoria infalible que recordará
              para siempre todas las contraseñas de tus activos digitales (si no
              las cambias, claro).
            </p>
          </div>
        </div>
        <div className="row justify-center">
          <div className="col lg:col-11 mt-6">
            <div className="text-center">
              <p className="text-lg font-medium transition-all duration-300 text-white">
                Tememos decirte que la muerte (y Hacienda) se han ido juntas
                al Caribe gracias a tu trabajo en vida,
              </p>
              <p className="text-lg font-medium transition-all duration-300 text-white">
                mientras tu familia se vuelve loca por encontrar y descubrir
                qué bienes digitales has generado con el sudor de tu frente.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
