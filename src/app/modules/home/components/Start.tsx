import { StartCards } from "./StartCards";
import { StartCardInfo } from "../../../data/StartCardInfo";
import { TableStart } from "./TablaStart";

export const Start = () => {
  
  return (
    
    
    <section className="colum h-[100%]">
      <div className=" h-[5%]">
        <h1 className="pl-7 text-2xl py-0 md:pb-2 lg:text-[1.5vw] text-main font-sans font-bold" >ESTADISTICA</h1>
      </div>
      <div className="row m-0 p-2 pb-0 justify-around">
        {StartCardInfo.first.map((elem, index) => (
          <StartCards 
          key={`StartCardInfo-${index}`}
          title={elem.title} 
          Icon={elem.Icon} 
          cantidad={elem.cantidad} 
          text={elem.text}
          porcentaje={elem.porcentaje}
          signo={elem.signo} />
        ))}
        

      </div>
      <div className="row mx-auto md:p-2 xl:mt-0 w-[100%] md:min-h-[60%]  justify-center items-center">
        <div className=" w-[100%]  p-2">
          <TableStart/>
        </div>
      </div>
    </section>
      
  );
};





















