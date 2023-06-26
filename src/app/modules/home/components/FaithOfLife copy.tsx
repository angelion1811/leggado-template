import { InfoLife } from "../../../data/InfoLife";
import { TableLife } from "./TableLife";
import { useState } from "react";
import { ModalUsers } from "./modalUsers";
import { Settings } from "./modalSettings";
import {ReactComponent as Tuerca} from "../../../../assets/media/svg/DASHBOARD USUARIO/tuerca.svg"
import { ModalTutoStep5 } from "./modaltutostep5";

export const FaithOfLifeguia = () => {
  const Icon = Tuerca;
  const [isOpen, setOpen] = useState(false);
  function openModal() {setOpen(true)}
  function closeModal() {setOpen(false)}
  
  const isOpenguia = useState(false);

  return (
    <>

      <ModalUsers isOpen={isOpenguia}>
        <ModalTutoStep5 link={"/dashboard/usuario/summary."} close={"/dashboard/usuario/faith-of-life"}/>
      </ModalUsers>

    <ModalUsers isOpen={isOpen}>
      <Settings close={closeModal}/>
    </ModalUsers>

    <section className="bg-white rounded-3xl drop-shadow-md">

      <div className="p-2 pl-10">
        <h1 className="text-sm lg:text-xl font-bold font-sans text-main ">FE DE VIDA</h1>
      </div>
      
      <div className="mx-auto mt-2 mb-4 overflow-auto w-[95%] min-h-[20rem]">
        <table className="mt-2 w-[100%] h-auto table-fixed">
          
          <thead>
            <tr>
              <th className="text-xs lg:text-lg font-bold">Fecha</th>
              <th className="text-xs  lg:text-lg font-bold">Hora</th>
              <th className="text-xs lg:text-lg font-bold">Dispositivo</th>
            </tr>
          </thead>

          <tbody className="container mx-auto border-t border-main">

            {InfoLife.map((elem) => (
              <TableLife Date={elem.Date} hours={elem.hours} type={elem.type}/>
            ))}  
              
            
          </tbody>

        </table>
      </div>

      <div className="px-10 flex w-full h-24 justify-between">

        <button className="h-7 w-32 rounded-2xl bg-main text-white text-xs">DAR FE DE VIDA</button>
        
        <button className="h-16 w-16 rounded-full bg-main text-white text-xs flex justify-center items-center"
        onClick={()=>openModal()}>
          <Icon className="w-[50%]" />
        </button>

      </div>

    
    </section>
    </>
  );
};




















