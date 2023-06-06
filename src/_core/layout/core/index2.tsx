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
    <div className="box-container w-auto md:w-screen h-screen p-5 md:p-0 md:bg-white">

      <HeaderMobileAdmin />
      <TopNavbarAdmin />

      <div className="box-container w-auto h-auto md:h-[590px]">
        
        <div className="bg-white mt-2 md:mt-0 flex h-full">
          <NavbarAdmin />
          <ContentUsers2>
            <div className="md:mt-3 lg:mt-2">{children}</div>
          </ContentUsers2>
        </div>
        
      </div>
    </div>
  );
};