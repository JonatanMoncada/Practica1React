import { useState } from "react";

export const Counter = ()=>{
    
    const [number, setNumber] = useState(0);
    
    const sumar = ()=>{
        setNumber(number + 1);
    }
    
    const restar = ()=>{
        setNumber(Math.max(0,number - 1));
    }

    const reset = ()=>{
        setNumber(0);
    }
    
    return(
        <div>
            <h2>{number}</h2>
            <div style={{display:"flex", gap:"10px"}}>
                <button onClick={sumar}>Sumar</button>
                <button onClick={restar}>Restar</button>
                <button onClick={reset}>Reset</button>
            </div>
        </div>
    );
};