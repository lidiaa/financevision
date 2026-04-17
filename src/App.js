import { useEffect, useState } from "react";
import "./App.css";
import { getData, storeData } from "./helper/LocalStorage";
import { v4 as uuidv4 } from "uuid";

import TransactionForm from "./form/TransactionForm";
import TransactionCard from "./components/TransactionCard";
import DoughnutChart from "./components/DoughnutChart";
import BarChart from "./components/BarChart";

function load(){
    return getData("finance") || [];
}

function App(){

    const [data, setData] = useState(load());
    const [filter, setFilter] = useState("Todos");

    useEffect(() => {
        storeData("finance", data);
    }, [data]);

    function add(item){
        setData([...data, { ...item, id: uuidv4() }]);
    }

    function remove(id){
        setData(data.filter(i => i.id !== id));
    }

    const filtered = data.filter(item => {
        if(filter === "Todos") return true;
        return item.tipo === filter;
    });

    const entradas = data
        .filter(t => t.tipo === "Entrada")
        .reduce((a, b) => a + b.valor, 0);

    const saidas = data
        .filter(t => t.tipo === "Saída")
        .reduce((a, b) => a + b.valor, 0);

    const saldo = entradas - saidas;

    return(
        <div className="app">

            <h1>FinanceVision</h1>

            <div className="summary">

                <div>
                    <h3>Saldo</h3>
                    <p>R$ {saldo.toFixed(2)}</p>
                </div>

                <div>
                    <h3>Entradas</h3>
                    <p>R$ {entradas.toFixed(2)}</p>
                </div>

                <div>
                    <h3>Saídas</h3>
                    <p>R$ {saidas.toFixed(2)}</p>
                </div>

            </div>

            <TransactionForm onAdd={add} />

            <div className="filters">
                <button onClick={() => setFilter("Todos")}>Todos</button>
                <button onClick={() => setFilter("Entrada")}>Entradas</button>
                <button onClick={() => setFilter("Saída")}>Saídas</button>
            </div>

            <div className="charts">
                <div>
                    <BarChart data={data} />
                </div>
                <div>
                    <DoughnutChart data={data} />
                </div>
            </div>

            <div className="list">
                {filtered.map(item => (
                    <TransactionCard
                        key={item.id}
                        item={item}
                        onDelete={remove}
                    />
                ))}
            </div>

        </div>
    );
}

export default App;