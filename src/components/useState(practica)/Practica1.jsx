import {useState} from "react"

export function CajaTexto(){
    const [texto, setTexto] = useState("");

    const manejarCambio = (e)=>{
        setTexto(e.target.value);
    };


    return(
        <div>
            <h2>Escribe algo:</h2>
            <input 
                type="text" 
                value={texto}
                onChange={manejarCambio}
                placeholder="Escribir algo aquí..."
            />
            <p>Lo que escribiste: <strong>{texto}</strong></p>
        </div>
    )
}