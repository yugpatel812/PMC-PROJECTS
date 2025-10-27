import { createContext, useState, useEffect } from 'react';

const AuthContext = createContext();

function AuthProvider({ children }) {
  const [userEmail, setUserEmail] = useState(null);

  // On initial render, try to load the user's email from localStorage (persistent login)
  useEffect(() => {
    const stored = window.localStorage.getItem('pmc_user_email');
    if (stored) {
      setUserEmail(stored);
    }
  }, []); //when component mounts

  //login & save Email into LocalStorage
  const login = email => {
    window.localStorage.setItem('pmc_user_email', email);
    setUserEmail(email);
  };

  //logout & remove Email from LocalStorage
  const logout = () => {
    window.localStorage.removeItem('pmc_user_email');
    setUserEmail(null);
  };

  //Email,login(),logout() provide to children
  return (
    <AuthContext.Provider value={{ userEmail, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext, AuthProvider };
