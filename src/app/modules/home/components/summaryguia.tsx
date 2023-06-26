import { SummaryCards } from "./SummaryCards";
import { SummaryCardInfo } from "../../../data/SummaryCardInfo";
import { useState } from "react";
import { ModalUsers } from "./modalUsers";
import { ModalTutoStep6 } from "./modaltutostep6";

export const Summaryguia = () => {
  const [isOpen, setOpen] = useState(true);
  function openModal() {setOpen(true)}

  return (
    <>
    <ModalUsers isOpen={isOpen}>
      <ModalTutoStep6 close={"/dashboard/usuario/summary"}/>
    </ModalUsers>

        
        <section className="mx-auto bg-white rounded-3xl drop-shadow-md p-3">

          <div className="p-2 pl-10">
            <h1 className="text-base xl:text-2xl font-bold font-sans text-main">DESCRIPCIÓN GENERAL</h1>
          </div>

          <div className="box-container mx-auto row flex justify-center">

            {SummaryCardInfo.first.map((elem) => (
              <SummaryCards title={elem.title} Icon={elem.Icon} cantidad={elem.cantidad} text={elem.text}/>
            ))}

          </div>

          <button onClick={()=>openModal()}>
            tuto
          </button>
          
        </section>
    </>
  );
};


















