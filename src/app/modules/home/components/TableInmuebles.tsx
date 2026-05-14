/* eslint-disable @typescript-eslint/no-explicit-any */
import { ContentTableInmuebles } from "./ContentTableInmuebles";
interface Props {
  edit: any; 
}

export const TableInmuebles = ({ edit }:Props) => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs lg:text-base font-bold text-main ">Pais</th>
                <th className="un_one text-xs lg:text-base font-bold text-main ">Direccion</th>
                <th className="text-xs lg:text-base font-bold text-main">Hipoteca</th>
                <th className="un_first text-xs lg:text-base font-bold text-main ">Valor</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableInmuebles Pais="" Direccion="" Valor={1520} Hipoteca=""  edit= {edit}/>
            </tbody>

          </table>

          

        </div>

    </section>
      
  );
};





















                