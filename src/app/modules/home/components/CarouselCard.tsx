import { FaStar } from "react-icons/fa";
import { Carousel } from "../../../data/carousel";
import { useTranslation } from "react-i18next";

interface Props {
  item: Carousel;
  selected: boolean;
}
export const CarouselCard = ({ item, selected }: Props) => {
  const {t} = useTranslation("Carousel");

  const { note, url, user } = item;
  return (
    <div
      className={`flex justify-center items-center flex-col mb-8 ${selected ? "scale-y-100" : "scale-y-75 opacity-0 xl:opacity-100"
        } transition-all duration-300`}
    >
      <div className="w-[9.5rem] h-[9.5rem] lg:w-28 lg:h-28 bg-main rounded-full p-4 shadow-md shadow-main translate-y-20">
        <img className="w-32 h-32 lg:w-36 lg:h-20 p-2 bg-white rounded-full" src={url} />
      </div>
      <div className="bg-white shadow-header rounded-3xl px-4 lg:px-16 pt-24 pb-16">
        <div className={`flex mb-4 ${selected ? "text-xl lg:text-xl" : "text-xl"}`}>
          <FaStar class="fill-yellow-500" />
          <FaStar class="fill-yellow-500 ml-2" />
          <FaStar class="fill-yellow-500 ml-2" />
          <FaStar class="fill-yellow-500 ml-2" />
          <FaStar class="fill-yellow-500 ml-2" />
        </div>
        <h2 className={`flex mb-4 ${selected ? "text-xl lg:text-xl" : "text-xl"} text-left font-bold`}>{t(user)}</h2>
        <p className={`max-w-[450px] opacity-80 text-gray-700 text-justify ${selected ? "text-xl lg:text-sm" : "text-sm"}`}>
          {t(note)}
        </p>
      </div>
    </div>
  );
};
