import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuthStore } from "../store/authStore";

export default function SignUpForm() {
  interface Credentials {
    email: string;
    password: string;
  }
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { isSigningUp, signup } = useAuthStore() as {
    isSigningUp: boolean;
    signup: (credentials: Credentials) => void;
  };

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>,
  ): Promise<void> {
    e.preventDefault();
    try {
      const credentials: Credentials = { email: email, password: password };
      signup(credentials);
      navigate("/dashboard");
    } catch (err: unknown) {
      console.error(err);
      setError("Invalid email or password");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-xl flex-col space-y-4">
      <label className="flex flex-col">
        Email
        <input
          className="border-2 p-2 focus:border-blue-400 focus:bg-blue-200 focus:outline-none"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
      </label>
      <label className="flex flex-col">
        Password
        <input
          className="border-2 p-2 focus:border-blue-400 focus:bg-blue-200 focus:outline-none"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
        />
      </label>
      <button
        className="cursor-pointer bg-green-300 p-2 transition-colors hover:bg-green-400 focus:bg-green-400 focus:outline-none"
        disabled={isSigningUp}
        type="submit"
      >
        Sign Up
      </button>
      {error && <p>{error}</p>}
    </form>
  );
}
