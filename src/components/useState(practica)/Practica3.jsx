import { useState } from "react";

export function CalcularIMC() {
  // Estados para los inputs
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [imc, setIMC] = useState(null);

  // Función para calcular el IMC
  const calcularIMC = (e) => {
    e.preventDefault(); // Evita que la página se recargue

    if (peso > 0 && altura > 0) {
      const alturaEnMetros = altura / 100; // Convertimos cm a metros
      const resultado = peso / (alturaEnMetros * alturaEnMetros);
      setIMC(resultado.toFixed(2));
    } else {
      setIMC(null);
    }
  };

  return (
    <div style={{ padding: "30px", border:"1px solid #ccc", borderRadius:"8px" }}>
      <h1>Calculadora de IMC</h1>
      <form style={{lineHeight:"3"}} onSubmit={calcularIMC}>
        <div>
          <label>Peso (kg): </label>
          <input
            type="number"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            placeholder="Ej: 70"
          />
        </div>

        <div>
          <label>Altura (cm): </label>
          <input
            type="number"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
            placeholder="Ej: 170"
          />
        </div>

        <button type="submit">Calcular</button>
      </form>

        {
            imc !== null ? 
                (
                    <div style={{ marginTop: "20px" }}>
                        <h2>Tu IMC es: {imc}</h2>
                        <p>Observación: <span>
                                {imc < 18.5 ? "Bajo peso"
                                    : imc < 25 ? "Peso normal"
                                        : imc < 30 ? "Sobrepeso"
                                            : "Obesidad"}
                            </span>  
                        </p>
                    </div>
                ) : null
        }
    </div>
  );
}


