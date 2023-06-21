import { ModalUsers } from "./modalUsers";
import { useState } from "react";
import { EditModifyPlans } from "./EditModifyPlans";

export const CardPlans = () => {
  const cardClasse=[
    `px-1 px-3 sm:w-[90%] md:w-[80%] lg:w-[45%] xl:w-[30%]`,
    `row h-[90%] w-[90%] rounded-[5rem] shadow-[0_5px_30px_rgb(0,0,0,0.5)]`,
    `row h-[10%] w-[10%] rounded-[5rem] shadow-[0_5px_30px_rgb(0,0,0,0.5)]`,
  ]
  return (
    <div className={cardClasse[0]}>
      <div className={cardClasse[1]}>
        
      </div>
      <div className={cardClasse[2]}>

      </div>
    </div>
  )
} 

export const Plans = () => {

  const [isOpen, setOpen] = useState(false);
  //function openModal() {setOpen(true)}
  function closeModal() {setOpen(false)}
  return (
    <>

        <ModalUsers isOpen={isOpen}>
          <EditModifyPlans close={closeModal}/>
        </ModalUsers>

        <div className="row m-1 h-[97%] mx-0 p-0">
          <div className="col-12  mx-0 p-0">
            <div className="row h-[90%] mx-0 p-0 px-5">              
              <div className="col-12 m-5 p-0 h-[100%] rounded-[5rem] shadow-[0_5px_30px_rgb(0,0,0,0.5)]">
                <div className="row min-h-[10%] px-5 ">
                  <h1 className="text-main pl-10 pt-1 text-xl md:text-[1.5rem] font-bold">Modificar planes</h1>
                </div>
                <div className="row min-h-[90%] justify-center">
                  <CardPlans />
                  <CardPlans />
                  <CardPlans />
                </div>
              </div>
            </div>
          </div>
        </div>
    
    </>
      
  );
};







