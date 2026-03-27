import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const usuariosMock = [
    { id: 1, nombre: 'Gonzalo Avila', email: 'gonzalo@mail.com', rol: 'admin' },
    { id: 2, nombre: 'Ana García', email: 'ana@mail.com', rol: 'user' },
    { id: 3, nombre: 'Carlos López', email: 'carlos@mail.com', rol: 'user' },
];

export default function Usuarios() {
    const [usuarios] = useState(usuariosMock);
    const navigate = useNavigate();

    return (
        <Layout>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-xl font-semibold text-gray-800">Usuarios</h1>
                    <p className="text-sm text-gray-500 mt-1">Listado de usuarios del sistema</p>
                </div>
                <button
                    onClick={() => navigate('/usuarios/nuevo')}
                    className="bg-[#1e1e2e] hover:bg-[#2a2a3e] text-white text-sm px-4 py-2 rounded-xl transition"
                >
                    + Nuevo usuario
                </button>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                    <tr className="border-b border-gray-100">
                        <th className="text-left px-5 py-3 text-xs font-medium text-gray-400 uppercase tracking-wide">Nombre</th>
                        <th className="text-left px-5 py-3 text-xs font-medium text-gray-400 uppercase tracking-wide">Email</th>
                        <th className="text-left px-5 py-3 text-xs font-medium text-gray-400 uppercase tracking-wide">Rol</th>
                    </tr>
                    </thead>
                    <tbody>
                    {usuarios.map((u) => (
                        <tr key={u.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition">
                            <td className="px-5 py-3 text-gray-700 font-medium">{u.nombre}</td>
                            <td className="px-5 py-3 text-gray-500">{u.email}</td>
                            <td className="px-5 py-3">
                  <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                      u.rol === 'admin'
                          ? 'bg-gray-100 text-gray-600'
                          : 'bg-green-50 text-green-600'
                  }`}>
                    {u.rol}
                  </span>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </Layout>
    );
}