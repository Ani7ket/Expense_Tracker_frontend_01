import { useState } from "react";
import axios from "axios";

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const submit = async () => {
    const url = isLogin
      ? "http://localhost:5000/api/login"
      : "http://localhost:5000/api/signup";

    const body = isLogin
      ? { email, password }
      : { name, email, password };

    const res = await axios.post(url, body);

    if (res.data.token) {
      localStorage.setItem("token", res.data.token);
      onLogin();
    } else {
      alert(res.data.message);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 350, margin: "100px auto" }}>
      <h3>{isLogin ? "Login" : "Sign Up"}</h3>

      {!isLogin && (
        <input
          placeholder="Name"
          onChange={e => setName(e.target.value)}
        />
      )}

      <input
        placeholder="Email"
        onChange={e => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={submit}>
        {isLogin ? "Login" : "Sign Up"}
      </button>

      <p
        style={{ cursor: "pointer", marginTop: 10 }}
        onClick={() => setIsLogin(!isLogin)}
      >
        {isLogin ? "Create account" : "Already have an account?"}
      </p>
    </div>
  );
}

export default Auth;
