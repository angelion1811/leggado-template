
interface Props {
  Date: string;
  hours: string;
  type: string;
}


export const TableLife = ({ Date, hours, type }: Props) => { 
  return (
    
      <tr className="border-t border-main">
        <td className="text-xs lg:text-lg text-center">{Date}</td>
          <td className="text-xs lg:text-lg text-center">{hours}</td>
          <td className="text-xs lg:text-lg text-center text-white w-[10%] h-px">
              <span className="bg-main rounded-md px-5 py-0.1">{type}</span>
          </td>
      </tr>
      
  );
};