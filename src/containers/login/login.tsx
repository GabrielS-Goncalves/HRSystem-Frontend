import { PasswordCheck, UserOctagon } from "reicon-react";
import { useNavigate } from "react-router-dom";
import { useRef, type SyntheticEvent } from "react";
import { api } from "../../services/api.ts";
import "./login.css";
import axios from "axios";

function Login() {
  const passwordRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement, SubmitEvent>) {
    event.preventDefault();
    try {
      const login = await api.post("/app/login", {
        email: emailRef.current?.value,
        password: passwordRef.current?.value,
      });

      if (login.status === 200) {
        navigate("/app/dashboard");
      };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("Login Error:", error);
      } else {
        console.log("Login Error:", error);
      };
    };
  };

  return (
    <>
      <title>HRsystem | Login</title>
      <div className="login-Container">
        <div className="login-Form">
          <form onSubmit={handleSubmit}>
            <h1>HRSystem</h1>
            <div className="input-Fields">
              <input type="email" required autoFocus placeholder="Type your email..." ref={ emailRef }/>
              <UserOctagon className="icon" size={32} />
            </div>
            <div className="input-Fields">
              <input type="password" required placeholder="Type your password..." ref={ passwordRef } />
              <PasswordCheck className="icon" size={32} />
            </div>
            <div>
              <button>Login</button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default Login;