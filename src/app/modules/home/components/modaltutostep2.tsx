/* eslint-disable @typescript-eslint/no-explicit-any */

import { Link } from "react-router-dom";
import perfil from "../../../../assets/media/images/Leggado-perfil.png";

interface Props {
  link: string;
  closeStep: any;
  close: any;
}
export const ModalTutoStep2 = ({link, close, closeStep}:Props) => {
  
  return (
    
    <div className="box-content relative mx-auto w-[100%] min-h-[50rem]">
      {closeStep()}
      <div className="box-container fixed right-[2rem] md:right-[3rem] top-[13rem] md:top-[10rem] lg:top-[7rem] w-[17rem] md:w-[40rem] h-[22rem] md:h-[15rem] bg-white rounded-[2rem]">
        <div className="row justify-center">
          <div className="col-11">
            <p className="py-[3rem] text-main font-bold text-[1.3rem] text-center">
              Lo primero que haremos será completar tu perfil de usuario.
            </p>
            
            <hr className="bg-main ml-[1.1rem] md:ml-0 h-[0.13rem] w-[85%] md:w-[100%] "/>
            
            <div className="row mt-[4rem] md:mt-[2rem] justify-center md:justify-around ">
              
              <div className="col-2">
                <p className="text-[1rem]">1/5</p>
              </div>

              <div className="row justify-start gap-3 md:justify-between">
                <div className="col-4 md:col-2 flex justify-center ">
                  <button className="text-center"
                  onClick={()=>close()}>
                    <h1 className="text-main text-[1rem] md:text-[1rem]">Omitir</h1>
                  </button>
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

      <div className="box-container fixed top-[6rem] md:top-[4rem] lg:top-[1rem] right-[2rem] md:right-[1.5%] w-[15rem] md:w-[19rem] h-[4rem] md:h-[70px] rounded-full bg-white overflow-hidden">
        <img src={perfil} alt="" className="w-[19rem] h-[70px]"/>
      </div>
    </div>
  );
};




















