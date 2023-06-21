import { useEffect } from "react";
import "../../css/layout.css";
import { Props } from "../../interfaces/global";
import { Content } from "./Content";
import { HeaderMobileUsers } from "./HeaderMobileUsers";
import { NavbarUsers } from "./NavbarUsers";
import { TopNavbarDashboard } from "./TopNavbarDashboard";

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
          <TopNavbarDashboard />
          <div className="md:mt-10 lg:mt-2">{children}</div>
        </Content>
      </div>
    </div>
  );
};
