import {useState, useEffect} from "react"

export function Contador(){

    const [contador, setContador] = useState(0);
    
    // useEfect
    useEffect(()=>{
        console.log("El contador cambió:",contador);

        return ()=>{
            console.log("Limpiando antes de actualizar el contador...");
        };
    },[contador]);


    return(
        <div>
            <h1>Contador: {contador}</h1>
            <button onClick={()=>setContador(contador+1)}>Incrementar</button>
        </div>
    )
}