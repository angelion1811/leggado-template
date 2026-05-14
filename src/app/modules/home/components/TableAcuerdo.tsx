/* eslint-disable @typescript-eslint/no-explicit-any */

import { ContentTableAcuerdo } from "./ContentTableAcuerdo";
interface Props {
  edit: any; 
}
export const TableAcuerdo = ({ edit }:Props) => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs  lg:text-base font-bold text-main ">Acuerdo</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Beneficiario</th>
                <th className="un_first text-xs lg:text-base font-bold text-main">Valor</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableAcuerdo Acuerdo="montandomelo.online/wp-admin" val={25150}  benef="María Vívas" edit= {edit}/>
            </tbody>

          </table>

          

        </div>

    </section>
      
  );
};





















                