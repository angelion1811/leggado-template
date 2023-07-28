/* eslint-disable @typescript-eslint/no-explicit-any */

import { ContentTableCrypto } from "./ContentTableCrypto";
interface Props {
  edit: any; 
}
export const TableCrypto = ({ edit }:Props) => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs  lg:text-base font-bold text-main ">Nombre y tipo</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Ubicación (clave semilla)</th>
                <th className="text-xs  lg:text-base font-bold text-main">Beneficiario</th>
                <th className="un_first text-xs lg:text-base font-bold text-main">Valor</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableCrypto Nombre="Paypal" Ubicacion="Libreta negra" benef="María Vívas" val={25150}  edit= {edit} />
            </tbody>

          </table>

          

        </div>

    </section>
      
  );
};





















                