import { Link } from "react-router-dom";
import { ImExit } from "react-icons/im";
import { sidebarDataSuperAdmin } from "../../data/sidebarSuperAdmin";
import { MenuNavbarAdmin } from "../components/MenuNavbarAdmin";
import { AjustesSuperAdmin } from "../components/AjustesSuperAdmin";

export const SidebarSuperAdmin = () => {
  return (
    <>
      <ul className="pt-5">
        {sidebarDataSuperAdmin.map((elem) => (
          <MenuNavbarAdmin key={elem.id} item={elem}/>
        ))}

        <AjustesSuperAdmin/>      
      </ul>
      
      
      <div className="absolute bottom-10 left-5">
        <Link to="/login" className="side-menu text-xl tooltipstered ">
          <div className="side-menu__icon text-main">
            <ImExit stroke={"main"} />
          </div>
          <div className="side-menu__title text-main">Salir</div>
        </Link>
      </div>
    </>
  );
};
