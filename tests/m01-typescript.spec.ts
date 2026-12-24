import { test, expect } from '@playwright/test';
import {
    formatearPrecio,
    calcularIVA,
    calcularTotalConImpuestos,
} from '../ejercicios/01-typescript';

test('formatearPrecio añade $ y dos decimales', () => {
    expect(formatearPrecio(29.99)).toBe('$29.99');
    expect(formatearPrecio(7)).toBe('$7.00');
});

test('calcularIVA usa el 21 % o la tasa indicada', () => {
    expect(calcularIVA(100)).toBeCloseTo(21);
    expect(calcularIVA(200, 0.1)).toBeCloseTo(20);
});

test('calcularTotalConImpuestos suma, aplica la tasa y redondea', () => {
    expect(calcularTotalConImpuestos([10, 20], 0.08)).toBe(32.4);
});