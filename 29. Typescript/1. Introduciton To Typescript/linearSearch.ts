type pairNumbers = [number, number];
type pairOfNumberAndString = [number, string];
function linearSearch(arr: number[], target: number): number[] {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return [i, arr[i]]; // Return the index and the value found       
        }
    }
    return [-1, -1]; // Return -1 if the target is not found
}


const array: number[] = [1, 2, 5, 1, 2, 3, 54, 0, 6, -2, 3];
console.log(linearSearch(array, -2));

/*
const array: number[] = [1, 2, 5, 1, 2, 3, 54, 0, 6, -2, 3];
console.log(linearSearch(array, -2));

*/

// linear search function declaration for 
function linearSearchArray(array : string[], x : string) : pairOfNumberAndString {
    for(let i = 0; i < array.length; i++) {
        if(array[i] == x) return [i, array[i]]; // No error! ✅
    }
    return [-1, ""]; // No error! ✅
}


// Generic function declaration for linear search
function linearSearchGenerics<T>(array : T[], x : T) : [number, T] {
    for(let i = 0; i < array.length; i++) {
        if(array[i] == x) return [i, array[i]];
    }
    return [-1, x];
}

// Case 1: Searching inside a number array
const array1 : number[] = [1, 2, 5, 1, 2, 3, 54, 0, 6, -2, 3];
console.log(linearSearchGenerics<number>(array, 12));

// Case 2: Searching inside a string array
const stringArray : string[] = ["abc", "def", "ghi", "jk"];
console.log(linearSearchGenerics<string>(stringArray, "def"));

function multipleGenericTypeSearch<T, R>(array : T[], x : T, y : R) : [number, T] {
    for(let i = 0; i < array.length; i++) {
        if(array[i] == x) return [i, array[i]];
    }
    console.log(y);
    return [-1, x];
}