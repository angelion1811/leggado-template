/* eslint-disable @typescript-eslint/no-explicit-any */

import { ContentTableExchanges } from "./ContentTableExchanges";
interface Props {
  edit: any; 
}
export const TableExchange = ({ edit }:Props) => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs  lg:text-base font-bold text-main ">Plataforma</th>
                <th className="un_one text-xs  lg:text-base font-bold text-main">Datos de acceso (email de registro)</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Ubicación de la contraseña</th>
                <th className="text-xs  lg:text-base font-bold text-main">Beneficiario</th>
                <th className="un_first text-xs lg:text-base font-bold text-main">Valor</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableExchanges Plataforma="CRYPTO.COM" Datos="seisdedos@hotmail.com" Ubicacion="Libreta de tapa negra" benef="María Vívas" val={25150}  edit= {edit} />
            </tbody>

          </table>

          

        </div>

    </section>
      
  );
};





















                