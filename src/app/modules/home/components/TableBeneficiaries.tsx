/* eslint-disable @typescript-eslint/ban-types */

interface Props {
  name: string;
  relation: string;
  phone: string;
  typeOfAccess: string;
  Email: string;
  password:string;
  edit: Function;
}


export const TableBeneficiaries = ({ name, relation, phone, typeOfAccess, Email, password, edit}: Props) => { 
  return (
    
    <tr className="border-t border-main">
      <td className="py-1 my-1 text-sm xl:text-lg text-center font-sans">{name}</td>
      <td className="py-1 my-1 text-sm xl:text-lg text-center">{relation}</td>
      <td className="py-1 my-1 text-sm xl:text-lg text-center">{phone}</td>
      <td className="py-1 my-1 text-sm xl:text-lg text-center">{typeOfAccess}</td>
      <td className="py-1 my-1 text-sm xl:text-lg text-center">{Email}</td>
      <td className="py-1 my-1 text-sm xl:text-lg text-center">********</td>
      <td className="py-1 my-1 text-sm xl:text-lg text-center text-white w-[10%] h-px">
            <button className="bg-main rounded-md px-0.1 lg:px-5 lg:py-0.1"
            onClick={() => edit()}>Editar</button>
      </td>
    </tr>
      
  );
};