import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../api/axiosConfig';

export default function NuevaTarea() {
    const [titulo, setTitulo] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleCrear = async () => {
        if (titulo.trim().length < 3) {
            setError('El título debe tener al menos 3 caracteres');
            return;
        }
        setLoading(true);
        try {
            await api.post('/tareas', { titulo, descripcion, completada: false });
            navigate('/tareas');
        } catch {
            setError('Error al crear la tarea');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="max-w-lg">
                <button
                    onClick={() => navigate('/tareas')}
                    className="text-sm text-gray-400 hover:text-gray-600 transition mb-4"
                >
                    ← Volver
                </button>
                <h1 className="text-xl font-semibold text-gray-800 mb-6">Nueva tarea</h1>

                <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                        <input
                            type="text"
                            placeholder="Ingresá el título"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Descripción <span className="text-gray-400 font-normal">(opcional)</span>
                        </label>
                        <textarea
                            placeholder="Ingresá una descripción"
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            rows={3}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm resize-none"
                        />
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                            <p className="text-red-500 text-sm">{error}</p>
                        </div>
                    )}

                    <div className="flex gap-3 pt-2">
                        <button
                            onClick={() => navigate('/tareas')}
                            className="flex-1 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={handleCrear}
                            disabled={loading}
                            className="flex-1 py-3 rounded-xl bg-[#1e1e2e] hover:bg-[#2a2a3e] disabled:bg-gray-300 text-white text-sm transition"
                        >
                            {loading ? 'Guardando...' : 'Crear tarea'}
                        </button>
                    </div>
                </div>
            </div>
        </Layout>
    );
}