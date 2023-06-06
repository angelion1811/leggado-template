import { InfoLife } from "../../../data/InfoLife";
import { TableLife } from "./TableLife";
import { ModalUsers } from "./modalUsers";

import { SummaryCards } from "./SummaryCards";
import { SummaryCardInfo } from "../../../data/SummaryCardInfo";

export const FaithOfLife = () => {
  
  return (
    <>
    <ModalUsers>
    <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4  sm:w-[97%] sm:h-56">

{SummaryCardInfo.first.map((elem) => (
  <SummaryCards title={elem.title} Icon={elem.Icon} cantidad={elem.cantidad} bg={elem.bg} text={elem.text}/>
))}

</div>
    </ModalUsers>
    <section className="container mx-auto container-center bg-white rounded-3xl drop-shadow-md w-[100%] lg:w-[60%] h-[480px]">

      <div className="p-2 pl-10">
        <h1 className="text-sm lg:text-xl font-bold font-sans text-main ">FE DE VIDA</h1>
      </div>
      
      <div className="container mx-auto container-center mt-2 mb-4 w-[93%] h-[300px] overflow-y-scroll">
        <table className="container mx-auto container-center mt-2 w-[93%] h-auto table-fixed">
          
          <thead>
            <tr>
              <th className="text-xs lg:text-lg font-bold">fecha</th>
              <th className="text-xs  lg:text-lg font-bold">hora</th>
              <th className="text-xs lg:text-lg font-bold">dispositivo</th>
            </tr>
          </thead>

          <tbody className="container mx-auto border-t border-main">

            {InfoLife.map((elem) => (
              <TableLife Date={elem.Date} hours={elem.hours} type={elem.type}/>
            ))}  
              
            
          </tbody>

        </table>
      </div>

      <div className="container relative w-full h-24">

        <button className="box-border h-7 w-32 absolute inset-y-7 left-3 rounded-2xl bg-main text-white text-xs">DAR FE DE VIDA</button>
        
        <button className="box-border h-16 w-16 absolute inset-y-5 right-12 rounded-full bg-main text-white text-xs">tuerca</button>

      </div>

    
    </section>
    </>
  );
};




















