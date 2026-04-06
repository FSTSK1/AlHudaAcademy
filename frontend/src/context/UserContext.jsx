import { createContext, useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { getMe, loginUser as loginApi, logoutUser as logoutApi, registerUser as registerApi } from "../api/authApi";

export const UserContext = createContext();

const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  const setLoggedIn = (userData) => {
    setUser(userData);
    setIsAuth(true);
  };

  const setLoggedOut = () => {
    setUser(null);
    setIsAuth(false);
  };

  // Check session on app load
  useEffect(() => {
    getMe()
      .then(({ data }) => setLoggedIn(data))
      .catch(() => setLoggedOut())
      .finally(() => setLoading(false));
  }, []);

  // Handle token expiry from axios interceptor
  useEffect(() => {
    const handler = () => {
      setLoggedOut();
      setLoading(false);
    };
    window.addEventListener("auth:expired", handler);
    return () => window.removeEventListener("auth:expired", handler);
  }, []);

  const registerUser = async (formData) => {
    const { data } = await registerApi(formData);
    return data;
  };

  const loginUser = async ({ email, password }) => {
    const { data } = await loginApi({ email, password });
    setLoggedIn(data.user);
    return data;
  };

  const logoutUser = async () => {
    try {
      await logoutApi();
    } catch {
      // proceed regardless
    }
    setLoggedOut();
    toast.success("Logged out successfully");
    setTimeout(() => { window.location.href = "/"; }, 100);
  };

  return (
    <UserContext.Provider value={{ user, isAuth, loading, loginUser, logoutUser, registerUser }}>
      {children}
      <Toaster position="top-right" />
    </UserContext.Provider>
  );
};

export default UserContextProvider;
export const useUser = () => useContext(UserContext);
