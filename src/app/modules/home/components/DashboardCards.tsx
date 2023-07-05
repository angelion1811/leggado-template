/* eslint-disable @typescript-eslint/no-explicit-any */

import {ReactComponent as Points} from "../../../../assets/media/svg/points-vertical.svg"


interface Props {
  title: string;
  Icon: any;
  cantidad: string;
  color: string;
  fill: string
  porcentaje: number;
  signo: string;
}


export const DashboardCards = ({ title, cantidad, Icon, color, fill, porcentaje, signo}: Props) => { 
  let opt,
      tex;
  
  if (signo === "+") { opt = "Aumento del ", tex = "text-[#06891F]"  } else { opt = "Disminucion del ", tex = "text-[#B21A12]"}

  return (
    <>
      <div className="col-12 md:col-6 xl:col-4 mb-3 md:mb-1 px-3 h-auto">
        <div className="bg-white rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.15)] h-auto lg:rounded-3xl">
          <div className="row min-h-[20%] m-0 p-0">
            <div className="col-10 m-0 p-0">
              <h1 className="ml-5 font-bold text-main text-[3vw] md:text-[1.5vw]" >
                {title} 
                <span className="text-gray-500 font-light">| hoy</span>
              </h1>
            </div>

            {/*<div className="col-2 ">
              <div className="row m-0 h-[100%] p-0 justify-center items-center">
                <div className="col-5 m-0 p-0">
                  <Points className={`w-[100%] h-[100%] ${fill}`}/>
                </div>
              </div>
            </div>*/}
          </div>
          
          
          <div className="row m-0 p-0 pt-3 md:pt-0 h-[67%]">
            <div className="col-12 m-0 p-0 ">
              <div className="row m-0 p-0 h-full">
                <div className="col-3 m-0 p-0 ">
                  <div className="relative w-full h-[100%] flex justify-center items-center overflow-hidden">
                
                    <Icon className="absolute w-[70%] top-1 md:top-0"/>
                  

                  </div>
                </div>
                <div className="col-6 md:col-9 m-0 p-0 mb-2 md:mb-7">
                  <h1 className={`text-${color} font-bold text-[7vw] md:text-[2vw]`}>{cantidad}</h1>
                  <div className="flex flex-wrap"> 
                  <h2 className="text-gray-500 font-light text-[5vw] md:text-[1vw]">{opt}</h2>
                  <h2 className={`${tex} font-bold text-[5vw] md:text-[1vw]`}> {porcentaje}%</h2>
                </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>  
  );
};






















