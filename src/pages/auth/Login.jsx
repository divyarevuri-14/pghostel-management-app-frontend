import { useState } from "react";
import { loginUser } from "../../services/auth.service";
import { useAuthStore } from "../../store/authStore";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const submit = async () => {
    const res = await loginUser({ email, password });
    login(res.data.token, res.data.role);
    navigate(res.data.role === "ADMIN" ? "/admin/dashboard" : "/user/dashboard");
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow w-96 space-y-3">
        <h2 className="text-xl font-bold">Login</h2>
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} className="border p-2 w-full" />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} className="border p-2 w-full" />
        <button onClick={submit} className="bg-blue-600 text-white w-full py-2">
          Login
        </button>
      </div>
    </div>
  );
}
