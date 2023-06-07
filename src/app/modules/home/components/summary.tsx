import { SummaryCards } from "./SummaryCards";
import { SummaryCardInfo } from "../../../data/SummaryCardInfo";

export const Summary = () => {
  
  return (
    <>
      
        
        <section className="mx-auto w-11/12 bg-white rounded-3xl drop-shadow-md p-3">

          <div className="p-2 pl-10">
            <h1 className="text-base xl:text-2xl font-bold font-sans text-main">DESCRIPCIÓN GENERAL</h1>
          </div>

          <div className="box-container mx-auto row flex justify-center">

            {SummaryCardInfo.first.map((elem) => (
              <SummaryCards title={elem.title} Icon={elem.Icon} cantidad={elem.cantidad} bg={elem.bg} text={elem.text}/>
            ))}

          </div>
          
        </section>
    </>
  );
};


















