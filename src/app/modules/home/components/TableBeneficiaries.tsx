/* eslint-disable @typescript-eslint/ban-types */

interface Props {
  name: string;
  relation: string;
  phone: string;
  typeOfAccess: string;
  Email: string;
  edit: Function;
}


export const TableBeneficiaries = ({ name, relation, phone, typeOfAccess, Email, edit}: Props) => { 
  return (
    
    <tr className="border-t border-main">
      <td className="text-xs lg:text-lg text-center">{name}</td>
      <td className="text-xs lg:text-lg text-center">{relation}</td>
      <td className="text-xs lg:text-lg text-center">{phone}</td>
      <td className="text-xs lg:text-lg text-center">{typeOfAccess}</td>
      <td className="text-xs lg:text-lg text-center">{Email}</td>
      <td className="text-xs lg:text-lg text-center text-white w-[10%] h-px">
            <button className="bg-main rounded-md px-0.1 lg:px-5 lg:py-0.1"
            onClick={edit}>Editar</button>
      </td>
    </tr>
      
  );
};