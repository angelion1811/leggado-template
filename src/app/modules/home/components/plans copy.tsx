import { ModalUsers } from "./modalUsers";
import { useState } from "react";
import { EditModifyPlans } from "./EditModifyPlans";

export const Plans = () => {

    const [isOpen, setOpen] = useState(false);
    function openModal() {setOpen(true)}
    function closeModal() {setOpen(false)}
  
  return (
    <>

            <ModalUsers isOpen={isOpen}>
                <EditModifyPlans close={closeModal}/>
            </ModalUsers>

    <div className="row m-1 p-0 h-[97%] bg-[red]">
        <div className="col-12 ">

          <div className="row m-5 p-0 h-[1400px] md:h-[93%] bg-[white] rounded-[3rem] shadow-[0_5px_30px_rgb(0,0,0,0.5)]">
            <div className="col-12 ">

              <h1 className="text-main pl-10 pt-1 text-xl md:text-[1.5rem] font-bold">Modificar planes</h1>

              <div className="row m-0 mt-2 p-0 h-[53%] md:h-[80%] justify-evenly">
                
                <div className="col-10 md:col-3 bg-[white] h-[50%] md:h-[100%] rounded-[1.5rem] shadow-[0_8px_15px_rgb(0,0,0,0.5)]">

                  <div className="row h-[10%] m-0 p-0 justify-center ">
                    <div className="col-8">
                      
                      <div className="row h-[100%] m-0 p-0 justify-center items-center">
                        <div className="col-12">
                          <h1 className="text-main text-center font-bold text-[1rem] xl:text-[1.3vw]">Plan Gratis</h1>
                        </div>
                      </div>
                    
                    </div>
                  </div>

                  <div className="row h-[20%] m-0 p-0  justify-center ">
                    <div className="col-10  ">

                      <div className="row h-[100%] m-0 p-0 justify-center items-center">
                        <div className="col-10 h-[80%] ">
                          <h1 className="text-main text-center font-bold text-[2rem] xl:text-[3vw] slashed-zero"> <span className="text-[1rem] xl:text-[1.2vw] align-top">$</span> 0 <span className="text-[1rem] xl:text-[1.2vw]">/mes</span> </h1>
                        </div>
                      </div>

                    </div>
                  </div>

                  <div className="row h-[57%] m-0 p-0  justify-center overflow-auto">
                    <div className="col-10 ">
                      
                      <div className="row h-[100%] m-0 p-0 justify-center items-center">
                        <div className="col-12 h-[95%]">
                          <p className="text-main text-center text-[0.8rem] xl:text-[1vw] text-center leading-loose">
                            Inventario actualizado <br/> 
                            Comunicación personal <br/>
                            Abogados especialistas en sucesiones. <br/>
                            <span className="line-through text-gray-400">Soporte técnico.</span> <br/>
                            <span className="line-through text-gray-400">Acceso 24/7.</span> <br/>
                            <span className="line-through text-gray-400">Opciónextra de testamento</span> <br/> 
                            <span className="line-through text-gray-400"> y Albacea Digital.</span>
                          </p>
                        </div>
                      </div>
                    
                    </div>
                  </div>

                  <div className="row h-[10%] m-0 p-0 justify-center">
                    <div className="col-12">
                      
                      <div className="row h-[100%] m-0 p-0 justify-center items-center">
                        <button className="col-10 h-[70%] rounded-[1.5rem] border border-main">
                          <h1 className="text-main text-center font-bold text-[1rem] xl:text-[1vw]">Comprar ahora</h1>
                        </button>
                      </div>
                    
                    </div>
                  </div>

                  <div className="row m-0 mt-7 sm:mt-2 p-0 sm:h-[20%] justify-center items-center">
                    <button className="col-6 h-[30%] rounded-md bg-main"
                    onClick={()=>openModal()}>
                      <h1 className="text-white text-[1rem] xl:text-[1vw]">Editar</h1>
                    </button>
                  </div>

                </div>

                <div className="mt-16 md:m-0 p-0 col-10 md:col-3 bg-[white] h-[50%] md:h-[100%] rounded-[1.5rem] shadow-[0_8px_15px_rgb(0,0,0,0.5)]">

                  <div className="row h-[10%] m-0 p-0 justify-center ">
                    <div className="col-8">
                      
                      <div className="row h-[100%] m-0 p-0 justify-center items-center">
                        <div className="col-12">
                          <h1 className="text-main text-center font-bold text-[1rem] xl:text-[1.3vw]">Plan de Inicio</h1>
                        </div>
                      </div>
                    
                    </div>
                  </div>

                  <div className="row h-[20%] m-0 p-0  justify-center ">
                    <div className="col-12  ">

                      <div className="row h-[100%] m-0 p-0 justify-center items-center">
                        <div className="col-10 h-[80%] ">
                          <h1 className="text-main text-center font-bold text-[2rem] xl:text-[3vw] slashed-zero"> <span className="text-[1rem] xl:text-[1.2vw] align-top">$</span> 19 <span className="text-[1rem] xl:text-[1.2vw]">/mes</span> </h1>
                        </div>
                      </div>

                    </div>
                  </div>

                  <div className="row h-[57%] m-0 p-0  justify-center overflow-auto">
                    <div className="col-10 ">
                      
                      <div className="row h-[100%] m-0 p-0 justify-center items-center">
                        <div className="col-12 h-[95%]">
                          <p className="text-main text-center text-[0.8rem]  xl:text-[1vw] text-center leading-loose">
                            Inventario actualizado <br/> 
                            Comunicación personal <br/>
                            Abogados especialistas en sucesiones. <br/>
                            Soporte técnico. <br/>
                            Acceso 24/7. <br/>
                            Opciónextra de testamento<br/> 
                            y Albacea Digital.
                          </p>
                        </div>
                      </div>
                    
                    </div>
                  </div>

                  <div className="row h-[10%] m-0 p-0 justify-center">
                    <div className="col-10">
                      
                      <div className="row h-[100%] m-0 p-0 justify-center items-center">
                        <button className="col-12 h-[70%] rounded-[1.5rem] border border-main">
                          <h1 className="text-main text-center font-bold text-[1rem] xl:text-[1vw]">Comprar ahora</h1>
                        </button>
                      </div>
                    
                    </div>
                  </div>

                  <div className="row m-0 mt-7 sm:mt-2 p-0 sm:h-[20%] justify-center items-center">
                    <button className="col-6 h-[30%] rounded-md bg-main"
                    onClick={()=>openModal()}>
                      <h1 className="text-white text-[1rem] xl:text-[1vw]">Editar</h1>
                    </button>
                  </div>

                </div>

                <div className="mt-16 md:m-0 p-0 col-10 md:col-3 bg-[white] h-[50%] md:h-[100%] rounded-[1.5rem] shadow-[0_8px_15px_rgb(0,0,0,0.5)]">

                  <div className="row h-[10%] m-0 p-0 justify-center ">
                    <div className="col-8">
                      
                      <div className="row h-[100%] m-0 p-0 justify-center items-center">
                        <div className="col-12">
                          <h1 className="text-main text-center font-bold text-[1rem] xl:text-[1.3vw]">Plan de Negocios</h1>
                        </div>
                      </div>
                    
                    </div>
                  </div>

                  <div className="row h-[20%] m-0 p-0  justify-center ">
                    <div className="col-10  ">

                      <div className="row h-[100%] m-0 p-0 justify-center items-center">
                        <div className="col-10 h-[80%] ">
                          <h1 className="text-main text-center font-bold text-[2rem] xl:text-[3vw] slashed-zero"> <span className="text-[1rem] xl:text-[1.2vw] align-top">$</span> 29 <span className="text-[1rem] xl:text-[1.2vw]">/mes</span> </h1>
                        </div>
                      </div>

                    </div>
                  </div>

                  <div className="row h-[57%] m-0 p-0  justify-center overflow-auto">
                    <div className="col-10 ">
                      
                      <div className="row h-[100%] m-0 p-0 justify-center items-center">
                        <div className="col-12 h-[95%]">
                          <p className="text-main text-center text-[0.8rem] xl:text-[1vw] text-center leading-loose">
                            Inventario actualizado <br/> 
                            Comunicación personal <br/>
                            Abogados especialistas en sucesiones. <br/>
                            Soporte técnico. <br/>
                            Acceso 24/7. <br/>
                            <span className="line-through text-gray-400">Opciónextra de testamento</span> <br/> 
                            <span className="line-through text-gray-400"> y Albacea Digital.</span>
                          </p>
                        </div>
                      </div>
                    
                    </div>
                  </div>

                  <div className="row h-[10%] m-0 p-0 justify-center">
                    <div className="col-10">
                      
                      <div className="row h-[100%] m-0 p-0 justify-center items-center">
                        <button className="col-12 h-[70%] rounded-[1.5rem] border border-main">
                          <h1 className="text-main text-center font-bold text-[1rem] xl:text-[1vw]">Comprar ahora</h1>
                        </button>
                      </div>
                    
                    </div>
                  </div>

                  <div className="row m-0 mt-7 sm:mt-2 p-0 sm:h-[20%] justify-center items-center">
                    <button className="col-6 h-[30%] rounded-md bg-main"
                    onClick={()=>openModal()}>
                      <h1 className="text-white text-[1rem] xl:text-[1vw]">Editar</h1>
                    </button>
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







