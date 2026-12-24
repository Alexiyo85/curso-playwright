import { test, expect } from '@playwright/test';
import { formatearPrecio, calcularIVA } from '../ejercicios/01-typescript';
import { calcularTotalConImpuestos } from '../ejercicios/01-typescript';

test('formatearPrecio añade $ y dos decimales', () => {
    expect(formatearPrecio(29.99)).toBe('$29.99');
    expect(formatearPrecio(7)).toBe('$7.00');
});

test('calcularTotalConImpuestos suma, aplica la tasa y redondea', () => {
    expect(calcularTotalConImpuestos([10, 20], 0.08)).toBe(32.4);
});