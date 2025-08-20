
import { Link } from "react-router-dom";
import "./App.css"; 

export default function Welcome() {
  return (
    <div className="welcome-container">
      <h1>EXAMEN FINAL</h1>

      <h2>EQUIPO DE TRABAJO</h2>
      <ul>
        <li>LAPA BOHORQUEZ GEREMY (LAPA)</li>
        <li>CRUZ HUAMANCHA JANDEL (RANDU)</li>
        <li>LIZARASO ROJAS JOHN STIVEN (JOU GONZALES)</li>
      </ul>

      <Link to="/motorizados" className="welcome-button">
        Ir a Gestión de Motorizados
      </Link>
    </div>
  );
}



