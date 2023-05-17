import { About } from "../../../data/about";

interface Props {
  item: About;
}
export const AboutCard = ({ item }: Props) => {
  const {
     //Icon, 
     //details, 
     //title, 
     secondary 
    } = item;
  return (
    <article
      className="roup mx-14 text-main cursor-default bg-white transition-colors duration-300
                    relative text-center flex-grow-0 flex-shrink basis-[250px] group overflow-visible"
    >

      <div
        className={`${secondary
          ? "bg-homeExt rounded-br-[95px] -mt-12"
          : "bg-main rounded-tl-[95px]"
          } p-0 w-[250px] h-[250px] m-auto text-center flex items-center justify-center rotate-45 relative z-10`}
      >
        <div className={`${secondary ? '-top-1 mb-5' : 'mt-16 top-0'}w-[240px] h-[240px] flex flex-col justify-start items-start`}>
        </div>
      </div>

    </article >
  );
};
