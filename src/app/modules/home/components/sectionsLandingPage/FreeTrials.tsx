import { Link } from "react-router-dom";
import { HiOutlineUser } from 'react-icons/hi'
export const SectionFreeTrials = () => {
  return (
    <section className="bg-external py-12 px-0 ">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-between text-white">
          <div className="md:col-6 text-left">
            <h3 className="text-3xl md:ml-12">Prueba Anti-Superstición</h3>
            <p className="opacity-80 max-w-[400px] md:ml-12">
              Garantizamos que la muerte no llamará a tu puerta tras tu alta. Y
              si es así, que la paz sea contigo.
            </p>
          </div>
          <div className="md:col-6 text-right justify-end items-center flex">
            <Link
              to=""
              className="uppercase text-2xl font-semibold py-4 px-8 bg-white text-external rounded-full flex items-center shadow-md w-3/4"
            >
              quiero mi prueba gratis
              <span className="bg-external rounded-full text-white h-12 w-12 flex justify-center items-center text-4xl ml-auto">
                <HiOutlineUser />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
