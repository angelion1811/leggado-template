/* eslint-disable @typescript-eslint/no-explicit-any */

import perfil from "../../../../assets/media/images/Leggado-perfil.png";

interface Props {
  closeStep: any;
  close: any;
}
export const ModalTutoStep6 = ({ close, closeStep}:Props) => {
  
  return (
    
    <div className="box-content relative mx-auto w-[100%] min-h-[50rem]">
      {closeStep()}
      <div className="box-container fixed left-[17rem] bottom-[10rem] w-[17rem] md:w-[30rem] h-[22rem] md:h-[15rem] bg-white rounded-[2rem]">
        <div className="row justify-center">
          <div className="col-11">
            <p className="py-[0.5rem] text-main font-bold text-[1.3rem] ">
              Cuando pulsas aquí se genera un texto que
              podrás llevar a tu notario para que incluya
              que tienes un listado actualizado de bienes
              en nuestra plataforma. 
            </p>
            
            <hr className="bg-main h-[0.13rem] w-[85%] md:w-[100%] "/>
            
            <div className="row mt-[4rem] md:mt-[2rem] justify-center md:justify-end ">
              <div className="col-4 md:col-2 flex justify-center ">
                <button className="text-center"
                onClick={()=>close()}>
                  <h1 className="text-main text-[1rem] md:text-[1rem]">Omitir</h1>
                </button>
              </div>
              <div className="col-4 md:col-4"
              onClick={()=>close()}>
                <button className="bg-main text-center rounded-full">
                  <h1 className="py-1 px-6 text-white font-bold text-[1rem] md:text-[1rem]" >Entendido</h1>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="box-container fixed top-[7rem] md:top-[4rem] lg:top-[1rem] right-[2rem] md:right-[0.1%] w-[15rem] md:w-[19rem] h-[4rem] md:h-[70px] rounded-full bg-white overflow-hidden">
        <img src={perfil} alt="" className="w-[19rem] h-[70px]"/>
      </div>
    </div>
  );
};




















