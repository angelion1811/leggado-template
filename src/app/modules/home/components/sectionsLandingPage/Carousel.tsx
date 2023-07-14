import { TitleSection } from "../TitleSection";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";
import { useState } from "react";
import { CarouselData } from "../../../../data/carousel";
import { CarouselCard } from "../CarouselCard";
import { useTranslation } from "react-i18next";

export const SectionCarousel = () => {
  const {t} = useTranslation("Carousel")
  const [selected, setSelected] = useState(0);
  return (
    <section className="py-28 block bg-white">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 text-center">
              <TitleSection
                title="Otros clientes (aún vivos) que ya"
                secondary
              />
              <TitleSection title={t("title1/1")} secondary />
              <TitleSection title={t("title1/2")} secondary />
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-0 lg:px-5 xl:max-w-[1200px]">
        <div className="row justify-center">
          <div className="col col-12 px-0 lg:px-4">
            <Carousel
              showArrows={false}
              infiniteLoop={true}
              showThumbs={false}
              showStatus={false}
              autoPlay={false}
              centerMode={true}
              centerSlidePercentage={75}
              onChange={(index) => setSelected(index)}
            >
              {CarouselData.map((elem, index) => (
                <CarouselCard
                  item={elem}
                  selected={index === selected}
                  key={index}
                />
              ))}
            </Carousel>
          </div>
        </div>
      </div>
    </section >
  );
};
