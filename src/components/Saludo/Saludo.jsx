export function Saludo({nombre='desconocido'}){
    // const nombre = 'Jonatan';
    return <h1>Hola {nombre}, bienvenido a React. 🙌</h1>;
}

// Otra manera de usar props:
/* export function Saludo(props){
    // const nombre = 'Jonatan';
    return <h1>Hola {props.nombre}, bienvenido a React. 🙌</h1>;
} */