import { test, expect } from '@playwright/test';

test('lección 1: variables y tipos', () => {
    const nombreProducto: string = 'Camiseta';
    const precioProducto: number = 19.99;
    const stock: boolean = true;
    const productos: string[] = ['Camiseta', 'Pantalón', 'Zapatos'];

    console.log(`Producto: ${nombreProducto}, Precio: ${precioProducto}, Stock: ${stock}`);
    expect(productos).toContain(nombreProducto);
    expect(productos.length).toBe(3);
});

// Java: public String saludar(String nombre, String saludo)
function saludar(nombre: string, saludo = 'Hola'): string {
    return `${saludo}, ${nombre}!`;
}

// Java: public int doble(int n)
const doble = (n: number): number => n * 2;

test('lección 2: funciones', () => {
    expect(saludar('Alex')).toBe('Hola, Alex!');
    expect(doble(4)).toBe(8);
});