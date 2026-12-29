import { ImageIcon } from 'lucide-react'

export default function ProductCard({ producto }) {
    const { nombre, descripcion, categoria, precio, imagen } = producto

    return (
        <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="flex aspect-square items-center justify-center bg-slate-200">
                {imagen ? (
                    <img src={imagen} alt={nombre} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                    <ImageIcon size={40} className="text-slate-400" />
                )}
            </div>
            <div className="flex flex-1 flex-col gap-1 p-3">
                <h2 className="font-titulo text-xl">{nombre}</h2>
                <p className="text-sm text-slate-500">{categoria}</p>
                <p className="hidden text-sm sm:block">{descripcion}</p>
                <p className="mt-auto w-fit rounded bg-acento px-2 py-0.5 font-semibold">
                    S/ {precio.toFixed(2)}
                </p>
            </div>
        </article>
    )
}