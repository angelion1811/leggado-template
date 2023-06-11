import { StartCards } from "./StartCards";
import { StartCardInfo } from "../../../data/StartCardInfo";
import { TableStart } from "./TablaStart";

export const Start = () => {
  
  return (
    
    
    <section className="mx-auto rounded-3xl w-[100%]">

      <div className="p-2 pl-7">
        <h1 className="text-lg sm:text-xl font-bold font-sans text-main">ESTADISTÍCAS</h1>
      </div>
      <div className="row row flex justify-center">
          <div className="col-11">
                <div className="row flex justify-around">
              
                    {StartCardInfo.first.map((elem) => (
                      <StartCards title={elem.title} Icon={elem.Icon} cantidad ={elem.cantidad} text={elem.text} porcentaje={elem.porcentaje} signo={elem.signo} />
                    ))}
              
            </div>
          </div>
          <div className="col-11 p-3">
            <div className="row flex justify-center">
              <TableStart/>          
            </div>
          </div>
      </div>
     


    </section>
      
  );
};





















