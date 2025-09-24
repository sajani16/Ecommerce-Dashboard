import { createContext, useContext, useState, useEffect } from "react";

const mockUser = {
  email: "admin@gmail.com",
  password: "123456",
  name: "Admin ",
};

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);
  const login = (email, password) => {
    if (email === mockUser.email && password === mockUser.password) {
      setUser(mockUser);
      localStorage.setItem("user", JSON.stringify(mockUser));
      setUser(mockUser);
      return true;
    }
    return false;
  }

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  return useContext(AuthContext);
}
// custom hook so we can just call useAuth() so we dont have to use  useContext(AuthContext) all the time and just use useAuth to get the context value