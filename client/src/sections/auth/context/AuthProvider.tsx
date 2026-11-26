import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { getCurrentUser, logoutSession } from "../api/authApi";
import type { AuthUser } from "../contracts/authContracts";
import { isAuthUser } from "../contracts/authGuards";
import { AuthContext } from "./authContext";

import axios from "axios";
import { useNavigate } from "react-router-dom";
import { api } from "../../../api/client";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const [loading, setLoading] = useState(true);
  const [sessionError, setSessionError] = useState(false);
  const initializing = useRef<Promise<void> | null>(null);
  const requestVersion = useRef(0);
  const sessionResolved = useRef(false);

  const navigate = useNavigate();

  const refreshAuth = useCallback(async () => {
    const version = ++requestVersion.current;
    if (!sessionResolved.current) setLoading(true);
    setSessionError(false);
    try {
      const response = await getCurrentUser();
      if (version !== requestVersion.current) return;

      if (!isAuthUser(response.data)) {
        throw new Error("Invalid session response");
      }

      sessionResolved.current = true;
      setUser(response.data);

      localStorage.setItem("wasLoggedIn", "true");
    } catch (error) {
      if (version !== requestVersion.current) return;
      const wasLoggedIn = localStorage.getItem("wasLoggedIn") === "true";

      if (
        axios.isAxiosError(error) &&
        (error.response?.status === 401 || error.response?.status === 403) &&
        wasLoggedIn
      ) {
        localStorage.removeItem("wasLoggedIn");
      }

      if (axios.isAxiosError(error) && (error.response?.status === 401 || error.response?.status === 403)) {
        sessionResolved.current = true;
        setUser(null);
      } else {
        // A connection failure does not establish that the user signed out.
        setSessionError(true);
      }
    } finally {
      if (version === requestVersion.current) setLoading(false);
    }
  }, []);

  async function logout() {
    try {
      await logoutSession();
    } finally {
      requestVersion.current++;
      setUser(null);
      setLoading(false);
      sessionResolved.current = true;
      setSessionError(false);

      localStorage.removeItem("wasLoggedIn");

      navigate("/auth/login");
    }
  }

  // Runs when the frontend first loads / refreshes.
  useEffect(() => {
    const initialize = async () => {
      try {
        const response = await api.get("/csrf");

        api.defaults.headers.common["X-XSRF-TOKEN"] = response.data.token;
      } catch (error) {
        console.error("Failed to initialize CSRF token", error);
      }

      await refreshAuth();
    };

    // React StrictMode runs effects twice during development; share initialization.
    initializing.current ??= initialize();
  }, [refreshAuth]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        sessionError,

        isLoggedIn: user !== null,

        refreshAuth,
        logout,
        clearAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );

  function clearAuth() {
    requestVersion.current++;
    setUser(null);
    setLoading(false);
    sessionResolved.current = true;
    setSessionError(false);

    localStorage.removeItem("wasLoggedIn");
  }
}
