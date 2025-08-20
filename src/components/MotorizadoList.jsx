import { useEffect, useState } from "react";
import { getMotorizados, deleteMotorizado } from "../services/motorizadoService";

function MotorizadoList({ onEdit }) {
  const [motorizados, setMotorizados] = useState([]);

  const loadMotorizados = async () => {
    const data = await getMotorizados();
    setMotorizados(data);
  };

  const handleDelete = async (id) => {
    if (confirm("¿Seguro que deseas eliminar este motorizado?")) {
      await deleteMotorizado(id);
      loadMotorizados();
    }
  };

  useEffect(() => {
    loadMotorizados();
  }, []);

  return (
    <div>
      <h2>Lista de Motorizados</h2>
      <ul>
        {motorizados.map((m) => (
          <li key={m.id_motorizado}>
            {m.nombre} - {m.placa_vehiculo} - {m.dni} - {m.telefono}
            <button onClick={() => onEdit(m)}>✏️ Editar</button>
            <button onClick={() => handleDelete(m.id_motorizado)}>🗑 Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MotorizadoList;
