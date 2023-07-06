import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const beneficios = [0, 56, 20, 36, 80, 40, 70];
const dias = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"];
const otraLineaData = [20, 25, 60, 65, 45, 10, 0]
const midata = {
    labels: dias,
    datasets: [ // Cada una de las líneas del gráfico
        {
            label: '',
            data: beneficios,
            tension: 0.5,
            fill : false,
            borderColor: 'rgba(37, 41, 88, 0.5)',
            backgroundColor: 'rgba(37, 41, 88, 0.5)',
            pointRadius: 5,
            pointBorderColor: 'rgba(37, 41, 88, 0.5)',
            pointBackgroundColor: 'rgba(37, 41, 88, 0.5)',
        },
        {
            label: '',
            data: otraLineaData,
            tension: 0.5,
            fill : false,
            borderColor: 'rgb(2, 51, 91)',
            backgroundColor: 'rgb(2, 51, 91)',
            pointRadius: 5,
            pointBorderColor: 'rgb(2, 51, 91)',
            pointBackgroundColor: 'rgb(2, 51, 91)',
        },
    ],
};

const misoptions = {
    scales : {
        y : {
            min : 0
        },
        x: {
            ticks: { color: 'rgb(2, 51, 91)'}
        }
    }
};

export const LinesChart2 =() => {
    return <Line className='col col-12 justify-center min-h-[15rem]  md:min-h-[20rem]' data={midata} options={misoptions}/>
}

export default LinesChart2;
