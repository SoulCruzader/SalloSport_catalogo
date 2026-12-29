export default function Filtros({ categorias, activa, onElegir }) {
    return (
        <nav className="flex gap-2 overflow-x-auto py-4">
            {categorias.map((c) => (
                <button
                    key={c}
                    onClick={() => onElegir(c)}
                    aria-pressed={activa === c}
                    className={`shrink-0 cursor-pointer rounded-full border-2 border-marca px-4 py-1.5 font-semibold ${activa === c ? 'bg-marca text-white' : 'text-marca'
                        }`}
                >
                    {c}
                </button>
            ))}
        </nav>
    )
}