import { useEffect, useState, useCallback } from "react";
import {
  getActions,
  createAction,
  updateAction,
  deleteAction,
  type Action,
} from "../api/actions.api";

import Sidebar from "../components/sidebar.tsx";
import Modal from "../components/Modal";

import "../styles/dashboard.css";
import "../styles/sidebar.css";

export default function Dashboard() {
  const [actions, setActions] = useState<Action[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  /* ===== MODALES ===== */
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [actionToDelete, setActionToDelete] = useState<string | null>(null);

  /* ===== FORM ===== */
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Active");
  const [editingId, setEditingId] = useState<string | null>(null);

  const pageSize = 10;

  /* ===== LOAD ACTIONS ===== */
  const loadActions = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getActions(page, pageSize);

      if (response?.data?.data && Array.isArray(response.data.data)) {
        setActions(response.data.data);
      } else {
        setError("Estructura de datos inesperada");
      }
    } catch {
      setError("Error cargando acciones");
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  useEffect(() => {
    loadActions();
  }, [loadActions]);

  /* ===== FORM SUBMIT ===== */
  const handleSubmit = async () => {
    if (!name.trim()) {
      alert("El nombre es obligatorio");
      return;
    }

    const statusNumber = status === "Active" ? 1 : 0;

    try {
      if (editingId) {
        await updateAction(editingId, {
          name,
          description,
          status: statusNumber,
        });
      } else {
        await createAction({
          name,
          description,
          status: statusNumber,
        });
      }

      closeFormModal();
      loadActions();
    } catch {
      alert("Error guardando la acción");
    }
  };

  const openCreateModal = () => {
    resetForm();
    setIsFormModalOpen(true);
  };

  const openEditModal = (action: Action) => {
    setEditingId(action.id);
    setName(action.name);
    setDescription(action.description ?? "");
    setStatus(action.status === 1 ? "Active" : "Inactive");
    setIsFormModalOpen(true);
  };

  const closeFormModal = () => {
    setIsFormModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setName("");
    setDescription("");
    setStatus("Active");
    setEditingId(null);
  };

  /* ===== DELETE ===== */
  const openDeleteModal = (id: string) => {
    setActionToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!actionToDelete) return;

    try {
      await deleteAction(actionToDelete);
      loadActions();
    } catch {
      alert("Error eliminando acción");
    } finally {
      setIsDeleteModalOpen(false);
      setActionToDelete(null);
    }
  };

  /* ===== STATES ===== */
  if (loading) return <p>Cargando...</p>;
  if (error) return <p className="error-text">{error}</p>;

  /* ===== RENDER ===== */
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <div className="app-container" style={{ flex: 1 }}>
        <div className="dashboard-card">
          {/* HEADER */}
          <header className="dashboard-header">
            <h2>Gestión de Acciones</h2>
            <button className="primary" onClick={openCreateModal}>
              + Nueva Acción
            </button>
          </header>

          {/* TABLE */}
          <table className="actions-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {actions.length === 0 ? (
                <tr>
                  <td colSpan={3}>No hay acciones</td>
                </tr>
              ) : (
                actions.map((action) => (
                  <tr key={action.id}>
                    <td>{action.name}</td>
                    <td>
                      <span
                        className={
                          action.status === 1
                            ? "badge active"
                            : "badge inactive"
                        }
                      >
                        {action.status === 1 ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="link"
                        onClick={() => openEditModal(action)}
                      >
                        Editar
                      </button>
                      <button
                        className="danger"
                        onClick={() => openDeleteModal(action.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* PAGINATION */}
          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              Anterior
            </button>
            <span>Página {page}</span>
            <button onClick={() => setPage(page + 1)}>Siguiente</button>
          </div>
        </div>
      </div>

      {/* CREATE / EDIT MODAL */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={closeFormModal}
        title={editingId ? "Editar Acción" : "Crear Acción"}
      >
        <input
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <div className="form-actions">
          <button onClick={handleSubmit}>
            {editingId ? "Actualizar" : "Crear"}
          </button>
          <button className="secondary" onClick={closeFormModal}>
            Cancelar
          </button>
        </div>
      </Modal>

      {/* DELETE CONFIRM MODAL */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirmar eliminación"
      >
        <p>¿Estás seguro de que deseas eliminar esta acción?</p>

        <div className="form-actions">
          <button className="danger" onClick={confirmDelete}>
            Eliminar
          </button>
          <button
            className="secondary"
            onClick={() => setIsDeleteModalOpen(false)}
          >
            Cancelar
          </button>
        </div>
      </Modal>
    </div>
  );
}
