import {useState,useEffect} from "react"

export function PracticaUseEffect(){
    
    const [contador, setContador]=useState(0);
    const [usuario, setUsuario]=useState("Jonatan");

    // Se ejecuta cuando cambia el contador
    useEffect(()=>{
        console.log("El contador cambió:", contador);

        return ()=>{
            
        };
    },[contador]);

    // Se ejecuta cuando cambia el usuario:
    useEffect(()=>{
        console.log("El usuario cambió:",usuario);

        return ()=>{
            
        };
    },[usuario]);

    // Se ejecuta cuando cambia cualquiera de los dos:
    useEffect(()=>{
        console.log("Algo cambió: contador o usuario.")

        return ()=>{
            
        };
    },[contador, usuario]);

    return (
        <div>
            <h1>Contador: {contador}</h1>
            <button onClick={()=>{
                setContador(contador + 1)  
            }}>+1</button>

            <h2>Usuario: {usuario}</h2>
            <button
                onClick={()=>{
                    setUsuario(usuario==="Jonatan" ? "Maria" : "Jonatan")
                }}
            >Cambiar usuario</button>
        </div>
    )
}