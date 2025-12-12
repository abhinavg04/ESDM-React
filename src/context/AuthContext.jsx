import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(sessionStorage.getItem("token") || null);

  const login = async (username, password) => {
    const form = new URLSearchParams();
    form.append("username", username);
    form.append("password", password);
    // OAuth2PasswordRequestForm expects form-encoded fields
    const res = await axios.post("/auth/login", form);
    setAccessToken(res.data.access_token);
    // refresh cookie set by server
  };

  const logout = async () => {
    await axios.post("/auth/logout");
    setAccessToken(null);
  };
  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ token, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
