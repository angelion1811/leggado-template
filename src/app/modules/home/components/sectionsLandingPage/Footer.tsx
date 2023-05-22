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
import { useTranslation } from "react-i18next";
export const SectionFooter = () => {
  const {t} = useTranslation('footer');
  return (
    <footer className="block pt-24 pb-12 bg-main">
      <div className="container mx-auto px-[15px]">
        <div className="row items-center">
          <div className="col mb-8 lg:mb-0 lg:col-6 text-center">
            <Link to="" className="inline-block h-[50px] w-[250px]">
              <img
                src={Logo}
                alt=""
                className="max-w-full h-auto align-middle"
              />
            </Link>
          </div>
          <div className="col lg:col-6 text-center">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:mt-8">
              {FooterLinks.map(({ title, url }, index) => (
                <LinkNavigate key={index} title={title} url={url} />
              ))}
            </div>
          </div>
          <div className="col mt-2">
            <div className="flex items-center justify-center lg:justify-end">
              {FooterLinksSocialNetworks.map(({ Icon, url }, index) => (
                <LinkIconsNavigate key={index} url={url} Icon={Icon} />
              ))}
            </div>
          </div>
        </div>
        <div className="row mt-16 mb-4 justify-center lg:justify-end">
          <hr className="col col-10 text-white" />
        </div>
        <div className="row">
          <div className="col lg:col-5 lg:mt-4 order-2 lg:order-1 text-center">
            <span className="text-white opacity-70 text-lg hover:opacity-100 transition-colors duration-150 ease-in-out">
              Leggado digital © 2023
            </span>
          </div>
          <div className="col lg:col-7 lg:mt-4 order-1 lg:order-2 text-center">
            <ul className="flex flex-col lg:flex-row justify-start lg:justify-end list-none relative">
              {FooterLinksAbout.map(({ title, url }, index) => (
                <LiFooterAbout key={index} title={t(`${title}`)} url={url} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
