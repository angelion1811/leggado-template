/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  title: string;
  Icon: any;
  cantidad: string;
  OpenModal: any;
}


export const PropertiesCards = ({ title, cantidad, Icon, OpenModal}: Props) => { 
  
  return (
    <>
    
      <button className=" m-2 bg-white rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.15)] min-w-[10%] w-[80%] md:w-[23%] min-h-[10rem]"
      onClick={()=>OpenModal()}>
          <h1 className="text-main text-base lg:text-xl font-bold text-center" >{title}</h1>
          <div className="container mx-auto w-[4rem] h-[4rem] relative justify-self-center">
          <Icon className= "fill-red"/>
          </div>
          <h1 className="text-main text-base lg:text-xlfont-bold text-center" >{cantidad}</h1>
      </button>  
    </>
  );
};























