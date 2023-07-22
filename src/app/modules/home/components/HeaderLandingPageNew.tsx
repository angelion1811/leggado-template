import { Link } from 'react-router-dom';

import { Collapse } from "react-collapse";
import { useState } from "react";
import { MenuMobileLandingPage } from '../../../../_core/layout/components/MenuMobileLandingPage';

import { GiHamburgerMenu } from 'react-icons/gi'
import { LinkHeaderLandingPage } from "./LinkHeaderLandingPage";
import { useTranslation } from "react-i18next";
import Logo from '../../../../assets/media/logo/Leggado-logoasul.png'
import { NavarAlone } from '../../../data/navbarAlone';

export const  HeaderLandingPageNew = () => {

  
  
  const [collapsed, setCollapsed] = useState(true);

  const {t} = useTranslation("HeaderLanding")

  return (
    <header className="fixed top-0 left-0 w-full z-[9999] bg-white shadow-header block">
      <div className="bg-transparent">
        <div className="container mx-auto pr-[15px] pl-[15px]">
          <nav className="p-0 xl:flex-row xl:justify-start xl:flex-nowrap relative flex items-center justify-between">
            <Link to="/" className="block text-3xl leading-none">
              <img src={Logo} alt="" className='max-h-[50px]' />
            </Link>
            <div className="lg:flex basis-auto flex-grow items-center hidden">
              <ul className="xl:flex-row ml-auto flex pl-0 mb-0 list-none">
                {NavarAlone.map(({ id, title, url }) => (
                  <LinkHeaderLandingPage key={id} title={t(title)} url={url} />
                ))}
              </ul>
              <div>
                <Link to='/register' className="ml-[30px] py-[9px] px-[29px] bg-transparent font-semibold rounded-full
                transition-all duration-300 text-lg cursor-pointer overflow-visible border border-gray-800 text-gray-800 opacity-80 inline-block">{t("check in")}</Link>
              </div>
            </div>
            <button className='relative inline-block py-5 px-[25px] text-2xl lg:hidden text-gray-800 outline-none'
            onClick={() => setCollapsed((prev) => !prev)}>
              <GiHamburgerMenu size="32px" />
            </button>
          </nav>
          <Collapse isOpened={!collapsed}>
              <ul className="py-5 border-t border-gray-600">
                {NavarAlone.map(({ id, title, url }) => (
                  <MenuMobileLandingPage
                    key={id} 
                    title={t(title)} 
                    url={url}
                    click={() => setCollapsed(true)}
                  />
                ))}
                <li className="max-w-7xl w-full mx-auto">
                  <Link
                    to='/register'
                    className="px-5 sm:px-10 h-12 flex items-center no-underline bg-transparent text-gray-800 opacity-80 text-lg"
                  >
                    <div className="w-full ml-3 flex items-center">{t("check in")}</div>
                  </Link>
                </li>
              </ul>
              
            </Collapse>
        </div>
        
      </div>
    </header>
  );
};
