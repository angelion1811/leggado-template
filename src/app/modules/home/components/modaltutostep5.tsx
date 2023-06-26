/* eslint-disable @typescript-eslint/no-explicit-any */

import { Link } from "react-router-dom";
import tuerca from "../../../../assets/media/images/Leggado-tuerca.png";

interface Props {
  link: string;
  close: any;
}
export const ModalTutoStep5 = ({link, close, }:Props) => {
  
  return (
    
    <div className="box-content relative mx-auto w-[100%] min-h-[50rem]">
      <div className="box-container fixed right-[1rem] md:right-[8rem] top-[5rem]  md:top-[15rem] w-[19rem] md:w-[25rem] h-[15rem] md:h-[13rem] bg-white rounded-[2rem]">
        <div className="row justify-center">
          <div className="col-11">
            <p className="ml-[1rem] mt-[0.5rem] text-main font-bold text-[1rem] ">
              Por ultimo, vamos a configurar los datos
              para generar la fe de vida.
            </p>

            <p className="ml-[1rem] mb-[0.5rem] mt-[0.6rem] text-main font-bold text-[1rem] ">
              La fe de vida es la única forma que tenemos
              de saber que todo va bien.
            </p>
            
            <hr className="bg-main ml-[1.1rem] md:ml-0 h-[0.13rem] w-[85%] md:w-[100%] "/>
            
            <div className="row mt-[4rem] md:mt-[2rem] justify-center md:justify-around">
              
              <div className="col-2">
                <p className="text-[1rem]">4/5</p>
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

      <div className="box-container fixed top-[34rem] md:top-[28rem] right-[4rem] md:right-[2rem] w-[8rem] md:w-[8rem] h-[8rem] md:h-[8rem] rounded-full bg-[rgb(245,241,29,0.3)] overflow-hidden">
        <img src={tuerca} alt="" className="w-[100%] h-[8rem]"/>
      </div>
    </div>
  );
};




















