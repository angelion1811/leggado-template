/* eslint-disable @typescript-eslint/no-explicit-any */

import { ContentTableCuentas } from "./ContentTableCuentas";

interface Props {
  edit: any; 
}

export const TableCuentas = ({ edit }:Props) => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs  lg:text-base font-bold text-main ">Entidad</th>
                <th className="un_one text-xs  lg:text-base font-bold text-main">Oficina (dirección)</th>
                <th className="text-xs  lg:text-base font-bold text-main">Beneficiario</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Valor</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableCuentas Entidad="CAIXA (DESPACHO)" Oficina="	ES81 2100 4417 7313 0034 8073" val={25150} benef="María Vívas" edit= {edit}/>
            </tbody>

          </table>

         

        </div>

    </section>
      
  );
};





















                