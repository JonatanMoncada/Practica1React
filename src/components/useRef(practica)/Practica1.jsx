import {useRef} from "react"

export function Formulario(){
    const inputRef = useRef(null);

    const enfocarInput = () => {
        inputRef.current.focus();
    }    

    const limpiarInput = () => {
        inputRef.current.value="";
    }

    return(
        <div>
            <h1>Ejemplo con useRef</h1>

            <input 
                type="text" 
                placeholder="Escribir algo..."
                ref={inputRef}
            />

            <button onClick={enfocarInput}>Enfocar</button>
            <button onClick={limpiarInput}>Limpiar</button>

        </div>
    )
}