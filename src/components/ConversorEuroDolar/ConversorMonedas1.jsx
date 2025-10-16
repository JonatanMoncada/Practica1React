import { useEffect, useRef, useState } from "react";
import "./estilosConversor.css";

export function Convertir_Euro_Dolar(){
    const [valorCambio, setValorCambio] = useState(null);
    
    const eurosRef = useRef();
    const resultadoRef = useRef();

    useEffect(()=>{
        const llamaApiCambio = async () => {
            try{
                const respuesta = await fetch("https://api.frankfurter.dev/v1/latest?base=EUR&symbols=USD");
                const datos = await respuesta.json();
                // console.log(datos.rates.USD);
                setValorCambio(datos.rates.USD)
            }
            catch(err){
                console.error("Error al acceder a la API:", err);
            }
        };

        llamaApiCambio();

    }, []);

    const calcular = ()=>{
        const eurosValor = eurosRef.current.value;
        // const dolares = eurosValor * 1.08;
        const dolares = eurosValor * valorCambio;
        resultadoRef.current.textContent = dolares.toFixed(2) + " $";
    }

    return(
        <div className="conversor">
            <h1>Conversor Euro a Dolar</h1>
            <input placeholder="Euros" ref={eurosRef} type="text" />
            <button onClick={calcular}>Convertir</button>
            <p ref={resultadoRef}></p>
        </div>
    )
}