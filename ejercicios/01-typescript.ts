//EJercicio 1
export function formatearPrecio(precio: number): string {
    return `$${precio.toFixed(2)}`;
}

export function calcularIVA(precio: number, tasa = 0.21): number {
    return precio * tasa;
}

//Ejercicio 2
export function calcularTotalConImpuestos(precio: number[], tasaIVA = 0.21): number {
    const suma = precio.reduce((total, p) => total + p, 0);
    const total = suma * (1 + tasaIVA);
    return Math.round(total * 100) / 100;
}
