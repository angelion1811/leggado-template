import { TableUsers } from "./TableUsers";
import {useState} from "react"

export const Users = () => {
  
  const [query, setquery] = useState ("")
  const [cant, setcant] = useState ("5")

  return (
    
    <section className="box-container w-full h-full md:h-[567px] rounded-none">
        
        <div className="container mx-auto mt-8 mb-5 w-[100%] h-[95%] lg:w-[95%]  bg-white rounded-3xl drop-shadow-2xl bg-white ">
          <div className="mb-5 pt-3 flex flex-wrap justify-between">
            <h1 className="ml-10 text-2xl font-bold text-main">Usuarios</h1>
            
            <div className="flex">
              <button className="w-52 mr-1 bg-main rounded-xl text-white text-lg">Ver fe de vida caducada</button>
              <button className="w-20 mr-10 bg-main rounded-xl text-white text-lg">Añadir +</button>
            </div>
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

          <div className="box-content w-[100%] h-[435px]">
            <TableUsers cant = {cant} search={query} />
          </div>
        </div>


    </section>
      
  );
};




















