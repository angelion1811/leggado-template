/* eslint-disable @typescript-eslint/no-explicit-any */

import { ContentTableFondos } from "./ContentTableFondos";
interface Props {
  edit: any; 
}

export const TableFondos = ({ edit }:Props) => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs  lg:text-base font-bold text-main ">Empresa</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main ">Datos de acceso (email de registro)</th>
                <th className="un_one text-xs  lg:text-base font-bold text-main">Ubicación de la contraseña</th>
                <th className="text-xs  lg:text-base font-bold text-main">Beneficiario</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Valor</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableFondos Empresa="" Datos="" benef="María Vívas" val={25150} Ubicacion="Libreta negra" edit= {edit}/>
            </tbody>

          </table>


        </div>

    </section>
      
  );
};





















                