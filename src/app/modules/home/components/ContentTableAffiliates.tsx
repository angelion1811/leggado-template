/* eslint-disable @typescript-eslint/ban-types */
interface prop { 
  ID: number;
  Name: string;
  Register: number;
  Link: string;
  Redirection: string;
  edit: Function;
}
export const ContentTableAffiliates = ({ID, Name, Register, Link, Redirection, edit} : prop) => {
  
  return (
    
    <tr className="border-t border-main">
      <td className="un_one px-2 h-[2.2rem] text-xs lg:text-sm text-center">{ID}</td>
      <td className="px-2 h-[2.2rem] text-xs lg:text-sm text-center">{Name}</td>
      <td className="un_one px-2 h-[2.2rem] text-xs lg:text-sm text-center">{Register}</td>
      <td className="px-2 h-[2.2rem] text-xs lg:text-sm text-center">{Link}</td>
      <td className="px-2 h-[2.2rem] text-xs lg:text-sm text-center">{Redirection}</td>
      <td className="px-2 h-[2.2rem] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <button className="bg-main rounded-md px-1 py-1 lg:px-5 lg:py-0.1"
        onClick={()=>edit()}>Editar</button>
      </td>
    </tr>
    
      
  );
};




















