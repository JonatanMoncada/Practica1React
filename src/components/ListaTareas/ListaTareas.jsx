import {useState} from 'react';

export const ListaTareas = () => {

    const [tareas, setTareas] = useState([]);
    const [nuevaTarea, setNuevaTarea]= useState("");

    const handlerAgregarNuevaTarea = ()=>{
        if(nuevaTarea.trim() === ''){
            return;
        }

        setTareas([...tareas, nuevaTarea])
    }

    return (
        <div style={{display:"flex", flexDirection:"column"}}>
            <h1>Lista de tareas</h1>
            <input placeholder='Escribir nueva tarea' type="text" value={nuevaTarea} onChange={(e)=>setNuevaTarea(e.target.value)}/>
            <button onClick={handlerAgregarNuevaTarea} style={{marginTop:"10px"}}>Agregar</button>
            <ol>
                {
                    tareas.map((t, index)=>{
                        return <li key={index}> {t} </li>
                    })
                }
            </ol>
        </div>
    )
}