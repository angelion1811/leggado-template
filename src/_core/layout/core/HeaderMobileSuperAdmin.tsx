import { Link } from "react-router-dom";
import { Collapse } from "react-collapse";

import Logo from "../../../assets/media/logo/logo-white.webp";
import { sidebarDataSuperAdminMobile } from "../../data/sidebarSuperAdminMobile";
import { useState } from "react";
import { ImExit } from "react-icons/im";
import { MenuNavbarMobileAdmin } from "../components/MenuNavbarMobileAdmin";
export const HeaderMobileSuperAdmin  = () => {
  const [collapsed, setCollapsed] = useState(true);
  return (
    <div className="mobile-menu border-gray-600 md:hidden bg-main">
      <div className="mobile-menu-bar">
        <Link to="/" className="ml-3 flex mr-auto pl-1 pt-4">
          <img alt="" className="w-36" src={Logo} />
        </Link>
        <a className="pr-3 pt-4" href="javascript:;" onClick={() => setCollapsed((prev) => !prev)}>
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
        <ul className="py-5 border-t border-gray-600 bg-white">
          {sidebarDataSuperAdminMobile.map((elem) => (
            <MenuNavbarMobileAdmin
              key={elem.id}
              item={elem}
              click={() => setCollapsed(true)}
            />
          ))}
          <li className="max-w-7xl w-full mx-auto ">
            <Link
              to="/login"
              className="px-5 sm:px-10 h-12 flex items-center text-white no-underline bg-transparent text-2xl"
            >
              <div>
                <ImExit stroke={"white"} className="text-main"/>
              </div>
              <div className="w-full ml-3 flex items-center text-main">Salir</div>
            </Link>
          </li>
        </ul>
      </Collapse>
    </div>
  );
};
