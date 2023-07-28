
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ContentTableDocumentos } from "./ContentTableDocumentos";
interface Props {
  edit: any; 
}
export const TableDocumentos = ({ edit }:Props) => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs  lg:text-base font-bold text-main ">Documentos Importantes</th>
                <th className="un_first text-xs  lg:text-base font-bold text-main">Tipo de Documento</th>
                <th className="text-xs  lg:text-base font-bold text-main">Nota que recibira la persona beneficiaria</th>
                <th className="un_first text-xs lg:text-base font-bold text-main">Valor</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableDocumentos Documento=""  val={25150}  Tipo="" Nota="" edit= {edit}/>
            </tbody>

          </table>


        </div>

    </section>
      
  );
};





















                