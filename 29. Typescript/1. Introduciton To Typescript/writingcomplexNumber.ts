let schoolName : "DPS" | "DAV" = "DPS";
let another: string = "KV";

// schoolName = another; // Error: Type 'string' is not assignable to type '"DPS" | "DAV"'
another = schoolName;


type Complex = {
    real: number,
    imag: number
}

interface IComplex {
    real: number,
    imag: number
}

let complex1: Complex = {
    real: 10,
    imag: 10
}

let complex2: IComplex = {
    real: 9,
    imag: 9
}

complex1 = complex2; // TS will consider Complex and Icomplex the same because they have the same members. Altough the names are different, still it does not matter 

let complex3: Complex = {
    real: 10,
    imag: 10
}

let complex4:  IComplex1  {
    real: number,
    imag: number,
    add: (c) => {return c}
}


