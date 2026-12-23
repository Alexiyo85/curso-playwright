import {test, expect} from '@playwright/test';
test('leccion01',() => {
    //Tu código aquí
    console.log('Hola');
    expect(1+1).toBe(2);
});

//Funciones
//JAVA: public String saludar(String nombre, String saludo) {....
export function saludar(nombre: string, saludo = 'Hola'): string {
    return `${saludo}, ${nombre}!`;
}

//JAVA: public int doble(int n) { return n * 2; }
export const doble = (n: number): number => n * 2;