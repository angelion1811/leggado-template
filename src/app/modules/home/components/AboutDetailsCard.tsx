import { AboutDetails } from "../../../data/aboutDetails";
import { useTranslation } from "react-i18next"

interface Props {
  item: AboutDetails;
}
export const AboutDetailsCard = ({ item }: Props) => {
  const { Icon, details, title } = item;

  

  const {t} = useTranslation("AboutDetailsCard")

  return (
    <div className="col md:col-6 lg:col-4">
      <div className="pt-3 pb-1 px-2 border rounded-3xl border-solid border-[#828282] bg-white min-h-[425px] mb-20 lg:mb-0">
        <div className="text-center bg-[#F2F2F2] rounded-3xl min-h-[410px] flex flex-col items-center relative">
          <div className="bg-main rounded-[50%] p-3 -translate-y-16 inline-block">
            <div className="w-28 h-28 bg-white rounded-[50%] p-2">
              <Icon />
            </div>
          </div>
          <h2 className="text-main font-bold text-xl max-w-[280px] -mt-8">
            {t(title)}
          </h2>
          <p className="text-sm top-[9.5rem] text-main font-normal absolute mt-4">
            {t(details)}
          </p>
        </div>
      </div>
    </div>
  );
};
