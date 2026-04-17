//TransactionCard.js
//Exercício 3: Componentização e Estilização Condicional

import PropTypes from "prop-types";

function TransactionCard({ item, onDelete }){

    const isEntrada = item.tipo === "Entrada";

    const style = {
        color: isEntrada ? "#2ecc71" : "#e74c3c",
        fontWeight: "bold"
    };

    return(
        <div className="card">

            <div>
                <h4>{item.descricao}</h4>
                <span>{item.categoria}</span>
                <small> - {item.date}</small>
            </div>

            <div style={style}>
                {isEntrada ? "+" : "-"} R$ {item.valor}
            </div>

            <button onClick={() => onDelete(item.id)}>x</button>

        </div>
    );
}

TransactionCard.propTypes = {
    item: PropTypes.object.isRequired,
    onDelete: PropTypes.func.isRequired
};

export default TransactionCard;