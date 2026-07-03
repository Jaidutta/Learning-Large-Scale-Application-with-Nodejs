/**
 * ComplexNumber
 *  - what will be the data members ? 
 *  - write two member functions 
 *      - add two complex numbers
 *      - multiply two complex numbers
 */

class Complex4 {
    private real: number;
    private imag: number;
    constructor(real:number, imag: number) {
        this.real = real;
        this.imag = imag;
    }

    display() : void {
        console.log(`${this.real} ÷ i${this.imag}`);
    }

    add(C: Complex4) : void {
        this.real += C.real;
        this.imag += C.imag;
    }

    multiply(C: Complex4) : void {
        this.real = (this.real*C.real - this.imag*C.imag);
        this.imag = (this.real*C.imag + this.imag*C.real);
    }
}

let c7: Complex4 = new Complex4 (2, 3);
let c8: Complex4 = new Complex4 (1, 3);
c7.display();
c8.display();
c7.multiply(c8);
c7.display();