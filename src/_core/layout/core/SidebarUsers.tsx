import { MenuNavbar } from "../components/MenuNavbar";
import { sidebarDataUsers } from "../../data/sidebarUsers";

export const SidebarUsers = () => {
  return (
    <>
      <ul className="mt-20">
        {sidebarDataUsers.map((elem) => (
          <MenuNavbar key={elem.id} item={elem} />
        ))}
      </ul>
    </>
  );
};
