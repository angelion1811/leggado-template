import { Collapse } from "react-collapse";
import { useFrequentQuestionsCard } from "../hooks/useFrequentQuestionsCard";
import { FaMinus, FaPlus } from "react-icons/fa";

interface Props {
  title: string;
  description: string;
  details: string;
  margin?: boolean;
}
export const TableV2  = ({ title, margin, description, details}: Props) => {
  const { collapsed, hanldeCollapsed } = useFrequentQuestionsCard();
  return (
    <div
      onClick={() => hanldeCollapsed()}
      className={`rounded-md border-none shadow-lg shadow-sectionoverflow-hidden relative
      flex flex-col min-w-0 break-words bg-white bg-clip-border ${margin ? "mt-4" : ""
        } animate__animated animate__fadeIn`}
    >
      <div className="border-none mb-[-1px] rounded-full p-0 bg-claroWhite">
        <h2 className="mb-4 text-2xl md:text-5xl shadow-md">
          <button
            className={`pr-11 py-3 px-12 flex w-full `}
          >
            <span className={`${!collapsed ? 'text-red-400 ' : 'text-main'} text-lg w-[408px] text-left`}>{title}</span>
            <span className={`${!collapsed ? 'text-red-400 ' : 'text-white'} text-lg w-2/3 text-right`}>{description}</span>
            
            <div className="absolute top-5 right-7 text-[#85878f] text-xl">
              {collapsed ? <FaPlus /> : <FaMinus />}
            </div>
          </button>
        </h2>
      </div>
      <Collapse isOpened={!collapsed}>
        <div className="">  
            <p className="text-main text-lg flex aling-left p-5 text-gray-300">
              {details}
            </p>
          </div>
      </Collapse>
    </div>
  );
};