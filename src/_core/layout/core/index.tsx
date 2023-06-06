import { useEffect } from "react";
import "../../css/layout.css";
import { Props } from "../../interfaces/global";
import { Content } from "./Content";
import { Navbar } from "./Navbar";
import { TopNavbar } from "./TopNavbar";
import { HeaderMobile } from "./HeaderMobile";

export const Layout = ({ children }: Props) => {
  useEffect(() => {
    const html = document.querySelector("html");
    html?.classList.add("main");

    return () => {
      html?.classList.remove("main");
    };
  }, []);

  return (
    <div className="app">

      <HeaderMobile />
      <div className="flex">
        <Navbar />
        <Content >
          <TopNavbar />
          <div className="md:mt-10 lg:mt-2">{children}</div>
        </Content>
      </div>
    </div>
  );
};
