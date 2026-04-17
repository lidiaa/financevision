//DoughnutChart.js

import { Doughnut } from "react-chartjs-2";
//Exercício 1: Configuração e Tipagem
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import PropTypes from "prop-types";

ChartJS.register(ArcElement, Tooltip, Legend);

//Exercício 2: Lógica de Agrupamento com .reduce()
function DoughnutChart({ data }){

    const despesas = data.filter(t => t.tipo === "Saída");

    const agrupado = despesas.reduce((acc, item) => {
        acc[item.categoria] = (acc[item.categoria] || 0) + item.valor;
        return acc;
    }, {});

    const chart = {
        labels: Object.keys(agrupado),
        datasets: [{
            data: Object.values(agrupado),
            backgroundColor: ["#e74c3c", "#f39c12", "#9b59b6", "#3498db"]
        }]
    };

    return <Doughnut data={chart} />;
}

DoughnutChart.propTypes = {
    data: PropTypes.array.isRequired
};

export default DoughnutChart;