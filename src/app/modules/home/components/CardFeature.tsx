/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  title: string;
  details: string;
  Icon: any;
}
export const CardFeature = ({ details, title, Icon }: Props) => {
  return (
    <div className="col md:col-6 lg:col-3">
      <div className="py-12 px-8 bg-white mb-8 transition-all duration-300 text-center flex flex-col
      justify-center items-center min-h-[450px] hover:bg-main shadow-md rounded-lg lg:rounded-full group" role="button">
        <div className="w-[95px] h-[95px] text-6xl text-center text-white flex items-center justify-center rounded-full mb-8 group-hover:bg-white group-hover:text-main">
        <img src={Icon} className=' sm:h-[300px] sm:my-5 md:my-5 md:h-[100%]  lg:h-[100%]' />
        </div>
        <h2 className="text-main font-bold text-lg mb-5 group-hover:text-white">{title}</h2>
        <p className="text-main opacity-60 text-sm group-hover:text-white">{details}</p>
      </div>
    </div>
  );
};
