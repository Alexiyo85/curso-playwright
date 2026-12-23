//EJercicio 2
export function formatearPrecio(precio: number): string {
    return `$${precio.toFixed(2)}`;
}

export function calcularIVA(precio: number, tasa = 0.21): number {
    return precio * tasa;
}