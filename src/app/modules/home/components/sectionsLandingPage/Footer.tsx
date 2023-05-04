import { Link } from "react-router-dom";
import Logo from "../../../../../assets/media/logo/logo-white.webp";
import {
  FooterLinks,
  FooterLinksAbout,
  FooterLinksSocialNetworks,
} from "../../../../data/footer";
import { LinkNavigate } from "../LinkNavigate";
import { LinkIconsNavigate } from "../LinkIconsNavigate";
import { LiFooterAbout } from "../LiFooterAbout";
export const SectionFooter = () => {
  return (
    <footer className="block pt-24 pb-12 bg-main">
      <div className="container mx-auto px-[15px]">
        <div className="row items-center">
          <div className="col lg:col-6">
            <Link to="" className="inline-block h-[50px] w-[250px]">
              <img
                src={Logo}
                alt=""
                className="max-w-full h-auto align-middle"
              />
            </Link>
          </div>
          <div className="col lg:col-6">
            <div className="flex justify-between lg:mt-8">
              {FooterLinks.map(({ title, url }) => (
                <LinkNavigate title={title} url={url} />
              ))}
            </div>
          </div>
          <div className="col mt-2">
            <div className="flex items-center justify-end">
              {FooterLinksSocialNetworks.map(({ Icon, url }) => (
                <LinkIconsNavigate url={url} Icon={Icon} />
              ))}
            </div>
          </div>
        </div>
        <div className="row mt-16 mb-4 justify-center">
          <hr className="col col-10 text-white" />
        </div>
        <div className="row">
          <div className="col lg:col-5 lg:mt-4">
            <span className="text-white opacity-70 text-lg hover:opacity-100 transition-colors duration-150 ease-in-out">
              Leggado digital © 2023
            </span>
          </div>
          <div className="col lg:col-7 lg:mt-4">
            <ul className="flex justify-end list-none relative">
              {FooterLinksAbout.map(({ title, url }) => (
                <LiFooterAbout title={title} url={url} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
