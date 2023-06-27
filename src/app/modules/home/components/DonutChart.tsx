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
        labels: ["Yes", "No"],
        datasets:[{
            label:"Poll",
            data:[ 3 , 6 ],
            backgroundColor: ["orange", "red"],
            borderColor: ["orange", "red"],
        }]
        
    };

    const misoptions = {
       
    };

    return <Doughnut data={midata} options={misoptions}/>
}

export default DonutChart;
