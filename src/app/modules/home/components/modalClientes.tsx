/* eslint-disable @typescript-eslint/no-explicit-any */

import { TableClientes } from "./TableClientes";


interface Props {
  close: any;
}
export const ModalClientes = ({ close }:Props) => {
  
  return (
    <div className="box-content mx-auto p-5 b">
      <div className="row flex justify-center p-5">
        <div className="col-12 md:col-10 lg:col-6">
        <div className="box-container  mx-auto  min-h-[33.8rem] bg-white rounded-[3rem]">
          
          <div className="flex w-full">
            <h1 className="w-[90%] pl-7 text-main text-xl font-bold">Clientes (trabajos pendientes)</h1>
            <button onClick={() => close()} className="w-[10%] text-main text-xl">x</button>
          </div>
          
          <form className="w-full grid gap-1 justify-items-center">
            

            <div className="h-[435px]">
              {
                //*/
              <TableClientes />

                //*/
              }
            </div>
            
            
            <div className="relative top-7 left-[30%] text-center w-[30%] md:w-[17%] h-[100%] bg-main rounded-[0.6rem]">
              <button className="text-white text-xs md:text-[1rem]">Añadir bien</button>
            </div>
          </form>
        </div>
      </div>
      </div>
      
    </div>
  );
};




















