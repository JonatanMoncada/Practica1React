import { useState, useMemo } from "react";

export function Numeros() {
  const [numeros] = useState([1,2,3,4,5,6,7,8,9,10]);
  const [filtro, setFiltro] = useState("todos");

  // useMemo memoriza el resultado del filtrado
  const numerosFiltrados = useMemo(() => {
    console.log("Calculando números filtrados...");
    if (filtro === "pares") {
      return numeros.filter(n => n % 2 === 0);
    }
    if (filtro === "impares") {
      return numeros.filter(n => n % 2 !== 0);
    }
    return numeros;
  }, [filtro, numeros]); // solo recalcula si cambia filtro o numeros

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <h2>Lista de números</h2>

      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setFiltro("todos")}>Todos</button>
        <button onClick={() => setFiltro("pares")}>Pares</button>
        <button onClick={() => setFiltro("impares")}>Impares</button>
      </div>

      <ul style={{listStyle:"none"}}>
        {numerosFiltrados.map((n, i) => (
          <li key={i}>{n}</li>
        ))}
      </ul>
    </div>
  );
}
