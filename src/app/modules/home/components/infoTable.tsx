/* eslint-disable @typescript-eslint/no-explicit-any */

import { Link } from "react-router-dom";
interface Props {
  table: any;
}
export const InfTable = ({table}: Props) => {
  const { title, link, expiration, func} = table;
  console.log()
  return (
          <tr>
            <th className="border-4 border-[#37C2EC] text-main text-lg font-medium">
              {link.length > 0 
                ? <Link className="text-[#6BCDCC]" to={link} target="_blank">{title}</Link>
                : title}
            </th>
            <th className="border-4 border-[#37C2EC] text-main text-lg font-medium">{expiration}</th>
            <th className="border-4 border-[#37C2EC] text-main text-lg font-medium text-left">{func}</th>
          </tr>
        )
};