import { SummaryCards } from "./SummaryCards";
import { SummaryCardInfo } from "../../../data/SummaryCardInfo";
import { useState } from "react";
import { ModalUsers } from "./modalUsers";
import { ModalTutoStep6 } from "./modaltutostep6";
import {ReactComponent as Send} from "../../../../assets/media/svg/send.svg"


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

        <form className="absolute -bottom-8 md:bottom-8 right-20 md:right-10 w-[15rem] md:w-[13rem]">
          <div>
            <label className="text-base text-[1rem] xl:text-[1vw] font-bold font-sans text-main" htmlFor="sugge">¿Alguna sugerencia?</label> <br/>
              <div className="">
                <input className="p-1 pr-10 drop-shadow-[7px_10px_0_rgba(0,0,0,0.3)] border border-gray-400 rounded-md w-[110%]  outline-none" type="text" />

                <button className="absolute top-[2rem] -right-[0.8rem]">
                    <Send className="w-[1.8rem] h-[1rem] fill-main "/>
                </button>
              </div>
          </div>
        </form>
    </>
  );
};


















