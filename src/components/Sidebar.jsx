import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const menuItems = [
    {
        label: 'Inicio',
        path: '/home',
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        ),
    },
    {
        label: 'Tareas',
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
        ),
        children: [
            { label: 'Lista de tareas', path: '/tareas' },
            { label: 'Nueva tarea', path: '/tareas/nueva' },
        ],
    },
    {
        label: 'Usuarios',
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-4a4 4 0 100-8 4 4 0 000 8z" />
            </svg>
        ),
        children: [
            { label: 'Listado de usuarios', path: '/usuarios' },
            { label: 'Nuevo usuario', path: '/usuarios/nuevo' },
        ],
    },
];

export default function Sidebar() {
    const navigate = useNavigate();
    const [expanded, setExpanded] = useState({ Tareas: false, Usuarios: false });

    const toggleExpanded = (label) => {
        setExpanded((prev) => ({ ...prev, [label]: !prev[label] }));
    };

    return (
        <div className="w-56 min-h-screen bg-[#1e1e2e] flex flex-col">
            <div className="px-5 py-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
                        </svg>
                    </div>
                    <span className="text-white font-medium text-sm">APP Demo</span>
                </div>
            </div>

            <nav className="flex-1 px-3 py-4 space-y-1">
                {menuItems.map((item) =>
                    item.children ? (
                        <div key={item.label}>
                            <button
                                onClick={() => toggleExpanded(item.label)}
                                className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm text-white/55 hover:bg-white/10 hover:text-white transition"
                            >
                                <div className="flex items-center gap-3">
                                    {item.icon}
                                    <span>{item.label}</span>
                                </div>
                                <svg
                                    className={`w-3 h-3 transition-transform duration-200 ${expanded[item.label] ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            <div
                                className={`ml-4 space-y-1 overflow-hidden transition-all duration-200 ${
                                    expanded[item.label] ? 'max-h-40 opacity-100 mt-1' : 'max-h-0 opacity-0'
                                }`}
                            >
                                {item.children.map((child) => (
                                    <NavLink
                                        key={child.path}
                                        to={child.path}
                                        className={({ isActive }) =>
                                            `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition ${
                                                isActive
                                                    ? 'bg-white/15 text-white font-medium'
                                                    : 'text-white/55 hover:bg-white/10 hover:text-white'
                                            }`
                                        }
                                    >
                                        <span className="w-1 h-1 rounded-full bg-current" />
                                        {child.label}
                                    </NavLink>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
                                    isActive
                                        ? 'bg-white/15 text-white font-medium'
                                        : 'text-white/55 hover:bg-white/10 hover:text-white'
                                }`
                            }
                        >
                            {item.icon}
                            {item.label}
                        </NavLink>
                    )
                )}
            </nav>

            <div className="px-3 py-4 border-t border-white/10">
                <button
                    onClick={() => { localStorage.removeItem('token'); navigate('/login'); }}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/55 hover:bg-white/10 hover:text-white transition w-full"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Cerrar sesión
                </button>
            </div>
        </div>
    );
}