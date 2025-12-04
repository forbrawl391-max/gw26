import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./components/login";
import Register from "./components/register";
import Na from "./components/na";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register/>} />
        <Route path="/na" element={<Na/>} />
      </Routes>
    </div>
  );
}

export default App;
