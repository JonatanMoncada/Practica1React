import {useRef, useState} from "react"

export function ContadorUseRef(){
    const [contador, setContador] = useState(0);
    const clickRef = useRef(0);

    const incrementar = ()=>{
        setContador(contador + 1);
        clickRef.current += 1;
        console.log("Clicks totales:", clickRef.current)
    };

    return (
        <div>
            <h1>Contador:{contador}</h1>
            <button onClick={incrementar}>Incrementar</button>
        </div>
    )
}