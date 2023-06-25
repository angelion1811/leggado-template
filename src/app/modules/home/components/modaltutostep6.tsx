/* eslint-disable @typescript-eslint/no-explicit-any */

import volundates from "../../../../assets/media/images/Leggado-voluntades.png"

interface Props {
  closeStep: any;
  close: any;
}
export const ModalTutoStep6 = ({ close, closeStep}:Props) => {
  
  return (
    
    <div className="box-content relative mx-auto w-[100%] min-h-[50rem]">
      {closeStep()}
      <div className="box-container fixed left-[1rem] md:left-[17rem] bottom-[10rem] w-[17rem] md:w-[30rem] h-[22rem] md:h-[15rem] bg-white rounded-[2rem]">
          <div className="row justify-center">
            <div className="col-11 px-5">
              <p className="py-[0.5rem] text-main font-bold text-[1.3rem] ">
                Cuando pulsas aquí se genera un texto que
                podrás llevar a tu notario para que incluya
                que tienes un listado actualizado de bienes
                en nuestra plataforma. 
              </p>
              
              <hr className="bg-main h-[0.13rem] w-[100%] md:w-[100%] "/>
              
              <div className="row mt-[4rem] md:mt-[2rem] justify-center md:justify-evenly ">
        
                <div className="col-2">
                  <p className="text-[1rem]">5/5</p>
                </div>

                <div className="col-6">
                    <div className="row justify-evenly">
                      <div className="col-4 md:col-2 flex justify-center ">
                        <button className="text-center"
                        onClick={()=>close()}>
                          <h1 className="text-main text-[1rem] md:text-[1.2rem]">Omitir</h1>
                        </button>
                      </div>
                      <div className="col-4 md:col-4"
                    onClick={()=>close()}>
                      <button className="bg-main text-center rounded-full">
                        <h1 className="py-1 px-6 text-white font-bold text-[0.7rem] md:text-[1.2rem]" >Entendido</h1>
                      </button>
                    </div>
                </div>
                
              

                
              </div>
            </div>

          </div>
          </div>

          <div className="box-container fixed  md:bottom-[4rem] lg:bottom-[4rem] md:left-[3.6rem] w-[15rem] md:w-[13rem] h-[10rem] md:h-[80px] rounded-full bg-white overflow-hidden invisible md:visible">
            <img src={volundates} alt="" className="w-[13rem] h-[80px]"/>
          </div>
      </div>
    </div>
  );
};




















