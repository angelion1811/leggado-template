import { AboutData } from "../../../../data/about";
import { AboutCard } from "../AboutCard";
import { TitleSection } from "../TitleSection";
import { useTranslation } from "react-i18next";

export const SectionAbout = () => {

  const {t} = useTranslation("About")

  return (
    <section className="py-32 block bg-white">
      <div className="container mx-auto px-[15px]">
        <div className="row justify-center">
          <div className="col lg:col-10">
            <div className="mb-14 -mt-4 text-center">
              <TitleSection title={t("title")} />
              <p className="mt-5 text-base text-main opacity-80">
                {t("paragraph1/1")}
              </p>
              <p className="text-base text-main opacity-80">
              {t("paragraph1/2")}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="row px-0 my-16 justify-center">
        <div className="col lg:col-12 flex flex-wrap justify-center xl:max-w-[1600px]">
          {AboutData.map((elem) => (
            <AboutCard key={elem.title} item={elem} />
          ))}
        </div>
      </div>
    </section>
  );
};
