
interface Props {
  title: string;
  Icon: any;
  cantidad: string;
  bg: string;
  text: string;
}


export const SummaryCards = ({ title, cantidad, Icon, bg, text }: Props) => { 
  return (
    
    <div className="m-2 bg-white rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.15)] max-w-[90%] max-h-[90%]">
          <div className="container mx-auto mt-4 grid grid-rows-3 gap-2 max-w-[65%] max-h-[85%]">
          
            <h1 className="text-sm lg:text-xl font-sans font-bold text-center">{title}</h1>

            <div className={`container mx-auto w-[60px] h-[60px] ${bg} rounded-full text-center`}>
              <Icon class="fill-white" />
            </div>

            <h1 className={`text-sm lg:text-2xl font-sans font-bold text-center ${text} `}>{cantidad}</h1>

          </div>
        </div>
      
  );
};























