import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const  LegalWarningContent = () => {
  
  const {t} = useTranslation("LegalWarningContent")
  const angel = <span className= "font-bold"> Ángel Seisdedos Gavira</span>,
        pagina = <span className= "font-bold"> Leggado.digital</span>,
        usuario = <span className= "font-bold">  Usuario</span>;   
  
  return (
    <section className="pb-14 pt-6 block bg-white">
      <div className="container mx-auto px-[5px]">
        <div className="row">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16 pb-8">
              {t("title1")}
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
              {t("section1.Paragraph1/1")} {angel}{t("section1.Paragraph1/2")} {pagina}{t("section1.Paragraph1/3")} {pagina}{t("section1.Paragraph1/4")} <Link to="angel@leggado.es">angel@leggado.es</Link>{t("section1.Paragraph1/5")} {pagina}{t("section1.Paragraph1/6")}
              </p>
          </div>
        </div>
        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t("title2")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
            {t("section2.Paragraph1/1")} {pagina}{t("section2.Paragraph1/2")} {pagina}{t("section2.Paragraph1/3")} {usuario}{t("section2.Paragraph1/4")} {pagina}{t("section2.Paragraph1/5")} {angel}{t("section2.Paragraph1/6")} {usuario}{t("section2.Paragraph1/7")} {usuario}{t("section2.Paragraph1/8")} {pagina}
            </p>

            <p className="text-main text-lg font-medium mt-8">
            {t("section2.Paragraph2/1")} {pagina}, {angel}{t("section2.Paragraph2/2")} {usuario}{t("section2.Paragraph2/3")} {angel}{t("section2.Paragraph2/4")}
            </p>

            <p className="text-main text-lg font-medium mt-8">
            {t("section2.Paragraph3/1")} {usuario}{t("section2.Paragraph3/2")} {pagina}{t("section2.Paragraph3/3")} {pagina}{t("section2.Paragraph3/4")} {usuario}{t("section2.Paragraph3/5")} {angel}{t("section2.Paragraph3/6")} {usuario}{t("section2.Paragraph3/7")}
            </p>
            
            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <p>
                <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
                {t("section2.list1/1")}{angel} que lo ques{t("section2.list1/2")}
              </p>
            </li>

            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <p>
                <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
                {t("section2.list2/1")}{angel}{t("section2.list2/2")}
              </p> 
            </li>

            <p className="text-main text-lg font-medium mt-8 pb-8">
              {t("section2.Paragraph4")}
            </p>

          </div>
        </div>
        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
            {t("title3")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("Paragraph3")}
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
              {t("section4.Paragraph4/3")}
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
          </div>
        </div>
        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t("title5")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("Paragraph5")}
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
              {t("Paragraph8")} 
            </p>
          </div>
        </div>
        <div className="row pb-48">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t("title9")} 
            </h2>
            <p className="text-main text-lg font-medium mt-8 pb-48">
              {t("Paragraph9")} 
            </p>
          </div>
        </div>
      </div>
    </section>
  );

};
