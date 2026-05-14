/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  title: string;
  Icon: any;
  cantidad: string;
  text: string;
  porcentaje: number;
  signo: string;
}


export const StartCardSuperAdmin = ({ title, cantidad, Icon, text, porcentaje, signo}: Props) => { 
  let opt,
      tex;
  
  if (signo === "+") { opt = "Aumento", tex = "text-[#06891F]"  } else { opt = "Disminucion", tex = "text-[#B21A12]"}

  return (
    <>
      <div className="col-12 md:col-6 mb-3 md:mb-1 px-3 h-auto">
        <div className="bg-white rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.15)] h-auto lg:rounded-3xl">
          <div className="row min-h-[20%] m-0 p-0">
            <div className="col-10 m-0 p-0">
              <h1 className="ml-5 font-bold text-main text-[3vw] md:text-[1.5vw]" >
                {title} 
                <span className="text-gray-500 font-light">| Este mes</span>

              </h1>

            </div>
          </div>
          <div className="row m-0 p-0 pt-3 md:pt-0 h-[67%]">
            <div className="col-12 m-0 p-0 ">
              <div className="row m-0 p-0 h-full">
                <div className="col-3 m-0 p-0 ">
                  <div className="relative w-full h-[100%] flex justify-center items-center overflow-hidden">
                
                    <Icon className="absolute w-[50%] top-1 md:top-0"/>
                  

                  </div>
                </div>
                <div className="col-6 md:col-9 m-0 p-0 mb-2 md:mb-7">
                  <h1 className={` ${text} font-bold text-[7vw] md:text-[2vw]`}>{cantidad}</h1>
                  <div className="flex flex-wrap">
                  <h2 className={`${tex} font-bold text-[5vw] md:text-[1vw]`}>{porcentaje}%</h2>
                  <h2 className="text-gray-500 font-light text-[5vw] md:text-[1vw]">{opt}</h2>
                </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {
      /*/
      <div className="col-12 md:col-6 lg:col-4 p-3">
        <div className="bg-white rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.15)] max-w-[100%] max-h-[90%]">
          <h1 className="ml-5 font-bold text-main" >{title} 
          <span className="text-gray-300 font-light">| Este mes</span></h1>

            <div className="box-container w-[100%] h-20">
              <div className="container mx-auto flex w-[85%] h-[100%] justify-items-center">
                <svg className={`box-container w-[20%] h-[60%] self-center fill-red-500`} >
                  <Icon className = "" />
                </svg>

                <div className="box-container w-[80%] h-[100%] grip grip-rows-2 place-content-center" >
                  <h1 className={`text-2xl ${text} font-bold mt-3 ml-3 `}>{cantidad}</h1>
                  <h2 className={`${tex} font-bold ml-3`}>{porcentaje}%<span className="text-gray-300 font-light">{opt}</span></h2>
                </div>
              </div>
            </div>
        
        </div>
      </div>
       /*/ 
      }
     
      
      
    </>  
  );
};























