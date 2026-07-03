/*
let p1: Product = {

    name: "Laptop",
    price: 1000,
    brand: "apple"
};

let b1: Brand = {

    name: "Apple",
    price: 1000,
    brand: "apple"
};
*/

let p1 = {

    name: "Laptop",
    price: 1000,
    brand: "apple"
};

let b1 = {

    name: "Apple",
    price: 1000,
    brand: "apple"
};

p1 = b1

/*
How to define types for objects 
  1) Classes:  A class is also a kind of contract(blue print) .In classes we can define properties and methods, and we can create objects from the class using the new keyword.For member functions we write the entire implmentation of the function inside the class.
  2) Interfaces: An interfac is a contract

  member functions in classes provides the entire implementation of the function, whereas in interfaces do not provide any kind of implementation 
*/

/*
let p1: Product = {

    name: "Laptop",
    price: 1000,
    brand: "apple"
};

let c1: Car = {

    name: "Audi",
    price: 1000,
    brand: "Hyundai"
};

*/

class Car {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    display(): void {
        console.log(`Car name is ${this.name}`);
    }
}
// instantiate the class object 

const c1 = new Car("Audi"); // we cannot do the same thing for an interface 
c1.display();

interface Product {
    name: string;
    price: number;
    brand: string;

    display(): void;
}

const product1: Product = {
    name: "Laptop",
    price: 1000,  
    brand: "apple",
    display: () => {
        console.log(`The product name is ${product1.name} and the price is ${product1.price}`);
    }
};
product1.display();