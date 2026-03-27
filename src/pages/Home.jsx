import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../api/axiosConfig';

export default function Home() {
    const [stats, setStats] = useState({ total: 0, completadas: 0, pendientes: 0 });
    const [recientes, setRecientes] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        api.get('/tareas').then((res) => {
            const tareas = res.data;
            const completadas = tareas.filter((t) => t.completada).length;
            setStats({
                total: tareas.length,
                completadas,
                pendientes: tareas.length - completadas,
            });
            setRecientes(tareas.slice(-3).reverse());
        });
    }, []);

    return (
        <Layout>
            <h1 className="text-xl font-semibold text-gray-800 mb-1">Bienvenido, Gonzalo</h1>
            <p className="text-sm text-gray-500 mb-6">Acá podés ver el resumen de tus tareas</p>

            <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                    <p className="text-xs text-gray-400 mb-1">Total</p>
                    <p className="text-2xl font-semibold text-gray-800">{stats.total}</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                    <p className="text-xs text-gray-400 mb-1">Completadas</p>
                    <p className="text-2xl font-semibold text-green-600">{stats.completadas}</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                    <p className="text-xs text-gray-400 mb-1">Pendientes</p>
                    <p className="text-2xl font-semibold text-red-500">{stats.pendientes}</p>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 p-4 mb-6">
                <div className="flex justify-between items-center mb-3">
                    <p className="text-sm font-medium text-gray-700">Tareas recientes</p>
                    <button
                        onClick={() => navigate('/tareas')}
                        className="text-xs text-gray-400 hover:text-gray-600 transition"
                    >
                        Ver todas →
                    </button>
                </div>
                {recientes.length === 0 ? (
                    <p className="text-sm text-gray-400">No hay tareas todavía</p>
                ) : (
                    <div className="space-y-2">
                        {recientes.map((t) => (
                            <div key={t.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${t.completada ? 'bg-green-500' : 'bg-red-400'}`} />
                                <span className={`text-sm ${t.completada ? 'line-through text-gray-400' : 'text-gray-600'}`}>
                  {t.titulo}
                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <button
                    onClick={() => navigate('/tareas/nueva')}
                    className="bg-[#1e1e2e] hover:bg-[#2a2a3e] text-white rounded-xl p-4 text-left transition"
                >
                    <p className="font-medium text-sm mb-1">Nueva tarea</p>
                    <p className="text-xs text-white/50">Agregá una tarea rápidamente</p>
                </button>
                <button
                    onClick={() => navigate('/usuarios/nuevo')}
                    className="bg-white hover:bg-gray-50 border border-gray-100 rounded-xl p-4 text-left transition"
                >
                    <p className="font-medium text-sm text-gray-700 mb-1">Nuevo usuario</p>
                    <p className="text-xs text-gray-400">Registrá un usuario nuevo</p>
                </button>
            </div>
        </Layout>
    );
}