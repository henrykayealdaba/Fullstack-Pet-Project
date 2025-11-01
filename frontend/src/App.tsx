import { Routes, Route } from "react-router";

import SignUpPage from "./pages/signUpPage";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/" element={<SignUpPage />} />
    </Routes>
  );
}
