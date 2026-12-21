import { useState, useRef, useContext } from "react";
import classes from "./ProfileForm.module.css";
import AuthContext from "../../store/auth-context";

const API_KEY = process.env.REACT_APP_FIREBASE_API_KEY;

const ProfileForm = () => {
  const newPasswordInputRef = useRef();
  const [isLoading, setIsLoading] = useState(false);

  const authCtx = useContext(AuthContext);

  const submitHandler = async (event) => {
    event.preventDefault();

    const enteredNewPassword = newPasswordInputRef.current.value;

    if (!authCtx.token) {
      alert("Please log in first!");
      return;
    }

    setIsLoading(true);

    const url = `https://identitytoolkit.googleapis.com/v1/accounts:update?key=${API_KEY}`;

    try {
      const response = await fetch(url, {
        method: "POST",
        body: JSON.stringify({
          idToken: authCtx.token,
          password: enteredNewPassword,
          returnSecureToken: true,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error.message || "Password update failed!");
      }

      authCtx.login(data.idToken);

      alert("Password updated successfully!");

      newPasswordInputRef.current.value = "";
    } catch (error) {
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className={classes.form} onSubmit={submitHandler}>
      <div className={classes.control}>
        <label htmlFor="new-password">New Password</label>
        <input
          type="password"
          id="new-password"
          minLength={6}
          required
          ref={newPasswordInputRef}
        />
      </div>

      <div className={classes.action}>
        {!isLoading && <button type="submit">Change Password</button>}

        {isLoading && <p>Updating password...</p>}
      </div>
    </form>
  );
};

export default ProfileForm;
