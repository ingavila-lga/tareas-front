import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../api/axiosConfig';
import TareaItem from '../components/TareaItem';

export default function Tareas() {
    const [tareas, setTareas] = useState([]);

    useEffect(() => {
        cargarTareas();
    }, []);

    const cargarTareas = async () => {
        const response = await api.get('/tareas');
        setTareas(response.data);
    };

    const eliminarTarea = async (id) => {
        await api.delete(`/tareas/${id}`);
        cargarTareas();
    };

    const toggleTarea = async (tarea) => {
        await api.put(`/tareas/${tarea.id}`, { ...tarea, completada: !tarea.completada });
        cargarTareas();
    };

    return (
        <Layout>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-xl font-semibold text-gray-800">Tareas</h1>
                    <p className="text-sm text-gray-500 mt-1">{tareas.length} tareas en total</p>
                </div>
            </div>

            <div className="space-y-3">
                {tareas.length === 0 ? (
                    <div className="bg-white rounded-xl border border-gray-100 p-8 text-center">
                        <p className="text-gray-400 text-sm">No tenés tareas todavía</p>
                    </div>
                ) : (
                    tareas.map((t) => (
                        <TareaItem
                            key={t.id}
                            tarea={t}
                            onEliminar={eliminarTarea}
                            onToggle={toggleTarea}
                        />
                    ))
                )}
            </div>
        </Layout>
    );
}