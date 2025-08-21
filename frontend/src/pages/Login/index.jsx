import React, { useState } from "react";
import axios from "axios";

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMensagem("");

    try {
      const res = await axios.post("http://localhost:5000/auth/login", { 
        email, 
        password 
      });

      const token = res.data.token;
      localStorage.setItem("token", token);

      const userRes = await axios.get("http://localhost:5000/auth/me", {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      setMensagem("Login realizado com sucesso!");
      onLoginSuccess(userRes.data.user);

    } catch (err) {
      setMensagem("Erro ao logar: " + (err.response?.data?.error || err.message));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input 
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isLoading}
        />
        <br />
        <input 
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={isLoading}
        />
        <br />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Entrando..." : "Entrar"}
        </button>
      </form>

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}

export default Login;
