/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  title: string;
  Icon: any;
  cantidad: string;
  text: string;
}


export const SummaryCards = ({ title, cantidad, Icon, text }: Props) => { 
  return (
    
        <div className="m-2 bg-white rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.15)] min-w-[30%] h-[12vw] md: w-[80%]  lg:w-[30%]">
          <div className="container mx-auto w-[95%]">
            <h1 className="text-base mt-0 md:mt-[1vw] lg:text-[1.1vw] font-sans font-bold text-center">{title}</h1>

            <div className="row m-0 my-0 md:my-2 h-[80%] p-0 justify-center items-center">
              <div className="col-1 md:col-1 lg:col-3 h-[35%] m-0 p-0">
                  <Icon className="w-[100%] h-[100%] "/>
              </div>
            </div>
            <h1 className={`text-base lg:text-[1.1vw]  font-sans font-bold text-center ${text} `}>{cantidad}</h1>

          </div>
        </div>
      
  );
};























