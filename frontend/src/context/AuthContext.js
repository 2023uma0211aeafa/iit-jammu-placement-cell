import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    try {
      const stored = localStorage.getItem('placement_auth');
      return stored ? JSON.parse(stored) : { token: null, role: null, user: null };
    } catch (err) {
      return { token: null, role: null, user: null };
    }
  });

  useEffect(() => {
    localStorage.setItem('placement_auth', JSON.stringify(auth));
  }, [auth]);

  const login = (data) => setAuth(data);
  const logout = () => setAuth({ token: null, role: null, user: null });

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

