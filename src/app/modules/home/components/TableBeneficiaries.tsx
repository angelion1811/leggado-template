/* eslint-disable @typescript-eslint/ban-types */

import { useState } from "react";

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
  const [showPassword, setShowPassword] = useState(false); 
  return (
    
    <tr className="border-t border-main">
      <td className="py-1 my-1 text-sm xl:text-lg text-center font-sans">{name}</td>
      <td className="py-1 my-1 text-sm xl:text-lg text-center">{relation}</td>
      <td className="un_last py-1 my-1 text-sm xl:text-lg text-center">{phone}</td>
      <td className="un_one  py-1 my-1 text-sm xl:text-lg text-center">{typeOfAccess}</td>
      <td className="un_first py-1 my-1 text-sm xl:text-lg text-center">{Email}</td>
      <td className="un_first  py-1 my-1 text-sm xl:text-lg text-center">
        <div className="row justify-center gap-4">
          <div className="col col-6">
            { !showPassword?
            <span>
              ********
            </span>
            :
            <span>
              {`${password}`}
            </span>
            }
          </div>
          <div className="col col-2 flex justify-center">
            <button onClick={()=>setShowPassword(!showPassword)} className="bg-main rounded-md text-white px-1 lg:px-5 lg:py-0.1" >
              Ver
            </button>
          </div>

        </div>
      </td>
      <td className="text-sm xl:text-lg text-center text-center text-white ">
            <button className="bg-main rounded-md px-1 lg:px-5 lg:py-0.1"
            onClick={() => edit()}>Editar</button>
      </td>
    </tr>
      
  );
};