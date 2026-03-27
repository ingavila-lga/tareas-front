import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';
import Tareas from './pages/Tareas';
import NuevaTarea from './pages/NuevaTarea';
import Usuarios from './pages/Usuarios';
import NuevoUsuario from './pages/NuevoUsuario';

function PrivateRoute({ children }) {
    const token = localStorage.getItem('token');
    return token ? children : <Navigate to="/login" />;
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
                <Route path="/tareas" element={<PrivateRoute><Tareas /></PrivateRoute>} />
                <Route path="/tareas/nueva" element={<PrivateRoute><NuevaTarea /></PrivateRoute>} />
                <Route path="/usuarios" element={<PrivateRoute><Usuarios /></PrivateRoute>} />
                <Route path="/usuarios/nuevo" element={<PrivateRoute><NuevoUsuario /></PrivateRoute>} />
                <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
        </BrowserRouter>
    );
}