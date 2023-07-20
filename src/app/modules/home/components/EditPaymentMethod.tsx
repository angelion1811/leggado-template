/* eslint-disable @typescript-eslint/no-explicit-any */


interface Props {
  close: any;
}
export const EditPaymentMethod = ({ close }:Props) => {

  return (
    <div className="box-content mx-auto relative w-[100%] h-[50rem]">
      <div className="box-container relative md:absolute mx-auto top-[25%] right-[0] md:top-[20%] md:left-[0] w-[20rem] md:w-[30rem] h-[50%] md:h-[50%] bg-white rounded-[2rem]">

          <div className="row m-0 p-0">
            <h1 className="col-10 text-main pl-10 pt-5 text-xl md:text-[1.8rem] font-bold">Metodo De Pago</h1>
            <button onClick={() => close()} className="col-2 text-main text-xl">x</button>
          </div>

          <div className="row m-0 p-0 h-[88%]">
            <div className="col-12">
              <form className="row m-0 p-0 h-[100%] md:h-[80%]">
                <div className="col-12 h-[80%] md:h-full ">
                  
                  <div className="row m-0 h-[40%] p-0  justify-center items-center">
                    <div className="col-5 h-[50%]">
                      <label htmlFor="Credencial" className="text-main text-[1.5rem] font-bold">Credencial</label>
                      <input type="text" className="outline-none w-[100%] h-7 border rounded-md drop-shadow-xl"  />
                    </div>
                  </div>

                  <div className="row m-0 p-0 h-[40%] justify-center items-center">
                    <div className="col-5 pb-5 h-[50%]">
                      <label htmlFor="Credencial" className="text-main text-[1.5rem] font-bold">Pin</label>
                      <input type="password" className="outline-none w-[100%] h-7 border rounded-md drop-shadow-xl"  />
                    </div>
                  </div>
                
                
                </div>
                
                
                <div className="row m-0 p-0 w-full h-[30%] md:h-[20%] justify-center">
                  <div className="col-8 justify-center">
                    <button onClick={() => close()} className="bg-main text-white text-xl w-full p-1 rounded-lg">Guardar</button>
                  </div>
                </div>
                
              </form>
            </div>
          </div>




      </div>
    </div>
  );
};	









