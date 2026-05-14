/* eslint-disable @typescript-eslint/no-explicit-any */

import { Link } from "react-router-dom";
import bien from "../../../../assets/media/images/Leggado-bien.png";

interface Props {
  link: string;
  close: any;
}
export const ModalTutoStep4 = ({link, close, }:Props) => {
  
  return (
    
    <div className="box-content relative mx-auto w-[100%] min-h-[50rem]">
      <div className="box-container fixed left-[5rem] md:left-[35rem] top-[29rem]  md:top-[21rem] w-[18rem] md:w-[25%] h-[10rem] md:h-[12rem] bg-white rounded-[2rem]">
        <div className="row justify-center">
          <div className="col-11">
            <p className="py-[1.5rem] text-main font-bold text-[1rem] pl-[1.1rem]">
            Ahora vamos a crear un bien.
            </p>
            
            <hr className="bg-main ml-[1.1rem] md:ml-[1.1rem] h-[0.13rem] w-[85%] md:w-[90%] "/>
            
            <div className="row mt-[1.3rem] md:mt-[2rem] justify-center gap-8 lg:gap-0 lg:justify-around">
              
              <div className="col-2 ">
                <p className="text-[1rem]">3/5</p>
              </div>

              <div className="row justify-start gap-3 lg:gap-9">
                <div className="col-4 md:col-2 flex justify-center">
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

      <div className="box-container fixed top-[14rem] md:top-[10rem] lg:top-[8rem] left-[4.5rem] md:left-[19rem] lg:left-[18rem] xl:left-[20rem] w-[65%] md:w-[20%] lg:w-[20%] xl:w-[22%] h-[10.5rem] md:h-[12rem] rounded-[1.5rem] bg-[rgb(245,241,29,0.3)] overflow-hidden">
        <img src={bien} alt="" className="w-[100%] h-[100%]"/>
      </div>
    </div>
  );
};




















