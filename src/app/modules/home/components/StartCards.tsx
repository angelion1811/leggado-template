
interface Props {
  title: string;
  Icon: any;
  cantidad: string;
  text: string;
  porcentaje: number;
  signo: string;
}


export const StartCards = ({ title, cantidad, Icon, text, porcentaje, signo}: Props) => { 
  let opt,
      tex;
  
  if (signo === "+") { opt = "Aumento", tex = "text-[#06891F]"  } else { opt = "Disminucion", tex = "text-[#B21A12]"}

  return (
    <>
      <div className="col-12 md:col-6 xl:col-4 px-3 h-[100%]">
        <div className="bg-white rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.15)] h-[100%] lg:rounded-3xl">
          <div className="row min-h-[20%] m-0 p-0">
            <div className="col-10 m-0 p-0">
              <h1 className="ml-5 font-bold text-main text-[1.5rem] md:text-[1rem] xl:text-[3rem]" >
                {title} 
                <span className="text-gray-500 font-light">| Este mes</span>

              </h1>

            </div>
          </div>
          <div className="row m-0 p-0 pb-12">
            <div className="col-12 m-0 p-0 ">
              <div className="row m-0 p-0 ">
                <div className="col-3 m-0 p-0">
                  <div className="justify-center px-12 m-2 md:px-3">
                
                  <div className="relative w-full h-[80%] flex justify-center items-center">
                    <Icon className="absolute w-[100%] top-0"/>
                  </div>

                  </div>
                </div>
                <div className="col-9 m-0 p-0 mb-3 bg-[red]">
                  <h1 className={` ${text} font-bold mt-3  text-base xl:text-7xl`}>{cantidad}</h1>
                  <div className="flex flex-wrap">
                  <h2 className={`${tex} font-bold pt-2 xl:pt-5 `}>{porcentaje}%</h2>
                  <h2 className="text-gray-300 font-light pt-2 xl:pt-5">{opt}</h2>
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























