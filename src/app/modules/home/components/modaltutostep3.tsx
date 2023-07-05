/* eslint-disable @typescript-eslint/no-explicit-any */

import { Link } from "react-router-dom";
import boton from "../../../../assets/media/images/Leggado-boton.png";

interface Props {
  link: string;
  close: any;
}
export const ModalTutoStep3 = ({link, close, }:Props) => {
  
  return (
    
    <div className="box-content relative mx-auto w-[100%] min-h-[50rem]">
      <div className="box-container fixed min-h-[9rem] right-[5rem] md:right-[13rem] top-[15rem]  md:top-[20rem] w-[17rem] md:w-[25rem] h-[22rem] md:h-[15rem] bg-white rounded-[2rem]">
        <div className="row justify-center">
          <div className="col-11">
            <p className="py-[3rem] text-main font-bold text-[1.3rem] text-center">
            Es hora de agregar un beneficiario.
            Puedes añadir tantos como quieras.
            </p>
            
            <hr className="bg-main ml-[1.1rem] md:ml-0 h-[0.13rem] w-[85%] md:w-[100%] "/>
            
            <div className="row mt-[4rem] md:mt-[2rem] justify-center md:justify-around">
              
              <div className="col-2">
                <p className="text-[1rem]">2/5</p>
              </div>

              <div className="row justify-start gap-3 md:gap-9 ">
                <div className="col-4 md:col-2 flex justify-center ">
                  <Link className="text-center"
                  to={close}>
                    <h1 className="text-main text-[1rem] md:text-[1rem]">Omitir</h1>
                  </Link>
                </div>
                <div className="col-4 md:col-4">
                  <Link
                  to={link}
                  >
                    <div  className="bg-main w-[7rem] text-center rounded-full">
                      <h1 className="py-1 px-6 text-white font-bold text-[1rem] md:text-[1rem]" >siguiente</h1>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="box-container fixed top-[40rem] md:top-[34rem] right-[5rem] md:right-[4rem] w-[8rem] md:w-[8rem] h-[8rem] md:h-[8rem] rounded-full bg-[rgb(245,241,29,0.3)] overflow-hidden">
        <img src={boton} alt="" className="w-[120%] h-[8rem]"/>
      </div>
    </div>
  );
};




















