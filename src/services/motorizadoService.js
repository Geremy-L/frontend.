const API_URL = "http://localhost:3006/motorizados";

// listar
export async function getMotorizados() {
  const res = await fetch(API_URL);
  return res.json();
}

// obtenr por su id
export async function getMotorizado(id) {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
}

// crear
export async function createMotorizado(motorizado) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(motorizado),
  });
  return res.json();
}

// actualizar
export async function updateMotorizado(id, motorizado) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(motorizado),
  });
  return res.json();
}

// eliminar
export async function deleteMotorizado(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  return res.json();
}
