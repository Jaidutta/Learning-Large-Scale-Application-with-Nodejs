/*
Below are all primitive types in TS

string -> store text
number -> integers, real
boolean
undefined
null
bigint
symbol

var <variable_name> : type = <value>; // type annotation or type signature
*/

let id : number = 5;
console.log(id);

let firstName = "John"; // type inference, TS infers the type as string 
// firstName = false; // Error: Type 'boolean' is not assignable to type 'string' <-- TS does not support dynamic typing

var lastName : string = "Doe";
// lastName = 15; // Error: Type 'number' is not assignable to type 'string'

// Union of types
let userId : number | string = "26";
userId = 10;

// variables that holds all types of values
let allTypes: any = "Hello"; // any type allows any type of value
allTypes = 10;


/**
 * any type object
 * * if you want to define a variable with type any, then either mention ": any" while declaring the variable
 * or donot assign a value while declaring a variable
 */

let x; // this variable x is of type any
x = "10";
x = 10;


/**
 * 
 * arrays
 * 
 * let <variable_name> : type[] = [val1, val2, ....];
 * 
 */
let ids: number[] = [1, 2, 3, 4, 5];
let heterogeneousArray: any [] = ["John", 25, "Doe", 30]; // any type allows any type of value in the array


let data: (number | string | boolean)[] = [1, 2, "John", "Doe", true]; // array of union types

// arrays in forms of typed tuple 
let person: [string, string,number ] = ["John", "Doe", 25]; // tuple with specific types and order