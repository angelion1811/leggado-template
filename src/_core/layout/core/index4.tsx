import { useEffect } from "react";
import "../../css/layout.css";
import { Props } from "../../interfaces/global";
import { Content } from "./Content";
import { TopNavbar } from "./TopNavbar";
import { HeaderMobileUsers } from "./HeaderMobileUsers";
import { NavbarUsers } from "./NavbarUsers";

export const Layoutdashboard = ({ children }: Props) => {
  useEffect(() => {
    const html = document.querySelector("html");
    html?.classList.add("main");

    return () => {
      html?.classList.remove("main");
    };
  }, []);

  return (
    <div className="app">

      <HeaderMobileUsers />
      <div className="flex">
        <NavbarUsers />
        <Content >
          <TopNavbar />
          <div className="md:mt-10 lg:mt-2">{children}</div>
        </Content>
      </div>
    </div>
  );
};
