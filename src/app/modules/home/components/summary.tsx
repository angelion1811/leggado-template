import { SummaryCards } from "./SummaryCards";
import { SummaryCardInfo } from "../../../data/SummaryCardInfo";
import {ReactComponent as Send} from "../../../../assets/media/svg/send.svg"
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
  //function openModal3() {setOpen3(true)}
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
      <ModalTutoStep6 close={closeModal3}/>
    </ModalUsers>
        
        <section className="md:min-h-[18.5vw] mx-auto bg-white rounded-3xl drop-shadow-md p-3">

          <div className="p-2 pl-10">
            <h1 className="text-base xl:text-[1vw] font-bold font-sans text-main">DESCRIPCIÓN GENERAL</h1>
          </div>

          <div className="box-container mx-auto row flex justify-center">

            {SummaryCardInfo.first.map((elem) => (
              <SummaryCards title={elem.title} Icon={elem.Icon} cantidad={elem.cantidad} text={elem.text}/>
            ))}

          </div>

          <div className="cursor-pointer" onClick= {()=>openModal()} >tutotial</div>
          
        </section>
        
        <form className="relative md:absolute -bottom-[1.5rem] md:bottom-8 -right-[2rem] md:right-10 w-[15rem] md:w-[13rem]">
          <div className="text-center">
            <label className="text-base text-[1rem] xl:text-[1vw] font-bold font-sans text-main" htmlFor="sugge">¿Alguna sugerencia?</label> <br/>
              <div className="">
                <input className="p-1 pr-10 drop-shadow-[7px_10px_0_rgba(0,0,0,0.3)] border border-gray-400 rounded-md w-[100%]  outline-none" type="text" />

                <button className="absolute top-[2rem] -right-[0rem]">
                    <Send className="w-[1.8rem] h-[1rem] fill-main "/>
                </button>
              </div>
          </div>
        </form>
    </>
  );
};


















