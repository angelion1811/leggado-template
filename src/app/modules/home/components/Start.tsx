import { StartCards } from "./StartCards";
import { StartCardInfo } from "../../../data/StartCardInfo";
//import { TableStart } from "./TablaStart";

export const Start = () => {
  
  return (
    
    
    <section className="container mx-auto bg-white rounded-3xl w-full h-full">

      <div className="p-2 pl-7">
        <h1 className="text-lg sm:text-xl font-bold font-sans text-main">ESTADISTÍCAS</h1>
      </div>

      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-2  sm:w-[97%] sm:h-32">
          {StartCardInfo.first.map((elem) => (
            <StartCards title={elem.title} Icon={elem.Icon} cantidad ={elem.cantidad} text={elem.text} porcentaje={elem.porcentaje} signo={elem.signo} />
          ))}
      </div>

      
      {"<TableStart />"}
      


    </section>
      
  );
};























