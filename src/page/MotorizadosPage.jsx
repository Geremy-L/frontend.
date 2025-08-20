import { useState } from "react";
import MotorizadoList from "../components/MotorizadoList";
import MotorizadoForm from "../components/MotorizadoForm";
import MotorizadoEdit from "../components/MotorizadoEdit";

export default function MotorizadosPage() {
  const [editing, setEditing] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const reload = () => setRefresh(!refresh);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Gestión de Motorizados</h1>

      {editing ? (
        <MotorizadoEdit
          motorizado={editing}
          onUpdated={() => {
            setEditing(null);
            reload();
          }}
          onCancel={() => setEditing(null)}
        />
      ) : (
        <MotorizadoForm onCreated={reload} />
      )}

      <MotorizadoList key={refresh} onEdit={setEditing} />
    </div>
  );
}
