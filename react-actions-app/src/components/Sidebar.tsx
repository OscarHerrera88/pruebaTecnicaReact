import { NavLink } from "react-router-dom";
import logo from "../assets/logo Mipr pagina web.png";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {/* LOGO */}
      <div className="sidebar-logo">
        <img src={logo} alt="Logo" />
        <span>Admin Panel</span>
      </div>

      {/* MENU */}
      <nav className="sidebar-menu">
        <NavLink to="/dashboard" className="sidebar-link">
          📊 Dashboard
        </NavLink>

        <NavLink to="/dashboard" className="sidebar-link">
          ⚙️ Acciones
        </NavLink>

        <NavLink to="/dashboard" className="sidebar-link">
          👤 Usuarios
        </NavLink>
      </nav>

      {/* FOOTER */}
      <div className="sidebar-footer">
        <button
          className="sidebar-logout"
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }}
        >
          🚪 Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
