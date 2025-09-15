import react, { useState } from "react";
import "../styles/multiplicar.scss";

function multiplicar() {
    const[num1, setNum1] = useState("");
    const[num2, setNum2] = useState("");
    const[Resultado, setResultado] = useState(null);

    function calcular() {
        setResultado(Number(num1) * Number(num2));
    }
    return (
        <div className="multiplicar">
            <h1>Eu não sei</h1>
            <input
            type="number"
            placeholder= "numero1"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}/>
            <input
            type="number"
            placeholder= "numero2"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}/>
        
            <button onClick={calcular}>Calcular</button>
            {Resultado !== null && <p>Resultado: {num1 * num2} </p>}
        </div>
    );
}
export default multiplicar;

