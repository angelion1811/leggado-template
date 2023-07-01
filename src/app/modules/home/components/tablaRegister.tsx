import { Collapse } from "react-collapse";
import { useFrequentQuestionsCard } from "../hooks/useFrequentQuestionsCard";
import { FaMinus, FaPlus } from "react-icons/fa";

interface Props {
  title: string;
  details: string;
  margin?: boolean;
}
export const TableRegister = ({ title, margin, details}: Props) => {
  const { collapsed, hanldeCollapsed } = useFrequentQuestionsCard();
  return (
    <div
      onClick={() => hanldeCollapsed()}
      className={`rounded-md border-none shadow-lg shadow-sectionoverflow-hidden relative
      flex flex-col min-w-0 break-words bg-gray-300 mt-3 bg-clip-border ${margin ? "mt-4" : ""
        } animate__animated animate__fadeIn`}
    >
      <div className="border-none mb-[-1px] rounded-full p-0 bg-claroWhite">
        <h2 className=" mb-4 text-2xl md:text-5xl shadow-md">
          <button
            className={`pr-11 py-3 px-12 flex w-full `}
          >
            <span className={`${!collapsed ? 'text-main ' : 'text-main'}   font-bold text-[4.5vw] md:text-[1.6vw] w-[80%] text-left`}>{title}</span>
            
            <div className="absolute top-[40%] md:top-5 right-7 md:right-7 text-black text-[4vw] md:text-[1vw]">
              {collapsed ? <FaPlus /> : <FaMinus />}
            </div>
            
          </button>
        </h2>
      </div>
      <Collapse isOpened={!collapsed}>
        <div className="">  
            <p className="text-gray-500 text-[4.5vw] md:text-[1.2vw] flex aling-left p-5 text-gray-300">
              {details}
            </p>
          </div>
      </Collapse>
    </div>
  );
};