import { StartCards } from "./StartCards";
import { StartCardInfo } from "../../../data/StartCardInfo";
import { TableStart } from "./TablaStart";

export const Start = () => {
  
  return (
    
    
    <section className="colum h-[100%] bg-[red]">
      <div className="bg-[orange] h-[5%]">
        <h1>ti</h1>
      </div>
      <div className="row m-0 p-2 bg-[yellow] justify-around sm:h-[20%]">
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
      <div className="row m-0 p-2 min-h-[70%] bg-[green] justify-center items-center">
        <div className="bg-[red] p-2">
          asdfasd
        </div>
      </div>
    </section>
      
  );
};





















