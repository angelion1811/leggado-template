import { Link } from "react-router-dom";
import { ImExit } from "react-icons/im";
import { sidebarDataAdmin } from "../../data/sidebarAdmin";
import { MenuNavbarAdmin } from "../components/MenuNavbarAdmin";
import { AjustesAdmin } from "../components/AjustesAdmin";

export const SidebarAdmin = () => {
  
  return (
    <>
      <ul className="pt-5">
        {sidebarDataAdmin.map((elem) => (
          
          <MenuNavbarAdmin key={elem.id} item={elem}/>
        ))}

        <AjustesAdmin/>      
      </ul>
      
      
      <div className="absolute bottom-10 left-5">
        <Link to="/salir" className="side-menu text-xl tooltipstered ">
          <div className="side-menu__icon text-main">
            <ImExit stroke={"main"} />
          </div>
          <div className="side-menu__title text-main">Salir</div>
        </Link>
      </div>
    </>
  );
};