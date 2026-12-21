import { createContext, useState, useEffect } from "react";

const AuthContext = createContext({
  token: null,
  isLoggedIn: false,
  login: (token) => {},
  logout: () => {},
});

export const AuthContextProvider = ({ children }) => {
  const [token, setToken] = useState(() => {
    const savedToken = localStorage.getItem("token");
    const expirationTime = localStorage.getItem("expirationTime");

    if (!expirationTime || Date.now() >= Number(expirationTime)) {
      localStorage.removeItem("token");
      localStorage.removeItem("expirationTime");
      return null;
    }

    return savedToken;
  });

  const loginHandler = (token) => {
    const expirationTime = Date.now() + 5 * 60 * 1000;

    setToken(token);
    localStorage.setItem("token", token);
    localStorage.setItem("expirationTime", expirationTime);
  };

  const logoutHandler = () => {
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("expirationTime");
  };

  useEffect(() => {
    if (!token) return;

    const expirationTime = Number(localStorage.getItem("expirationTime"));

    const remainingTime = expirationTime - Date.now();

    if (remainingTime <= 0) {
      logoutHandler();
      return;
    }

    const timer = setTimeout(() => {
      logoutHandler();
    }, remainingTime);

    return () => clearTimeout(timer);
  }, [token]);

  const contextValue = {
    token,
    isLoggedIn: !!token,
    login: loginHandler,
    logout: logoutHandler,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export default AuthContext;
