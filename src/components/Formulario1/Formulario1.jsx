import { useState } from "react";

export function MostrarValorInput(){
    const [valor, setValor] = useState('');

    const cambiarValor = (e)=>{
        setValor(e.target.value);
    }
    
    return (
        <div>
            <label htmlFor="txtValor">Escribir lo que guste: </label>
            <input type="text" onChange={cambiarValor} id="txtValor" />
            <h2>{valor}</h2>
        </div>
    )
}