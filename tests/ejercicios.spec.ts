import {test, expect} from '@playwright/test';
test('ejercicio 1',() => {
    //Tu código aquí
    const nombreProducto = 'Camiseta';
    const precioProducto: number = 19.99;
    const stock: boolean = true;
    const productos: string[] = ['Camiseta', 'Pantalón', 'Zapatos'];
    console.log(`Producto: ${nombreProducto}, Precio: ${precioProducto}`);
    expect(productos).toContain(nombreProducto);
    expect(productos.length).toBe(3);
});

//Ejercicio 2 Funciones
export function formatearPrecio(precio: number): string {
    return `$${precio.toFixed(2)}`;
}

export function calcularIVA(precio: number): number {
    return precio * 0.21;
}