import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [currentPage, setCurrentPage] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);

  const handleLoginSuccess = (data) => {
    setIsLoggedIn(true);
    setUserData(data);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setUserData(null);
    setCurrentPage("login");
  };

  if (isLoggedIn) {
    return (
      <div>
        <h1>Bem-vindo!</h1>
        <p><strong>Nome:</strong> {userData?.name}</p>
        <p><strong>Email:</strong> {userData?.email}</p>
        <button onClick={handleLogout}>Sair</button>
      </div>
    );
  }

  return (
    <div>
      <div>
        <button onClick={() => setCurrentPage("login")}>
          Login
        </button>
        <button onClick={() => setCurrentPage("register")}>
          Registro
        </button>
      </div>

      {currentPage === "login" ? (
        <Login onLoginSuccess={handleLoginSuccess} />
      ) : (
        <Register onRegisterSuccess={() => setCurrentPage("login")} />
      )}
    </div>
  );
}

export default App;
