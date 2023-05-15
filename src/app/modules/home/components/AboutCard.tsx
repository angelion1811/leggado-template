import { About } from "../../../data/about";

interface Props {
  item: About;
}
export const AboutCard = ({ item }: Props) => {
  const {
     //Icon, 
     details, 
     title, 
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
          } p-0 w-[250px] h-[250px] m-auto text-center block rotate-45 relative z-10`}
      >
      </div>
      <div className={`${secondary ? '-top-1' : 'top-12'} z-20 absolute px-5 w-[250px] h-[250px]`}>
        <h2 className="text-white font-bold">{title}</h2>
        <p className="text-white text-xs text-center mt-1">{details}</p>
      </div>
    </article >
  );
};
