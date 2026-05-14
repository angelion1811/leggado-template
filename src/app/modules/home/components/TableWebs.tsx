/* eslint-disable @typescript-eslint/no-explicit-any */

import { ContentTableWebs } from "./ContentTableWebs";
interface Props {
  edit: any; 
}
export const TableWebs = ({ edit }:Props) => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="w-[50%] md:w-[20%] text-xs  lg:text-base font-bold text-main ">Url de ADMIN</th>
                <th className="un_one w-[20%] text-xs  lg:text-base font-bold text-main">Datos de acceso (email de registro)</th>
                <th className="un_first w-[20%] text-xs  lg:text-base font-bold text-main">Ubicación de la contraseña</th>
                <th className="un_last w-[10%] text-xs  lg:text-base font-bold text-main">Beneficiario</th>
                <th className="un_first text-xs lg:text-base font-bold text-main">Valor</th>
            
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableWebs Url="montandomelo.online/wp-admin" Datos="seisdedos@hotmail.com" benef="María Vívas" Ubicacion="Libreta negra" val={25150} edit= {edit}/>
            </tbody>

          </table>

          

        </div>

    </section>
      
  );
};





















                