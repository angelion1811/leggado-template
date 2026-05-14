/* eslint-disable @typescript-eslint/no-explicit-any */

import { ContentTableClientes } from "./ContentTableClientes";
interface Props {
  edit: any; 
}

export const TableClientes = ({ edit }:Props) => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs  lg:text-base font-bold text-main ">Nombre del cliente</th>
                <th className="un_one  lg:text-base font-bold text-main ">Trabajo</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main ">Periodicidad</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Contacto</th>
                <th className="text-xs  lg:text-base font-bold text-main">Beneficiario</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Valor</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableClientes Nombre="" Trabajo="" val={25150} Periodicidad="" Contacto="Libreta negra" benef="María Vívas" edit= {edit} />
            </tbody>

          </table>

          

        </div>

    </section>
      
  );
};





















                