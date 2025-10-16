import {useState, useEffect} from 'react';

export const Texto = ()=>{

    const [text, setText] = useState("");

    const handleText = (e)=>{
        setText(e.target.value);
    }

    useEffect(()=>{
        console.log("Componente montado.");
    }, []); 

    return (
        <div>
            <input type="text" name="" id="" onChange={handleText} />
            <h2>{text}</h2>
        </div>
    )
}