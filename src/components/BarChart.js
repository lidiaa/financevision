//BarChart.js

import { Bar } from "react-chartjs-2";
//Exercício 1: Configuração e Tipagem
import {
    Chart as ChartJS,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend
} from "chart.js";

import PropTypes from "prop-types";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

//Exercício 2: Lógica de Agrupamento com .reduce()
function BarChart({ data }){

    const entradas = data
        .filter(t => t.tipo === "Entrada")
        .reduce((acc, t) => acc + t.valor, 0);

    const saidas = data
        .filter(t => t.tipo === "Saída")
        .reduce((acc, t) => acc + t.valor, 0);

    const chart = {
        labels: ["Entradas", "Saídas"],
        datasets: [{
            label: "Fluxo de Caixa",
            data: [entradas, saidas],
            backgroundColor: ["#2ecc71", "#e74c3c"]
        }]
    };

    return <Bar data={chart} />;
}

BarChart.propTypes = {
    data: PropTypes.array.isRequired
};

export default BarChart;