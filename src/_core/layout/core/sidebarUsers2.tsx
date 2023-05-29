import { Link } from "react-router-dom";
import { ImExit } from "react-icons/im";
import { sidebarDataUsers2 } from "../../data/sidebarUsers2";
import { MenuNavbarUsers2 } from "../components/MenuNavbarUsers2";

export const SidebarUsers2 = () => {
  return (
    <>
      <ul className="pt-5">
        {sidebarDataUsers2.map((elem) => (
          <MenuNavbarUsers2 key={elem.id} item={elem}/>
        ))}
      </ul>
      <div className="absolute bottom-0">
        <Link to="/salir" className="side-menu text-xl tooltipstered ">
          <div className="side-menu__icon text-main">
            <ImExit stroke={"white"} />
          </div>
          <div className="side-menu__title text-main">Salir</div>
        </Link>
      </div>
    </>
  );
};
