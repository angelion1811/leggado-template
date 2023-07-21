/* eslint-disable @typescript-eslint/no-explicit-any */


interface Props {
  close: any;
}
export const EditModifyPlans= ({ close }:Props) => {

  return (
    <div className="box-content mx-auto md:ml-[21%]  w-[77%] h-[37rem]">
      <div className="box-container relative mx-auto top-[15%] w-[100%] md:w-[40%] h-[100%] bg-white rounded-md ">

          <div className="row m-0 p-0">
            <h1 className="col-11 text-main pl-5 pt-2 text-xl md:text-[1.5rem] font-bold text-center">Editar</h1>
            <button onClick={() => close()} className="col-1 text-main text-xl">x</button>
          </div>

          <div className="row m-0 p-0 h-[88%]">
            <div className="col-12">
              <form className="row m-0 p-0 h-[100%] md:h-[93%] ">
                <div className="col-12 h-[80%] md:h-full ">
                  
                  <div className="row m-0 h-[20%] p-0  justify-center">
                    <div className="col-10 h-[50%] ">
                      <label htmlFor="Credencial" className="text-main text-[1.5rem] font-bold">Titulo</label><br/>
                      <input type="text" className="outline-none w-[80%] border rounded-md shadow-[0_8px_15px_rgb(0,0,0,0.5)]"  />
                    </div>
                  </div>

                  <div className="row m-0 h-[20%] p-0  justify-center ">
                    <div className="col-10 h-[50%]">
                      <label htmlFor="Credencial" className="text-main text-[1.5rem] font-bold">Precio</label><br/>
                      <input type="text" className="outline-none w-[80%] border rounded-md shadow-[0_8px_15px_rgb(0,0,0,0.5)]"  />
                    </div>
                  </div>

                  <div className="row m-0 h-[60%] p-0  justify-center ">
                    <div className="col-10 h-[100%]">
                      <label htmlFor="Credencial" className="text-main text-[1.5rem] font-bold">Descripcion</label><br/>
                      <input type="text" className="outline-none w-[100%] h-[80%] border rounded-md shadow-[0_8px_15px_rgb(0,0,0,0.5)]"  />
                    </div>
                  </div>
                
                
                </div>
                
                
                <div className="row mt-5 m-0 p-0 w-full h-[30%] md:h-[20%] justify-center">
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









