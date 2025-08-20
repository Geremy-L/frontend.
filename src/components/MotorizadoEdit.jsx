import { useState, useEffect } from "react";
import { updateMotorizado } from "../services/motorizadoService";

function MotorizadoEdit({ motorizado, onUpdated, onCancel }) {
  const [form, setForm] = useState(motorizado);

  useEffect(() => {
    setForm(motorizado);
  }, [motorizado]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateMotorizado(form.id_motorizado, form);
    onUpdated();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Editar Motorizado</h2>
      <input name="nombre" value={form.nombre} onChange={handleChange} />
      <input name="placa_vehiculo" value={form.placa_vehiculo} onChange={handleChange} />
      <input name="dni" value={form.dni} onChange={handleChange}  maxLength={8} minLength={8}/>
      <input name="telefono" value={form.telefono} onChange={handleChange} maxLength={9} minLength={9}/>
      <button type="submit">Actualizar</button>
      <button type="button" onClick={onCancel}>Cancelar</button>
    </form>
  );
}

export default MotorizadoEdit;
