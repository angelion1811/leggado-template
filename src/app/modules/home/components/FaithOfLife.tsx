import { InfoLife } from "../../../data/InfoLife";
import { TableLife } from "./TableLife";
import { useState } from "react";
import { ModalUsers } from "./modalUsers";
import { Settings } from "./modalSettings";
import {ReactComponent as Tuerca} from "../../../../assets/media/svg/DASHBOARD USUARIO/tuerca.svg"
import { Verify } from "./modalVerify";

export const FaithOfLife = () => {
  const Icon = Tuerca;
  const [isOpen, setOpen] = useState(false);
  function openModal() {setOpen(true)}
  function closeModal() {setOpen(false)}

  const [isOpen2, setOpen2] = useState(false);
  function openModal2() {setOpen2(true)}
  function closeModal2() {setOpen2(false)}
  
  
  return (
    <>

    <ModalUsers isOpen={isOpen}>
      <Settings close={closeModal}/>
    </ModalUsers>

    <ModalUsers isOpen={isOpen2}>
      <Verify close={closeModal2}/>
    </ModalUsers>

    <section className="bg-white rounded-3xl drop-shadow-md">

      <div className="p-2 pl-10">
        <h1 className="text-sm lg:text-xl font-bold font-sans text-main ">FE DE VIDA</h1>
      </div>
      
      <div className="mx-auto mt-2 mb-4 overflow-auto w-[95%] min-h-[20rem]">
        <table className="mt-2 w-[100%] h-auto table-fixed">
          
          <thead className="border-b border-main">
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

      <div className="px-2 md:px-10 flex w-full h-24 justify-between">

        <button className="h-7 w-32 rounded-2xl bg-main text-white text-[3vw] md:text-xs"
        onClick={()=>openModal2()}>
          DAR FE DE VIDA
        </button>
        
        <button className="h-16 w-16 rounded-full bg-main text-white text-xs flex justify-center items-center"
        onClick={()=>openModal()}>
          <Icon className="w-[50%]" />
        </button>

      </div>

    
    </section>
    </>
  );
};




















