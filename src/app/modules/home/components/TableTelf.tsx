
import { ContentTableTelf } from "./ContentTableTelf";
export const TableTelf = () => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs  lg:text-base font-bold text-main ">Dispositivo</th>
                <th className="text-xs  lg:text-base font-bold text-main">Código de desbloqueo</th>
                <th className="text-xs  lg:text-base font-bold text-main">Código PIN</th>
                <th className="text-xs  lg:text-base font-bold text-main">Código PUK</th>
                <th className="text-xs  lg:text-base font-bold text-main">Beneficiario</th>
                <th className="text-xs  lg:text-base font-bold text-main"></th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableTelf Dispositivo="Iphone X" Desbloqueo="jandlkadñ" Codigo_PIN="1111" Codigo_PUK="300" Beneficiario="No especificado"/>
            </tbody>

          </table>

          <div className="absolute inset-x-0 bottom-0 w-full h-24">
            
            <button className="box-border h-14 w-14 absolute inset-y-5 right-20 rounded-full bg-main text-white text-xl"
            >+</button>

          </div>

        </div>

    </section>
      
  );
};





















                