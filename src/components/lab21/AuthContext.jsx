import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const useAuthContext = () => {
    return useContext(AuthContext);
}

export const AuthContextProvider = ({ children }) => {
    const [auth, setAuth] = useState({ name: "", role: "" })

    function login( name, role ) {
        setAuth({ name, role })
    }

    function logout() {
        setAuth({ name: "", role: "" })
    }
    return(
        <AuthContext.Provider value={{ auth, setAuth, login, logout}}>
            { children }
        </AuthContext.Provider>
    )
}