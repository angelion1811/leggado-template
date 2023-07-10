/* eslint-disable @typescript-eslint/no-explicit-any */
import { ModalUsers } from "./modalUsers";
import { useState } from "react";
import { EditModifyPlans } from "./EditModifyPlans";
interface Props {
  title: any;
  content: any;
  button: any;
}
export const CardPlans = ({title, content, button}:Props) => {
  const cardClasse=[
    `h-[100vh] lg:h-[70vh]  xl:h-[70vh] m-0 p-0 col-10 md:col-6 lg:col-4 xl:col-3`,
    `row m-0 p-0 h-[90%] w-[100%] rounded-[3rem] shadow-[0_5px_30px_rgb(0,0,0,0.5)]`,
    `row m-0 p-0 h-[10%] w-[100%] justify-center items-center`,
  ]
  return (
    <div className={cardClasse[0]}>
      <div className={cardClasse[1]}>
        <div className="col-12">
              {title}

              {content}
        </div>
      </div>
      <div className={cardClasse[2]}>
          {button}
      </div>
    </div>
  )
} 

export const Plans = () => {

  const [isOpen, setOpen] = useState(false);
  function openModal() {setOpen(true)}
  function closeModal() {setOpen(false)}
  return (
    <>

        <ModalUsers isOpen={isOpen}>
          <EditModifyPlans close={closeModal}/>
        </ModalUsers>

        <div className="row h-[100%]  mx-0 p-0 justify-center ">
          <div className="col-12  m-0 p-0 flex justify-center items-center">
            <div className="row min-h-[90%] min-w-[90%] mx-0 p-0 ">              
              <div className="col-12 rounded-[5rem] shadow-[0_5px_30px_rgb(0,0,0,0.5)] ">
                <div className="row py-5 pl-5">
                  <h1 className="text-main pl-10 pt-1 text-xl md:text-[1.5rem] font-bold">Modificar planes</h1>
                </div>
                <div className="row flex m-0 p-0 justify-center items-center gap-3">
                  
                  <CardPlans title={
                    <div className="row h-[10%] m-0 p-0 justify-center ">
                      <div className="col-8">
                      
                        <div className="row h-[100%] m-0 p-0 justify-center items-center">
                          <div className="col-12">
                            <h1 className="text-main text-center font-bold text-[1.3rem] xl:text-[1.3vw]">Plan Gratis</h1>
                          </div>
                        </div>
                    
                      </div>
                  </div>
                  }
                  content={
                    <>
                      <div className="row h-[10%] md:h-[15%] m-0 p-0  justify-center ">
                        <div className="col-10  ">

                          <div className="row h-[100%] m-0 p-0 justify-center items-center">
                            <div className="col-10 h-[80%] ">
                              <h1 className="text-main text-center font-bold  text-[3rem] xl:text-[2.5rem] slashed-zero"> <span className="text-[1.3rem] xl:text-[1.3vw] align-top">$</span> 0 <span className="text-[1.3rem] xl:text-[1.3vw]">/mes</span> </h1>
                            </div>
                          </div>

                        </div>
                      </div>

                      <div className="row h-[68%] md:h-[62%] m-0 p-0  justify-center">
                        <div className="col-10 ">
                        
                        <div className="row h-[100%] m-0 p-0 justify-center items-center">
                          <div className="col-12 h-[95%]">
                            <p className="text-main text-center text-[1.1rem] xl:text-[1.03rem] text-center leading-[7vh] md:leading-[6.5vh] lg:leading-[3.8vh]">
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
                            <button className="col-10 h-[70%] rounded-[1.5rem]  border border-main">
                              <h1 className="text-main text-center font-bold text-[1rem] xl:text-[1.1vw] ">Comprar ahora</h1>
                            </button>
                          </div>
                        
                        </div>
                      </div>
                    </>

                  }
                  
                  button={
                      <button className="col-6 h-[50%] rounded-md bg-main"
                      onClick={()=>openModal()}>
                        <h1 className="text-white text-[0.8rem] xl:text-[1.1vw]">Editar</h1>
                      </button>
                  }
                  />

                  <CardPlans title={
                      <div className="row h-[10%] m-0 p-0 justify-center ">
                        <div className="col-8">
                      
                          <div className="row h-[100%] m-0 p-0 justify-center items-center">
                            <div className="col-12">
                              <h1 className="text-main text-center font-bold  text-[1.3rem] xl:text-[1.3vw]">Plan de Inicio</h1>
                            </div>
                          </div>
                    
                        </div>
                      </div>
                    } 
                    
                    content={
                      <>
                        <div className="row h-[10%] md:h-[15%] m-0 p-0  justify-center ">
                          <div className="col-12  ">

                            <div className="row h-[100%] m-0 p-0 justify-center items-center">
                              <div className="col-10 h-[80%] ">
                                <h1 className="text-main text-center font-bold text-[3rem] xl:text-[2.5rem] slashed-zero"> <span className="text-[1.3rem] align-top">$</span> 19 <span className="text-[1.3rem]">/mes</span> </h1>
                              </div>
                            </div>

                          </div>
                        </div>

                        <div className="row h-[68%] md:h-[62%] m-0 p-0  justify-center">
                          <div className="col-10 ">
                            
                            <div className="row h-[100%] m-0 p-0 justify-center items-center">
                              <div className="col-12 h-[95%]">
                                <p className="text-main text-center text-[1.1rem] xl:text-[1.03rem] text-center leading-[7vh] md:leading-[6.5vh] lg:leading-[3.8vh]">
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
                                <h1 className="text-main text-center font-bold text-[1rem] xl:text-[1.1vw]">Comprar ahora</h1>
                              </button>
                            </div>
                          
                          </div>
                        </div>
                      </>
                    } 
                    
                    button={
                      <button className="col-6 h-[50%] rounded-md bg-main"
                    onClick={()=>openModal()}>
                      <h1 className="text-white text-[0.8rem] xl:text-[1.1vw]">Editar</h1>
                    </button>
                    }
                    />

                  <CardPlans title={
                    <div className="row h-[10%] m-0 p-0 justify-center ">
                      <div className="col-8">
                        
                        <div className="row h-[100%] m-0 p-0 justify-center items-center">
                          <div className="col-12">
                            <h1 className="text-main text-center font-bold text-[1.3rem] xl:text-[1.3vw]">Plan de Negocios</h1>
                          </div>
                        </div>
                      
                      </div>
                    </div>
                  }

                  content={
                    <>
                      <div className="row h-[10%] md:h-[15%] m-0 p-0  justify-center ">
                        <div className="col-10  ">

                          <div className="row h-[100%] m-0 p-0 justify-center items-center">
                            <div className="col-10 h-[80%] ">
                              <h1 className="text-main text-center font-bold text-[3rem] xl:text-[2.5rem]  slashed-zero"> <span className="text-[1.3rem] xl:text-[1.3vw] align-top">$</span> 29 <span className="text-[1.3rem]  xl:text-[1.3vw]">/mes</span> </h1>
                            </div>
                          </div>

                        </div>
                      </div>

                      <div className="row h-[68%] md:h-[62%] m-0 p-0  justify-center">
                        <div className="col-10 ">
                          
                          <div className="row h-[100%] m-0 p-0 justify-center items-center">
                            <div className="col-12 h-[95%]">
                              <p className="text-main text-center text-[1.1rem] xl:text-[1.03rem] text-center leading-[7vh] md:leading-[6.5vh] lg:leading-[3.8vh]">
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
                              <h1 className="text-main text-center font-bold text-[1rem] xl:text-[1.1vw]">Comprar ahora</h1>
                            </button>
                          </div>
                        
                        </div>
                      </div>
                    </>
                  }

                  button={
                    <button className="col-6 h-[50%] rounded-md bg-main"
                    onClick={()=>openModal()}>
                      <h1 className="text-white text-[0.8rem] xl:text-[1.1vw]">Editar</h1>
                    </button>
                  }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
    
    </>
      
  );
};