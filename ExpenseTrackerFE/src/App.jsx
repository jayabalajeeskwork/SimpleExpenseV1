import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./Form/Login";
import Register from "./Form/Register";
import Display6 from "./Form/Display6";

function App() {

    return (
        <Routes>

            <Route path="/" element={<Navigate to="/login" />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route path="/dashboard" element={<Display6 />} />

        </Routes>
    );
}

export default App;