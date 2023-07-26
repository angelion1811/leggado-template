import { DashboardCards } from "./DashboardCards";
import { DashboardCardInfo } from "../../../data/DashboardCardInfo";
import { ReactComponent as Copy } from "../../../../assets/media/svg/copy.svg";
//import { ReactComponent as Share } from "../../../../assets/media/svg/share.svg";
import {DonutChart} from "../components/DonutChart"
import {LinesChart2} from "../components/LineChart2"
export const  Dashboad_Scroll = () => {
    const copiar = () =>{
      alert("Copiado");
      navigator.clipboard.writeText('https://leggado.digital/admin')

    }

  return (
    <>
      
        
        <section className="mx-auto bg-white rounded-3xl drop-shadow-md p-3">
          <div className="row m-0 mb-5 p-0  gap-[40%]">
                    <div className="col-5 p-2 pl-10">
                      <h1 className="text-base xl:text-[1.5vw]  font-bold font-sans text-main">DESCRIPCIÓN GENERAL</h1>
                    </div>

                    {/*<div className="col-2 flex justify-center items-center ">
                      <div className="row h-[50%] md:h-[80%] m-0 p-0 justify-center ">
                        <select className="col-12 border border-main outline-none rounded-lg ">
                          <option value="Lunes">Lunes</option>
                          <option value="Martes">Martes</option>
                          <option value="Miercoles">Miercoles</option>
                          <option value="Jueves">Jueves</option>
                          <option value="Viernes">Viernes</option>
                          <option value="Sabado">Sabado</option>
                          <option value="Domingo">Domingo</option>
                        </select>
                      </div>
                    </div>*/}
          </div>

          <div className="box-container mx-auto row flex justify-center">

            {DashboardCardInfo.first.map((elem, index) => (
              <DashboardCards  
              key={`StartCardInfo-${index}`}
              title={elem.title} 
              Icon={elem.Icon} 
              cantidad={elem.cantidad} 
              color={elem.color}
              fill={elem.fill}
              porcentaje={elem.porcentaje}
              signo={elem.signo} />
            ))}

          </div>
        </section>

        <div className="row mt-10 m-0 p-0 gap-[100%] md:gap-[3%] justify-center">

          <div className="col-12 xl:col-7 bg-white rounded-3xl drop-shadow-md overflow-auto"> 
              <div  className="row justify-center">
                <div className="col col-11">
                
                  <div className="row justify-start">
                    <div className="col-12 p-2 pl-1 ">
                      <h1 className="text-base xl:text-[1.5vw]  font-bold font-sans text-main">Estadísticas de ganancias</h1>
                    </div>
                  </div>
                  
                  <div className="mt-5 row justify-center ">
                      <div className="col-6 text-center">
                        <p>Esta Semana </p>
                        <p className="font-bold text-xl text-[rgba(37, 41, 88, 0.5)]">• 5,265</p>
                      </div>
                      <div className="col-6 text-center">
                        <p>Semana Pasada </p>
                        <p className="font-bold text-xl text-[rgba(2, 51, 91, 0.5)]"> • 1,199</p>
                      </div>
                      {/*<div className="col-2 bg-[green]">
                        <div className="row">
                          <div className="col-12 flex justify-center items-center ">
                            <div className="row h-[50%] md:h-[80%] m-0 p-0 justify-center ">
                              <select className="col-12 border border-main outline-none rounded-lg ">
                                <option value="Lunes">Lunes</option>
                                <option value="Martes">Martes</option>
                                <option value="Miercoles">Miercoles</option>
                                <option value="Jueves">Jueves</option>
                                <option value="Viernes">Viernes</option>
                                <option value="Sabado">Sabado</option>
                                <option value="Domingo">Domingo</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>*/}
                  </div>

                  <div className="row min-w-[29rem] md: justify-center">
                    <div className="col col-12">
                      <div className="row justify-center">
                        
                          <LinesChart2/>
                        
                      </div>
                    </div>
                  </div>

                </div>
            </div>
            
          </div>
          <div className="col-12 xl:col-4 mt-2 md:mt-5 xl:mt-0 bg-white rounded-3xl drop-shadow-md"> 
              <div  className="row justify-center">
                <div className="col-10 p-2 pl-1">
                  <h1 className="text-base xl:text-[1.5vw]  font-bold font-sans text-main">DESCRIPCIÓN GENERAL</h1>
                </div>
                <div className="col col-12">
                  <div className="row justify-center">
                      <DonutChart/>
                </div>
                </div>
                <div className="col col-12 justify-center py-2">
                  <div className="row justify-center">

                    <div className="col-4 pl-0">
                      <div className="row px-0">
                        <div className="un_one col col-1 justify-center items-center">
                          <span className="text-center text-3xl text-[#4B9E65] font-bold">
                          •
                          </span>
                        </div>
                        <div className="col col-7 mx-0 px-0">
                          <p className="font-bold text-main text-[0.7rem] md:text-md">Ingreso</p>
                          <p className="font-bold text-[#4B9E65] text-[0.7rem] md:text-lg ">5.265</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-4 pl-0">
                      <div className="row px-0">
                        <div className="un_one col col-1 justify-center items-center">
                          <span className="text-center text-3xl text-[#312976] font-bold">
                          •
                          </span>
                        </div>
                        <div className="col col-7 mx-0 px-0">
                          <p className="font-bold text-main text-[0.7rem] md:text-md">Ventas </p>
                          <p className="font-bold text-[#312976] text-[0.7rem] md:text-lg">1.199</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-4 pl-0">
                      <div className="row px-0">
                        <div className="un_one col col-1  justify-center items-center">
                          <span className="text-center text-3xl text-[#F1A300] font-bold">
                          •
                          </span>
                        </div>
                        <div className="col col-7 mx-0 px-0">
                          <p className="font-bold text-main text-[0.7rem] md:text-md">Compartido </p>
                          <p className="font-bold text-[#F1A300] text-[0.7rem] md:text-lg">19.535</p>
                        </div>

                      </div>
                    
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </div>

        <div className="row mt-10 m-0 p-0 justify-center">
            <div className="col-10 bg-white rounded-3xl drop-shadow-md">
              <div className="row m-0 p-0 justify-center items-center">
                
              <div className="invisible md:visible col-1">
                  <div className="row m-2 p-0 justify-center cursor-pointer"
                  onClick={()=> copiar()}>
                    <div className="col-8 md:col-4 m-0 p-0 flex justify-center items-center">
                        <Copy className="w-[100%] h-[100%] fill-main"/>
                    </div>
                  </div>
                </div>

                <div className="col-7 md:col-9 flex justify-center items-center">
                  <h1 id="leggado" className="h1 text-[3vw] md:text-[1.7vw] text-main font-bold">https://leggado.digital/admin</h1>
                </div>
                
                <div className="col-1 ml-4 md:ml-0"  onClick={()=> copiar()}>
                  <div className="row m-0 md:m-2 p-0 justify-center cursor-pointer">
                    <div className="col-8 md:col-6 m-0 p-0 rounded-full bg-main flex justify-center items-center">
                        <Copy className="w-[100%] h-[50%] fill-white"/>
                    </div>
                  </div>
                </div>
                  
               {/* <div className="invisible md:visible  col-1">
                  <div className="row m-0 md:m-2 p-0 justify-center cursor-pointer">
                    <div className="col-8 md:col-6 m-0 p-0 rounded-full bg-main flex justify-center items-center">
                        <Share className="w-[100%] h-[50%] fill-white"/>
                    </div>
                  </div>
                    </div>*/}

              </div>
            </div>
          </div>


    </>
  );
};


















