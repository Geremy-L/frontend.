import { useState } from "react";
import { createMotorizado } from "../services/motorizadoService";

function MotorizadoForm({ onCreated }) {
  const [form, setForm] = useState({
    nombre: "",
    placa_vehiculo: "",
    dni: "",
    telefono: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createMotorizado(form);
    setForm({ nombre: "", placa_vehiculo: "", dni: "", telefono: "" });
    onCreated();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registrar Motorizado</h2>
      <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} />
      <input name="placa_vehiculo" placeholder="Placa" value={form.placa_vehiculo} onChange={handleChange} />
      <input name="dni" placeholder="DNI" value={form.dni} onChange={handleChange} maxLength={8}/>
      <input name="telefono" placeholder="Teléfono" value={form.telefono} onChange={handleChange} maxLength={9} />
      <button type="submit">Guardar</button>
    </form>
  );
}

export default MotorizadoForm;
