/* eslint-disable react-refresh/only-export-components */
import  { createContext, useContext, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import type { AuthResponse, User } from '../types/api';

interface AuthContextValue {
    userJson: User | null;
    isAdmin: boolean;
    login: (data: AuthResponse) => void;
    logout: () => void;
};

export const authContext = createContext<AuthContextValue | undefined>(undefined);

export const useAuth = (): AuthContextValue => {
    const ctx = useContext(authContext);
    if (!ctx) throw new Error("useAuth must be used inside <AuthContext>");
    return ctx;
};



// Köhnə formatın (massiv) və tokensin qalıqların təmizlənməsi.
function readStoredUser(): User | null {
    try {
        const raw = localStorage.getItem("user");
        const token = localStorage.getItem("token");
        const user: unknown = raw ? JSON.parse(raw) : null;

        if (!user || !token || Array.isArray(user)) {
            localStorage.removeItem("user");
            localStorage.removeItem("token");
            return null;
        };
        return user as User;
    } catch {
        return null
    };
};

function AuthContext({ children }: { children: ReactNode }) {

    const [userJson , setUser] = useState<User | null>(readStoredUser);
    const navigate = useNavigate();

    function login({ user, token }: AuthResponse){
        localStorage.setItem("token" , token);
        localStorage.setItem("user" , JSON.stringify(user));
        setUser(user);
    };

    function logout() {
        navigate("/Thomann");
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    const isAdmin = userJson?.role === "ADMIN";

    return (
        <>
            <authContext.Provider value={{ userJson , isAdmin, login, logout}}>
                {children}
            </authContext.Provider>
        </>
    )
}

export default AuthContext
