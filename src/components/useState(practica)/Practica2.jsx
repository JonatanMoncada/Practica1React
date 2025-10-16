import {useState} from "react"

export function CombinadoContadorInput(){
    const [count, setCount] = useState(0);

    const [texto, setTexto] = useState("");

    // funciones del contador:
    const incrementar = ()=>{
        setCount(count + 1);
    }

    const decrementar = ()=>{
        setCount(Math.max(0, count - 1));
    }

    const resetear = ()=>{
        setCount(0);
    }

    // función para el input:
    const manejarInput = (e)=> {
        setTexto(e.target.value);
    }

    return(
        <div style={{padding:"20px"}}>
            <h1>Ejemplo con multiples estados</h1>

            {/* Contador */}
            <section>
                <h2>Contador:{count}</h2>
                <button onClick={incrementar}>Incrementar</button>
                <button onClick={decrementar}>Decrementar</button>
                <button onClick={resetear}>Reiniciar</button>
            </section>
            <hr />
            <section>
                <h2>Input Controlado</h2>
                <input 
                    type="text" 
                    value={texto}
                    onChange={manejarInput}
                    placeholder="Escribir algo...."
                />
                <p>Texto escrito: {texto}</p>
            </section>
        </div>
    )
}