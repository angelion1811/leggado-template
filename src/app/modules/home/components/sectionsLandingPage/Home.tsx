import { Link } from "react-router-dom";

export const SectionHome = () => {
  return (
    <section className="relative overflow-hidden block bg-section">
      <div className="pt-[178px] pb-[110px] block">
        <div className="container mx-auto px-[15px]">
          <div className="row">
            <div className="col md:col-6">
              <div className="block">
                <h1 className="text-6xl font-bold transition-all duration-300 p-0 m-0 text-main">
                  Que sea tu cuerpo el que acabe criando malvas, no tu
                  Patrimonio Digital
                </h1>
                <p className="mt-[25px] leading-9 text-main">
                  Asegura que tu riqueza digital acabe en manos de las personas
                  que más quieres con Leggado.Digital. Registra, ordena y
                  planifica de forma segura todos tus bienes online en un mismo
                  lugar, para que no acaben enterrados contigo y vivan en el
                  bolsillo de tu familia.
                </p>
                <Link to="" className="mt-9 bg-external text-white py-2 px-7 font-medium rounded-r-full rounded-bl-full
                transition-all duration-300 inline-block no-underline cursor-pointer text-4xl">Empecemos</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
