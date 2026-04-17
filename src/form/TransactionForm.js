//TransactionForm.js

import { useState } from "react";
import PropTypes from "prop-types";

const INITIAL = {
    descricao: "",
    valor: "",
    categoria: "",
    tipo: "Entrada"
};

function TransactionForm({ onAdd }){

    const [form, setForm] = useState(INITIAL);

    function handleChange(e){
        let { name, value } = e.target;

        if(name === "valor" && value < 0){
            value = 0;
        }

        setForm({
            ...form,
            [name]: value
        });
    }

    function handleSubmit(){
        if(!form.descricao || !form.valor || !form.categoria){
            return;
        }

        onAdd({
            ...form,
            valor: Number(form.valor),
            date: new Date().toLocaleDateString()
        });

        setForm(INITIAL);
    }

    return(
        <div className="form">

            <input name="descricao" value={form.descricao} onChange={handleChange} placeholder="Descrição"/>

            <input name="valor" type="number" min="0" value={form.valor} onChange={handleChange} placeholder="Valor"/>

            <select name="categoria" value={form.categoria} onChange={handleChange}>
                <option value="">Selecione a categoria</option>
                <option value="Salário">Salário</option>
                <option value="Investimentos">Investimentos</option>
                <option value="Alimentação">Alimentação</option>
                <option value="Transporte">Transporte</option>
                <option value="Aluguel">Moradia</option>
                <option value="Saúde">Saúde</option>
                <option value="Lazer">Lazer</option>
                <option value="Educação">Educação</option>
                <option value="Outros">Outros</option>
            </select>

            <select name="tipo" value={form.tipo} onChange={handleChange}>
                <option value="Entrada">Entrada</option>
                <option value="Saída">Saída</option>
            </select>

            <button
                onClick={handleSubmit}
                disabled={!form.descricao || !form.valor || !form.categoria}
            >
                Adicionar
            </button>

        </div>
    );
}

TransactionForm.propTypes = {
    onAdd: PropTypes.func.isRequired
};

export default TransactionForm;