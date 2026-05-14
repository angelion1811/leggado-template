
interface prop {
  ID: number;
  Name: string;
  Date: string;
  Hours: string;
  Suggestions: string;
}
export const ContentTableSuggestions = ({ID, Name, Date, Hours, Suggestions} : prop) => {
  


  return (
    
    <tr className="border-t border-main">
      <td className="un_one px-2 h-[2.3rem] text-xs lg:text-sm text-center">{ID}</td>
      <td className="px-2 h-[2.3rem] text-xs lg:text-sm text-center">{Name}</td>
      <td className="un_one px-2 h-[2.3rem] text-xs lg:text-sm text-center">{Date}</td>
      <td className="un_one px-2 h-[2.3rem] text-xs lg:text-sm text-center">{Hours}</td>
      <td className="px-2 h-[2.3rem] text-xs lg:text-xs text-center line-clamp-2 overflow-y-scroll">{Suggestions}</td>
    </tr>
    
      
  );
};




















