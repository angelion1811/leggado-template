/* eslint-disable @typescript-eslint/no-explicit-any */

import { InfTable } from "./infoTable";

interface Props {
  table: any;
}
export const TableGeneral = ({table}: Props) => {
  const {SubTitle, InfoTable} = table;
  return (
          <>
            <h2 className="mt-5 bg-[#6BCDCC] text-main text-lg font-medium text-center text-white">{SubTitle}</h2>
              <div>
                <table className="container mx-auto m-0 table-fixed border border-blue-500">
                  
                  <thead>  
                    <tr>            
                      <th className="bg-slate-100 border-4 border-[#37C2EC] text-main text-lg font-medium">Nombre</th>
                      <th className="bg-slate-100 border-4 border-[#37C2EC] text-main text-lg font-medium">Caducidad</th>
                      <th className="bg-slate-100 border-4 border-[#37C2EC] text-main text-lg font-medium">Funcion</th>
                    </tr>  
                  </thead>  
                  <tbody>
                    {InfoTable.map( (el:any) =><InfTable table={el}/>)}
                  </tbody>
                </table>
              </div>
          </>
        )
};