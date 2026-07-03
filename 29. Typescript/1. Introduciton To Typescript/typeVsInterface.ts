// type vs interface

type text = string;  // defining a custom type for string

// for defining custom types for arrays, type keyword is more easy
type stringArray = string[];


// using an interface we will define an object which will be always having keys
// of type number and value to be of the type of the array
interface numberArray {
    [index: number]: number
}


// Let's say we want to define a pair or a triplet or a custom tuple (set of x values)
type pair = [number, number];
type triplet = [number, number, number];

interface pairInterface {
    first: number,
    second: number
}


// Can type and interfaces represent functions ?
type logger = (msg: string, errorCode: number) => void;

interface loggerInterface {
    //  log is the property name and the value of the property is a function which takes two parameters and returns void
    log: (msg: string, errorCode: number) => void;
    // if we dont want the log property name and just want to define a function type, we can do it like this
    (msg: string, errorCode: number): void;
}


// Defining unions is possible with type but not interfaces
type unionOfstrandnum = number | string;


interface ComplexNumber {
    real: number;
    imaginary: number;
}

interface ComplexNumber {
    add: (num: ComplexNumber) => ComplexNumber;
}

// It will merge the two interfaces into one, so now ComplexNumber has real, imaginary, and add properties.

// You MUST include real, imaginary, AND the add method here:
const myNumber: ComplexNumber = {
    real: 5,
    imaginary: 3,
    add: (num) => {
        return {
            real: myNumber.real + num.real,
            imaginary: myNumber.imaginary + num.imaginary,
            // Notice we still have to provide the add method inside the returned object too!
            add: myNumber.add 
        };
    }
};