import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { email, role }
  const [token, setToken] = useState(null);

  const login = (authData) => {
    setUser({
      email: authData.email,
      role: authData.role,
    });
    setToken(authData.token);

    localStorage.setItem("token", authData.token);
    localStorage.setItem("user", JSON.stringify({
      email: authData.email,
      role: authData.role,
    }));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
