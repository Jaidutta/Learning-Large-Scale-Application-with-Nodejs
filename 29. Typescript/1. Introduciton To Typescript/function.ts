function sum(a: number, b: number): number {
    return a + b;
}

// optional parameters
function sumOptional(a: number, b?: number): number {
    return a + (b || 0);
}

// void return type

function logMessage(message: string): void {
    console.log(message);
}

// union as return value
function getValue(): (number | string) {
    // the parenthesis is optional here, but it is a good practice to use it for better readability
    return 10;
}