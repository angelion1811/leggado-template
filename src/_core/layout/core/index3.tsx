import { useEffect } from "react";
import "../../css/layout.css";
import { Props } from "../../interfaces/global";
import { ContentUsers2 } from "./ContentUsers2";
import { NavbarSuperAdmin } from "./NavbarSuperAdmin";
import { TopNavbarAdmin } from "./TopNavbarAdmin";
import { HeaderMobileSuperAdmin } from "./HeaderMobileSuperAdmin";

export const  LayoutSuperAdmin = ({ children }: Props) => {
  useEffect(() => {
    const html = document.querySelector("html");
    html?.classList.add("main");

    return () => {
      html?.classList.remove("main");
    };
  }, []);

  return (
    <div className="app2 bg-white">

      <HeaderMobileSuperAdmin />
      <TopNavbarAdmin />
        
        <div className="bg-white m-0 flex min-h-[100vh] md:min-h-[90vh] ">
          <NavbarSuperAdmin/>
          <ContentUsers2>
            {children}
          </ContentUsers2>
          </div>
    </div>
  );
};