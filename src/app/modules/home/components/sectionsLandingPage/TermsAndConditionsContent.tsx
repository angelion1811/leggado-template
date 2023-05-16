import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const TermsConditionsContent = () => {
  
  const {t} = useTranslation("TermsCinditions")
  
  return (
    <section className="pb-14 pt-6 block bg-white">
      <div className="container mx-auto px-[5px]">
        <div className="row">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16 pb-8">
              {t('title1')}
            </h2>
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16 pb-8">
              {t('title2')}
            </h2>
            <ul>
              {
                /*// esto para las 
            <h2 className="text-main font-bold text-2xl mb-4">Si tienes...</h2>
                
              InformativeThreeData.map((elem) => (
                <li key={elem.text} className="text-white font-medium text-lg mb-2 flex items-center justify-start">
                  <span className="h-3 w-3 bg-home block mr-2 absolute -left-4" />
                  {elem.text}
                </li>
              ))
                //*/
              }
            </ul>
            <p className="text-main text-lg font-medium mt-8 text-justify">
            {t('title2_Paragraph1/1')} <Link to= "angel@leggado.es">angel@leggado.es</Link> {t("title2_Paragraph1/2")}
            </p>
          </div>
        </div>
        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t('title3')}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t('title3_Paragraph1')}
            </p>

            <p className="text-main text-lg font-medium mt-8">
              {t('title3_Paragraph2')}
            </p>

            <p className="text-main text-lg font-medium mt-8">
              {t('title3_Paragraph3')}
            </p>

            <p className="text-main text-lg font-medium mt-8">
              {t('title3_Paragraph4')}
            </p>

            <p className="text-main text-lg font-medium mt-8">
              {t('title3_Paragraph5')}
            </p>

            <p className="text-main text-lg font-medium mt-8">
              {t('title3_Paragraph6')} <Link to="#">política de cookies.</Link>
            </p>

          </div>
        </div>
        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t("title4")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("title4_Paragraph1")}
            </p>

          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title5")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("title5_Paragraph1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("title5_Paragraph2")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t("title6")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("title6_Paragraph1/1")} <Link to = "angel@leggado.es">angel@leggado.es</Link> {t("title6_Paragraph1/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("title6_Paragraph2/1")} <Link to="#">Agencia de Protección de Datos</Link>{t("title6_Paragraph2/2")}
            </p>
          </div>
        </div>

      </div>
    </section>
  );

};
