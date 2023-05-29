import { useEffect } from "react";
import "../../css/layout.css";
import { Props } from "../../interfaces/global";
import { ContentUsers2 } from "./ContentUsers2";
import { NavbarUsers2 } from "./NavbarUsers2";
import { TopNavbarUsers2 } from "./TopNavbarUsers2";
import { HeaderMobileUsers2 } from "./HeaderMobileUsers2";

export const LayoutUsers2 = ({ children }: Props) => {
  useEffect(() => {
    const html = document.querySelector("html");
    html?.classList.add("main");

    return () => {
      html?.classList.remove("main");
    };
  }, []);

  return (
    <div className="box-container w-auto md:w-screen h-screen p-5 md:p-0 md:bg-white">
      <HeaderMobileUsers2 />
      <TopNavbarUsers2 />

      <div className="box-container w-auto h-[590px]">
        
        <div className="bg-white mt-2 md:mt-0 flex h-full">
          <NavbarUsers2 />
          <ContentUsers2>
            <div className="md:mt-3 lg:mt-2">{children}</div>
          </ContentUsers2>
        </div>
        
      </div>
    </div>
  );
};