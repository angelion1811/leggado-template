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
        <HeaderMobileAdmin/>
        <TopNavbarAdmin />
            <div className="bg-white pt-[54px] flex h-screen ">
              <NavbarAdmin />
              <ContentUsers2>
                <div className="md:mt-3 lg:mt-2">{children}</div>
              </ContentUsers2> 
            </div>
    </div>
  );
};