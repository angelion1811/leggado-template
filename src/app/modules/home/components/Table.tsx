/* eslint-disable @typescript-eslint/no-explicit-any */
import { Collapse } from "react-collapse";
import { useFrequentQuestionsCard } from "../hooks/useFrequentQuestionsCard";
import { FaMinus, FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import { TableGeneral } from "./TableGeneral";


interface Props {
  title: string;
  description: string;
  link: string;
  link2: string;
  details1: string;
  details2: string;
  details3: string;
  table: any;
  margin?: boolean;
}
export const Table = ({ title, margin, description, link, link2, details1, details2, details3, table}: Props) => {
  const { collapsed, hanldeCollapsed } = useFrequentQuestionsCard();

  return (
    <div
      onClick={() => hanldeCollapsed()}
      className={`mt-5 rounded-md border-none shadow-lg shadow-sectionoverflow-hidden relative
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
            
            <div className="absolute top-3 right-3 text-[#85878f] text-xl">
              {collapsed ? <FaPlus /> : <FaMinus />}
            </div>
          </button>
        </h2>
      </div>
      <Collapse isOpened={!collapsed}>
        <div>  
          
          <div className="row px-8">
            <div className="col-6">
              <p className="text-main text-xl font-medium w-[80%]">
                Uso<br/>
                <span className="font-normal text-lg">{details1}</span>
              </p>  
              
              <p className="mt-1 text-main text-lg font-medium">
              <Link className="text-[#6BCDCC]" to= {link} target="_blank">leer mas</Link>
              </p>
            </div>
            <div className="col-6">
              <p className="text-main text-xl font-medium ">
                Compartir datos<br/>
                <span className="font-normal text-lg">{details2}
                <Link className="text-[#6BCDCC]" to= {link2} target="_blank">{details3}</Link>
                </span>
                
              </p>
            </div>
          </div>

        </div>
        
        {table.map( (el:any) =><TableGeneral table={el}/>)}
        
      </Collapse>
    </div>
  );
};