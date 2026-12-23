import {test, expect} from '@playwright/test';
import {formatearPrecio, calcularIVA} from './ejercicios.spec';
export const nombreProducto = 'Camiseta';
export const precioProducto: number = 19.99;
export const stock: boolean = true;
export const productos: string[] = ['Camiseta', 'Pantalón', 'Zapatos'];


test('ejecicio 1',() => {
    expect(productos).toContain(nombreProducto);
    expect(productos.length).toBe(3);
});

test('ejercicio 2',() => {
    expect(formatearPrecio(29.99)).toBe('$29.99');
    expect(formatearPrecio(7)).toBe('$7.00');
    expect(calcularIVA(100)).toBe(21);
    expect(calcularIVA(200)).toBeCloseTo(42, 1);
});