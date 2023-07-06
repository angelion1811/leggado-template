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
      <td className="py-1 my-1 text-sm xl:text-lg text-center">{phone}</td>
      <td className="py-1 my-1 text-sm xl:text-lg text-center">{typeOfAccess}</td>
      <td className="py-1 my-1 text-sm xl:text-lg text-center">{Email}</td>
      <td className="py-1 my-1 text-sm xl:text-lg text-center">
        <div className="row">
          <div className="col col-8">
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
          <div className="col col-2">
            <button onClick={()=>setShowPassword(!showPassword)} className="px-1 bg-main rounded-lg text-white" >
              Ver
            </button>
          </div>

        </div>
      </td>
      <td className="py-1 my-1 text-sm xl:text-lg text-center text-white w-[10%] h-px">
            <button className="bg-main rounded-md px-0.1 lg:px-5 lg:py-0.1"
            onClick={() => edit()}>Editar</button>
      </td>
    </tr>
      
  );
};