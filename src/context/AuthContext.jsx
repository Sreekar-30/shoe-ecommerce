import { createContext, useEffect, useMemo, useState } from "react";

import { getProfile, login, register } from "../services/authService";

const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      const token = localStorage.getItem("aurelia-token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const profile = await getProfile();
        setUser(profile);
      } catch {
        localStorage.removeItem("aurelia-token");
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, []);

  const persistAuth = (payload) => {
    localStorage.setItem("aurelia-token", payload.token);
    setUser(payload.user);
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login: async (payload) => {
        const response = await login(payload);
        persistAuth(response);
        return response.user;
      },
      register: async (payload) => {
        const response = await register(payload);
        persistAuth(response);
        return response.user;
      },
      logout: () => {
        localStorage.removeItem("aurelia-token");
        setUser(null);
      },
    }),
    [loading, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export { AuthContext, AuthProvider };
