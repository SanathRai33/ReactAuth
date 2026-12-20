import { useContext } from "react";
import { Link } from "react-router-dom";
import classes from "./MainNavigation.module.css";
import AuthContext from "../../store/auth-context";

const MainNavigation = () => {
  const authCtx = useContext(AuthContext);

  const isLoggin = authCtx.isLoggin;

  const handleLogout = () =>{
    authCtx.logout();
  }

  return (
    <header className={classes.header}>
      <Link to="/">
        <div className={classes.logo}>React Auth</div>
      </Link>
      <nav>
        <ul>
          {!isLoggin && (
            <li>
              <Link to="/auth" >Login</Link>
            </li>
          )}

          {isLoggin && (
            <li>
              <Link to="/profile">Profile</Link>
            </li>
          )}

          {isLoggin && (
            <li>
              <button onClick={handleLogout}>Logout</button>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default MainNavigation;
