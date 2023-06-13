/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  title: string;
  Icon: any;
}


export const CardSettings = ({ title, Icon}: Props) => { 
  return (
    
    <button className="mt-3 box-container w-[100%] h-[95%] relative bg-white rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.15)] active:bg-blue-300">
        <div className="flex flex-col h-full">
          <div className="h-[20%]">
          <h1 className="pt-2 text-main text-base md:text-2xl font-bold" >{title}</h1>
          </div>
          <div className="relative w-full h-[80%] flex justify-center items-center">
            
              <Icon className="absolute w-[25%]"/>
          </div>
        </div>
      </button>  
  );
};























