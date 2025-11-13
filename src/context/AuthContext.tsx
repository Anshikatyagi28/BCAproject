import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
    setIsLoading(false);
  }, []);

  // ✅ LOGIN
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 300));

    const normalizedEmail = email.trim().toLowerCase();

    // --- Admin check ---
    if (normalizedEmail === "admin@gmail.com" && password === "admin123") {
      const adminUser: User = { name: "Admin", email: "admin@gmail.com", password, role: "admin" };
      localStorage.setItem("user", JSON.stringify(adminUser));
      setUser(adminUser);
      setIsLoading(false);
      return;
    }

    // --- Normal user login ---
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const foundUser = users.find(
      (u: User) =>
        u.email.trim().toLowerCase() === normalizedEmail && u.password === password
    );

    if (!foundUser) {
      setIsLoading(false);
      throw new Error("Invalid credentials");
    }

    localStorage.setItem("user", JSON.stringify(foundUser));
    setUser(foundUser);
    setIsLoading(false);
  };

  // ✅ REGISTER
  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 300));

    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedEmail === "admin@gmail.com") {
      alert("This email is reserved for the admin account.");
      setIsLoading(false);
      return;
    }

    const users = JSON.parse(localStorage.getItem("registeredUsers") || "[]");

    const exists = users.some(
      (u: User) => u.email.trim().toLowerCase() === normalizedEmail
    );

    if (exists) {
      alert("User already exists, please log in.");
      setIsLoading(false);
      return;
    }

    const newUser: User = {
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: "user",
    };

    users.push(newUser);
    localStorage.setItem("registeredUsers", JSON.stringify(users));
    localStorage.setItem("user", JSON.stringify(newUser));
    setUser(newUser);
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {isLoading ? (
        <div className="min-h-screen flex items-center justify-center text-white">
          Loading...
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};
