import { TablePayments } from "./TablePayments";
import {useState} from "react"

export const Payments = () => {
  
  const [query, setquery] = useState ("")
  const [cant, setcant] = useState ("5")

  return (
    
    <section className="p-5 rounded-none">
        
        <div className="bg-white rounded-3xl drop-shadow-2xl">
          <div className="mb-5 pt-3 flex flex-wrap justify-between">
            <h1 className="ml-10 text-base xl:text-2xl font-bold text-main">Pagos</h1>
            <button className="w-20 mr-10 bg-main rounded-xl text-white text-lg">Añadir +</button>
          </div>

          <div className=" mt-3 mx-5 flex flex-wrap justify-between">
            <div className="flex">
              <label className="text-main text-base">Mostar</label>
              <select id="cant" className="ml-2 border border-slate-300 outline-none"
              onChange={(e) => setcant(e.target.value)}>
                <option>5</option>
                <option>10</option>
              </select>
            </div>
            <div className="flex">
              <label className="text-main text-base">Buscar: </label>
              <input id="search" type="search" className="ml-2 border border-slate-300 rounded-lg outline-none" 
              onChange={(e) => setquery(e.target.value)}
              />
            </div>
          </div> 

          <div className="h-[435px]">
            <TablePayments cant = {cant} search={query} />
          </div>
        </div>


    </section>
      
  );
};




















