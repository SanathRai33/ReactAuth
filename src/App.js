import { Switch, Route, Redirect } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import UserProfile from "./components/Profile/UserProfile";
import AuthPage from "./pages/AuthPage";
import HomePage from "./pages/HomePage";
import { useContext, useEffect } from "react";
import AuthContext from "./store/auth-context";

const REACT_APP_FIREBASE_API_KEY = process.env.REACT_APP_FIREBASE_API_KEY;

function App() {
  const authCtx = useContext(AuthContext);
  const isLogin = authCtx.isLoggin;

  useEffect(() => {
    const checkToken = async () => {
      if (!authCtx.token) return;

      try {
        const res = await fetch(
          `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${REACT_APP_FIREBASE_API_KEY}`,
          {
            method: "POST",
            body: JSON.stringify({ idToken: authCtx.token }),
            headers: { "Content-Type": "application/json" },
          },
        );

        if (!res.ok) {
          authCtx.logout();
        }
      } catch (err) {
        authCtx.logout();
      }
    };

    checkToken();
  }, [authCtx]);

  return (
    <Layout>
      <Switch>
        <Route path="/" exact>
          <HomePage />
        </Route>
        {!isLogin && (
          <Route path="/auth">
            <AuthPage />
          </Route>
        )}
        <Route path="/profile">
          {isLogin ? <UserProfile /> : <Redirect to="/auth" />}
        </Route>
        <Route path="*">
          <Redirect to="/" />
        </Route>
      </Switch>
    </Layout>
  );
}

export default App;
