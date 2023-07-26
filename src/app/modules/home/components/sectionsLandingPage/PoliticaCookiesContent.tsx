import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { Table } from "../Table";
import { TableV2 } from "../tabla2";
import { InfoTable } from "../../../../data/infoTable";
import { InfoTableV2 } from "../../../../data/infoTabeV2";

export const PoliticaCookiesContent = () => {
  const {t} = useTranslation("PoliticaCookies")
  
  return (
    <section className="pb-14 pt-6 block bg-[white]">
      <div className="container mx-auto px-[5px]">
        <div className="row">
          <div className="col md:col-12">
            <p className="text-main text-lg font-medium mt-8 text-justify">
            {t('Paragraph')}
            </p>
          </div>
        </div>
        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t('title1')}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t('title1_Paragraph1/1')} <Link to = "https://leggado.digital" >https://leggado.digital</Link> {t('title1_Paragraph1/2')}
            </p>

            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t('title2')}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t('title2_Paragraph1')}
            </p>

            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t('title3')}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t('title3_Paragraph1')}
            </p>

            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t('title4')}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t('title4_Paragraph1')}
            </p>

          </div>
        </div>
        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t("title5")}
            </h2>
            <h2 className="text-2x1 font-bold transition-all duration-300 text-main pt-16">
              {t("section5.title5-1")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("section5.Paragraph5-1")}
            </p>

            <h2 className="text-2x1 font-bold transition-all duration-300 text-main pt-16">
              {t("section5.title5-2")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("section5.Paragraph5-2")}
            </p>

            <h2 className="text-2x1 font-bold transition-all duration-300 text-main pt-16">
              {t("section5.title5-3")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("section5.Paragraph5-3/1")}<Link to= "https://leggado.digital" >https://leggado.digital</Link>{t("section5.Paragraph5-3/2")}
            </p>
            
            <h2 className="text-2x1 font-bold transition-all duration-300 text-main pt-16">
              {t("section5.title5-4")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("section5.Paragraph5-4/1")}
            </p>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section5.Paragraph5-4/2")}
            </p>

            <h2 className="text-2x1 font-bold transition-all duration-300 text-main pt-16">
              {t("section5.title5-5")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("section5.Paragraph5-5/1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("section5.Paragraph5-5/2")}
            </p>

          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t("title6")}
            </h2>
            
            {
            InfoTable.map(elem => (
              <Table title = {elem.title} description= {elem.description} link = {elem.link} link2 = {elem.link2}  details1 = {elem.details1} details2 = {elem.details2} details3 = {elem.details3}  table = {elem.table}/>
            ))
          }

          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t("title7")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("title7_Paragraph1")}
            </p>
            <h2 className="text-2xl font-bold transition-all duration-300 text-main pt-16">
              {t("title7-1")}
            </h2>
            {
            InfoTableV2.map(elem => (
              <TableV2 title = {elem.title} description= {elem.description} details = {elem.details}/>
            ))
          }

          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t("title8")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("title8_Paragraph1")}
            </p>
            <p className="text-main text-lg font-medium mt-8">
              {t("title8_Paragraph2")}
            </p>

          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t("title9")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("title9_Paragraph1")}
            </p>

            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
              {t("section9.li1")}
            </li>
            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
              {t("section9.li2")}
            </li>
            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
              {t("section9.li3")}
            </li>
            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
              {t("section9.li4")}
            </li>
            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
              {t("section9.li5")}
            </li>
            <li className="ml-7 text-main font-medium text-lg mb-2 flex items-center justify-start mt-8">
              <span className="h-3 w-3 bg-home block mr-2 absolute left-4" />
              {t("section9.li6")}
            </li>

            
            <p className="text-main text-lg font-medium mt-8">
              {t("title9_Paragraph2")}
            </p>

          </div>
        </div>

        <div className="row ">
          <div className="col md:col-12">
            <h2 className="text-3xl font-bold transition-all duration-300 text-main pt-16">
              {t("title10")}
            </h2>
            <p className="text-main text-lg font-medium mt-8">
              {t("title10_Paragraph1")}
            </p>
            
            <p className="text-main text-lg font-medium mt-8">
              {t("section10.1")}
            </p>
            <p className="text-main text-lg font-medium">
              {t("section10.2")}
            </p>
            <p className="text-main text-lg font-medium">
              {t("section10.3")}
            </p>
            <p className="text-main text-lg font-medium">
              {t("section10.4")} <Link to = "https://leggado.digital">https://leggado.digital</Link> 
            </p>
            <p className="text-main text-lg font-medium">
              {t("section10.5")}
            </p>
            <p className="text-main text-lg font-medium">
              {t("section10.6")}
            </p>

            <p className="text-main text-lg font-medium mt-8">
              {t("title10_Paragraph2")} <Link to = "cookiedatabase.org" >cookiedatabase.org</Link>
              {t("title10_Paragraph3")} 
            </p>

          </div>
        </div>

        
      </div>
    </section>
  );

};
