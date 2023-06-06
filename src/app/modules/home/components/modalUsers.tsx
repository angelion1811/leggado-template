import { Props } from "../../../../_core/interfaces/global";
import { useState } from "react"

export const ModalUsers = ({ children }: Props) => {
    
    const [show, setShow] = useState(true);

  return (
    
    <>

      
    {
      //*/
      show &&<div 
      className={ "absolute w-[100vw] h-[100vh] top-0 left-0 fixed d-flex  bg-[rgb(0,0,0,0.5)] z-[100]"}>
        <div className="md:mt-3 lg:mt-2">{children}</div>
      </div>
      //*/
    }
    
    
    </>
      
  );
};