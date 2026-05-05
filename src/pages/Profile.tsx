import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string>("");

  const handleLogout = async () => {
    setError("");
    try {
      await logout();
      navigate("/login");
    } catch {
      setError("No se pudo cerrar sesión.");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto", padding: "1rem" }}>
      <h2>Mi perfil</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ marginBottom: "1rem" }}>
        <p>
          <strong>Email:</strong> {currentUser?.email}
        </p>
        <p>
          <strong>UID:</strong> {currentUser?.uid}
        </p>
      </div>

      <button onClick={handleLogout} style={{ width: "100%" }}>
        Cerrar sesión
      </button>
    </div>
  );
}
