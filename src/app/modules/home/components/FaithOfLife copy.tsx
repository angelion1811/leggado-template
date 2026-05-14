import { InfoLife } from "../../../data/InfoLife";
import { TableLife } from "./TableLife";
import { useState } from "react";
import { ModalUsers } from "./modalUsers";
import { Verify } from "./modalVerify";
import { ModalTutoStep5 } from "./modaltutostep5";

export const FaithOfLifeguia = () => {
  const [isOpenguia, setOpen] = useState(true);
  function openModal() {setOpen(true)}

  const [isOpen2, setOpen2] = useState(false);
  function openModal2() {setOpen2(true)}
  function closeModal2() {setOpen2(false)}
  
  
  return (
    <>

      <ModalUsers isOpen={isOpenguia}>
        <ModalTutoStep5 link={"/dashboard/usuario/summary."} close={"/dashboard/usuario/faith-of-life"}/>
      </ModalUsers>


    <ModalUsers isOpen={isOpen2}>
      <Verify close={closeModal2}/>
    </ModalUsers>

    <section className="bg-white rounded-3xl drop-shadow-md">

      <div className="p-2 pl-10">
        <h1 className="text-sm lg:text-xl font-bold font-sans text-main ">FE DE VIDA</h1>
      </div>
      
      <div className="mx-auto mt-2 mb-4 overflow-auto w-[95%] min-h-[15rem] md:min-h-[20rem]">
        <table className="mt-2 h-auto table-fixed w-[100%]">
          
          <thead className="border-b border-main">
            <tr>
              <th className="text-xs lg:text-lg font-bold">Fecha</th>
              <th className="text-xs  lg:text-lg font-bold">Hora</th>
              <th className="text-xs lg:text-lg font-bold">Dispositivo</th>
            </tr>
          </thead>

          <tbody className="border-t border-main">

            {InfoLife.map((elem) => (
              <TableLife Date={elem.Date} hours={elem.hours} type={elem.type}/>
            ))}  
              
            
          </tbody>

        </table>
      </div>

      <div className="px-2 md:px-10 flex flex-wrap md:flex-no-warp w-full h-24 justify-center gap-5 sm:gap-0 sm:justify-between">

        <button className="h-7 w-[8rem] md:w-24 rounded-md bg-main text-white text-[1rem] md:text-xs"
        onClick={()=>openModal2()}>
          DAR FE DE VIDA
        </button>
        
        <button className="h-7 w-[10rem] md:w-40 rounded-md bg-main text-white text-[0.8rem] md:text-xs"
        onClick={()=>openModal()}>Configuracion Fe de Vida</button>

      </div>

    
    </section>
    </>
  );
};




















