export default function TareaItem({ tarea, onEliminar, onToggle }) {
    return (
        <div style={styles.card}>
            <div style={styles.info}>
        <span style={{
            ...styles.titulo,
            textDecoration: tarea.completada ? 'line-through' : 'none',
            color: tarea.completada ? '#888' : '#333',
        }}>
          {tarea.titulo}
        </span>
                {tarea.descripcion && (
                    <span style={styles.descripcion}>{tarea.descripcion}</span>
                )}
            </div>
            <div style={styles.acciones}>
                <button
                    style={{...styles.btn, backgroundColor: tarea.completada ? '#888' : '#1D9E75'}}
                    onClick={() => onToggle(tarea)}
                >
                    {tarea.completada ? 'Deshacer' : 'Completar'}
                </button>
                <button
                    style={{...styles.btn, backgroundColor: '#E24B4A'}}
                    onClick={() => onEliminar(tarea.id)}
                >
                    Eliminar
                </button>
            </div>
        </div>
    );
}

const styles = {
    card: {
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', padding: '1rem',
        backgroundColor: 'white', borderRadius: '8px',
        border: '1px solid #eee',
    },
    info: { display: 'flex', flexDirection: 'column', gap: '4px' },
    titulo: { fontSize: '1rem', fontWeight: '500' },
    descripcion: { fontSize: '0.85rem', color: '#888' },
    acciones: { display: 'flex', gap: '8px' },
    btn: {
        padding: '6px 12px', borderRadius: '6px',
        border: 'none', color: 'white',
        cursor: 'pointer', fontSize: '0.85rem',
    },
};