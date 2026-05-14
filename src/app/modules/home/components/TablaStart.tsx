
import {LinesChart} from '../components/LineChart';
export const TableStart = () => {
  
  return (
    
    <div className=" bg-[white] rounded-3xl  md:rounded-[6rem] min-h-[10rem] drop-shadow-2xl p-5 overflow-auto">
      <div className='row min-w-[29rem] md: justify-center'>
        <div className='col col-12 justify-center'>
          <div className='row justify-center'>
          <LinesChart/>
          </div>
        </div>
      </div>
    </div>
      
  );
};




















