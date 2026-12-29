import { Search } from 'lucide-react'

export default function Header({ busqueda, onBuscar }) {
    return (
        <header className="sticky top-0 z-10 bg-marca text-white">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-titulo text-3xl">
                    SalloSport
                </span>
                <label className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-texto focus-within:ring-4 focus-within:ring-acento sm:w-80">
                    <Search size={18} />
                    <input
                        type="search"
                        value={busqueda}
                        onChange={(e) => onBuscar(e.target.value)}
                        placeholder="Buscar productos"
                        aria-label="Buscar productos"
                        className="w-full outline-none"
                    />
                </label>
            </div>
        </header>
    )
}