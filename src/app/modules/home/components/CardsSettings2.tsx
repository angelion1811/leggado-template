
import { ReactComponent as MetodoPago} from "../../../../assets/media/svg/ADMIN Y SUPERADMIN/metodo de pago.svg"


export const CardSettings2 = () => { 
  const Icon = MetodoPago;
  return (
    
      <button className="mt-3 box-container w-[100%] h-[95%] relative bg-white rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.15)] active:bg-blue-300">
        <div className="flex flex-col h-full">
          <div className="h-[20%]">
          <h1 className="pt-2 text-main text-base md:text-2xl font-bold" >Cambiar método 
          de pago</h1>
          </div>
          <div className="relative w-full h-[80%] flex justify-center items-center">
            
              <Icon className="absolute w-[50%]"/>
          </div>
        </div>
      </button>  
  );
}