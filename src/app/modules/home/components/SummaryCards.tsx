/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  title: string;
  Icon: any;
  cantidad: string;
  text: string;
}


export const SummaryCards = ({ title, cantidad, Icon, text }: Props) => { 
  return (
    
        <div className="m-2 bg-white rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.15)] min-w-[30%] min-h-[] md: w-[80%] min-h-[10rem] lg:w-[30%]">
          <div className="container mx-auto mt-4">
            <h1 className="text-base lg:text-xl font-sans font-bold text-center">{title}</h1>

            <div className={`container mx-auto w-[4rem] h-[4rem] rounded-full text-center`}>
              <Icon class="" />
            </div>
            <h1 className={`text-base lg:text-xl font-sans font-bold text-center ${text} `}>{cantidad}</h1>

          </div>
        </div>
      
  );
};























