import { InfoLife } from "../../../data/InfoLife";
import { TableLife } from "./TableLife";

export const FaithOfLife = () => {
  
  return (
    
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

      <div className="container w-full h-24 flex flex-rows">

        <button className="basis-1/2"><span className="mr-2 lg:mr-20 px-4 py-1 rounded-3xl bg-main text-white text-xs">DAR FE DE VIDA</span></button>
        
        <button className="basis-1/2"><span className="ml-20 md:ml-24 px-5 py-7 rounded-full bg-main text-white text-xs">tuerca</span></button>

      </div>

    </section>
      
  );
};




















