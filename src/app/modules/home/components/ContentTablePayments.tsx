/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-types */

interface prop {
  ID: number;
  Name: string;
  Date: string;
  Hours: string;
  Method: string;
  invoice: boolean;
  delete: any;
}
export const ContentTablePayments = ({ID, Name, Date, Hours, Method, invoice, }: prop) => {
  


  return (
    
    <tr className="border-t border-main">
      <td className="un_one px-2 h-[2.2rem] text-xs lg:text-sm text-center">{ID}</td>
      <td className="px-2 h-[2.2rem] text-xs lg:text-sm text-center">{Name}</td>
      <td className="un_one px-2 h-[2.2rem] text-xs lg:text-sm text-center">{Date}</td>
      <td className="un_one px-2 h-[2.2rem] text-xs lg:text-sm text-center">{Hours}</td>
      <td className="px-2 h-[2.2rem] text-xs lg:text-sm text-center">{Method}</td>
      <td className="px-2 h-[2rem] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        { invoice === true 
          ? <button className="bg-main rounded-md px-1 py-1 lg:px-2 lg:py-0.1">Factura</button>
          : <h1 className="text-xs lg:text-sm text-center text-main">no disponible</h1>
        }
      </td>
      <td className="px-2 h-[5] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <button className="bg-main rounded-md px-1 py-1 lg:px-2 lg:py-0.1"
        >Eliminar</button>
      </td>
    </tr>
    
      
  );
};




















