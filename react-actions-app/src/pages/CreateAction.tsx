import { useForm } from "react-hook-form";
import { createAction, type CreateActionPayload } from "../api/actions.api";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function CreateAction() {
  const { register, handleSubmit, formState: { errors } } =
    useForm<CreateActionPayload>();

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      setError("");

      // Convertir status de string a number (Active = 1, Inactive = 0)
      const statusNumber = data.status === "Active" ? 1 : 0;

      await createAction({
        name: data.name,
        description: data.description,
        status: statusNumber,
      });

      navigate("/dashboard");
    } catch (err) {
      setError("Error al crear la acción");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Crear Acción</h2>

      <input
        placeholder="Nombre"
        {...register("name", { required: true })}
      />
      {errors.name && <p>El nombre es obligatorio</p>}

      <textarea
        placeholder="Descripción"
        {...register("description", { required: true })}
      />
      {errors.description && <p>La descripción es obligatoria</p>}

      <select {...register("status", { required: true })}>
        <option value="">Seleccione estado</option>
        <option value="Active">Activo</option>
        <option value="Inactive">Inactivo</option>
      </select>
      {errors.status && <p>El estado es obligatorio</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Guardando..." : "Crear"}
      </button>

      {error && <p>{error}</p>}
    </form>
  );
}
