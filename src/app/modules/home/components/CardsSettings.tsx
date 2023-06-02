/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  title: string;
  Icon: any;
}


export const CardSettings = ({ title, Icon}: Props) => { 
  return (
    
      <button className="mt-3 box-container w-[100%] md:h-[95%] relative bg-white rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.15)] active:bg-blue-300">
          <h1 className="box-container w-full md:h-[15%] absolute inset-x-0 top-3 text-main text-bas md:text-2xl font-bold" >{title}</h1>
          <div className="box-container w-[23%] md:h-14 absolute inset-x-[35%] top-20 justify-self-center">
            <Icon />
          </div>
      </button>  
  );
};























