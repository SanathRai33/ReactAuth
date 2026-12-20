const { createContext, useState } = require("react");


const AuthContext = createContext({
    token: '',
    isLoggin: false,
    login: (token) => {},
    logout: () => {}
});

export const AuthContextProvider = ({children}) => {

    const [token, setToken] = useState(null);

    const userIsLoggedIn = !!token;

    const loginHandler = (token) => {
        setToken(token);
    }

    const logoutHandler = () => {
        setToken(null);
    }

    const contextValue = {
        token: token,
        isLoggin: userIsLoggedIn,
        login: loginHandler,
        logout: logoutHandler
    }

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext;