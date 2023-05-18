import { useTranslation } from "react-i18next";

export const ContacUsInfo = () => {

  const {t} = useTranslation("ContacUsInfo")

  return (
    <div className="flex-grow-0 flex-shrink-0 basis-full lg:basis-1/3 max-w-full lg:max-w-1/3 py-7 px-12 block bg-section bg-no-repeat bg-center">
      <div className="text-center flex flex-col h-full justify-between items-center text">
        <div>
          <h2 className="text-2xl text-main font-semibold mb-8">
            {t("title")}
          </h2>
          <div className="flex justify-center">
            <p className="text-gray-700 opacity-80 max-w-[250px] text-center">
              {t("paragraph1")}
            </p>
          </div>
        </div>
        <div className="mb-8 text-center">
          <p className="text-gray-700 opacity-80 max-w-[250px] mb-6">
            {t("paragraph2")}
          </p>

          <a
            href="mailto:angel@leggado.es"
            className="text-2xl font-semibold text-main opacity-80"
          >
            angel@leggado.es
          </a>
        </div>
      </div>
    </div>
  );
};
