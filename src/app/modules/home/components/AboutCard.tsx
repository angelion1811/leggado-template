import { About } from "../../../data/about";

interface Props {
  item: About;
}
export const AboutCard = ({ item }: Props) => {
  const { Icon, details, title, secondary } = item;
  return (
    <article
      className="roup mx-14 text-main cursor-default bg-white transition-colors duration-300
                    relative text-center flex-grow-0 flex-shrink basis-[250px] group overflow-visible"
    >

      <div
        className={`${secondary
          ? "bg-homeExt rounded-br-[95px] -mt-12"
          : "bg-main rounded-tl-[95px]"
          } p-0 w-[250px] h-[250px] m-auto text-center block rotate-45 `}
      ></div>
    </article>
  );
};
