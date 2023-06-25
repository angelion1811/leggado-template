import { SummaryCards } from "./SummaryCards";
import { SummaryCardInfo } from "../../../data/SummaryCardInfo";
import { useState } from "react";
import { ModalUsers } from "./modalUsers";
import { ModalTutoStep1 } from "./modaltutostep1";
import { ModalTutoStep2 } from "./modaltutostep2";
import { ModalTutoStep6 } from "./modaltutostep6";

export const Summary = () => {
  const [isOpen, setOpen] = useState(false);
  function openModal() {setOpen(true)}
  function closeModal() {setOpen(false)}

  const [isOpen2, setOpen2] = useState(false);
  function openModal2() {setOpen2(true)}
  function closeModal2() {setOpen2(false)}

  const [isOpen3, setOpen3] = useState(false);
  function openModal3() {setOpen3(true)}
  function closeModal3() {setOpen3(false)}

    
  return (
    <>

    <ModalUsers isOpen={isOpen}>
      <ModalTutoStep1 open={openModal2} close={closeModal}/>
    </ModalUsers>
      
    <ModalUsers isOpen={isOpen2}>
      <ModalTutoStep2 link={"/dashboard/usuario/beneficiaries."} close={closeModal2} closeStep = {closeModal}/>
    </ModalUsers>

    <ModalUsers isOpen={isOpen3}>
      <ModalTutoStep6 close={closeModal3} closeStep = {closeModal2}/>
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


















