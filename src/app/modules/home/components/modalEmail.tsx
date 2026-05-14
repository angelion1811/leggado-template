/* eslint-disable @typescript-eslint/no-explicit-any */

import { TableEmail } from "./TableEmail";

interface Props {
  close: any; 
  Add: any; 
  Edit: any; 
}
export const ModalEmail = ({ close, Add, Edit }:Props) => {
  
  return (
    <div className="box-content mx-auto p-5 b">
      <div className="row flex justify-center p-5">
        <div className="col-12 md:col-10 lg:col-8">
        <div className="box-container  mx-auto  min-h-[33.8rem] bg-white rounded-[2rem]">
          
          <div className="flex w-full">
            <h1 className="w-[90%] pl-7 text-main text-xl font-bold">Correos Electronicos</h1>
            <button onClick={() => close()} className="w-[20%] md:w-[10%] text-main text-xl">x</button>
          </div>
          
          <form className="w-full grid gap-1 justify-items-center">
            

            <div className="h-[435px]">
              {
                //*/
              <TableEmail edit={Edit} />

                //*/
              }
            </div>
            
            
          </form>
            <div className="relative top-7 left-[70%] text-center w-[25%] md:w-[17%] h-[100%] bg-main rounded-md ">
              <button className="text-white text-xs md:text-base"
              onClick={()=> Add()}>Añadir bien</button>
            </div>
        </div>
      </div>
      </div>
      
    </div>
  );
};




















