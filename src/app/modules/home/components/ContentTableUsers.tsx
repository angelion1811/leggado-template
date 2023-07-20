/* eslint-disable @typescript-eslint/ban-types */

interface prop {
  ID: number;
  Name: string;
  Register: number;
  Email: string;
  Subscription: boolean;
  Affiliate: boolean;
  Faith_of_life: boolean;
  edit: Function;
}
export const ContentTableUsers = ({ID, Name, Register, Email, Subscription, Affiliate, Faith_of_life, edit} : prop) => {
  const Sub = Subscription === true ? "Activa" : "Desactivado",
        aff = Affiliate === true ? "Si" : "No", 
        faith_life = Faith_of_life === true ? "En Orden" : "En Espera";


  return (
    
    <tr className="border-t border-main">
      <td className="un_one px-2 h-[2.2rem] text-xs lg:text-sm text-center">{ID}</td>
      <td className="px-2 h-[2.2rem] text-xs lg:text-sm text-center">{Name}</td>
      <td className="un_one px-2 h-[2.2rem text-xs lg:text-sm text-center">{Register}</td>
      <td className="un_one px-2 h-[2.2rem] text-xs lg:text-sm text-center">{Email}</td>
      <td className="px-2 h-[2.2rem] text-xs lg:text-sm text-center">{Sub}</td>
      <td className="un_first px-2 h-[2.2rem] text-xs lg:text-sm text-center">{aff}</td>
      <td className="px-2 h-[2.2rem] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <button className="bg-main rounded-md px-1 py-1 my-1 lg:px-5 lg:py-0.1">{faith_life}</button>
      </td>
      <td className="px-2 h-[5] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <button className="bg-main rounded-md px-1 py-1 lg:px-5 lg:py-0.1"
        onClick={()=>edit()}>Editar</button>
      </td>
    </tr>
    
      
  );
};




















