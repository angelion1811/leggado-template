import { Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(
   ArcElement,
   Tooltip,
   Legend
);






export const DonutChart =() => {
    const midata = {
        labels: ["", "", ""],
        datasets:[{
            label:"Poll",
            data:[ 3 , 6, 7],
            backgroundColor: ["#4B9E65", "#312976", "#F1A300"],
        }]
        
    };

    const misoptions = {
    
    };

    return <Doughnut className='col col-12 md:col-10 justify-center min-h-[15rem] max-h-[15rem]  md:max-h-[18rem] md:min-h-[18rem]' data={midata} options={misoptions}/>
}

export default DonutChart;
