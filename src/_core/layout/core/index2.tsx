import { useEffect } from "react";
import "../../css/layout.css";
import { Props } from "../../interfaces/global";
import { ContentUsers2 } from "./ContentUsers2";
import { NavbarAdmin } from "./NavbarAdmin";
import { TopNavbarAdmin } from "./TopNavbarAdmin";
import { HeaderMobileAdmin } from "./HeaderMobileAdmin";

export const LayoutAdmin = ({ children }: Props) => {
  useEffect(() => {
    const html = document.querySelector("html");
    html?.classList.add("main");

    return () => {
      html?.classList.remove("main");
    };
  }, []);

  return (
    <div className="app2">

      <HeaderMobileAdmin />
      <TopNavbarAdmin />
        
        <div className="bg-white m-0 flex h-[100vh] md:h-[95vh] ">
          <NavbarAdmin />
          <ContentUsers2>
           {children}
          </ContentUsers2>
          </div>
    </div>
  );
};