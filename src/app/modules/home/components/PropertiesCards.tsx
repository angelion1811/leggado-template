/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  title: string;
  Icon: any;
  cantidad: string;
}


export const PropertiesCards = ({ title, cantidad, Icon}: Props) => { 
  return (
    
      <button className="box-border w-[85%] h-32 bg-white rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.15)] grid rows-3">
          <h1 className="text-main text-xs font-bold text-center" >{title}</h1>
          <div className="box-border w-[30%] h-14 bg-red text-red relative justify-self-center">
          <Icon className= "fill-red"/>
          </div>
          <h1 className="text-main text-xs font-bold text-center" >{cantidad}</h1>
      </button>  
  );
};























