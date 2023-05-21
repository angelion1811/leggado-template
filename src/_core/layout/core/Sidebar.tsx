import { Link } from "react-router-dom";
import { ImExit } from "react-icons/im";
import { sidebarData } from "../../data/sidebar";
import { MenuNavbar } from "../components/MenuNavbar";

export const Sidebar = () => {
  return (
    <>
      <ul className="mt-20">
        {sidebarData.map((elem) => (
          <MenuNavbar key={elem.id} item={elem} />
        ))}
      </ul>
      <div className="absolute bottom-0">
        <Link to="/salir" className="py-1 px-3 block rounded-full tooltipstered bg-white ml-10 mb-8">
          <div className="text-main text-lg font-semibold">Generar voluntades</div>
        </Link>
        <Link to="/salir" className="side-menu text-xl tooltipstered">
          <div className="side-menu__icon">
            <ImExit stroke={"white"} />
          </div>
          <div className="side-menu__title">Salir</div>
        </Link>
      </div>
    </>
  );
};
