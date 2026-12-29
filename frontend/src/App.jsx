import { useState } from "react";
import Header from "./components/Header";
import Filtros from "./components/Filtros";
import ProductCard from "./components/ProductCard";
import { productos, categorias } from "./data/productos";

export default function App() {
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todos");

  const visibles = productos.filter(
    (p) =>
      (categoria === "Todos" || p.categoria === categoria) &&
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()),
  );

  return (
    <>
      <Header busqueda={busqueda} onBuscar={setBusqueda} />
      <main className="mx-auto max-w-6xl px-4 pb-10">
        <Filtros
          categorias={categorias}
          activa={categoria}
          onElegir={setCategoria}
        />
        {visibles.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {visibles.map((p) => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
        ) : (
          <p className="py-10 text-center">
            No hay productos. Prueba otra búsqueda o categoría.
          </p>
        )}
      </main>
    </>
  );
}
