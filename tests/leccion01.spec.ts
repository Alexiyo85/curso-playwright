import {test, expect} from '@playwright/test';
test('leccion01',() => {
    //Tu código aquí
    console.log('Hola');
    expect(1+1).toBe(2);
});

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