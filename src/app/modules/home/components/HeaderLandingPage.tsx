import { Link } from 'react-router-dom';
import { GiHamburgerMenu } from 'react-icons/gi'
import { NavarData } from "../../../data/navbar";
import { LinkHeaderLandingPage } from "./LinkHeaderLandingPage";
import { useTranslation } from "react-i18next";
import Logo from '../../../../assets/media/logo/Leggado-logoasul.png'
import { NavarDespacho } from '../../../data/navbarDespacho';
export const HeaderLandingPage = () => {

  const {t} = useTranslation("HeaderLanding")

  const routes = window.location.pathname;

  return (
    <header className="fixed top-0 left-0 w-full z-[9999] bg-white shadow-header block">
      <div className="bg-transparent">
        <div className="container mx-auto pr-[15px] pl-[15px]">
          <nav className="p-0 xl:flex-row xl:justify-start xl:flex-nowrap relative flex items-center justify-between">
            <Link to="" className="block text-3xl leading-none">
              <img src={Logo} alt="" className='max-h-[50px]' />
            </Link>
            <div className="lg:flex basis-auto flex-grow items-center hidden">
              <ul className="xl:flex-row ml-auto flex pl-0 mb-0 list-none">
                {routes.indexOf("Despacho") >= 0
                  ? NavarDespacho.map(({ id, title, url }) => (
                      <LinkHeaderLandingPage key={id} title={t(title)} url={url} />)) 
                  : NavarData.map(({ id, title, url }) => (
                      <LinkHeaderLandingPage key={id} title={t(title)} url={url} />)) }
              </ul>
              <div>
                <Link to='/register' className="ml-[30px] py-[9px] px-[29px] bg-transparent font-semibold rounded-full
                transition-all duration-300 text-base cursor-pointer overflow-visible border border-gray-800 text-gray-800 opacity-80">{t("check in")}</Link>
              </div>
            </div>
            <button className='relative inline-block py-5 px-[25px] text-2xl lg:hidden text-gray-800 outline-none'>
              <GiHamburgerMenu size="32px" />
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};
