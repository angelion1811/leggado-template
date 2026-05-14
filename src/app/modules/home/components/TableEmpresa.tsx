/* eslint-disable @typescript-eslint/no-explicit-any */

import { ContentTableEmpresa } from "./ContentTableEmpresa";
interface Props {
  edit: any; 
}
export const TableEmpresa = ({ edit }:Props) => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs  lg:text-base font-bold text-main ">Nombre</th>
                <th className="un_one  lg:text-base font-bold text-main">CIF</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Participación (porcentaje)</th>
                <th className="un_last text-xs  lg:text-base font-bold text-main">Correo electrónico (socios)</th>
                <th className="text-xs  lg:text-base font-bold text-main">Beneficiario</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Valor</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableEmpresa Nombre="YOUNG AND REBEL SL" CIF="B90369968" Participacion="" Correo="ceo@opositores.net" benef="María Vívas" val={25150}  edit= {edit}/>
            </tbody>

          </table>

          

        </div>

    </section>
      
  );
};





















                