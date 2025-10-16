import { useState } from "react";
import { Texto } from "./Texto";


export function MostrarOcultarTexto(){
    const [show, setShow] = useState(false);

    const hanleShow = ()=>{
        setShow(!show);
    }

    return(
        <div>
            <button onClick={hanleShow}> {show === true ? "Ocultar" : "Mostrar"} </button>
            {show === true ? <Texto/> : <h2></h2>}
        </div>
    );
}