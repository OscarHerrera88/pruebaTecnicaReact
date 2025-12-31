import { useForm } from "react-hook-form";
import { useState } from "react";
import { loginApi } from "../api/auth.api";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo Mipr pagina web.png";

interface LoginForm {
  email: string;
  password: string;
}

export default function Login() {
  const { register, handleSubmit } = useForm<LoginForm>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    setError("");

    try {
      const response = await loginApi({
        UserName: data.email,
        Password: data.password,
      });

      localStorage.setItem("token", response);
      navigate("/dashboard");
    } catch {
      setError("Credenciales incorrectas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="card login-card">

        {/* LOGO */}
        <div className="login-logo">
          <img src={logo} alt="Logo empresa" />
        </div>

        <h2>Iniciar sesión</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            placeholder="Correo electrónico"
            {...register("email", { required: true })}
          />

          <input
            type="password"
            placeholder="Contraseña"
            {...register("password", { required: true })}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Validando..." : "Ingresar"}
          </button>

          {error && <p className="error-text">{error}</p>}
        </form>
      </div>
    </div>
  );
}
