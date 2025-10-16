export const Usuario = (props) => {
  const {nombre = 'Desconocido', edad = 0, nacionalidad='Sin especificar'} = props
  return(
    <div>
        <h1>{nombre}</h1>
        <p>{edad}</p>
        <p>{nacionalidad}</p>
        <hr />
    </div>
  );
};