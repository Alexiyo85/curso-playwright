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

// Pare3cido a un record o un OJO de JAVA: public class Producto { String nombre; double precio; boolean stock; }
interface Poliza {
    titular: string;
    prima: number;
    activa?: boolean;
}

const polizas: Poliza[] = [
    { titular: 'Juan Pérez', prima: 12345, activa: true },
    { titular: 'María López', prima: 67890 },
];

const caras = polizas.filter((p) => p.prima > 1000);
const titulares = polizas.map((p) => p.titular);
const total = polizas.reduce((suma, p) => suma + (p.prima), 0);