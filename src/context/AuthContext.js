import React, { createContext, useState, useContext } from 'react';

// Création du contexte d'authentification
const AuthContext = createContext();

// Hook personnalisé pour utiliser le contexte
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};

// Provider d'authentification
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Simulation de connexion
  const login = async (email, password) => {
    setIsLoading(true);
    
    // Simulation d'un délai réseau
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Validation simple (simulation)
    if (email === 'admin@test.com' && password === 'password') {
      const userData = {
        userId: 101,
        role: 'Admin',
        name: 'Jean Dupont',
        email: email,
      };
      setUser(userData);
      setIsLoading(false);
      return { success: true, user: userData };
    } else if (email && password) {
      // Accepte n'importe quel email/password pour la démo
      const userData = {
        userId: 102,
        role: 'User',
        name: 'Utilisateur',
        email: email,
      };
      setUser(userData);
      setIsLoading(false);
      return { success: true, user: userData };
    }
    
    setIsLoading(false);
    return { success: false, error: 'Identifiants invalides' };
  };

  // Déconnexion
  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
