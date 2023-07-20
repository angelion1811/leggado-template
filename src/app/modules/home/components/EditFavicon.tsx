/* eslint-disable @typescript-eslint/no-explicit-any */


interface Props {
  close: any;
}
export const EditFavicon = ({ close }:Props) => {

  return (
    <div className="box-content mx-auto relative w-[100%] h-[50rem]">
      <div className="box-container relative md:absolute mx-auto top-[25%] right-[0] md:top-[20%] md:left-[0] w-[20rem] md:w-[30rem] h-[65%] md:h-[50%] bg-white rounded-[2rem]">

          <div className="row m-0 p-0">
            <h1 className="col-10 pl-16 text-main text-center text-xl md:text-[2rem] font-bold">Cambiar Favicon</h1>
            <button onClick={() => close()} className="col-2 text-main text-xl">x</button>
          </div>

          <div className="row m-0 p-0 h-full">
            <div className="col-12">
              <form className="row m-0 p-0 h-[100%] md:h-[80%]">
                <div className="col-12 md:col-6 h-[40%] md:h-full">
                
                <div className="row m-0 p-0 h-full items-center">
                    <div className="col-12 md:col-12 h-[70%] md:h-[50%] m-0 p-0">
                      
                      <div className="row m-0 p-0 h-[20%] md:h-[10%] justify-center">
                        <div className="col-10 m-0 p-0">
                          <h1 className="text-gray-500 text-[0.8rem]">Vista previa:</h1>
                        </div>
                      </div>
                      <div className="row m-0 p-0 h-[100%] h-[90%] justify-center">
                        <div className="col-10 m-0 p-0 bg-gray-600 border-2 border-solid border-main">

                        </div>
                      </div>

                    </div>
                </div>

                  
                </div>
                
                <div className="col-12 md:col-6 h-[40%] md:h-full">
                  <div className="row m-0 p-0 h-full items-center">
                      <div className="col-12 md:col-12 h-[70%] md:h-[30%] m-0 p-0">
                        
                        <div className="row m-0 p-0 h-[20%] md:h-[30%] items-center justify-center">
                          <div className="col-8 bg-[gray] h-full mx-2 p-0 ">
                                <button className="bg-main rounded-lg text-white w-full h-full text-[1rem] p-0.5 ">Seleccionar Imagen</button>\
                          </div>
                        </div>
                        <div className="row mt-2 m-0 p-0 h-[100%] h-[70%] justify-center">
                          <p className="text-center text-gray-500">Nota: Las dimensiones máximas 
                            de la imagen son (96x96)px y 
                            tener fondo transparente</p>
                        </div>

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









