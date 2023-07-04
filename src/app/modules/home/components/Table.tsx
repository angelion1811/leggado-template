/* eslint-disable @typescript-eslint/no-explicit-any */
import { Collapse } from "react-collapse";
import { useFrequentQuestionsCard } from "../hooks/useFrequentQuestionsCard";
import { FaMinus, FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";

import { InfTable } from "./infoTable";

interface Props {
  title: string;
  subtitle: string;
  description: string;
  link: string;
  details: string;
  table: any;
  margin?: boolean;
}
export const Table = ({ title, subtitle, margin, description, link, details, table}: Props) => {
  const { collapsed, hanldeCollapsed } = useFrequentQuestionsCard();
  return (
    <div
      onClick={() => hanldeCollapsed()}
      className={`rounded-md border-none shadow-lg shadow-sectionoverflow-hidden relative
      flex flex-col min-w-0 break-words bg-white bg-clip-border ${margin ? "mt-4" : ""
        } animate__animated animate__fadeIn`}
    >
      <div className="border-none mb-[-1px] rounded-full p-0 bg-White">
        <h2 className="mb-4 text-2xl md:text-5xl shadow-md">
          <button
            className={` ${!collapsed ? 'bg-[#6BCDCC]' : ``}  mr-1 py-3 px-12 flex w-full justify-between`}
          >
            <span className={`${!collapsed ? 'text-white ' : 'text-main'} text-[3.3vw] sm:text-[1.5vw] md:text-[1.2vw] font-bold text-left`}>{title}</span>
            <span className={`${!collapsed ? 'text-white ' : 'text-main'} text-[2.7vw] sm:text-[1.6vw] md:text-[1.2vw] font-bold text-right`}>{description}</span>
            
            <div className="absolute top-[25%] right-3 text-[#85878f] text-xl">
              {collapsed ? <FaPlus /> : <FaMinus />}
            </div>
          </button>
        </h2>
      </div>
      <Collapse isOpened={!collapsed}>
        <div>  
          
          <div className="grid grid-cols-2 m-5 mb-0">
            <p className="text-main text-xl font-medium ">
              Uso
            </p>
            
            <p className="text-main text-xl font-medium ">
              {subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 m-5 mt-0 pb-10">
            <p className="text-main text-lg font-medium ">
              <Link className="text-[#6BCDCC]" to= {link}>leer mas</Link>
            </p>
          
            <p className="text-main text-lg font-medium">
              {details}
            </p>
          </div>
        </div>
        <h2 className="bg-[#6BCDCC] text-main text-lg font-medium text-center text-white">Funcional</h2>
        <div>
          <table className="container mx-auto m-0 table-fixed border border-blue-500">
            
            <thead>  
              <tr>            
                <th className="bg-slate-100 border-4 border-[#37C2EC] text-main text-lg font-medium">Nombre</th>
                <th className="bg-slate-100 border-4 border-[#37C2EC] text-main text-lg font-medium">Caducidad</th>
                <th className="bg-slate-100 border-4 border-[#37C2EC] text-main text-lg font-medium">Funcion</th>
              </tr>  
            </thead>  
            <tbody>
              {table.map( (el:any) =><InfTable table={el}/>)}
            </tbody>
          </table>
        </div>
        
      </Collapse>
    </div>
  );
};