import { ReactComponent as CambiarLogo } from "../../../../assets/media/svg/ADMIN Y SUPERADMIN/cambiar logo.svg"

export const CardSettings1 = () => { 
  const Icon = CambiarLogo;
  return (
    
      <button className="mt-3 box-container w-[100%] h-[95%] relative bg-white rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.15)] active:bg-blue-300">
          <div className="box-container w-[50%] md:h-14 absolute inset-x-[29%] top-2 justify-self-center">
            <Icon />
          </div>
      </button>  
  );
};