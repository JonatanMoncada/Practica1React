export const Producto = (props)=>{
    const {nombre="Producto genérico",precio = 0, enStock=false} = props;
    return(
        <div style={{
            border: "1px solid #ccc",
            padding: "10px",
            margin: "10px",
            borderRadius:"8px",
            width:"200px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
        }}>
            <h2>{nombre}</h2>
            <p>Precio: ${precio}</p>
            <p style={{color: enStock?"green":"red"}}>{enStock ? "Disponible" : "Agotado"}</p>
        </div>
    );
}