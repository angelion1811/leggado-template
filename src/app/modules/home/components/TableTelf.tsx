/* eslint-disable @typescript-eslint/no-explicit-any */

import { ContentTableTelf } from "./ContentTableTelf";
interface Props {
  edit: any; 
}
export const TableTelf = ({ edit }:Props) => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs  lg:text-base font-bold text-main ">Dispositivo</th>
                <th className="un_one text-xs  lg:text-base font-bold text-main">Código de desbloqueo</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Código PIN</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Código PUK</th>
                <th className="un_last text-xs  lg:text-base font-bold text-main">Beneficiario</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Valor</th>
                <th className="text-xs  lg:text-base font-bold text-main"></th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableTelf Dispositivo="Iphone X" Desbloqueo="jandlkadñ" Codigo_PIN="1111" Codigo_PUK="300" val={25150}  Beneficiario="No especificado" edit= {edit}/>
            </tbody>

          </table>

        </div>

    </section>
      
  );
};





















                