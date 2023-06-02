
import { ReactComponent as MetodoPago} from "../../../../assets/media/svg/ADMIN Y SUPERADMIN/metodo de pago.svg"


export const CardSettings2 = () => { 
  const Icon = MetodoPago;
  return (
    
      <button className="mt-3 box-container w-[100%] h-[95%] relative bg-white rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.15)] active:bg-blue-300">
          <h1 className="box-container w-[70%] md:h-[15%] absolute inset-x-14 top-3 text-main text-base md:text-2xl font-bold text-center" >Cambiar método 
          de pago</h1>
          <div className="box-container w-[43%] md:h-14 absolute inset-x-[30%] top-24 justify-self-center">
            <Icon />
          </div>
      </button>  
  );
}