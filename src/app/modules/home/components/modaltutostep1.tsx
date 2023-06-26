/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  open: any;
  close: any;
}
export const ModalTutoStep1 = ({ close, open }:Props) => {
  
  return (
    <div className="box-content mx-auto  md:ml-[35%] lg:ml-[40%] mt-[20%] md:mt-[5%] w-[70%] md:w-[45%] xl:max-w-[40%] h-[25rem] lg:min-h-[50vh]">
      <div className="box-container relative w-[100%] bg-white rounded-[3rem]">
        
        <div className="row justify-center">
          <div className="col-11">
            <h1 className="text-main font-bold text-[6vw] md:text-[2.3vw] text-center">¡BIENVENIDO!</h1>
          </div>
        </div>

        <div className="row justify-center">
          <div className="col-7 md:col-5">
            <h2 className="text-main font-bold text-[3.3vw] md:text-[1.3vw] text-center">Gracias por registrarte en Leggado Digital</h2>
          </div>
        </div>
        
        <div className="row justify-center">
          <div className="col-8">
          <p className="mt-2 md:mt-5 text-main text-[1.9vw] md:text-[1.1vw]">
            Asegura que tu riqueza digital acabe en manos de las 
            personas que más quieres con Leggado.Digital. Registra, 
            ordena y planifica de forma segura todos tus bienes 
            online en un mismo lugar.
          </p>
          <p className="mt-2 md:mt-5 text-main text-[1.9vw] md:text-[1.1vw]">
            Te daremos un pequeño tour donde deberás completar 
            los datos de tu perfil y hacer tus primeros registros.
          </p>
          </div>
        </div>
        
        <div className="row mt-[4rem] justify-center md:justify-evenly">
          <div className="col-3 flex items-center">
            <button className="text-center"
            onClick={()=>close()}>
              <h1 className="text-main text-[2.6vw] md:text-[1.5vw]">Omitir</h1>
            </button>
          </div>
          <div className="col-3 py-2 flex justify-end">
            <button className="bg-main text-center rounded-full"
              onClick={()=>open()} >
              <h1 className="py-1 px-3 text-white font-bold text-[2.6vw] md:text-[1.5vw]" >¡Comenzemos!</h1>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};




















