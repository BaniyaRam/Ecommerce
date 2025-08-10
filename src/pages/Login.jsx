import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import { AuthContext } from "../Context/authContext";
import { toast } from "react-toastify";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("auth/login", {
        username,
        password,
      });
      login(res.data);
      navigate("/");
      toast.success("Login Successful");
    } catch (error) {
      toast.error("Invalid Credentials");
      console.error("invalid credentials", error);
      return "Login Failed";
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-300">
      <div className="w-full max-w-md p-8 bg-white shadow-md rounded-2xl">
        <form onSubmit={handleSubmit} className="border-solid">
          <h1 className="mb-6 text-2xl font-bold text-center">LOGIN FORM</h1>
          <label className="block mb-1 text-gray-800">username</label>
          <input
            type="text"
            value={username}
            placeholder="Enter your username"
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <div>
            <label className="block mb-1 text-gray-800">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          <button type="submit" className="hover:bg-gray-300">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
