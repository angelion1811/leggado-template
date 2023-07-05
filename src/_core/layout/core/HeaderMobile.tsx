import { Link } from "react-router-dom";
import { Collapse } from "react-collapse";

import Logo from "../../../assets/media/logo/logo-white.webp";
import { sidebarData } from "../../data/sidebar";
import { useState } from "react";
import { MenuNavbarMobile } from "../components/MenuNavbarMobile";
import { ImExit } from "react-icons/im";
export const HeaderMobile = () => {
  const [collapsed, setCollapsed] = useState(true);
  return (
    <div className="mobile-menu border-gray-600 md:hidden">
      <div className="mobile-menu-bar">
        <Link to="" className="flex mr-auto">
          <img alt="" className="w-36" src={Logo} />
        </Link>
        <a href="javascript:;" onClick={() => setCollapsed((prev) => !prev)}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="feather feather-bar-chart-2 w-8 h-8 text-white transform -rotate-90"
          >
            <line x1={18} y1={20} x2={18} y2={10} />
            <line x1={12} y1={20} x2={12} y2={4} />
            <line x1={6} y1={20} x2={6} y2={14} />
          </svg>{" "}
        </a>
      </div>
      <Collapse isOpened={!collapsed}>
        <ul className="py-5 border-t border-gray-600">
          {sidebarData.map((elem) => (
            <MenuNavbarMobile
              key={elem.id}
              item={elem}
              click={() => setCollapsed(true)}
            />
          ))}
          <li className="max-w-7xl w-full mx-auto">
            <Link to="/salir" className="py-1 px-3 block rounded-full tooltipstered bg-white mx-3 mb-8">
              <div className="text-main text-lg font-semibold">Generar voluntades</div>
            </Link>
            <Link
              to="/salir"
              className="px-5 sm:px-10 h-12 flex items-center text-white no-underline bg-transparent text-2xl"
            >
              <div>
                <ImExit stroke={"white"} />
              </div>
              <div className="w-full ml-3 flex items-center">Salir</div>
            </Link>
          </li>
        </ul>
      </Collapse>
    </div>
  );
};
