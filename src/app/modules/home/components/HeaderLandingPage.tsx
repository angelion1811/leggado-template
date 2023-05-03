import { NavarData } from "../../../data/navbar";
import { LinkHeaderLandingPage } from "./LinkHeaderLandingPage";
import { Link } from 'react-router-dom';

export const HeaderLandingPage = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-[9999] bg-white shadow-header block">
      <div className="bg-transparent">
        <div className="container mx-auto pr-[15px] pl-[15px]">
          <nav className="p-0 xl:flex-row xl:justify-start xl:flex-nowrap relative flex items-center">
            <a>Logo</a>
            <div className="xl:flex basis-auto flex-grow items-center">
              <ul className="xl:flex-row ml-auto flex pl-0 mb-0 list-none">
                {NavarData.map(({ id, title, url }) => (
                  <LinkHeaderLandingPage key={id} title={title} url={url} />
                ))}
              </ul>
              <div>
                <Link to='registrarse' className="ml-[30px] py-[9px] px-[29px] bg-transparent font-semibold rounded-full
                transition-all duration-300 text-base cursor-pointer overflow-visible border">Registrarse</Link>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};
