import { Collapse } from "react-collapse";
import { useFrequentQuestionsCard } from "../hooks/useFrequentQuestionsCard";
import { FaMinus, FaPlus } from "react-icons/fa";
interface Props {
  title: string;
  details: string;
  margin?: boolean;
}
export const FrequentQuestionsCard = ({ details, title, margin }: Props) => {
  const { collapsed, hanldeCollapsed } = useFrequentQuestionsCard();
  return (
    <div
      onClick={() => hanldeCollapsed()}
      className={`rounded-md border-none shadow-lg shadow-sectionoverflow-hidden relative
      flex flex-col min-w-0 break-words bg-white bg-clip-border ${margin ? "mt-4" : ""
        } animate__animated animate__fadeIn`}
    >
      <div className="border-none mb-[-1px] rounded-full p-0 bg-claroWhite">
        <h2 className="mb-0 text-2xl md:text-5xl">
          <button
            className="pr-11 py-3 px-12 flex items-center w-full text-left text-[#333333] text-base
                font-normal font-ubuntu bg-white relative rounded-[30px] shadow-helpInput cursor-pointer
                 align-middle select-none border border-transparent leading-normal transition-all duration-150"
          >
            <span className={`${!collapsed ? 'text-main opacity-100' : 'opacity-80'} text-base md:text-lg transition-all duration-150 font-semibold`}>{title}</span>
            <div className="absolute top-5 right-7 text-[#85878f] text-xl">
              {collapsed ? <FaPlus /> : <FaMinus />}
            </div>
          </button>
        </h2>
      </div>
      <Collapse isOpened={!collapsed}>
        <div className="mt-3 flex-auto py-5 px-12">
          <p className="opacity-80">{details}</p>
        </div>
      </Collapse>
    </div>
  );
};
