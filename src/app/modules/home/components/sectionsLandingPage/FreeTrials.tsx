import { Link } from "react-router-dom";
import { HiOutlineUser } from 'react-icons/hi'
export const SectionFreeTrials = () => {
  return (
    <section className="bg-external py-12 px-0 ">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-between text-white">
          <div className="col lg:col-6 text-left">
            <h3 className="text-3xl lg:ml-12 text-center lg:text-left">Prueba Anti-Superstición</h3>
            <p className="opacity-80 mt-1 lg:mt-0 lg:max-w-[400px] lg:ml-12 text-center lg:text-left">
              Garantizamos que la muerte no llamará a tu puerta tras tu alta. Y
              si es así, que la paz sea contigo.
            </p>
          </div>
          <div className="col lg:col-6 justify-center lg:justify-end items-center flex">
            <Link
              to=""
              className="uppercase xl:text-2xl font-semibold py-2 sm:py-4 px-8 bg-white text-external rounded-full
              flex items-center shadow-md w-full sm:w-2/3 lg:w-4/5 xl:w-3/4 mt-8 lg:mt-0 text-lg sm:text-xl"
            >
              quiero mi prueba gratis
              <span className="bg-external rounded-full text-white h-12 w-12 flex justify-center
              items-center xl:text-4xl sm:text-3xl text-2xl ml-auto">
                <HiOutlineUser />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
