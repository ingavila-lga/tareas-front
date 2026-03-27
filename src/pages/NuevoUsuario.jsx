import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

export default function NuevoUsuario() {
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [rol, setRol] = useState('user');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleCrear = () => {
        if (nombre.trim().length < 2) {
            setError('El nombre debe tener al menos 2 caracteres');
            return;
        }
        if (!email.includes('@')) {
            setError('Ingresá un email válido');
            return;
        }
        // Por ahora solo navega de vuelta, cuando conectemos el backend se agrega el POST
        navigate('/usuarios');
    };

    return (
        <Layout>
            <div className="max-w-lg">
                <button
                    onClick={() => navigate('/usuarios')}
                    className="text-sm text-gray-400 hover:text-gray-600 transition mb-4"
                >
                    ← Volver
                </button>
                <h1 className="text-xl font-semibold text-gray-800 mb-6">Nuevo usuario</h1>

                <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                        <input
                            type="text"
                            placeholder="Nombre completo"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            placeholder="email@ejemplo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Rol</label>
                        <select
                            value={rol}
                            onChange={(e) => setRol(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm bg-white"
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                            <p className="text-red-500 text-sm">{error}</p>
                        </div>
                    )}

                    <div className="flex gap-3 pt-2">
                        <button
                            onClick={() => navigate('/usuarios')}
                            className="flex-1 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={handleCrear}
                            className="flex-1 py-3 rounded-xl bg-[#1e1e2e] hover:bg-[#2a2a3e] text-white text-sm transition"
                        >
                            Crear usuario
                        </button>
                    </div>
                </div>
            </div>
        </Layout>
    );
}