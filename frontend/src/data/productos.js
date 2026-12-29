export const categorias = ['Todos', 'Ropa', 'Calzado', 'Accesorios']

export const productos = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    nombre: `Lorem ipsum ${i + 1}`,
    descripcion: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    categoria: categorias[(i % 3) + 1],
    precio: 39.9 + i * 10,
    imagen: '',
}))