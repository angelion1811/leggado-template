import { SummaryCards } from "./SummaryCards";
import { SummaryCardInfo } from "../../../data/SummaryCardInfo";

export const Summary = () => {
  
  return (
    
    <section className="container mx-auto bg-white rounded-3xl drop-shadow-md w-full h-72">
      <div className="p-2 pl-10">
        <h1 className="text-xl font-bold font-sans text-main">DESCRIPCIÓN GENERAL</h1>
      </div>

      <div className="container mx-auto grid grid-cols-3 gap-4 w-[97%] h-56">
        
          {SummaryCardInfo.first.map((elem) => (
            <SummaryCards title={elem.title} Icon={elem.Icon} cantidad={elem.cantidad} color={elem.color}/>
          ))}

      </div>

    </section>
      
  );
};























