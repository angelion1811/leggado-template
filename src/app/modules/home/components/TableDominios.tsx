
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ContentTableDominios } from "./ContentTableDominios";
interface Props {
  edit: any; 
}
export const TableDominios = ({ edit }:Props) => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs  lg:text-base font-bold text-main ">Dominio</th>
                <th className="un_one text-xs  lg:text-base font-bold text-main">Registrador</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Datos de acceso (email de registro)</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Ubicación de la contraseña</th>
                <th className="text-xs  lg:text-base font-bold text-main">Beneficiario</th>
                <th className="un_first text-xs lg:text-base font-bold text-main">Valor</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableDominios Dominio="Social 4 Sevilla" Registrador="Mauri and Co. SL" Datos="paco@mauriandco.com" benef="María Vívas" Ubicacion="Libreta negra" val={25150} edit= {edit}/>
            </tbody>

          </table>

          

        </div>

    </section>
      
  );
};





















                