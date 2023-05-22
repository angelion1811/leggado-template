import { Link } from "react-router-dom";
interface Props {
  table: any;
}
export const InfTable = ({table}: Props) => {
  const { title, link, expiration, func} = table;
  return (
          <tr>
            <th className="border-4 border-[#37C2EC] text-main text-lg font-medium"><Link className="text-[#6BCDCC]" to={link}>{title}</Link></th>
            <th className="border-4 border-[#37C2EC] text-main text-lg font-medium">{expiration}</th>
            <th className="border-4 border-[#37C2EC] text-main text-lg font-medium text-left">{func}</th>
          </tr>
        )
};