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
        labels: ["ingresos", "ventas", "compartidos"],
        datasets:[{
            label:"cant",
            data:[ 5.265 , 1.199, 9.535],
            backgroundColor: ["#4B9E65", "#312976", "#F1A300"],
        }]
        
    };

    const misoptions = {
    
    };

    return <Doughnut className='min-h-[15rem] md:min-h-[18rem] ' data={midata} options={misoptions}/>
}

export default DonutChart;
