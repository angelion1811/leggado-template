export const ContacUsInfo = () => {
  return (
    <div className="flex-grow-0 flex-shrink-0 basis-full lg:basis-1/3 max-w-full lg:max-w-1/3 py-7 px-12 block bg-section bg-no-repeat bg-center">
      <div className="text-center flex flex-col h-full justify-between items-center text">
        <div>
          <h2 className="text-2xl text-main font-semibold mb-8">
            Tú Pregunta, Que Nosotros Contestamos
          </h2>
          <div className="flex justify-center">
            <p className="text-gray-700 opacity-80 max-w-[250px] text-center">
              Si después de leer toda la web, tienes alguna pregunta que revolotea
              por tu cabeza y que necesitas aclarar, rellena este simple
              formulario y en menos de 48 horas tendrás la respuesta en tu bandeja
              de entrada.
            </p>
          </div>
        </div>
        <div className="mb-8 text-center">
          <p className="text-gray-700 opacity-80 max-w-[250px] mb-6">
            También puedes mandarla directamente a
          </p>

          <a
            href="mailto:angel@leggado.es"
            className="text-2xl font-semibold text-main opacity-80"
          >
            angel@leggado.es
          </a>
        </div>
      </div>
    </div>
  );
};
