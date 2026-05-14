import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const TermsConditionsContent = () => {
  
  const {t} = useTranslation("TermsAndConditions")
  
  return (
    <section className="pb-14 pt-6 block bg-white">
      <div className="container mx-auto px-[5px]">
        <div className="row">
          <div className="col md:col-12">
            
            <p className="text-main text-lg font-medium mt-8 text-justify">
              <i>{t("title-Paragraph1")}</i>
            </p>

            <p className="text-main text-lg font-medium mt-8 text-justify">
            {t("title-Paragraph2")}
            </p>
            
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16 pb-8">
              {t('title1')}
            </h2>

            <p className="text-main text-lg font-medium mt-8 text-justify">
            {t("section1.Paragraph1/1")}
            </p>

            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
              {t("section1.li1")}
            </li>
            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
              {t("section1.li2")}
            </li>
            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
              {t("section1.li3")}
            </li>
            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <p>
                <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
                {t("section1.li4")} <Link to="angel@leggado.es"> angel@leggado.es</Link>
              </p>
            </li>

            <p className="text-main text-lg font-medium mt-8 text-justify">
            {t("section1.Paragraph1/2")}
            </p>
            
            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
              {t("section1.li5")}
            </li>
            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
              {t("section1.li6")}
            </li>

          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t("title2")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
            {t("section2.Paragraph2/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
            {t("section2.Paragraph2/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
            {t("section2.Paragraph2/3")}
            </p>

          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title3")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("section3.Paragraph3/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section3.Paragraph3/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section3.Paragraph3/3")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section3.Paragraph3/4")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t("title4")}
            </h2>

            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/3")} <Link to="#">Aviso Legal.</Link>
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/4")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/5")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/6")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/7")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/8")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/9")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/10")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/11")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/12")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/13")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/14")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/15")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section4.Paragraph4/16")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title5")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section5.Paragraph5/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section5.Paragraph5/2")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title6")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("Paragraph6")}
            </p>
          </div>
        </div>
        
        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title7")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("Paragraph7")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title8")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section8.Paragraph8/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section8.Paragraph8/2")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title9")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("Paragraph9")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title10")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section10.Paragraph10/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section10.Paragraph10/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section10.Paragraph10/3")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section10.Paragraph10/4")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section10.Paragraph10/5")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title11")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section11.Paragraph11/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section11.Paragraph11/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section11.Paragraph11/3")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title12")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section12.Paragraph12/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section12.Paragraph12/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section12.Paragraph12/3")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section12.Paragraph12/4")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section12.Paragraph12/5")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section12.Paragraph12/6")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title13")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("Paragraph13")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title14")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("Paragraph14")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title15")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section15.Paragraph15/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section15.Paragraph15/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section15.Paragraph15/3")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section15.Paragraph15/4")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title16")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section16.Paragraph16/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section16.Paragraph16/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section16.Paragraph16/3")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section16.Paragraph16/4")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section16.Paragraph16/5")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title17")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section17.Paragraph17/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section17.Paragraph17/2")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title18")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section18.Paragraph18/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section18.Paragraph18/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section18.Paragraph18/3")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title19")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section19.Paragraph19/1")}
            </p>

            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
              {t("section19.li1")}
            </li>
            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
              {t("section19.li2")}
            </li>
            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
              {t("section19.li3")}
            </li>

            <p className="text-main text-lg font-medium mt-8">
              {t("section19.Paragraph19/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section19.Paragraph19/3")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title20")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section20.Paragraph20/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section20.Paragraph20/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section20.Paragraph20/3")}<Link to="#">Declaración de privacidad</Link>{t("section20.Paragraph20/4")}<Link to="#">Política de cookies</Link>
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title21")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section21.Paragraph21/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section21.Paragraph21/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section21.Paragraph21/3")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title22")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("Paragraph22")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title23")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("Paragraph23")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title24")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("Paragraph24")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title25")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("Paragraph25")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title26")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section26.Paragraph26/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section26.Paragraph26/2")}
            </p>
          </div>
        </div>
        
        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title27")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("Paragraph27")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title28")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section28.Paragraph28/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section28.Paragraph28/2")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title29")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section29.Paragraph29/1")}<Link to="#">declaración de privacidad</Link>{t("section29.Paragraph29/2")}<Link to="#">política de cookies</Link>{t("section29.Paragraph29/3")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title30")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section30.Paragraph30/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section30.Paragraph30/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section30.Paragraph30/3")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section30.Paragraph30/4")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section30.Paragraph30/5")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title31")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section31.Paragraph31/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section31.Paragraph31/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section31.Paragraph31/3")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section31.Paragraph31/4")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title32")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section32.Paragraph32/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section32.Paragraph32/2")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title33")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section33.Paragraph33/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section33.Paragraph33/2")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section33.Paragraph33/3")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title34")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section34.Paragraph34/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section34.Paragraph34/2")}
            </p>
          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
                {t("title35")}
            </h2>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("Paragraph35")}
            </p>
          </div>
        </div>

      </div>
    </section>
  );

};
